/**
 * Cloudflare Worker — Full-Security Masked Reverse Proxy for Ayoubi Drugs (/drugs/)
 *
 * Required Worker Secrets (NEVER commit values to git):
 *   wrangler secret put UPSTREAM_ORIGIN     (e.g., your HTTPS Cloudflare Tunnel hostname)
 *   wrangler secret put SESSION_SIGNING_KEY (random 32+ byte hex string)
 *
 * Optional Worker Vars:
 *   FIREBASE_PROJECT_ID = "myapp-59c7a"
 *   FIREBASE_DB_URL     = "https://myapp-59c7a-default-rtdb.firebaseio.com"
 *   ALLOWED_ORIGIN      = "https://ayoubi.site"
 *   ROOT_ADMIN_EMAIL    = "tafteshok@gmail.com"
 *
 * Behavior:
 *  - Client sends POST /__gw/session with Authorization: Bearer <Firebase ID Token>
 *  - Worker verifies Firebase RS256 JWT signature, expiry, issuer, and audience
 *  - Worker checks RTDB drugs/staff_by_uid/<uid> (active === true + canLaunchWorkspace === true)
 *    and drugs/vault/systemLocked !== true (using the caller's own ID token)
 *  - Issues an HMAC-signed HttpOnly; Secure; SameSite=None; Partitioned session cookie
 *  - Proxies all subsequent requests to env.UPSTREAM_ORIGIN, stripping revealing headers
 *    and rewriting upstream redirects so the real server address never leaks to the browser.
 */

const JWKS_URL =
  'https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com';
const COOKIE_NAME = '__drugs_gw';
const SESSION_TTL_SEC = 60 * 60 * 4; // 4 hours max before silent re-verification

let cachedJwks = null;
let cachedJwksAt = 0;

function base64UrlToBytes(input) {
  const pad = '='.repeat((4 - (input.length % 4)) % 4);
  const b64 = (input + pad).replace(/-/g, '+').replace(/_/g, '/');
  const raw = atob(b64);
  const out = new Uint8Array(raw.length);
  for (let i = 0; i < raw.length; i++) out[i] = raw.charCodeAt(i);
  return out;
}

function bytesToBase64Url(bytes) {
  let s = '';
  for (let i = 0; i < bytes.length; i++) s += String.fromCharCode(bytes[i]);
  return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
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

async function signSession(payloadObj, secret) {
  const data = bytesToBase64Url(new TextEncoder().encode(JSON.stringify(payloadObj)));
  const key = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
  const sig = new Uint8Array(await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(data)));
  return `${data}.${bytesToBase64Url(sig)}`;
}

async function verifySession(cookieVal, secret) {
  if (!cookieVal || !secret) return null;
  const parts = cookieVal.split('.');
  if (parts.length !== 2) return null;
  const [data, sig] = parts;
  const key = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['verify']
  );
  const valid = await crypto.subtle.verify(
    'HMAC',
    key,
    base64UrlToBytes(sig),
    new TextEncoder().encode(data)
  );
  if (!valid) return null;
  const obj = JSON.parse(new TextDecoder().decode(base64UrlToBytes(data)));
  if (!obj || typeof obj.exp !== 'number' || obj.exp <= Math.floor(Date.now() / 1000)) return null;
  return obj;
}

function getCookie(request, name) {
  const raw = request.headers.get('Cookie') || '';
  for (const part of raw.split(';')) {
    const [k, ...rest] = part.trim().split('=');
    if (k === name) return rest.join('=');
  }
  return '';
}

function corsHeaders(request, env) {
  const allowed = (env.ALLOWED_ORIGIN || 'https://ayoubi.site').replace(/\/+$/, '');
  const origin = (request.headers.get('Origin') || '').replace(/\/+$/, '');
  if (origin !== allowed) return {};
  return {
    'Access-Control-Allow-Origin': allowed,
    'Access-Control-Allow-Credentials': 'true',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Authorization, Content-Type',
    Vary: 'Origin',
  };
}

async function checkAccessInRtdb(uid, email, idToken, env) {
  const rootEmail = (env.ROOT_ADMIN_EMAIL || 'tafteshok@gmail.com').toLowerCase();
  if (String(email || '').toLowerCase() === rootEmail) {
    return { allowed: true, role: 'root_admin' };
  }
  const dbBase = (env.FIREBASE_DB_URL || 'https://myapp-59c7a-default-rtdb.firebaseio.com').replace(/\/+$/, '');
  const [staffRes, lockRes] = await Promise.all([
    fetch(`${dbBase}/drugs/staff_by_uid/${encodeURIComponent(uid)}.json?auth=${encodeURIComponent(idToken)}`),
    fetch(`${dbBase}/drugs/vault/systemLocked.json?auth=${encodeURIComponent(idToken)}`),
  ]);
  if (!staffRes.ok) return { allowed: false };
  const staff = await staffRes.json();
  const locked = lockRes.ok ? await lockRes.json() : false;
  if (locked === true) return { allowed: false, reason: 'locked' };
  if (!staff || staff.active !== true) return { allowed: false, reason: 'blocked' };
  if (staff.permissions?.canLaunchWorkspace !== true) return { allowed: false, reason: 'forbidden' };
  return { allowed: true, role: staff.role || 'cashier' };
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const cors = corsHeaders(request, env);

    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: cors });
    }

    if (!env.UPSTREAM_ORIGIN || !env.SESSION_SIGNING_KEY) {
      return new Response('Gateway secrets not configured', { status: 500, headers: cors });
    }

    const projectId = env.FIREBASE_PROJECT_ID || 'myapp-59c7a';
    const allowedOrigin = (env.ALLOWED_ORIGIN || 'https://ayoubi.site').replace(/\/+$/, '');

    // Step 1: Exchange verified Firebase ID token for short-lived HttpOnly gateway cookie
    if (url.pathname === '/__gw/session' && request.method === 'POST') {
      const authHeader = request.headers.get('Authorization') || '';
      const idToken = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';
      const claims = await verifyFirebaseIdToken(idToken, projectId).catch(() => null);
      if (!claims) {
        return new Response(JSON.stringify({ ok: false, error: 'unauthorized' }), {
          status: 401,
          headers: { ...cors, 'Content-Type': 'application/json' },
        });
      }

      const access = await checkAccessInRtdb(claims.sub, claims.email, idToken, env);
      if (!access.allowed) {
        return new Response(JSON.stringify({ ok: false, error: access.reason || 'forbidden' }), {
          status: 403,
          headers: { ...cors, 'Content-Type': 'application/json' },
        });
      }

      const cookieToken = await signSession(
        {
          uid: claims.sub,
          role: access.role,
          exp: Math.floor(Date.now() / 1000) + SESSION_TTL_SEC,
        },
        env.SESSION_SIGNING_KEY
      );

      return new Response(JSON.stringify({ ok: true }), {
        status: 200,
        headers: {
          ...cors,
          'Content-Type': 'application/json',
          'Set-Cookie': `${COOKIE_NAME}=${cookieToken}; HttpOnly; Secure; SameSite=None; Partitioned; Path=/; Max-Age=${SESSION_TTL_SEC}`,
          'Cache-Control': 'no-store',
        },
      });
    }

    // Step 2: Logout clears gateway cookie
    if (url.pathname === '/__gw/logout' && request.method === 'POST') {
      return new Response(JSON.stringify({ ok: true }), {
        status: 200,
        headers: {
          ...cors,
          'Content-Type': 'application/json',
          'Set-Cookie': `${COOKIE_NAME}=; HttpOnly; Secure; SameSite=None; Partitioned; Path=/; Max-Age=0`,
        },
      });
    }

    // Step 3: Verify gateway session cookie before forwarding anything to upstream
    const session = await verifySession(getCookie(request, COOKIE_NAME), env.SESSION_SIGNING_KEY).catch(() => null);
    if (!session) {
      return new Response('Access denied. Please sign in through the portal.', {
        status: 401,
        headers: {
          'Content-Type': 'text/plain; charset=utf-8',
          'X-Robots-Tag': 'noindex, nofollow',
          'Cache-Control': 'no-store',
        },
      });
    }

    // Forward to hidden UPSTREAM_ORIGIN
    const upstreamBase = env.UPSTREAM_ORIGIN.replace(/\/+$/, '');
    const targetUrl = `${upstreamBase}${url.pathname}${url.search}`;
    const fwdHeaders = new Headers(request.headers);
    fwdHeaders.delete('Cookie');
    fwdHeaders.delete('Host');
    fwdHeaders.set('X-Gateway-User', session.uid);
    fwdHeaders.set('X-Gateway-Role', session.role);

    const upstreamRes = await fetch(targetUrl, {
      method: request.method,
      headers: fwdHeaders,
      body: request.method === 'GET' || request.method === 'HEAD' ? undefined : request.body,
      redirect: 'manual',
    });

    const outHeaders = new Headers(upstreamRes.headers);
    // Strip revealing server headers so upstream identity never leaks
    outHeaders.delete('Server');
    outHeaders.delete('X-Powered-By');
    outHeaders.delete('X-Frame-Options');

    // Rewrite redirects pointing to upstream back through this Worker
    const loc = outHeaders.get('Location');
    if (loc && loc.startsWith(upstreamBase)) {
      outHeaders.set('Location', loc.replace(upstreamBase, url.origin));
    }

    outHeaders.set('X-Robots-Tag', 'noindex, nofollow, noarchive');
    outHeaders.set('Referrer-Policy', 'no-referrer');
    outHeaders.set('Content-Security-Policy', `frame-ancestors 'self' ${allowedOrigin};`);
    outHeaders.set('Cache-Control', 'no-store');

    return new Response(upstreamRes.body, {
      status: upstreamRes.status,
      statusText: upstreamRes.statusText,
      headers: outHeaders,
    });
  },
};
