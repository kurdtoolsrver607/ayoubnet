/**
 * Cloudflare Worker — AI Vision Receipt Scanner Proxy for ayoubi.site/hisaby/
 *
 * Security:
 *  - GEMINI_API_KEY lives strictly as an encrypted Cloudflare Worker Secret (NEVER in git or browser).
 *  - Verifies Firebase Auth RS256 ID Token for project `hisabat-5b935` so only signed-in users can scan.
 *  - Strict CORS restricted to https://ayoubi.site (and local/preview dev origins).
 *
 * Deploy (1 minute):
 *   cd cloudflare-worker
 *   npx wrangler deploy --config wrangler-hisaby-ai.toml
 *   npx wrangler secret put GEMINI_API_KEY --config wrangler-hisaby-ai.toml
 *
 * Then paste your deployed worker URL (e.g. https://hisaby-receipt-ai.<you>.workers.dev/api/scan-receipt)
 * into `AI_RECEIPT_WORKER_URL` near the top of `hisaby/hisaby.js`, rebuild, and push to GitHub.
 */

const JWKS_URL =
  'https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com';
const RECEIPT_MODEL = 'gemini-helium';
const ALLOWED_MIME_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp']);
const MAX_BASE64_BYTES = 10 * 1024 * 1024;
const ALLOWED_ORIGINS = new Set([
  'https://ayoubi.site',
  'https://www.ayoubi.site',
  'http://localhost:3000',
  'http://127.0.0.1:3000',
]);

let cachedJwks = null;
let cachedJwksAt = 0;

const RECEIPT_SYSTEM_INSTRUCTION = `You are an expert Iraqi & Kurdistan receipt, invoice, and cash-memo vision reader.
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
9. Return strictly valid JSON matching the provided schema.`;

const RECEIPT_RESPONSE_SCHEMA = {
  type: 'object',
  properties: {
    isReceipt: { type: 'boolean' },
    storeName: { type: 'string' },
    currency: { type: 'string', enum: ['IQD', 'USD', 'OTHER'] },
    receiptDate: { type: 'string' },
    items: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          name: { type: 'string' },
          qty: { type: 'number' },
          unitPrice: { type: 'number' },
          lineTotal: { type: 'number' },
        },
        required: ['name', 'qty', 'unitPrice', 'lineTotal'],
      },
    },
    subtotal: { type: 'number' },
    discount: { type: 'number' },
    taxOrService: { type: 'number' },
    grandTotal: { type: 'number' },
    confidence: { type: 'string', enum: ['high', 'medium', 'low'] },
    notes: { type: 'string' },
  },
  required: [
    'isReceipt',
    'storeName',
    'currency',
    'receiptDate',
    'items',
    'subtotal',
    'discount',
    'taxOrService',
    'grandTotal',
    'confidence',
    'notes',
  ],
};

function base64UrlToBytes(input) {
  const pad = '='.repeat((4 - (input.length % 4)) % 4);
  const b64 = (input + pad).replace(/-/g, '+').replace(/_/g, '/');
  const raw = atob(b64);
  const out = new Uint8Array(raw.length);
  for (let i = 0; i < raw.length; i++) out[i] = raw.charCodeAt(i);
  return out;
}

async function getGoogleJwks() {
  if (cachedJwks && Date.now() - cachedJwksAt < 60 * 60 * 1000) return cachedJwks;
  const res = await fetch(JWKS_URL);
  if (!res.ok) throw new Error('JWKS fetch failed');
  const data = await res.json();
  cachedJwks = data.keys || [];
  cachedJwksAt = Date.now();
  return cachedJwks;
}

async function verifyFirebaseIdToken(token, projectId) {
  const parts = String(token || '').split('.');
  if (parts.length !== 3) return null;
  const [hB64, pB64, sB64] = parts;
  const header = JSON.parse(new TextDecoder().decode(base64UrlToBytes(hB64)));
  const payload = JSON.parse(new TextDecoder().decode(base64UrlToBytes(pB64)));
  const now = Math.floor(Date.now() / 1000);

  if (header.alg !== 'RS256' || !header.kid) return null;
  if (payload.aud !== projectId) return null;
  if (payload.iss !== `https://securetoken.google.com/${projectId}`) return null;
  if (!payload.sub || typeof payload.exp !== 'number' || payload.exp <= now) return null;
  if (typeof payload.iat !== 'number' || payload.iat > now + 300) return null;

  const keys = await getGoogleJwks();
  const jwk = keys.find((k) => k.kid === header.kid);
  if (!jwk) return null;

  const cryptoKey = await crypto.subtle.importKey(
    'jwk',
    jwk,
    { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' },
    false,
    ['verify']
  );
  const ok = await crypto.subtle.verify(
    'RSASSA-PKCS1-v1_5',
    cryptoKey,
    base64UrlToBytes(sB64),
    new TextEncoder().encode(`${hB64}.${pB64}`)
  );
  return ok ? payload : null;
}

function corsHeaders(request) {
  const origin = request.headers.get('Origin') || '';
  const allow =
    ALLOWED_ORIGINS.has(origin) || origin.endsWith('.ayoubi.site') || origin.endsWith('.run.app')
      ? origin
      : 'https://ayoubi.site';
  return {
    'Access-Control-Allow-Origin': allow,
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    Vary: 'Origin',
  };
}

function jsonResp(request, payload, status = 200) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      ...corsHeaders(request),
    },
  });
}

function toCleanNumber(value, fallback = 0) {
  const num = Number(value);
  if (!Number.isFinite(num) || num < 0) return fallback;
  return Math.round(num * 100) / 100;
}

function extractOutputText(apiJson) {
  if (typeof apiJson?.output_text === 'string' && apiJson.output_text.trim()) {
    return apiJson.output_text.trim();
  }
  const steps = Array.isArray(apiJson?.steps) ? apiJson.steps : [];
  for (let i = steps.length - 1; i >= 0; i--) {
    const s = steps[i];
    if (s?.type === 'model_output' && Array.isArray(s.content)) {
      const txt = s.content
        .filter((c) => c?.type === 'text' && typeof c.text === 'string')
        .map((c) => c.text)
        .join('');
      if (txt.trim()) return txt.trim();
    }
  }
  return '';
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: corsHeaders(request) });
    }

    if (url.pathname === '/api/scan-receipt/health' && request.method === 'GET') {
      return jsonResp(request, {
        ok: true,
        aiConfigured: Boolean(env.GEMINI_API_KEY && String(env.GEMINI_API_KEY).trim()),
      });
    }

    if (url.pathname !== '/api/scan-receipt' || request.method !== 'POST') {
      return jsonResp(request, { ok: false, error: 'Not found' }, 404);
    }

    if (!env.GEMINI_API_KEY || !String(env.GEMINI_API_KEY).trim()) {
      return jsonResp(
        request,
        { ok: false, error: 'کلیلی GEMINI_API_KEY لە Cloudflare Worker دانەنراوە.' },
        503
      );
    }

    const projectId = env.FIREBASE_PROJECT_ID || 'hisabat-5b935';
    const authHeader = request.headers.get('Authorization') || '';
    const idToken = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';
    const claims = await verifyFirebaseIdToken(idToken, projectId).catch(() => null);
    if (!claims) {
      return jsonResp(
        request,
        { ok: false, error: 'تکایە سەرەتا بچۆ ژوورەوە بۆ بەکارهێنانی AI Vision.' },
        401
      );
    }

    const body = await request.json().catch(() => null);
    const rawBase64 = typeof body?.imageBase64 === 'string' ? body.imageBase64.trim() : '';
    const mimeType =
      typeof body?.mimeType === 'string' ? body.mimeType.trim().toLowerCase() : 'image/jpeg';

    if (!ALLOWED_MIME_TYPES.has(mimeType)) {
      return jsonResp(request, { ok: false, error: 'جۆری وێنە پشتگیری ناکرێت.' }, 400);
    }

    const base64Clean = rawBase64.replace(/^data:image\/[a-zA-Z0-9+.-]+;base64,/, '');
    if (!base64Clean || base64Clean.length < 100 || base64Clean.length > MAX_BASE64_BYTES) {
      return jsonResp(request, { ok: false, error: 'قەبارەی وێنەکە گونجاو نییە.' }, 400);
    }

    const apiRes = await fetch('https://generativelanguage.googleapis.com/v1beta/interactions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': String(env.GEMINI_API_KEY).trim(),
      },
      body: JSON.stringify({
        model: RECEIPT_MODEL,
        system_instruction: RECEIPT_SYSTEM_INSTRUCTION,
        input: [
          { type: 'image', mime_type: mimeType, data: base64Clean },
          {
            type: 'text',
            text: 'Read this receipt image carefully. Extract storeName, currency (IQD/USD/OTHER), receiptDate, every item (name, qty, unitPrice, lineTotal), subtotal, discount, taxOrService, grandTotal, confidence, and notes. Return JSON matching the schema.',
          },
        ],
        generation_config: { thinking_level: 'medium' },
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: RECEIPT_RESPONSE_SCHEMA,
        },
        store: false,
      }),
    });

    if (!apiRes.ok) {
      const msg =
        apiRes.status === 429
          ? 'ژمارەی داواکارییەکانی AI گەیشتووەتە سنوور — کەمێک دواتر هەوڵبدەرەوە.'
          : 'خوێندنەوەی AI سەرکەوتوو نەبوو — تکایە دووبارە هەوڵبدەرەوە.';
      return jsonResp(request, { ok: false, error: msg }, apiRes.status);
    }

    const apiJson = await apiRes.json();
    const outText = extractOutputText(apiJson);
    if (!outText) {
      return jsonResp(request, { ok: false, error: 'وەڵامێکی بەتاڵ لە AI گەڕایەوە.' }, 502);
    }

    const cleaned = outText
      .replace(/^```json\s*/i, '')
      .replace(/^```\s*/i, '')
      .replace(/\s*```$/, '')
      .trim();

    let parsed;
    try {
      parsed = JSON.parse(cleaned);
    } catch {
      return jsonResp(request, { ok: false, error: 'AI نەیتوانی JSON بخوێنێتەوە.' }, 502);
    }

    const rawItems = Array.isArray(parsed.items) ? parsed.items : [];
    const items = rawItems
      .map((it) => {
        const name = typeof it?.name === 'string' ? it.name.trim().slice(0, 120) : '';
        const qtyRaw = toCleanNumber(it?.qty, 1);
        const qty = qtyRaw > 0 ? qtyRaw : 1;
        const unitPrice = toCleanNumber(it?.unitPrice, 0);
        let lineTotal = toCleanNumber(it?.lineTotal, 0);
        if (lineTotal === 0 && unitPrice > 0) lineTotal = Math.round(qty * unitPrice * 100) / 100;
        return { name, qty, unitPrice, lineTotal };
      })
      .filter((it) => it.name.length > 0 || it.lineTotal > 0);

    const discount = toCleanNumber(parsed.discount, 0);
    const taxOrService = toCleanNumber(parsed.taxOrService, 0);
    const subtotal = toCleanNumber(parsed.subtotal, 0);
    const printedGrandTotal = toCleanNumber(parsed.grandTotal, 0);
    const itemsSum = Math.round(items.reduce((sum, it) => sum + it.lineTotal, 0) * 100) / 100;
    const expectedTotal =
      items.length > 0
        ? Math.max(0, Math.round((itemsSum - discount + taxOrService) * 100) / 100)
        : printedGrandTotal;
    const finalGrandTotal = printedGrandTotal > 0 ? printedGrandTotal : expectedTotal;
    const diff =
      items.length > 0 && printedGrandTotal > 0
        ? Math.round(Math.abs(expectedTotal - printedGrandTotal) * 100) / 100
        : 0;
    const currency =
      parsed.currency === 'USD' || parsed.currency === 'IQD' || parsed.currency === 'OTHER'
        ? parsed.currency
        : 'IQD';
    const tolerance = currency === 'USD' ? 0.05 : 250;

    return jsonResp(request, {
      ok: true,
      engine: 'ai',
      receipt: {
        isReceipt: parsed.isReceipt !== false,
        storeName: typeof parsed.storeName === 'string' ? parsed.storeName.trim().slice(0, 80) : '',
        currency,
        receiptDate: typeof parsed.receiptDate === 'string' ? parsed.receiptDate.trim().slice(0, 40) : '',
        items,
        subtotal: subtotal > 0 ? subtotal : itemsSum,
        discount,
        taxOrService,
        grandTotal: finalGrandTotal,
        confidence:
          parsed.confidence === 'high' || parsed.confidence === 'medium' || parsed.confidence === 'low'
            ? parsed.confidence
            : 'medium',
        notes: typeof parsed.notes === 'string' ? parsed.notes.trim().slice(0, 240) : '',
      },
      mathCheck: {
        itemsSum,
        discount,
        taxOrService,
        expectedTotal,
        printedTotal: printedGrandTotal,
        diff,
        matches: items.length === 0 || printedGrandTotal === 0 || diff <= tolerance,
      },
    });
  },
};
