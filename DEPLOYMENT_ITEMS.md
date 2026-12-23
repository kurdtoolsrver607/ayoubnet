# دۆزەرەوەی ئایتم (Ayoubi Item Finder) — ڕێبەری دامەزراندن و بڵاوکردنەوە

لینکی فەرمی: **`https://ayoubi.site/items/`**

## ١. کارکردنی داتابەیس (Ayoubi Database — Firebase)
ئەپەکە ڕاستەوخۆ بە هەمان پڕۆژەی **Ayoubi Database** (`myapp-59c7a`) دەبەسترێتەوە لە ژێر نۆدی سەربەخۆی **`items/`** (هیچ تێکدانێک لە بەشەکانی دیکە وەک `/`، `/cashier/`، `/social/`، `/hisaby/` دروست ناکات):

- `items/records` — تۆماری هەموو ئایتمەکان و فرە-شوێنەکان
- `items/company_locations` — شوێنی شەریکەکان (سکێپ و ڕف)
- `items/warehouses` — لیستی مەخزەنەکان
- `items/history` — مێژووی هەموو گۆڕانکارییەکان
- `items/staff` و `items/staff_by_uid` — دەسەڵاتی ئەدمین و کارمەندان
- `items/settings` — ڕێکخستنی ئەپ

### هەنگاوەکانی Firebase Console:
1. بڕۆ بۆ **Firebase Console → `myapp-59c7a` → Authentication → Sign-in method**:
   - **Email/Password** چالاک بکە (بۆ دروستکردنی هەژماری کارمەندان و چوونەژوورەوە).
   - **Google** چالاک بکە (بۆ چوونەژوورەوەی خێرا).
   - لە **Settings → Authorized domains** دڵنیابە `ayoubi.site` زیادکراوە.
2. بڕۆ بۆ **Realtime Database → Rules**:
   - یاسای ناو **`items-database.rules.json`** بخەرە ناو یاسای `rules` ی داتابەیسەکەت و کلیک لە **Publish** بکە.
   - تێبینی: ئەم یاسایە ڕێگری لە هەموو کەسێکی نەناسراو دەکات، و تەنها **ئەدمین** و ئەو **کارمەندانەی** کە ئەدمین زیادیان دەکات (`active: true`) دەتوانن داتا ببینن و بنووسن.
3. دەسەڵاتی سڕینەوە بۆ کارمەند (`canDelete`) تەنها لەلایەن ئەدمینەوە دیاری دەکرێت.

## ٢. دروستکردنی فایلەکانی PWA و بڵاوکردنەوە لەسەر `ayoubi.site/items`
1. بۆ دروستکردنی ئایکۆنەکانی PWA و بایندڵی خۆبەستراو:
   ```bash
   node scripts/generate-items-icons.mjs
   npm run build
   ```
2. ئەم پڕۆژەیە فایلی `.github/workflows/build-items.yml` ی تێدایە کە لەگەڵ هەر push بۆ `main`/`master` خۆکار `items/bundle.js`، `items/bundle.css` و وێنەکانی PWA دروست دەکات و بڵاوی دەکاتەوە.
3. لە ڕێکخستنی GitHub Actions دڵنیابە **Read and write permissions** چالاکە.
4. لەبەر ئەوەی سکانی کامێرا و دامەزراندنی PWA پێویستی بە **HTTPS** هەیە، لەسەر `https://ayoubi.site/items/` بە تەواوی کار دەکات.
5. دڵنیابە سێرڤەر یان GitHub Pages فایلی `/items/sw.js` بە `Cache-Control: no-cache` و `/items/manifest.webmanifest` وەک `application/manifest+json` پیشان دەدات.

## ٣. دابەزاندن و بەکارهێنانی ئۆفلاین (Offline-First)
- هەموو داتا و گۆڕانکارییەکان سەرەتا لە **IndexedDB** ی ئامێرەکە پاشەکەوت دەبن (خێرایی سفر میلی‌چرکە).
- لە کاتی بێ ئینتەرنێتیش دەتوانیت ئایتم تۆمار بکەیت، بگەڕێیت، و چاپ بکەیت.
- لەگەڵ گەڕانەوەی ئینتەرنێت، ڕیزبەندی گۆڕانکارییەکان خۆکار لەگەڵ Firebase هاوکات دەبنەوە.
