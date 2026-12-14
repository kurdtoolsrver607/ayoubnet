# KUCHAT (`ayoubi.site/social`) — Deployment & Testing Checklist

## 1. Security Reminder (Keep R2 Keys Strictly in Worker Secrets)
> **Critical Security Note:** Never place `R2_ACCESS_KEY_ID`, `R2_SECRET_ACCESS_KEY`, or `R2_API_TOKEN` inside frontend JavaScript or Git repositories. Because keys were shared in chat earlier, rotate them inside the Cloudflare R2 Dashboard and store the active keys exclusively inside **Cloudflare Worker -> Settings -> Variables and Secrets** (as Encrypted Secrets).

Wired public endpoints (safe for browser runtime):
- **R2 Presign Worker URL:** `https://offnet-r2-presign.kooora-taqana.workers.dev`
- **R2 Public Bucket Base URL:** `https://pub-319cba0e27394192bcc60d41e329d122.r2.dev`
- **Client `Content-Type` Rule:** Every `PUT` upload to `uploadUrl` sends the **exact** `contentType` string returned/signed by the Worker to prevent AWS SigV4 signature mismatch errors.

---

## 2. Cloudflare R2 Bucket (`offnet`) CORS Configuration
In **Cloudflare Dashboard -> R2 -> `offnet` -> Settings -> CORS Policy**, ensure `PUT`, `GET`, `HEAD` are allowed from `https://ayoubi.site`:

```json
[
  {
    "AllowedOrigins": [
      "https://ayoubi.site",
      "https://www.ayoubi.site",
      "http://localhost:3000"
    ],
    "AllowedMethods": ["GET", "PUT", "HEAD"],
    "AllowedHeaders": ["Content-Type", "Authorization"],
    "ExposeHeaders": ["ETag"],
    "MaxAgeSeconds": 3600
  }
]
```

---

## 3. Firebase RTDB Rules for `kuchat/`
Keep your existing `site_posts`, `ayoubi_news`, and `slfa` rules intact and ensure `kuchat/` is enabled:

```json
{
  "rules": {
    "kuchat": {
      ".read": true,
      ".write": true
    }
  }
}
```

---

## 4. Step-by-Step Test Checklist

1. **Admin R2 Worker URL & Health Check:**
   - Sign in as Admin (`kooora.taqana@gmail.com` or `tafteshok@gmail.com`).
   - Open **Admin** -> **ڕێکخستنی تەکنیکی کۆگای R2** -> verify `https://offnet-r2-presign.kooora-taqana.workers.dev` is pre-filled.
   - Click **تاقیکردنەوەی پەیوەندیی Worker (/health)** and confirm `Worker کارایە ✓ (offnet)`.

2. **Image / Video / Voice Note Upload via R2 Worker:**
   - In **Feed**, attach an image or short video and publish -> verify `POST https://offnet-r2-presign.kooora-taqana.workers.dev` returns `uploadUrl`, `PUT` returns `200`, and Firebase `kuchat/posts/...` stores only `https://pub-319cba0e27394192bcc60d41e329d122.r2.dev/...`.
   - In **Chats**, record a Voice Note or attach an image -> verify playback works across browsers with zero Firebase Storage calls.

3. **Offline Queue & Reconnect Sync:**
   - Turn on Airplane Mode / Browser DevTools `Offline`.
   - Create a text post, vote on a poll, or send/reply/edit a chat message -> confirm local SQLite updates immediately with `Queued` status and zero console errors.
   - Re-enable internet -> confirm `Outbox` auto-flushes to Firebase RTDB cleanly without duplicate items.

4. **9.90 GB Quota Hard Lock Verification:**
   - Open **Admin** -> click **Test 9.91 GB Lock** -> confirm banner **`سیستم وەستاوە لە چاکردندایە`** appears and all file/voice uploads are blocked while text posts/messages remain active.
   - Click **Reset to Real R2 Bytes** to unlock uploads.

5. **iPhone (iOS Safari) & Calling Verification:**
   - Open `https://ayoubi.site/social/` in iOS Safari.
   - Verify **Online Audio / Video Call** unlocks audio on tap, prompts cleanly for mic/camera, and recovers cleanly if offline.
   - Verify **Offline Direct Call** (`tel:` dialer + LAN Offer/Answer bridge) and **Offline Group Call** (Walkie-Talkie burst queue).
