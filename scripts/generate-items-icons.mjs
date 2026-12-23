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

  function inGlyph(nx, ny) {
    // Clean warehouse locator pin / shelf box icon in pure white
    const shelf1 = ny >= 0.27 && ny <= 0.34 && nx >= 0.24 && nx <= 0.76;
    const shelf2 = ny >= 0.46 && ny <= 0.53 && nx >= 0.24 && nx <= 0.76;
    const shelf3 = ny >= 0.65 && ny <= 0.72 && nx >= 0.24 && nx <= 0.56;
    const postL = nx >= 0.24 && nx <= 0.30 && ny >= 0.27 && ny <= 0.72;
    const postR = nx >= 0.70 && nx <= 0.76 && ny >= 0.27 && ny <= 0.56;
    // Magnifier ring in bottom-right
    const mx = nx - 0.66;
    const my = ny - 0.66;
    const dist = Math.hypot(mx, my);
    const ring = dist >= 0.08 && dist <= 0.135;
    const handle = mx > 0.08 && my > 0.08 && mx < 0.19 && my < 0.19 && Math.abs(mx - my) < 0.036;
    return shelf1 || shelf2 || shelf3 || postL || postR || ring || handle;
  }

  for (let y = 0; y < size; y++) {
    const rowOff = y * (1 + size * 4);
    raw[rowOff] = 0;
    for (let x = 0; x < size; x++) {
      const i = rowOff + 1 + x * 4;
      // Outer canvas for maskable icons uses deep violet background; transparent outside rounded card for 'any'
      let R = maskable ? 76 : 0;
      let G = maskable ? 29 : 0;
      let B = maskable ? 149 : 0;
      let A = maskable ? 255 : 0;

      if (maskable) {
        const gt = Math.min(1, Math.max(0, (x + y) / (size * 2)));
        R = Math.round(91 * (1 - gt) + 46 * gt);
        G = Math.round(33 * (1 - gt) + 16 * gt);
        B = Math.round(182 * (1 - gt) + 101 * gt);
      }

      if (insideRoundedRect(x, y, minB, minB, maxB, maxB, r)) {
        const nx = (x - minB) / (maxB - minB);
        const ny = (y - minB) / (maxB - minB);
        const t = Math.min(1, Math.max(0, (nx * 0.65 + ny * 0.35)));
        R = Math.round(124 * (1 - t) + 79 * t);
        G = Math.round(58 * (1 - t) + 70 * t);
        B = Math.round(237 * (1 - t) + 229 * t);
        A = 255;

        // Soft top-left specular glass sheen
        if (ny < 0.42 && nx < 0.72) {
          const sheen = Math.max(0, 0.22 * (1 - ny / 0.42) * (1 - nx / 0.9));
          R = Math.min(255, Math.round(R + (255 - R) * sheen));
          G = Math.min(255, Math.round(G + (255 - G) * sheen));
          B = Math.min(255, Math.round(B + (255 - B) * sheen));
        }

        if (inGlyph(nx, ny)) {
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

fs.mkdirSync('items', { recursive: true });
fs.writeFileSync('items/pwa-192x192.png', makePng(192, false));
fs.writeFileSync('items/pwa-512x512.png', makePng(512, false));
fs.writeFileSync('items/pwa-maskable-512x512.png', makePng(512, true));
fs.writeFileSync('items/apple-touch-icon.png', makePng(180, false));
console.log('Generated items PWA PNG icons');
