#!/usr/bin/env bash
set -euo pipefail

APP_DIR="$HOME/hisaby_ai"
ENV_FILE="$HOME/.hisaby_ai.env"
SERVER_PY="$APP_DIR/server.py"
PID_FILE="$APP_DIR/server.pid"
LOG_FILE="$APP_DIR/server.log"
BIN_DIR="${PREFIX:-/usr/local}/bin"
PORT="8787"

echo "=== Hisaby AI Local Server Setup (Termux) ==="

if ! command -v python3 >/dev/null 2>&1; then
  echo "[1/4] Installing Python..."
  if command -v pkg >/dev/null 2>&1; then
    pkg update -y >/dev/null 2>&1 || true
    pkg install -y python curl >/dev/null 2>&1
  else
    echo "Error: python3 not found. Please install python3 first."
    exit 1
  fi
else
  echo "[1/4] Python3 already installed."
fi

mkdir -p "$APP_DIR"

RESET_KEY=0
if [ "${1:-}" = "--reset-key" ]; then
  RESET_KEY=1
fi

prompt_and_save_key() {
  echo "[2/4] Paste your Gemini API key from https://aistudio.google.com/app/apikey"
  echo "      (it starts with AIza... | hidden while pasting, press Enter):"
  if [ -r /dev/tty ]; then
    read -r -s -p "GEMINI_API_KEY: " INPUT_KEY < /dev/tty
    echo ""
  else
    read -r -s INPUT_KEY
    echo ""
  fi
  # Strip spaces, quotes, CR/LF, and zero-width characters from Android paste
  INPUT_KEY="$(python3 -c '
import re, sys
k = sys.stdin.read()
k = re.sub(r"[\s\u200b-\u200f\ufeff]", "", k).strip("\"\x27")
sys.stdout.write(k)
' <<< "$INPUT_KEY")"
  if [ -z "$INPUT_KEY" ]; then
    echo "Error: GEMINI_API_KEY cannot be empty."
    exit 1
  fi
  if [[ "$INPUT_KEY" != AIza* ]]; then
    echo "Warning: This key does not start with 'AIza' (length: ${#INPUT_KEY})."
    echo "         Make sure you copied a Gemini API key from https://aistudio.google.com/app/apikey"
  fi
  printf 'GEMINI_API_KEY=%s\n' "$INPUT_KEY" > "$ENV_FILE"
  chmod 600 "$ENV_FILE"
  echo "Saved key privately to $ENV_FILE (chmod 600, length: ${#INPUT_KEY})."
}

# Save Gemini API key privately in ~/.hisaby_ai.env (chmod 600)
if [ "$RESET_KEY" -eq 0 ] && [ -f "$ENV_FILE" ] && grep -qE '^(export[[:space:]]+)?GEMINI_API_KEY=.+' "$ENV_FILE"; then
  echo "[2/4] Existing GEMINI_API_KEY found in $ENV_FILE (keeping it)."
  echo "      To change it anytime, run: hisabykey"
else
  prompt_and_save_key
fi

echo "[3/4] Writing pure-Python server to $SERVER_PY..."
cat <<'PYEOF' > "$SERVER_PY"
import base64
import json
import os
import re
import time
import urllib.error
import urllib.request
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

HOST = "127.0.0.1"
PORT = int(os.environ.get("HISABY_AI_PORT", "8787"))
FIREBASE_PROJECT_ID = "hisabat-5b935"
RECEIPT_MODEL = os.environ.get("GEMINI_RECEIPT_MODEL", "gemini-helium").strip()
GEMINI_ENDPOINT = "https://generativelanguage.googleapis.com/v1beta/interactions"
ALLOWED_MIME_TYPES = {"image/jpeg", "image/png", "image/webp"}
MAX_BASE64_BYTES = 10 * 1024 * 1024
ALLOWED_ORIGINS = {
    "https://ayoubi.site",
    "https://www.ayoubi.site",
    "http://localhost:3000",
    "http://127.0.0.1:3000",
}

RECEIPT_SYSTEM_INSTRUCTION = """You are an expert Iraqi & Kurdistan receipt, invoice, and cash-memo vision reader.
You read printed thermal cashier receipts, supermarket bills, pharmacy receipts, restaurant checks, and handwritten bills in Kurdish Sorani (کوردی سۆرانی), Arabic (عربي), English, or mixed languages.

Rules:
1. Extract every visible purchased line item with exact name, quantity (default 1 if not shown), unit price, and line total.
2. Convert Eastern Arabic/Persian/Kurdish digits (٠١٢٣٤٥٦٧٨٩ / ۰۱۲۳۴۵۶۷۸۹) to standard Western digits.
3. Understand Iraqi Dinar (IQD) formatting carefully: commas or dots in values like "25,000", "25.000", "1,250", "500" are usually THOUSAND separators in IQD (so 25,000 = 25000, NOT 25!). Never confuse IQD 25.000 with 25.
4. Detect currency carefully: "IQD" if prices are in Iraqi Dinar or typical IQD amounts (>= 250); "USD" if clearly marked with $, USD, dollar, دۆلار, دولار; "OTHER" otherwise.
5. Distinguish clearly between subtotal, discount (positive), taxOrService (positive), and grandTotal (final amount payable — NOT cash tendered or change).
6. Double-check the math: sum of item lineTotals minus discount plus taxOrService should match grandTotal.
7. Keep item names concise in the original language shown on the receipt. Do not invent items.
8. If the image is NOT a receipt/bill/invoice/price list, set isReceipt to false, items to [], and grandTotal to 0.
9. Return strictly valid JSON matching the provided schema."""

RECEIPT_RESPONSE_SCHEMA = {
    "type": "object",
    "properties": {
        "isReceipt": {"type": "boolean"},
        "storeName": {"type": "string"},
        "currency": {"type": "string", "enum": ["IQD", "USD", "OTHER"]},
        "receiptDate": {"type": "string"},
        "items": {
            "type": "array",
            "items": {
                "type": "object",
                "properties": {
                    "name": {"type": "string"},
                    "qty": {"type": "number"},
                    "unitPrice": {"type": "number"},
                    "lineTotal": {"type": "number"},
                },
                "required": ["name", "qty", "unitPrice", "lineTotal"],
            },
        },
        "subtotal": {"type": "number"},
        "discount": {"type": "number"},
        "taxOrService": {"type": "number"},
        "grandTotal": {"type": "number"},
        "confidence": {"type": "string", "enum": ["high", "medium", "low"]},
        "notes": {"type": "string"},
    },
    "required": [
        "isReceipt",
        "storeName",
        "currency",
        "receiptDate",
        "items",
        "subtotal",
        "discount",
        "taxOrService",
        "grandTotal",
        "confidence",
        "notes",
    ],
}


def _clean_key(raw: str) -> str:
    return re.sub(r"[\s\u200b-\u200f\ufeff]", "", raw or "").strip().strip('"').strip("'")


def load_api_key() -> str:
    env_key = _clean_key(os.environ.get("GEMINI_API_KEY", ""))
    if env_key:
        return env_key
    env_path = os.path.expanduser("~/.hisaby_ai.env")
    if os.path.exists(env_path):
        try:
            with open(env_path, "r", encoding="utf-8") as f:
                for line in f:
                    line = line.strip()
                    if line.startswith("export "):
                        line = line[7:].strip()
                    if line.startswith("GEMINI_API_KEY="):
                        return _clean_key(line.split("=", 1)[1])
        except Exception:
            pass
    return ""


def sanitize_error_text(raw_text: str, api_key: str = "") -> str:
    text = raw_text or ""
    try:
        data = json.loads(text)
        err = data.get("error") if isinstance(data, dict) else None
        if isinstance(err, dict) and err.get("message"):
            text = str(err.get("message"))
        elif isinstance(err, str):
            text = err
    except Exception:
        pass
    if api_key:
        text = text.replace(api_key, "[REDACTED]")
    text = re.sub(r"AIza[0-9A-Za-z_\-]{10,}", "[REDACTED]", text)
    text = re.sub(r"[\r\n\t]+", " ", text).strip()
    return text[:180]


def log_err(message: str):
    try:
        ts = time.strftime("%Y-%m-%d %H:%M:%S")
        print(f"[{ts}] {message}", flush=True)
    except Exception:
        pass


def clean_num(val, fallback=0.0) -> float:
    try:
        num = float(val)
        if num < 0 or num != num:
            return fallback
        return round(num, 2)
    except Exception:
        return fallback


def b64url_decode(data: str) -> bytes:
    pad = "=" * ((4 - len(data) % 4) % 4)
    return base64.urlsafe_b64decode(data + pad)


def check_firebase_claims(token: str) -> bool:
    if not token:
        return False
    parts = token.split(".")
    if len(parts) != 3:
        return False
    try:
        payload = json.loads(b64url_decode(parts[1]).decode("utf-8"))
        now = int(time.time())
        if payload.get("aud") != FIREBASE_PROJECT_ID:
            return False
        if payload.get("iss") != f"https://securetoken.google.com/{FIREBASE_PROJECT_ID}":
            return False
        if not payload.get("sub") or int(payload.get("exp", 0)) <= now:
            return False
        return True
    except Exception:
        return False


def extract_output_text(api_json: dict) -> str:
    txt = api_json.get("output_text")
    if isinstance(txt, str) and txt.strip():
        return txt.strip()
    steps = api_json.get("steps")
    if isinstance(steps, list):
        for s in reversed(steps):
            if isinstance(s, dict) and s.get("type") == "model_output":
                content = s.get("content") or []
                joined = "".join(
                    c.get("text", "")
                    for c in content
                    if isinstance(c, dict) and c.get("type") == "text"
                ).strip()
                if joined:
                    return joined
    return ""


class Handler(BaseHTTPRequestHandler):
    def log_message(self, fmt, *args):
        return

    def _cors_origin(self) -> str:
        origin = (self.headers.get("Origin") or "").strip()
        if (
            origin in ALLOWED_ORIGINS
            or origin.endswith(".ayoubi.site")
            or origin.endswith(".run.app")
        ):
            return origin
        return "https://ayoubi.site"

    def _send_cors(self):
        self.send_header("Access-Control-Allow-Origin", self._cors_origin())
        self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type, Authorization")
        # Required by Android Chrome Private Network Access when https://ayoubi.site calls http://127.0.0.1
        self.send_header("Access-Control-Allow-Private-Network", "true")
        self.send_header("Vary", "Origin")

    def _send_json(self, status: int, payload: dict):
        body = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self._send_cors()
        self.end_headers()
        self.wfile.write(body)

    def do_OPTIONS(self):
        self.send_response(204)
        self._send_cors()
        self.end_headers()

    def do_GET(self):
        if self.path.split("?")[0] == "/api/scan-receipt/health":
            key = load_api_key()
            self._send_json(
                200,
                {
                    "ok": True,
                    "provider": "termux",
                    "version": "20261230b",
                    "model": RECEIPT_MODEL,
                    "aiConfigured": bool(key),
                    "keyLength": len(key),
                    "keyPrefixOk": key.startswith("AIza"),
                },
            )
            return
        self._send_json(404, {"ok": False, "error": "Not found"})

    def do_POST(self):
        if self.path.split("?")[0] != "/api/scan-receipt":
            self._send_json(404, {"ok": False, "error": "Not found"})
            return

        api_key = load_api_key()
        if not api_key:
            self._send_json(
                503, {"ok": False, "error": "کلیلی GEMINI_API_KEY لە Termux دانەنراوە."}
            )
            return

        auth_header = self.headers.get("Authorization") or ""
        token = auth_header[7:].strip() if auth_header.startswith("Bearer ") else ""
        if not check_firebase_claims(token):
            self._send_json(
                401,
                {"ok": False, "error": "تکایە سەرەتا بچۆ ژوورەوە بۆ بەکارهێنانی AI Vision."},
            )
            return

        try:
            length = int(self.headers.get("Content-Length") or "0")
            if length <= 0 or length > 16 * 1024 * 1024:
                self._send_json(400, {"ok": False, "error": "قەبارەی داواکاری گونجاو نییە."})
                return
            raw = self.rfile.read(length)
            body = json.loads(raw.decode("utf-8"))
        except Exception:
            self._send_json(400, {"ok": False, "error": "JSONـی نادروست."})
            return

        raw_b64 = body.get("imageBase64", "")
        mime_type = str(body.get("mimeType", "image/jpeg")).strip().lower()
        if not isinstance(raw_b64, str) or mime_type not in ALLOWED_MIME_TYPES:
            self._send_json(400, {"ok": False, "error": "جۆری وێنە پشتگیری ناکرێت."})
            return

        clean_b64 = re.sub(r"^data:image/[a-zA-Z0-9+.-]+;base64,", "", raw_b64.strip())
        if len(clean_b64) < 100 or len(clean_b64) > MAX_BASE64_BYTES:
            self._send_json(400, {"ok": False, "error": "قەبارەی وێنەکە گونجاو نییە."})
            return

        req_payload = {
            "model": RECEIPT_MODEL,
            "system_instruction": RECEIPT_SYSTEM_INSTRUCTION,
            "input": [
                {"type": "image", "mime_type": mime_type, "data": clean_b64},
                {
                    "type": "text",
                    "text": (
                        "Read this receipt image carefully. Extract storeName, currency "
                        "(IQD/USD/OTHER), receiptDate, every item (name, qty, unitPrice, lineTotal), "
                        "subtotal, discount, taxOrService, grandTotal, confidence, and notes. "
                        "Return JSON matching the schema."
                    ),
                },
            ],
            "generation_config": {"thinking_level": "medium"},
            "response_format": {
                "type": "text",
                "mime_type": "application/json",
                "schema": RECEIPT_RESPONSE_SCHEMA,
            },
            "store": False,
        }

        req = urllib.request.Request(
            GEMINI_ENDPOINT,
            data=json.dumps(req_payload).encode("utf-8"),
            headers={
                "Content-Type": "application/json",
                "x-goog-api-key": api_key,
                "User-Agent": "hisaby-termux/1.0",
            },
            method="POST",
        )

        try:
            with urllib.request.urlopen(req, timeout=35) as resp:
                api_json = json.loads(resp.read().decode("utf-8"))
        except urllib.error.HTTPError as exc:
            raw_err = ""
            try:
                raw_err = exc.read().decode("utf-8", "replace")
            except Exception:
                pass
            safe_reason = sanitize_error_text(raw_err, api_key)
            log_err(f"Gemini HTTPError {exc.code}: {safe_reason or 'no message'}")
            low = safe_reason.lower()
            is_invalid_key = (
                "api_key_invalid" in low
                or "api key not valid" in low
                or "api key expired" in low
                or exc.code == 401
            )
            if is_invalid_key:
                msg = (
                    "کلیلەکە هەڵەیە یان بەسەرچووە — کلیلێکی نوێ لە "
                    "aistudio.google.com/app/apikey بهێنە و لە Termux بنووسە: hisabykey "
                    f"(HTTP {exc.code})"
                )
            elif exc.code == 429:
                msg = (
                    "ژمارەی داواکارییەکانی AI گەیشتووەتە سنوور — کەمێک دواتر هەوڵبدەرەوە "
                    f"(HTTP 429{': ' + safe_reason if safe_reason else ''})"
                )
            elif exc.code == 403:
                msg = (
                    "ڕێگەپێدان بۆ ئەم کلیلە نییە — دڵنیابە کلیلی Gemini APIـیە و سنووردار نەکراوە "
                    f"(HTTP 403{': ' + safe_reason if safe_reason else ''})"
                )
            elif exc.code == 404:
                msg = (
                    "مۆدێل یان لینکەکەی Gemini نەدۆزرایەوە "
                    f"(HTTP 404{': ' + safe_reason if safe_reason else ''})"
                )
            else:
                msg = (
                    "خوێندنەوەی AI سەرکەوتوو نەبوو "
                    f"(HTTP {exc.code}{': ' + safe_reason if safe_reason else ''})"
                )
            self._send_json(exc.code, {"ok": False, "error": msg})
            return
        except Exception as exc:
            safe_exc = sanitize_error_text(str(exc), api_key)
            log_err(f"Gemini network error {type(exc).__name__}: {safe_exc}")
            self._send_json(
                502,
                {
                    "ok": False,
                    "error": f"کێشە لە پەیوەندی لەگەڵ سێرڤەری Gemini ({type(exc).__name__}).",
                },
            )
            return

        out_text = extract_output_text(api_json)
        if not out_text:
            self._send_json(502, {"ok": False, "error": "وەڵامێکی بەتاڵ لە AI گەڕایەوە."})
            return

        cleaned = re.sub(r"^```(?:json)?\s*|\s*```$", "", out_text, flags=re.I).strip()
        try:
            parsed = json.loads(cleaned)
        except Exception:
            self._send_json(502, {"ok": False, "error": "AI نەیتوانی JSON بخوێنێتەوە."})
            return

        items = []
        for it in parsed.get("items") or []:
            if not isinstance(it, dict):
                continue
            name = str(it.get("name", "")).strip()[:120]
            qty = clean_num(it.get("qty"), 1.0)
            if qty <= 0:
                qty = 1.0
            unit_price = clean_num(it.get("unitPrice"), 0.0)
            line_total = clean_num(it.get("lineTotal"), 0.0)
            if line_total == 0 and unit_price > 0:
                line_total = round(qty * unit_price, 2)
            if name or line_total > 0:
                items.append(
                    {
                        "name": name,
                        "qty": qty,
                        "unitPrice": unit_price,
                        "lineTotal": line_total,
                    }
                )

        discount = clean_num(parsed.get("discount"), 0.0)
        tax_or_service = clean_num(parsed.get("taxOrService"), 0.0)
        subtotal = clean_num(parsed.get("subtotal"), 0.0)
        printed_total = clean_num(parsed.get("grandTotal"), 0.0)
        items_sum = round(sum(it["lineTotal"] for it in items), 2)
        expected_total = (
            max(0.0, round(items_sum - discount + tax_or_service, 2))
            if items
            else printed_total
        )
        final_total = printed_total if printed_total > 0 else expected_total
        diff = (
            round(abs(expected_total - printed_total), 2)
            if items and printed_total > 0
            else 0.0
        )
        currency = parsed.get("currency")
        if currency not in ("IQD", "USD", "OTHER"):
            currency = "IQD"
        tolerance = 0.05 if currency == "USD" else 250.0
        confidence = parsed.get("confidence")
        if confidence not in ("high", "medium", "low"):
            confidence = "medium"

        self._send_json(
            200,
            {
                "ok": True,
                "engine": "ai",
                "receipt": {
                    "isReceipt": parsed.get("isReceipt") is not False,
                    "storeName": str(parsed.get("storeName", "")).strip()[:80],
                    "currency": currency,
                    "receiptDate": str(parsed.get("receiptDate", "")).strip()[:40],
                    "items": items,
                    "subtotal": subtotal if subtotal > 0 else items_sum,
                    "discount": discount,
                    "taxOrService": tax_or_service,
                    "grandTotal": final_total,
                    "confidence": confidence,
                    "notes": str(parsed.get("notes", "")).strip()[:240],
                },
                "mathCheck": {
                    "itemsSum": items_sum,
                    "discount": discount,
                    "taxOrService": tax_or_service,
                    "expectedTotal": expected_total,
                    "printedTotal": printed_total,
                    "diff": diff,
                    "matches": not items or printed_total == 0 or diff <= tolerance,
                },
            },
        )


if __name__ == "__main__":
    server = ThreadingHTTPServer((HOST, PORT), Handler)
    print(f"Hisaby AI Termux server listening on http://{HOST}:{PORT}", flush=True)
    server.serve_forever()
PYEOF

echo "[4/4] Installing starthisaby, stophisaby, and hisabykey commands..."
mkdir -p "$BIN_DIR"

cat <<EOF > "$BIN_DIR/starthisaby"
#!/usr/bin/env bash
APP_DIR="$APP_DIR"
PID_FILE="$PID_FILE"
LOG_FILE="$LOG_FILE"
PORT="$PORT"

if [ -f "\$PID_FILE" ]; then
  OLD_PID="\$(cat "\$PID_FILE" 2>/dev/null || true)"
  if [ -n "\$OLD_PID" ] && kill -0 "\$OLD_PID" 2>/dev/null; then
    echo "Hisaby AI is ALREADY running (PID \$OLD_PID) -> http://127.0.0.1:\$PORT"
    exit 0
  fi
  rm -f "\$PID_FILE"
fi

if command -v termux-wake-lock >/dev/null 2>&1; then
  termux-wake-lock >/dev/null 2>&1 || true
fi

nohup python3 "\$APP_DIR/server.py" > "\$LOG_FILE" 2>&1 < /dev/null &
NEW_PID=\$!
echo "\$NEW_PID" > "\$PID_FILE"
sleep 1

if kill -0 "\$NEW_PID" 2>/dev/null; then
  HEALTH="\$(curl -fsS --max-time 3 "http://127.0.0.1:\$PORT/api/scan-receipt/health" 2>/dev/null || true)"
  echo "Hisaby AI STARTED (PID \$NEW_PID) -> http://127.0.0.1:\$PORT"
  [ -n "\$HEALTH" ] && echo "Health: \$HEALTH"
  echo "Stop anytime with: stophisaby"
else
  echo "Failed to start. Check log:"
  cat "\$LOG_FILE" 2>/dev/null || true
  exit 1
fi
EOF
chmod +x "$BIN_DIR/starthisaby"

cat <<EOF > "$BIN_DIR/stophisaby"
#!/usr/bin/env bash
PID_FILE="$PID_FILE"

STOPPED=0
if [ -f "\$PID_FILE" ]; then
  PID="\$(cat "\$PID_FILE" 2>/dev/null || true)"
  if [ -n "\$PID" ] && kill -0 "\$PID" 2>/dev/null; then
    kill "\$PID" 2>/dev/null || true
    STOPPED=1
  fi
  rm -f "\$PID_FILE"
fi

if command -v pkill >/dev/null 2>&1; then
  pkill -f "hisaby_ai/server.py" >/dev/null 2>&1 && STOPPED=1 || true
fi

if command -v termux-wake-unlock >/dev/null 2>&1; then
  termux-wake-unlock >/dev/null 2>&1 || true
fi

if [ "\$STOPPED" -eq 1 ]; then
  echo "Hisaby AI STOPPED."
else
  echo "Hisaby AI is not running."
fi
EOF
chmod +x "$BIN_DIR/stophisaby"

cat <<EOF > "$BIN_DIR/hisabykey"
#!/usr/bin/env bash
set -euo pipefail
ENV_FILE="$ENV_FILE"
echo "Paste your NEW Gemini API key from https://aistudio.google.com/app/apikey"
echo "(it starts with AIza... | hidden while pasting, press Enter):"
if [ -r /dev/tty ]; then
  read -r -s -p "GEMINI_API_KEY: " INPUT_KEY < /dev/tty
  echo ""
else
  read -r -s INPUT_KEY
  echo ""
fi
INPUT_KEY="\$(python3 -c '
import re, sys
k = sys.stdin.read()
k = re.sub(r"[\s\u200b-\u200f\ufeff]", "", k).strip("\"\x27")
sys.stdout.write(k)
' <<< "\$INPUT_KEY")"
if [ -z "\$INPUT_KEY" ]; then
  echo "Error: Key cannot be empty."
  exit 1
fi
if [[ "\$INPUT_KEY" != AIza* ]]; then
  echo "Warning: Key does not start with 'AIza' (length: \${#INPUT_KEY})."
fi
printf 'GEMINI_API_KEY=%s\n' "\$INPUT_KEY" > "\$ENV_FILE"
chmod 600 "\$ENV_FILE"
echo "Saved new key (length: \${#INPUT_KEY}) to \$ENV_FILE."

echo "Testing key against Gemini API..."
CHECK_OUT="\$(GEMINI_API_KEY="\$INPUT_KEY" python3 - <<'PYCHECK'
import json, os, re, urllib.error, urllib.request
k = os.environ["GEMINI_API_KEY"]
req = urllib.request.Request(
    "https://generativelanguage.googleapis.com/v1beta/models?pageSize=1",
    headers={"x-goog-api-key": k, "User-Agent": "hisaby-termux/1.0"},
)
try:
    with urllib.request.urlopen(req, timeout=15) as r:
        print(f"KEY_OK (HTTP {r.status})")
except urllib.error.HTTPError as e:
    body = e.read().decode("utf-8", "replace")
    msg = body
    try:
        j = json.loads(body)
        if isinstance(j, dict) and isinstance(j.get("error"), dict):
            msg = str(j["error"].get("message", body))
    except Exception:
        pass
    msg = msg.replace(k, "[REDACTED]")
    msg = re.sub(r"AIza[0-9A-Za-z_\-]{10,}", "[REDACTED]", msg)
    msg = re.sub(r"[\r\n\t]+", " ", msg).strip()[:160]
    print(f"KEY_FAILED (HTTP {e.code}): {msg}")
except Exception as e:
    print(f"NETWORK_ERROR ({type(e).__name__}): check internet connection")
PYCHECK
)"
echo "\$CHECK_OUT"
"$BIN_DIR/stophisaby" >/dev/null 2>&1 || true
"$BIN_DIR/starthisaby"
EOF
chmod +x "$BIN_DIR/hisabykey"

echo ""
echo "Setup complete! Commands ready: starthisaby | stophisaby | hisabykey"
"$BIN_DIR/stophisaby" >/dev/null 2>&1 || true
"$BIN_DIR/starthisaby"
