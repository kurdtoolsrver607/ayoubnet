# Ayoubi Cashier POS & ERP — Deployment Guide (`https://ayoubi.site/cashier`)

## 1. Architecture Overview
- **Base Path:** `/cashier/` (configured independently inside the existing multi-page Vite app — does not modify `/`, `/social/`, `/trading/`, `/news/`, or `/slfa/`).
- **Offline-First Storage:** Local IndexedDB (`ayoubi_cashier_erp_v1`) ensures instant POS checkout even with zero internet connectivity.
- **Cloud Sync & Auth:** Firebase Authentication + Realtime Database (`cashier/*` node on project `myapp-59c7a`), strictly locked to **`tafteshok@gmail.com`**.
- **Secret Admin Access:** No visible "Admin Login" link exists on the cashier UI. Triple-click **`2027`** in the footer within **1,500 ms** to open the Admin sign-in dialog.

## 2. Build & Copy Static Files (Automated via GitHub Actions)
This repo includes **`.github/workflows/build-cashier.yml`**, which automatically runs `vite build --config vite.cashier.config.ts` and commits `cashier/bundle.js`, `cashier/bundle.css`, and the PNG icons straight back to your branch whenever you push changes.
- **One-time GitHub setting:** Open your GitHub repository → **Settings → Actions → General → Workflow permissions** → select **Read and write permissions** → **Save**.

Or build locally anytime:
```bash
npm install
node scripts/generate-cashier-icons.mjs
npm run build
```
The build script outputs:
- `cashier/bundle.js` & `cashier/bundle.css` (self-contained, zero chunk dependencies)
- `dist/cashier/index.html`, `manifest.webmanifest`, `sw.js`, `icon.svg`, and PNG icons
- `public/cashier/*` and fallback `assets/cashier.js` & `assets/cashier.css`

## 3. Deploy Firebase Security Rules
Apply `cashier-database.rules.json` to your Firebase Realtime Database so only `tafteshok@gmail.com` can read/write sensitive ERP nodes (`settings`, `products`, `invoices`, `expenses`, `staff`, `auditLogs`, `suppliers`, `customers`).

```bash
firebase deploy --only database
```

## 4. Optional Relational SQL Schema
If deploying a PostgreSQL backend alongside Firebase, run `cashier-schema.sql` against your database instance.

## 5. HTTPS & Camera Barcode Scanning
Camera scanning (`html5-qrcode`) and PWA installation require **HTTPS** on `https://ayoubi.site/cashier`.
- Ensure your reverse proxy / host serves `/cashier/sw.js` with `Cache-Control: no-cache` and `/cashier/manifest.webmanifest` with `Content-Type: application/manifest+json`.
- Customer-facing second screen opens at `https://ayoubi.site/cashier/?display=customer`.

## 6. First-Time Production Setup
1. Open `https://ayoubi.site/cashier/`.
2. Triple-click **`2027`** in the footer and sign in with `tafteshok@gmail.com`.
3. In **Staff & Security**, configure a strong **Supervisor PIN** (stored as salted SHA-256 hash).
4. In **Settings**, verify the IQD/USD exchange rate (default `100 USD = 168,000 IQD`), receipt width (`80mm`/`58mm`/`A4`), and scale barcode format.
5. Click **Clear Demo Data** in Settings once ready to go live.
