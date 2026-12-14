/**
 * KUCHAT Cloudflare Worker — Presigned R2 PUT Generator + Hard 9.90 GB Quota Guard
 * Zero external dependencies — uses native Web Crypto AWS SigV4.
 *
 * Required Wrangler Secrets (NEVER commit in code):
 *   wrangler secret put R2_ACCESS_KEY_ID
 *   wrangler secret put R2_SECRET_ACCESS_KEY
 *   wrangler secret put R2_API_TOKEN   (optional, used if querying Cloudflare R2 REST metrics)
 */

const HARD_LIMIT_BYTES = 9_900_000_000; // 9.90 GB stop-before-10GB billing lock
const LOCK_MESSAGE = 'سیستم وەستاوە لە چاکردندایە';

const ALLOWED_ORIGINS = new Set([
  'https://ayoubi.site',
  'https://www.ayoubi.site',
  'http://localhost:3000',
  'http://127.0.0.1:3000',
]);

function corsHeaders(request) {
  const origin = request.headers.get('Origin') || '';
  const allowOrigin =
    ALLOWED_ORIGINS.has(origin) ||
    origin.endsWith('.ayoubi.site') ||
    origin.endsWith('.run.app')
      ? origin
      : 'https://ayoubi.site';

  return {
    'Access-Control-Allow-Origin': allowOrigin,
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    'Vary': 'Origin',
  };
}

function jsonResponse(request, data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      ...corsHeaders(request),
    },
  });
}

function toHex(buffer) {
  return Array.from(new Uint8Array(buffer))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

async function sha256Hex(text) {
  const data = new TextEncoder().encode(text);
  const hash = await crypto.subtle.digest('SHA-256', data);
  return toHex(hash);
}

async function hmacSha256(keyBytes, message) {
  const key = await crypto.subtle.importKey(
    'raw',
    keyBytes,
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
  return new Uint8Array(await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(message)));
}

async function getSigV4SigningKey(secretKey, dateStamp, region = 'auto', service = 's3') {
  const kDate = await hmacSha256(new TextEncoder().encode('AWS4' + secretKey), dateStamp);
  const kRegion = await hmacSha256(kDate, region);
  const kService = await hmacSha256(kRegion, service);
  return hmacSha256(kService, 'aws4_request');
}

function formatAmzDate(date = new Date()) {
  const iso = date.toISOString().replace(/[:-]|\.\d{3}/g, '');
  return { amzDate: iso, dateStamp: iso.slice(0, 8) };
}

/**
 * Generates an AWS S3-compatible Presigned PUT URL for Cloudflare R2.
 */
async function createPresignedPutUrl({
  accountId,
  bucket,
  accessKeyId,
  secretAccessKey,
  objectKey,
  contentType,
  expiresSec = 300,
}) {
  const host = `${accountId}.r2.cloudflarestorage.com`;
  const { amzDate, dateStamp } = formatAmzDate();
  const credentialScope = `${dateStamp}/auto/s3/aws4_request`;
  const credential = `${accessKeyId}/${credentialScope}`;
  const encodedKey = objectKey
    .split('/')
    .map((seg) => encodeURIComponent(seg))
    .join('/');
  const canonicalUri = `/${bucket}/${encodedKey}`;

  const queryParams = new URLSearchParams({
    'X-Amz-Algorithm': 'AWS4-HMAC-SHA256',
    'X-Amz-Content-Sha256': 'UNSIGNED-PAYLOAD',
    'X-Amz-Credential': credential,
    'X-Amz-Date': amzDate,
    'X-Amz-Expires': String(expiresSec),
    'X-Amz-SignedHeaders': 'content-type;host',
  });
  queryParams.sort();
  const canonicalQuery = queryParams.toString().replace(/\+/g, '%20');
  const canonicalHeaders = `content-type:${contentType}\nhost:${host}\n`;
  const signedHeaders = 'content-type;host';

  const canonicalRequest = [
    'PUT',
    canonicalUri,
    canonicalQuery,
    canonicalHeaders,
    signedHeaders,
    'UNSIGNED-PAYLOAD',
  ].join('\n');

  const stringToSign = [
    'AWS4-HMAC-SHA256',
    amzDate,
    credentialScope,
    await sha256Hex(canonicalRequest),
  ].join('\n');

  const signingKey = await getSigV4SigningKey(secretAccessKey, dateStamp, 'auto', 's3');
  const signature = toHex(await hmacSha256(signingKey, stringToSign));

  return `https://${host}${canonicalUri}?${canonicalQuery}&X-Amz-Signature=${signature}`;
}

/**
 * Queries real bucket size directly using R2 binding (if configured) or S3 ListObjectsV2.
 */
async function computeBucketUsage(env) {
  // Fast native R2 binding path if bound in wrangler.toml as OFFNET_BUCKET
  if (env.OFFNET_BUCKET && typeof env.OFFNET_BUCKET.list === 'function') {
    let usedBytes = 0;
    let objectCount = 0;
    let cursor = undefined;
    do {
      const page = await env.OFFNET_BUCKET.list({ cursor, limit: 1000 });
      for (const obj of page.objects) {
        usedBytes += Number(obj.size) || 0;
        objectCount += 1;
      }
      cursor = page.truncated ? page.cursor : undefined;
    } while (cursor);
    return { usedBytes, objectCount };
  }

  // Fallback: Signed S3 ListObjectsV2 request
  const accountId = env.R2_ACCOUNT_ID;
  const bucket = env.R2_BUCKET || 'offnet';
  const accessKeyId = env.R2_ACCESS_KEY_ID;
  const secretAccessKey = env.R2_SECRET_ACCESS_KEY;
  if (!accountId || !accessKeyId || !secretAccessKey) {
    throw new Error('Missing R2 credentials in Worker environment');
  }

  let usedBytes = 0;
  let objectCount = 0;
  let continuationToken = '';
  const host = `${accountId}.r2.cloudflarestorage.com`;

  do {
    const { amzDate, dateStamp } = formatAmzDate();
    const credentialScope = `${dateStamp}/auto/s3/aws4_request`;
    const qp = new URLSearchParams({ 'list-type': '2', 'max-keys': '1000' });
    if (continuationToken) qp.set('continuation-token', continuationToken);
    qp.sort();
    const canonicalQuery = qp.toString().replace(/\+/g, '%20');
    const payloadHash = await sha256Hex('');
    const canonicalHeaders = `host:${host}\nx-amz-content-sha256:${payloadHash}\nx-amz-date:${amzDate}\n`;
    const signedHeaders = 'host;x-amz-content-sha256;x-amz-date';
    const canonicalReq = ['GET', `/${bucket}`, canonicalQuery, canonicalHeaders, signedHeaders, payloadHash].join('\n');
    const sts = ['AWS4-HMAC-SHA256', amzDate, credentialScope, await sha256Hex(canonicalReq)].join('\n');
    const sigKey = await getSigV4SigningKey(secretAccessKey, dateStamp, 'auto', 's3');
    const signature = toHex(await hmacSha256(sigKey, sts));

    const res = await fetch(`https://${host}/${bucket}?${canonicalQuery}`, {
      method: 'GET',
      headers: {
        'x-amz-date': amzDate,
        'x-amz-content-sha256': payloadHash,
        Authorization: `AWS4-HMAC-SHA256 Credential=${accessKeyId}/${credentialScope}, SignedHeaders=${signedHeaders}, Signature=${signature}`,
      },
    });
    if (!res.ok) break;
    const xml = await res.text();
    const sizeMatches = xml.matchAll(/<Size>(\d+)<\/Size>/g);
    for (const m of sizeMatches) {
      usedBytes += Number(m[1]) || 0;
      objectCount += 1;
    }
    const trunc = /<IsTruncated>true<\/IsTruncated>/.test(xml);
    const nextTokenMatch = xml.match(/<NextContinuationToken>([^<]+)<\/NextContinuationToken>/);
    continuationToken = trunc && nextTokenMatch ? nextTokenMatch[1] : '';
  } while (continuationToken);

  return { usedBytes, objectCount };
}

export default {
  async fetch(request, env) {
    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: corsHeaders(request) });
    }

    const url = new URL(request.url);

    try {
      if ((url.pathname === '/' || url.pathname === '/health') && request.method === 'GET') {
        return jsonResponse(request, {
          ok: true,
          service: 'r2-presign-worker',
          bucket: env.R2_BUCKET || 'offnet',
        });
      }

      if (url.pathname === '/quota' && request.method === 'GET') {
        const usage = await computeBucketUsage(env);
        const locked = usage.usedBytes >= HARD_LIMIT_BYTES;
        return jsonResponse(request, {
          ok: true,
          usedBytes: usage.usedBytes,
          limitBytes: HARD_LIMIT_BYTES,
          objectCount: usage.objectCount,
          locked,
          message: locked ? LOCK_MESSAGE : 'OK',
        });
      }

      if ((url.pathname === '/' || url.pathname === '/presign') && request.method === 'POST') {
        const body = await request.json().catch(() => ({}));
        const rawKey = String(body.key || '').trim();
        const filename = String(body.fileName || body.filename || 'media.bin').replace(/[^a-zA-Z0-9._-]/g, '_');
        const contentType = String(body.contentType || 'application/octet-stream');
        const expiresIn = Math.max(60, Math.min(3600, Number(body.expiresIn) || 300));
        const sizeBytes = Number(body.sizeBytes) || 0;
        const kind = String(body.kind || 'file').replace(/[^a-z]/g, '');
        const uid = String(body.uid || 'anon').replace(/[^a-zA-Z0-9_-]/g, '');

        if (sizeBytes < 0 || sizeBytes > 250 * 1024 * 1024) {
          return jsonResponse(request, { ok: false, error: 'INVALID_SIZE' }, 400);
        }

        // Strict pre-upload 9.90 GB enforcement
        const usage = await computeBucketUsage(env);
        if (usage.usedBytes >= HARD_LIMIT_BYTES || (sizeBytes > 0 && usage.usedBytes + sizeBytes > HARD_LIMIT_BYTES)) {
          return jsonResponse(
            request,
            {
              ok: false,
              error: 'STORAGE_QUOTA_LOCKED',
              message: LOCK_MESSAGE,
              usedBytes: usage.usedBytes,
              limitBytes: HARD_LIMIT_BYTES,
              locked: true,
            },
            503
          );
        }

        const sanitizedPath = rawKey
          ? rawKey
              .split('/')
              .map((seg) => seg.replace(/[^a-zA-Z0-9._-]/g, '_'))
              .filter(Boolean)
              .join('/')
          : `kuchat/${kind}/${uid}/${Date.now()}_${filename}`;
        const key = sanitizedPath || `kuchat/${kind}/${uid}/${Date.now()}_${filename}`;

        const uploadUrl = await createPresignedPutUrl({
          accountId: env.R2_ACCOUNT_ID,
          bucket: env.R2_BUCKET || 'offnet',
          accessKeyId: env.R2_ACCESS_KEY_ID,
          secretAccessKey: env.R2_SECRET_ACCESS_KEY,
          objectKey: key,
          contentType,
          expiresSec: expiresIn,
        });

        const publicBase = (env.R2_PUBLIC_BASE_URL || 'https://pub-319cba0e27394192bcc60d41e329d122.r2.dev').replace(
          /\/+$/,
          ''
        );
        return jsonResponse(request, {
          ok: true,
          key,
          contentType,
          uploadUrl,
          publicUrl: `${publicBase}/${key}`,
          expiresIn,
          usedBytes: usage.usedBytes,
          limitBytes: HARD_LIMIT_BYTES,
        });
      }

      if (url.pathname === '/confirm-upload' && request.method === 'POST') {
        const usage = await computeBucketUsage(env);
        const locked = usage.usedBytes >= HARD_LIMIT_BYTES;
        return jsonResponse(request, {
          ok: true,
          usedBytes: usage.usedBytes,
          limitBytes: HARD_LIMIT_BYTES,
          objectCount: usage.objectCount,
          locked,
          message: locked ? LOCK_MESSAGE : 'OK',
        });
      }

      return jsonResponse(request, { ok: false, error: 'NOT_FOUND' }, 404);
    } catch (err) {
      return jsonResponse(
        request,
        { ok: false, error: 'WORKER_ERROR', message: err instanceof Error ? err.message : String(err) },
        500
      );
    }
  },
};
