import fs from 'node:fs';
import zlib from 'node:zlib';

function crc32(buf) {
  let c = -1;
  for (let i = 0; i < buf.length; i++) {
    c ^= buf[i];
    for (let k = 0; k < 8; k++) c = (c >>> 1) ^ (0xedb88320 & -(c & 1));
  }
  return (c ^ -1) >>> 0;
}

function chunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const t = Buffer.from(type, 'ascii');
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(Buffer.concat([t, data])), 0);
  return Buffer.concat([len, t, data, crc]);
}

function makePng(size, maskable) {
  const raw = Buffer.alloc(size * (1 + size * 4));
  const pad = maskable ? 0.16 : 0.08;
  const minB = size * pad;
  const maxB = size * (1 - pad);
  const r = size * (maskable ? 0.2 : 0.22);

  function insideRoundedRect(x, y, x0, y0, x1, y1, rad) {
    if (x < x0 || x > x1 || y < y0 || y > y1) return false;
    const cx = x < x0 + rad ? x0 + rad : x > x1 - rad ? x1 - rad : x;
    const cy = y < y0 + rad ? y0 + rad : y > y1 - rad ? y1 - rad : y;
    const dx = x - cx;
    const dy = y - cy;
    return dx * dx + dy * dy <= rad * rad;
  }

  function inShieldCross(nx, ny) {
    // Shield silhouette centered inside card
    const sx = Math.abs(nx - 0.5);
    const inTop = ny >= 0.22 && ny <= 0.52 && sx <= 0.26;
    const taper = Math.max(0, 0.26 * (1 - (ny - 0.52) / 0.28));
    const inBottom = ny > 0.52 && ny <= 0.8 && sx <= taper;
    const inShield = inTop || inBottom;
    if (!inShield) return false;

    // Outer white shield rim (cut out inner dark shield)
    const inInnerTop = ny >= 0.27 && ny <= 0.52 && sx <= 0.2;
    const innerTaper = Math.max(0, 0.2 * (1 - (ny - 0.52) / 0.22));
    const inInnerBottom = ny > 0.52 && ny <= 0.74 && sx <= innerTaper;
    const inInner = inInnerTop || inInnerBottom;

    // Medical cross centered inside inner shield
    const crossH = ny >= 0.445 && ny <= 0.535 && sx <= 0.115;
    const crossV = sx <= 0.045 && ny >= 0.375 && ny <= 0.605;

    return !inInner || crossH || crossV;
  }

  for (let y = 0; y < size; y++) {
    const rowOff = y * (1 + size * 4);
    raw[rowOff] = 0;
    for (let x = 0; x < size; x++) {
      const i = rowOff + 1 + x * 4;
      let R = maskable ? 15 : 0;
      let G = maskable ? 118 : 0;
      let B = maskable ? 110 : 0;
      let A = maskable ? 255 : 0;

      if (maskable) {
        const gt = Math.min(1, Math.max(0, (x + y) / (size * 2)));
        R = Math.round(17 * (1 - gt) + 12 * gt);
        G = Math.round(94 * (1 - gt) + 74 * gt);
        B = Math.round(89 * (1 - gt) + 70 * gt);
      }

      if (insideRoundedRect(x, y, minB, minB, maxB, maxB, r)) {
        const nx = (x - minB) / (maxB - minB);
        const ny = (y - minB) / (maxB - minB);
        const t = Math.min(1, Math.max(0, nx * 0.55 + ny * 0.45));
        // Deep clinical teal -> emerald slate gradient
        R = Math.round(13 * (1 - t) + 15 * t);
        G = Math.round(148 * (1 - t) + 92 * t);
        B = Math.round(136 * (1 - t) + 104 * t);
        A = 255;

        if (ny < 0.4 && nx < 0.72) {
          const sheen = Math.max(0, 0.16 * (1 - ny / 0.4) * (1 - nx / 0.85));
          R = Math.min(255, Math.round(R + (255 - R) * sheen));
          G = Math.min(255, Math.round(G + (255 - G) * sheen));
          B = Math.min(255, Math.round(B + (255 - B) * sheen));
        }

        if (inShieldCross(nx, ny)) {
          R = 255;
          G = 255;
          B = 255;
        }
      }

      raw[i] = R;
      raw[i + 1] = G;
      raw[i + 2] = B;
      raw[i + 3] = A;
    }
  }

  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(size, 0);
  ihdr.writeUInt32BE(size, 4);
  ihdr[8] = 8;
  ihdr[9] = 6;

  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    chunk('IHDR', ihdr),
    chunk('IDAT', zlib.deflateSync(raw)),
    chunk('IEND', Buffer.alloc(0)),
  ]);
}

fs.mkdirSync('drugs', { recursive: true });
fs.writeFileSync('drugs/pwa-192x192.png', makePng(192, false));
fs.writeFileSync('drugs/pwa-512x512.png', makePng(512, false));
fs.writeFileSync('drugs/pwa-maskable-512x512.png', makePng(512, true));
fs.writeFileSync('drugs/apple-touch-icon.png', makePng(180, false));
console.log('Generated drugs PWA PNG icons');
