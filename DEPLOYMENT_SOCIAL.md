# KUCHAT (`ayoubi.site/social`) — Deployment & Testing Checklist

## 1. Security First (Rotate Keys + Configure Cloudflare Worker Secrets)
> **Important:** Access Key ID, Secret Access Key, and API Token values should **never** exist in browser/client JavaScript or Git repositories. Because keys were pasted in chat, consider rotating them inside the Cloudflare R2 dashboard and storing the fresh keys only via `wrangler secret put`:

```bash
cd cloudflare-worker
npx wrangler login
npx wrangler secret put R2_ACCESS_KEY_ID
npx wrangler secret put R2_SECRET_ACCESS_KEY
npx wrangler secret put R2_API_TOKEN
npx wrangler deploy
```

After `wrangler deploy`, copy your Worker URL (e.g. `https://kuchat-r2-presign.<your-subdomain>.workers.dev`) and set:
- Either `.env` / GitHub Actions build env: `VITE_R2_PRESIGN_WORKER_URL=https://kuchat-r2-presign.<your-subdomain>.workers.dev`
- Or inside **KUCHAT -> Account Modal -> Cloudflare R2 Presign Worker URL**.

---

## 2. Cloudflare R2 Bucket (`offnet`) CORS Configuration
Apply this CORS rule in **Cloudflare Dashboard -> R2 -> `offnet` -> Settings -> CORS Policy** so browsers on `https://ayoubi.site` can execute direct Presigned `PUT` uploads cleanly:

```json
[
  {
    "AllowedOrigins": [
      "https://ayoubi.site",
      "https://www.ayoubi.site",
      "http://localhost:3000"
    ],
    "AllowedMethods": [
      "GET",
      "PUT",
      "HEAD"
    ],
    "AllowedHeaders": [
      "Content-Type",
      "Authorization"
    ],
    "ExposeHeaders": [
      "ETag"
    ],
    "MaxAgeSeconds": 3600
  }
]
```

---

## 3. Firebase RTDB Rules for `kuchat/`
Ensure your Firebase Realtime Database rules allow `kuchat/` reads/writes cleanly without modifying existing root, `site_posts`, `ayoubi_news`, or `slfa` rules:

```json
{
  "rules": {
    "kuchat": {
      ".read": true,
      ".write": true,
      "storage_quota": {
        ".read": true,
        ".write": true
      }
    }
  }
}
```
*(For stricter production rules, restrict `kuchat/storage_quota` writes to `auth != null && auth.token.email === 'tafteshok@gmail.com'` or your Worker.)*

---

## 4. iPhone Safari & Offline Testing Checklist
1. **HTTPS Microphone/Camera Unlock (iOS Safari & WebView):**
   - Open `https://ayoubi.site/social/` in Safari on iPhone.
   - Start an **Online Voice Call** or **Online Video Call**; verify iOS prompts cleanly for Microphone/Camera, plays remote audio after tap unlock, and renders local `<video playsInline muted>` without black-screen freeze.
2. **Offline SQLite + Outbox Sync Test:**
   - Enable Airplane Mode / Chrome DevTools `Offline`.
   - Confirm cached Feed posts, Stories, Chats, Groups, and Contacts still load smoothly with zero console errors.
   - Publish a text post and send a chat message/reply while offline; verify status shows `Queued` in Outbox.
   - Turn internet back on; verify Outbox automatically flushes to Firebase RTDB with zero duplicate messages.
3. **Offline Direct Call & Offline Group Call Test:**
   - Open Calling -> **Offline Direct Call**: verify `tel:` links work for cached contacts and LAN Offer/Answer code generation works without internet.
   - Open **Offline Group Call**: record a Walkie-Talkie voice burst while offline (under 9.90 GB) and confirm it queues in Outbox.
4. **Hard 9.90 GB Storage Lock Test:**
   - Open **Admin** tab -> click **Test 9.91 GB Lock**.
   - Verify the banner **`سیستم وەستاوە لە چاکردندایە`** appears immediately, image/video/voice uploads are disabled and blocked, and pure text posts/messages still succeed.
   - Click **Reset to Real R2 Bytes** to unlock media uploads.
