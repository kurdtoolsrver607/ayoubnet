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
  const pad = maskable ? 0.19 : 0.12;
  const minB = size * pad;
  const maxB = size * (1 - pad);
  const r = size * (maskable ? 0.18 : 0.17);

  function insideRoundedRect(x, y, x0, y0, x1, y1, rad) {
    if (x < x0 || x > x1 || y < y0 || y > y1) return false;
    const cx = x < x0 + rad ? x0 + rad : x > x1 - rad ? x1 - rad : x;
    const cy = y < y0 + rad ? y0 + rad : y > y1 - rad ? y1 - rad : y;
    const dx = x - cx;
    const dy = y - cy;
    return dx * dx + dy * dy <= rad * rad;
  }

  function inLetterA(nx, ny) {
    if (ny < 0.22 || ny > 0.78) return false;
    const progress = (ny - 0.22) / 0.56;
    const outerHalf = 0.04 + progress * 0.26;
    const dx = Math.abs(nx - 0.5);
    if (dx > outerHalf) return false;
    if (ny >= 0.53 && ny <= 0.62 && dx <= outerHalf) return true;
    const innerHalf = outerHalf - 0.095;
    return dx >= Math.max(0, innerHalf);
  }

  for (let y = 0; y < size; y++) {
    const rowOff = y * (1 + size * 4);
    raw[rowOff] = 0;
    for (let x = 0; x < size; x++) {
      const i = rowOff + 1 + x * 4;
      let R = 8, G = 13, B = 22;
      if (insideRoundedRect(x, y, minB, minB, maxB, maxB, r)) {
        const nx = (x - minB) / (maxB - minB);
        const ny = (y - minB) / (maxB - minB);
        const t = Math.min(1, Math.max(0, (nx + ny) * 0.5));
        R = Math.round(37 * (1 - t) + 5 * t);
        G = Math.round(99 * (1 - t) + 150 * t);
        B = Math.round(235 * (1 - t) + 105 * t);
        if (inLetterA(nx, ny)) {
          R = 255; G = 255; B = 255;
        }
      }
      raw[i] = R; raw[i + 1] = G; raw[i + 2] = B; raw[i + 3] = 255;
    }
  }

  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(size, 0);
  ihdr.writeUInt32BE(size, 4);
  ihdr[8] = 8; ihdr[9] = 6;

  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    chunk('IHDR', ihdr),
    chunk('IDAT', zlib.deflateSync(raw)),
    chunk('IEND', Buffer.alloc(0)),
  ]);
}

fs.mkdirSync('cashier', { recursive: true });
fs.writeFileSync('cashier/pwa-192x192.png', makePng(192, false));
fs.writeFileSync('cashier/pwa-512x512.png', makePng(512, false));
fs.writeFileSync('cashier/pwa-maskable-512x512.png', makePng(512, true));
fs.writeFileSync('cashier/apple-touch-icon.png', makePng(180, false));
console.log('Generated cashier PWA PNG icons');
