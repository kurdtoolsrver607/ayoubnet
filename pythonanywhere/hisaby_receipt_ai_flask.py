"""
Hisaby Receipt AI Vision Backend for PythonAnywhere (Flask)
===========================================================
Works with https://ayoubi.site/hisaby/ (exact same JSON contract as server.ts
and cloudflare-worker/hisaby-receipt-ai-worker.js).

IMPORTANT:
  - PythonAnywhere PAID accounts ($5/mo Hacker+) have unrestricted outbound HTTPS
    so this works immediately.
  - PythonAnywhere FREE accounts restrict outbound HTTPS to an allowlist that
    blocks `generativelanguage.googleapis.com` by default (use our free
    `cloudflare-worker/hisaby-receipt-ai-worker.js` if on a free account).

Setup on PythonAnywhere (2 minutes):
  1. Open Dashboard -> Files -> mysite/flask_app.py and replace its content
     with this file (or import `app` from your WSGI file).
  2. In PythonAnywhere Bash console, make sure packages exist:
       pip install --user flask requests cryptography
  3. Open Dashboard -> Web -> click the link to your WSGI configuration file
     and add this line near the top (before importing flask_app):
       import os
       os.environ["GEMINI_API_KEY"] = "YOUR_GEMINI_API_KEY_HERE"
     (Never commit your real API key to GitHub!)
  4. Click the green "Reload" button on the Web tab.
  5. Test in browser:
       https://YOUR_USERNAME.pythonanywhere.com/api/scan-receipt/health
     It should return: {"aiConfigured": true, "ok": true}
  6. Paste your URL into `AI_RECEIPT_WORKER_URL` in `hisaby/hisaby.js`:
       const AI_RECEIPT_WORKER_URL = 'https://YOUR_USERNAME.pythonanywhere.com/api/scan-receipt';
     Then push to GitHub and hard-refresh ayoubi.site/hisaby/.
"""

import base64
import json
import os
import re
import time
import requests
from flask import Flask, jsonify, make_response, request

try:
    from cryptography import x509
    from cryptography.hazmat.primitives import hashes
    from cryptography.hazmat.primitives.asymmetric import padding
    HAS_CRYPTO = True
except Exception:
    HAS_CRYPTO = False

app = Flask(__name__)

FIREBASE_PROJECT_ID = os.environ.get("FIREBASE_PROJECT_ID", "hisabat-5b935").strip()
CERTS_URL = "https://www.googleapis.com/robot/v1/metadata/x509/securetoken@system.gserviceaccount.com"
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

_certs_cache = {"certs": {}, "expires_at": 0.0}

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


def _resolve_cors_origin() -> str:
    origin = (request.headers.get("Origin") or "").strip()
    if (
        origin in ALLOWED_ORIGINS
        or origin.endswith(".ayoubi.site")
        or origin.endswith(".run.app")
    ):
        return origin
    return "https://ayoubi.site"


def _add_cors(resp):
    resp.headers["Access-Control-Allow-Origin"] = _resolve_cors_origin()
    resp.headers["Access-Control-Allow-Methods"] = "GET, POST, OPTIONS"
    resp.headers["Access-Control-Allow-Headers"] = "Content-Type, Authorization"
    resp.headers["Vary"] = "Origin"
    return resp


def _json(payload, status=200):
    return _add_cors(make_response(jsonify(payload), status))


def _b64url_decode(data: str) -> bytes:
    pad = "=" * ((4 - len(data) % 4) % 4)
    return base64.urlsafe_b64decode(data + pad)


def _get_google_certs() -> dict:
    now = time.time()
    if _certs_cache["certs"] and now < _certs_cache["expires_at"]:
        return _certs_cache["certs"]
    r = requests.get(CERTS_URL, timeout=10)
    r.raise_for_status()
    certs = r.json()
    _certs_cache["certs"] = certs
    _certs_cache["expires_at"] = now + 3600
    return certs


def _verify_firebase_id_token(token: str):
    if not token:
        return None
    parts = token.split(".")
    if len(parts) != 3:
        return None
    h_b64, p_b64, s_b64 = parts
    try:
        header = json.loads(_b64url_decode(h_b64).decode("utf-8"))
        payload = json.loads(_b64url_decode(p_b64).decode("utf-8"))
    except Exception:
        return None

    now = int(time.time())
    if header.get("alg") != "RS256" or not header.get("kid"):
        return None
    if payload.get("aud") != FIREBASE_PROJECT_ID:
        return None
    if payload.get("iss") != f"https://securetoken.google.com/{FIREBASE_PROJECT_ID}":
        return None
    if not payload.get("sub") or int(payload.get("exp", 0)) <= now:
        return None
    if int(payload.get("iat", now + 999)) > now + 300:
        return None

    if not HAS_CRYPTO:
        return None

    try:
        certs = _get_google_certs()
        pem = certs.get(header["kid"])
        if not pem:
            return None
        cert = x509.load_pem_x509_certificate(pem.encode("utf-8"))
        pub_key = cert.public_key()
        pub_key.verify(
            _b64url_decode(s_b64),
            f"{h_b64}.{p_b64}".encode("ascii"),
            padding.PKCS1v15(),
            hashes.SHA256(),
        )
        return payload
    except Exception:
        return None


def _clean_num(val, fallback=0.0) -> float:
    try:
        num = float(val)
        if num < 0 or num != num:
            return fallback
        return round(num, 2)
    except Exception:
        return fallback


def _extract_output_text(api_json: dict) -> str:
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


@app.route("/api/scan-receipt", methods=["OPTIONS"])
@app.route("/api/scan-receipt/health", methods=["OPTIONS"])
def preflight():
    return _add_cors(make_response("", 204))


@app.route("/api/scan-receipt/health", methods=["GET"])
def health():
    api_key = os.environ.get("GEMINI_API_KEY", "").strip()
    return _json(
        {
            "ok": True,
            "provider": "pythonanywhere",
            "aiConfigured": bool(api_key),
            "cryptoReady": HAS_CRYPTO,
        }
    )


@app.route("/api/scan-receipt", methods=["POST"])
def scan_receipt():
    api_key = os.environ.get("GEMINI_API_KEY", "").strip()
    if not api_key:
        return _json(
            {"ok": False, "error": "کلیلی GEMINI_API_KEY لە PythonAnywhere دانەنراوە."},
            503,
        )

    if not HAS_CRYPTO:
        return _json(
            {"ok": False, "error": "پاکێجی cryptography لە PythonAnywhere دابمەزرێنە."},
            500,
        )

    auth_header = request.headers.get("Authorization", "")
    id_token = auth_header[7:].strip() if auth_header.startswith("Bearer ") else ""
    claims = _verify_firebase_id_token(id_token)
    if not claims:
        return _json(
            {"ok": False, "error": "تکایە سەرەتا بچۆ ژوورەوە بۆ بەکارهێنانی AI Vision."},
            401,
        )

    body = request.get_json(silent=True) or {}
    raw_b64 = body.get("imageBase64", "")
    mime_type = str(body.get("mimeType", "image/jpeg")).strip().lower()

    if not isinstance(raw_b64, str) or mime_type not in ALLOWED_MIME_TYPES:
        return _json({"ok": False, "error": "جۆری وێنە پشتگیری ناکرێت."}, 400)

    clean_b64 = re.sub(r"^data:image/[a-zA-Z0-9+.-]+;base64,", "", raw_b64.strip())
    if len(clean_b64) < 100 or len(clean_b64) > MAX_BASE64_BYTES:
        return _json({"ok": False, "error": "قەبارەی وێنەکە گونجاو نییە."}, 400)

    payload = {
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

    try:
        api_res = requests.post(
            GEMINI_ENDPOINT,
            headers={
                "Content-Type": "application/json",
                "x-goog-api-key": api_key,
            },
            json=payload,
            timeout=30,
        )
    except requests.exceptions.RequestException as exc:
        err_text = str(exc)
        if "ProxyError" in err_text or "403" in err_text or "Tunnel" in err_text:
            return _json(
                {
                    "ok": False,
                    "error": (
                        "پلانی بەخۆڕایی PythonAnywhere ڕێگە بە Gemini API نادات. "
                        "پلانەکەت بەرزبکەرەوە یان Cloudflare Worker بەکاربهێنە."
                    ),
                },
                502,
            )
        return _json(
            {"ok": False, "error": "کێشە لە پەیوەندی لەگەڵ سێرڤەری Gemini."},
            502,
        )

    if not api_res.ok:
        msg = (
            "ژمارەی داواکارییەکانی AI گەیشتووەتە سنوور — کەمێک دواتر هەوڵبدەرەوە."
            if api_res.status_code == 429
            else "خوێندنەوەی AI سەرکەوتوو نەبوو — تکایە دووبارە هەوڵبدەرەوە."
        )
        return _json({"ok": False, "error": msg}, api_res.status_code)

    out_text = _extract_output_text(api_res.json())
    if not out_text:
        return _json({"ok": False, "error": "وەڵامێکی بەتاڵ لە AI گەڕایەوە."}, 502)

    cleaned = re.sub(r"^```(?:json)?\s*|\s*```$", "", out_text, flags=re.I).strip()
    try:
        parsed = json.loads(cleaned)
    except Exception:
        return _json({"ok": False, "error": "AI نەیتوانی JSON بخوێنێتەوە."}, 502)

    items = []
    for it in parsed.get("items") or []:
        if not isinstance(it, dict):
            continue
        name = str(it.get("name", "")).strip()[:120]
        qty = _clean_num(it.get("qty"), 1.0)
        if qty <= 0:
            qty = 1.0
        unit_price = _clean_num(it.get("unitPrice"), 0.0)
        line_total = _clean_num(it.get("lineTotal"), 0.0)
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

    discount = _clean_num(parsed.get("discount"), 0.0)
    tax_or_service = _clean_num(parsed.get("taxOrService"), 0.0)
    subtotal = _clean_num(parsed.get("subtotal"), 0.0)
    printed_total = _clean_num(parsed.get("grandTotal"), 0.0)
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

    return _json(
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
        }
    )


if __name__ == "__main__":
    app.run(debug=False)
