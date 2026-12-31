import fs from 'node:fs';
import path from 'node:path';
import express from 'express';
import type { Request, Response } from 'express';
import { GoogleGenAI } from '@google/genai';

const PORT = Number(process.env.PORT || 3000);
const IS_PROD = process.env.NODE_ENV === 'production';
const RECEIPT_MODEL = 'gemini-helium';
const ALLOWED_MIME_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp']);
const MAX_BASE64_BYTES = 10 * 1024 * 1024; // ~7.5MB raw image

interface ReceiptItemRaw {
  name?: unknown;
  qty?: unknown;
  unitPrice?: unknown;
  lineTotal?: unknown;
}

interface ReceiptRaw {
  isReceipt?: unknown;
  storeName?: unknown;
  currency?: unknown;
  receiptDate?: unknown;
  items?: unknown;
  subtotal?: unknown;
  discount?: unknown;
  taxOrService?: unknown;
  grandTotal?: unknown;
  confidence?: unknown;
  notes?: unknown;
}

const RECEIPT_SYSTEM_INSTRUCTION = `You are an expert Iraqi & Kurdistan receipt, invoice, and cash-memo vision reader.
You read printed thermal cashier receipts, supermarket bills, pharmacy receipts, restaurant checks, and handwritten bills in Kurdish Sorani (کوردی سۆرانی), Arabic (عربي), English, or mixed languages.

Rules:
1. Extract every visible purchased line item with exact name, quantity (default 1 if not shown), unit price, and line total.
2. Convert Eastern Arabic/Persian/Kurdish digits (٠١٢٣٤٥٦٧٨٩ / ۰۱۲۳۴۵۶۷۸۹) to standard Western digits.
3. Understand Iraqi Dinar (IQD) formatting carefully: commas or dots in values like "25,000", "25.000", "1,250", "500" are usually THOUSAND separators in IQD (so 25,000 = 25000, NOT 25!). Never confuse IQD 25.000 with 25.
4. Detect currency carefully:
   - "IQD" if prices are in Iraqi Dinar (د.ع, دینار, دينار, IQD, ID) or typical IQD amounts (>= 250).
   - "USD" if clearly marked with $, USD, dollar, دۆلار, دولار.
   - "OTHER" otherwise.
5. Distinguish clearly between:
   - subtotal (كۆ / المجموع الفرعي)
   - discount (داشکاندن / خصم) — return as positive number
   - taxOrService (باج / خزمەتگوزاری / ضريبة / خدمة) — return as positive number
   - grandTotal (کۆی گشتی / الإجمالي / الصافي / المطلوب / Total Due / Grand Total) — the final amount the customer actually paid/owes.
   - Do NOT confuse "Cash Paid / المبلغ المدفوع" or "Change / الباقي / ماوە" with grandTotal!
6. Double-check the math: sum of item lineTotals minus discount plus taxOrService should match grandTotal. If a smudged digit is ambiguous, compare with the printed total and item arithmetic to read the true digit accurately.
7. Keep item names concise and in the original language shown on the receipt (do not invent items that are not visible).
8. If the image is NOT a receipt, bill, invoice, or price list, set isReceipt to false and leave items empty and grandTotal as 0.
9. Return strictly valid JSON matching the provided schema.`;

const RECEIPT_RESPONSE_SCHEMA = {
  type: 'object',
  properties: {
    isReceipt: {
      type: 'boolean',
      description: 'True if the image shows a receipt, invoice, bill, or shopping list with prices.',
    },
    storeName: {
      type: 'string',
      description: 'Shop, market, pharmacy, restaurant, or seller name from header. Empty if not visible.',
    },
    currency: {
      type: 'string',
      enum: ['IQD', 'USD', 'OTHER'],
      description: 'Detected currency of the receipt.',
    },
    receiptDate: {
      type: 'string',
      description: 'Receipt date if visible (YYYY-MM-DD or as printed). Empty if absent.',
    },
    items: {
      type: 'array',
      description: 'Every purchased line item visible on the receipt.',
      items: {
        type: 'object',
        properties: {
          name: { type: 'string', description: 'Concise item name as printed/written.' },
          qty: { type: 'number', description: 'Quantity purchased (default 1).' },
          unitPrice: { type: 'number', description: 'Price per unit (0 if not shown separately).' },
          lineTotal: { type: 'number', description: 'Total price for this line item.' },
        },
        required: ['name', 'qty', 'unitPrice', 'lineTotal'],
      },
    },
    subtotal: { type: 'number', description: 'Subtotal before discount/tax, or 0 if not listed.' },
    discount: { type: 'number', description: 'Discount amount as a positive number, or 0.' },
    taxOrService: { type: 'number', description: 'Tax/VAT/service/delivery fee as a positive number, or 0.' },
    grandTotal: { type: 'number', description: 'Final total amount payable (NOT cash tendered or change).' },
    confidence: {
      type: 'string',
      enum: ['high', 'medium', 'low'],
      description: 'Overall confidence in reading the receipt clearly.',
    },
    notes: {
      type: 'string',
      description: 'Short Kurdish Sorani note if anything is blurry, ambiguous, or needs double-checking. Empty if clear.',
    },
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

function toCleanNumber(value: unknown, fallback = 0): number {
  const num = Number(value);
  if (!Number.isFinite(num) || num < 0) return fallback;
  return Math.round(num * 100) / 100;
}

function getAiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || !apiKey.trim()) return null;
  return new GoogleGenAI({
    apiKey: apiKey.trim(),
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });
}

function extractApiStatus(err: unknown): number {
  if (err && typeof err === 'object') {
    const e = err as { status?: number; statusCode?: number; code?: number };
    const status = e.status || e.statusCode;
    if (typeof status === 'number' && status >= 400 && status < 600) return status;
  }
  const msg = String((err as Error)?.message || err || '');
  if (/API_KEY_INVALID|invalid api key/i.test(msg)) return 400;
  if (/PERMISSION_DENIED|403/i.test(msg)) return 403;
  if (/RESOURCE_EXHAUSTED|429|quota/i.test(msg)) return 429;
  if (/NOT_FOUND|404/i.test(msg)) return 404;
  return 500;
}

function toKurdishApiError(status: number): string {
  if (status === 400) return 'وێنەکە یان کلیلەکە پەسەند نەکرا — تکایە وێنەیەکی تر تاقیبکەرەوە.';
  if (status === 403) return 'ڕێگەپێدان بۆ خزمەتگوزاری AI نییە — تکایە کلیلەکە لە Settings > Secrets بپشکنە.';
  if (status === 429) return 'ژمارەی داواکارییەکانی AI گەیشتووەتە سنوور — کەمێک دواتر هەوڵبدەرەوە.';
  return 'خوێندنەوەی زیرەکی دەستکرد سەرکەوتوو نەبوو — تکایە دووبارە هەوڵبدەرەوە.';
}

async function callWithRetry<T>(fn: () => Promise<T>, maxAttempts = 2): Promise<T> {
  let lastErr: unknown;
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      return await fn();
    } catch (err) {
      lastErr = err;
      const status = extractApiStatus(err);
      const retryable = status === 429 || status >= 500;
      if (!retryable || attempt >= maxAttempts) throw err;
      await new Promise((resolve) => setTimeout(resolve, 750 * attempt));
    }
  }
  throw lastErr;
}

const app = express();
app.use(express.json({ limit: '12mb' }));

const ALLOWED_CORS_ORIGINS = new Set([
  'https://ayoubi.site',
  'https://www.ayoubi.site',
  'http://localhost:3000',
  'http://127.0.0.1:3000',
]);

app.use('/api/scan-receipt', (req: Request, res: Response, next) => {
  const origin = String(req.headers.origin || '');
  if (
    ALLOWED_CORS_ORIGINS.has(origin) ||
    origin.endsWith('.ayoubi.site') ||
    origin.endsWith('.run.app')
  ) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
    res.setHeader('Vary', 'Origin');
  }
  if (req.method === 'OPTIONS') {
    res.status(204).end();
    return;
  }
  next();
});

// Health check (never returns secrets)
app.get('/api/scan-receipt/health', (_req: Request, res: Response) => {
  res.json({
    ok: true,
    aiConfigured: Boolean(process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY.trim()),
  });
});

// Live Gold & Silver Futures Proxy (Yahoo Finance GC=F & SI=F, 20s cache, keyless fallback)
let metalsCache: { ts: number; data: { ok: boolean; gold: number; silver: number; source: string; updatedAt: string } } | null = null;
app.get('/api/hisaby/metals', async (_req: Request, res: Response) => {
  const now = Date.now();
  if (metalsCache && now - metalsCache.ts < 20_000) {
    res.json(metalsCache.data);
    return;
  }

  let gold = 0;
  let silver = 0;
  let source = '';

  // Primary: live spot XAU/XAG (exact match to reference gold market app & kilo prices)
  try {
    const [gResp, sResp] = await Promise.all([
      fetch('https://api.gold-api.com/price/XAU', { signal: AbortSignal.timeout(7000) }),
      fetch('https://api.gold-api.com/price/XAG', { signal: AbortSignal.timeout(7000) }),
    ]);
    if (gResp.ok && sResp.ok) {
      const gJson = (await gResp.json()) as { price?: number };
      const sJson = (await sResp.json()) as { price?: number };
      const gVal = Number(gJson?.price);
      const sVal = Number(sJson?.price);
      if (Number.isFinite(gVal) && gVal > 0) {
        gold = gVal;
        if (Number.isFinite(sVal) && sVal > 0) silver = sVal;
        source = 'gold-api-spot';
      }
    }
  } catch {
    // Fall through to Yahoo futures fallback
  }

  // Fallback: Yahoo Finance GC=F & SI=F futures
  if (!gold) {
    try {
      const yfHeaders = { 'User-Agent': 'Mozilla/5.0' };
      const [gResp, sResp] = await Promise.all([
        fetch('https://query1.finance.yahoo.com/v8/finance/chart/GC=F', { headers: yfHeaders, signal: AbortSignal.timeout(7000) }),
        fetch('https://query1.finance.yahoo.com/v8/finance/chart/SI=F', { headers: yfHeaders, signal: AbortSignal.timeout(7000) }),
      ]);
      if (gResp.ok && sResp.ok) {
        const gJson = (await gResp.json()) as { chart?: { result?: Array<{ meta?: { regularMarketPrice?: number } }> } };
        const sJson = (await sResp.json()) as { chart?: { result?: Array<{ meta?: { regularMarketPrice?: number } }> } };
        const gVal = Number(gJson?.chart?.result?.[0]?.meta?.regularMarketPrice);
        const sVal = Number(sJson?.chart?.result?.[0]?.meta?.regularMarketPrice);
        if (Number.isFinite(gVal) && gVal > 0) {
          gold = gVal;
          if (Number.isFinite(sVal) && sVal > 0) silver = sVal;
          source = 'yahoo-futures';
        }
      }
    } catch {
      // Handled below
    }
  }

  if (!gold) {
    if (metalsCache) {
      res.json(metalsCache.data);
      return;
    }
    res.status(502).json({ ok: false, error: 'metals_fetch_failed' });
    return;
  }

  const payload = { ok: true, gold, silver, source, updatedAt: new Date().toISOString() };
  metalsCache = { ts: now, data: payload };
  res.json(payload);
});

// AI Vision Receipt Scanner Endpoint (server-side Gemini API)
app.post('/api/scan-receipt', async (req: Request, res: Response) => {
  const ai = getAiClient();
  if (!ai) {
    res.status(503).json({
      ok: false,
      error: 'کلیلی خزمەتگوزاری AI لە سێرڤەر ڕێکنەخراوە — تکایە لە Settings > Secrets بیپشکنە.',
      code: 'AI_KEY_MISSING',
    });
    return;
  }

  const body = (req.body || {}) as { imageBase64?: unknown; mimeType?: unknown };
  const rawBase64 = typeof body.imageBase64 === 'string' ? body.imageBase64.trim() : '';
  const mimeType = typeof body.mimeType === 'string' ? body.mimeType.trim().toLowerCase() : 'image/jpeg';

  if (!ALLOWED_MIME_TYPES.has(mimeType)) {
    res.status(400).json({
      ok: false,
      error: 'جۆری وێنە پشتگیری ناکرێت (تەنها JPG, PNG, WebP).',
      code: 'INVALID_MIME',
    });
    return;
  }

  const base64Clean = rawBase64.replace(/^data:image\/[a-zA-Z0-9+.-]+;base64,/, '');
  if (!base64Clean || base64Clean.length < 100 || base64Clean.length > MAX_BASE64_BYTES) {
    res.status(400).json({
      ok: false,
      error: 'قەبارەی وێنەکە گونجاو نییە — تکایە وێنەیەکی تر بگرە.',
      code: 'INVALID_IMAGE',
    });
    return;
  }

  try {
    const interaction = await callWithRetry(() =>
      ai.interactions.create({
        model: RECEIPT_MODEL,
        system_instruction: RECEIPT_SYSTEM_INSTRUCTION,
        input: [
          {
            type: 'image',
            mime_type: mimeType,
            data: base64Clean,
          },
          {
            type: 'text',
            text: 'Read this receipt image carefully. Extract storeName, currency (IQD/USD/OTHER), receiptDate, every item (name, qty, unitPrice, lineTotal), subtotal, discount, taxOrService, grandTotal, confidence, and notes. Return JSON matching the schema.',
          },
        ],
        generation_config: {
          thinking_level: 'medium',
        },
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: RECEIPT_RESPONSE_SCHEMA,
        },
        store: false,
      })
    );

    const outputText = (interaction.output_text || '').trim();
    if (!outputText) {
      res.status(502).json({
        ok: false,
        error: 'وەڵامێکی بەتاڵ لە AI گەڕایەوە — تکایە وێنەیەکی ڕوونتر بگرە.',
        code: 'EMPTY_RESPONSE',
      });
      return;
    }

    const cleanedJson = outputText
      .replace(/^```json\s*/i, '')
      .replace(/^```\s*/i, '')
      .replace(/\s*```$/, '')
      .trim();

    let parsed: ReceiptRaw;
    try {
      parsed = JSON.parse(cleanedJson) as ReceiptRaw;
    } catch {
      res.status(502).json({
        ok: false,
        error: 'AI نەیتوانی داتاکانی وەسڵەکە بە ڕێکی بخوێنێتەوە — تکایە دووبارە وێنەکە بگرە.',
        code: 'INVALID_JSON',
      });
      return;
    }

    const rawItems = Array.isArray(parsed.items) ? (parsed.items as ReceiptItemRaw[]) : [];
    const items = rawItems
      .map((it) => {
        const name = typeof it.name === 'string' ? it.name.trim().slice(0, 120) : '';
        const qtyRaw = toCleanNumber(it.qty, 1);
        const qty = qtyRaw > 0 ? qtyRaw : 1;
        const unitPrice = toCleanNumber(it.unitPrice, 0);
        let lineTotal = toCleanNumber(it.lineTotal, 0);
        if (lineTotal === 0 && unitPrice > 0) {
          lineTotal = Math.round(qty * unitPrice * 100) / 100;
        }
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
    const mathMatches = items.length === 0 || printedGrandTotal === 0 || diff <= tolerance;

    const confidence =
      parsed.confidence === 'high' || parsed.confidence === 'medium' || parsed.confidence === 'low'
        ? parsed.confidence
        : 'medium';

    res.json({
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
        confidence,
        notes: typeof parsed.notes === 'string' ? parsed.notes.trim().slice(0, 240) : '',
      },
      mathCheck: {
        itemsSum,
        discount,
        taxOrService,
        expectedTotal,
        printedTotal: printedGrandTotal,
        diff,
        matches: mathMatches,
      },
    });
  } catch (err) {
    const status = extractApiStatus(err);
    console.error('[scan-receipt] Gemini API error:', status, (err as Error)?.message || err);
    res.status(status).json({
      ok: false,
      error: toKurdishApiError(status),
      code: 'GEMINI_ERROR',
    });
  }
});

async function startServer() {
  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true, hmr: false },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');

    // Clean redirect for trailing slashes on sub-apps
    for (const sub of ['hisaby', 'items', 'drugs', 'cashier', 'social', 'trading', 'news', 'slfa']) {
      app.get(`/${sub}`, (req: Request, res: Response) => {
        const qs = req.url.includes('?') ? req.url.slice(req.url.indexOf('?')) : '';
        res.redirect(302, `/${sub}/${qs}`);
      });
    }

    app.use(
      express.static(distDir, {
        index: 'index.html',
        setHeaders(res, filePath) {
          if (/\.(js|css)$/i.test(filePath) || filePath.endsWith('sw.js')) {
            res.setHeader('Cache-Control', 'no-cache');
          }
        },
      })
    );

    // SPA fallback for root app
    app.use((req: Request, res: Response) => {
      if (req.path.startsWith('/api/')) {
        res.status(404).json({ ok: false, error: 'Not found' });
        return;
      }
      const fallback = path.join(distDir, 'index.html');
      if (fs.existsSync(fallback)) {
        res.sendFile(fallback);
      } else {
        res.status(404).send('Build output not found. Run npm run build first.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT} (${IS_PROD ? 'prod' : 'dev'})`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
