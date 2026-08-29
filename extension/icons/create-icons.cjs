/**
 * SQI Extension Icon Generator
 * Run with: node extension/icons/create-icons.js
 * Generates icon16.png, icon48.png, icon128.png as minimal PNG files.
 */

const fs = require('fs');
const path = require('path');

// Minimal PNG generator (no dependencies)
function createPNG(width, height, pixels) {
  // PNG signature
  const signature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);

  // IHDR chunk
  const ihdrData = Buffer.alloc(13);
  ihdrData.writeUInt32BE(width, 0);
  ihdrData.writeUInt32BE(height, 4);
  ihdrData[8] = 8; // bit depth
  ihdrData[9] = 6; // color type (RGBA)
  ihdrData[10] = 0; // compression
  ihdrData[11] = 0; // filter
  ihdrData[12] = 0; // interlace
  const ihdr = makeChunk('IHDR', ihdrData);

  // IDAT chunk (raw pixel data with zlib)
  const rawData = [];
  for (let y = 0; y < height; y++) {
    rawData.push(0); // filter byte (None)
    for (let x = 0; x < width; x++) {
      const idx = (y * width + x) * 4;
      rawData.push(pixels[idx], pixels[idx + 1], pixels[idx + 2], pixels[idx + 3]);
    }
  }
  const compressed = zlibDeflate(Buffer.from(rawData));
  const idat = makeChunk('IDAT', compressed);

  // IEND chunk
  const iend = makeChunk('IEND', Buffer.alloc(0));

  return Buffer.concat([signature, ihdr, idat, iend]);
}

function makeChunk(type, data) {
  const length = Buffer.alloc(4);
  length.writeUInt32BE(data.length, 0);
  const typeBuffer = Buffer.from(type, 'ascii');
  const crcData = Buffer.concat([typeBuffer, data]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(crcData), 0);
  return Buffer.concat([length, typeBuffer, data, crc]);
}

// CRC32 implementation
function crc32(buf) {
  let crc = 0xFFFFFFFF;
  for (let i = 0; i < buf.length; i++) {
    crc ^= buf[i];
    for (let j = 0; j < 8; j++) {
      crc = (crc >>> 1) ^ (crc & 1 ? 0xEDB88320 : 0);
    }
  }
  return (crc ^ 0xFFFFFFFF) >>> 0;
}

// Minimal zlib deflate (stored blocks only — fine for small icons)
function zlibDeflate(data) {
  const MAX_BLOCK = 65535;
  const blocks = [];

  // zlib header: CMF=0x78, FLG=0x01
  blocks.push(Buffer.from([0x78, 0x01]));

  let offset = 0;
  while (offset < data.length) {
    const remaining = data.length - offset;
    const blockSize = Math.min(remaining, MAX_BLOCK);
    const isLast = offset + blockSize >= data.length;

    const header = Buffer.alloc(5);
    header[0] = isLast ? 0x01 : 0x00;
    header.writeUInt16LE(blockSize, 1);
    header.writeUInt16LE(blockSize ^ 0xFFFF, 3);

    blocks.push(header);
    blocks.push(data.slice(offset, offset + blockSize));
    offset += blockSize;
  }

  // Adler-32 checksum
  let a = 1, b = 0;
  for (let i = 0; i < data.length; i++) {
    a = (a + data[i]) % 65521;
    b = (b + a) % 65521;
  }
  const adler = Buffer.alloc(4);
  adler.writeUInt32BE(((b << 16) | a) >>> 0, 0);
  blocks.push(adler);

  return Buffer.concat(blocks);
}

function generateIcon(size) {
  const pixels = new Uint8Array(size * size * 4);

  // Colors
  const bg = [12, 15, 12, 255];       // #0C0F0C
  const border = [89, 217, 139, 255];  // #59D98B
  const text = [89, 217, 139, 255];    // #59D98B

  function setPixel(x, y, r, g, b, a = 255) {
    if (x < 0 || x >= size || y < 0 || y >= size) return;
    const idx = (y * size + x) * 4;
    // Alpha blend
    const alpha = a / 255;
    pixels[idx] = Math.round(r * alpha + pixels[idx] * (1 - alpha));
    pixels[idx + 1] = Math.round(g * alpha + pixels[idx + 1] * (1 - alpha));
    pixels[idx + 2] = Math.round(b * alpha + pixels[idx + 2] * (1 - alpha));
    pixels[idx + 3] = 255;
  }

  function fillRect(x1, y1, w, h, r, g, b, a = 255) {
    for (let y = y1; y < y1 + h; y++) {
      for (let x = x1; x < x1 + w; x++) {
        setPixel(x, y, r, g, b, a);
      }
    }
  }

  function fillRoundRect(x1, y1, w, h, radius, r, g, b, a = 255) {
    for (let y = y1; y < y1 + h; y++) {
      for (let x = x1; x < x1 + w; x++) {
        // Check if pixel is within rounded rectangle
        let inRect = true;
        const corners = [
          [x1 + radius, y1 + radius],
          [x1 + w - radius, y1 + radius],
          [x1 + radius, y1 + h - radius],
          [x1 + w - radius, y1 + h - radius],
        ];

        if (x < x1 + radius && y < y1 + radius) {
          const dx = x - corners[0][0], dy = y - corners[0][1];
          if (dx * dx + dy * dy > radius * radius) inRect = false;
        } else if (x >= x1 + w - radius && y < y1 + radius) {
          const dx = x - corners[1][0], dy = y - corners[1][1];
          if (dx * dx + dy * dy > radius * radius) inRect = false;
        } else if (x < x1 + radius && y >= y1 + h - radius) {
          const dx = x - corners[2][0], dy = y - corners[2][1];
          if (dx * dx + dy * dy > radius * radius) inRect = false;
        } else if (x >= x1 + w - radius && y >= y1 + h - radius) {
          const dx = x - corners[3][0], dy = y - corners[3][1];
          if (dx * dx + dy * dy > radius * radius) inRect = false;
        }

        if (inRect) setPixel(x, y, r, g, b, a);
      }
    }
  }

  // Draw rounded rectangle background
  fillRoundRect(0, 0, size, size, Math.max(2, size * 0.15), ...bg);

  // Draw border
  const bw = Math.max(1, Math.floor(size * 0.06));
  fillRoundRect(0, 0, size, size, Math.max(2, size * 0.15), 0, 0, 0, 0);
  // Top and bottom borders
  fillRect(Math.floor(size * 0.15), 0, size - Math.floor(size * 0.3), bw, ...border);
  fillRect(Math.floor(size * 0.15), size - bw, size - Math.floor(size * 0.3), bw, ...border);
  // Left and right borders
  fillRect(0, Math.floor(size * 0.15), bw, size - Math.floor(size * 0.3), ...border);
  fillRect(size - bw, Math.floor(size * 0.15), bw, size - Math.floor(size * 0.3), ...border);

  // Draw "SQI" text using pixel art (simple blocky font)
  const scale = size / 128;
  const textY = Math.floor(size * 0.25);
  const textH = Math.floor(size * 0.5);
  const charW = Math.floor(14 * scale);

  // S shape
  const sPattern = [
    [1,1,1,1,1,0,0,0,0,0,0,0,0,0],
    [1,1,1,1,1,1,0,0,0,0,0,0,0,0],
    [1,1,0,0,0,0,0,0,0,0,0,0,0,0],
    [0,1,1,0,0,0,0,0,0,0,0,0,0,0],
    [0,0,1,1,0,0,0,0,0,0,0,0,0,0],
    [0,0,0,1,1,1,0,0,0,0,0,0,0,0],
    [0,0,0,0,0,1,1,0,0,0,0,0,0,0],
    [0,0,0,0,0,0,1,1,1,1,1,1,1,1],
    [0,0,0,0,0,0,0,1,1,1,1,1,1,1],
  ];

  // Q shape
  const qPattern = [
    [0,0,1,1,1,1,1,1,0,0,0,0,0,0],
    [0,1,1,1,1,1,1,1,1,0,0,0,0,0],
    [1,1,0,0,0,0,0,0,1,1,0,0,0,0],
    [1,1,0,0,0,0,0,0,1,1,0,0,0,0],
    [1,1,0,0,0,0,0,0,1,1,0,0,0,0],
    [0,1,1,1,1,1,1,1,1,0,0,0,0,0],
    [0,0,1,1,1,1,1,1,0,1,0,0,0,0],
    [0,0,0,0,0,0,0,0,0,0,1,1,0,0],
    [0,0,0,0,0,0,0,0,0,0,0,1,1,0],
  ];

  // I shape
  const iPattern = [
    [1,1,1,1,1,1,1,1,0,0,0,0,0,0],
    [1,1,1,1,1,1,1,1,0,0,0,0,0,0],
    [0,0,0,0,1,1,0,0,0,0,0,0,0,0],
    [0,0,0,0,1,1,0,0,0,0,0,0,0,0],
    [0,0,0,0,1,1,0,0,0,0,0,0,0,0],
    [0,0,0,0,1,1,0,0,0,0,0,0,0,0],
    [0,0,0,0,1,1,0,0,0,0,0,0,0,0],
    [1,1,1,1,1,1,1,1,0,0,0,0,0,0],
    [1,1,1,1,1,1,1,1,0,0,0,0,0,0],
  ];

  function drawPattern(pattern, offsetX) {
    const pixSize = Math.max(1, Math.floor(scale * 5));
    for (let row = 0; row < pattern.length; row++) {
      for (let col = 0; col < pattern[row].length; col++) {
        if (pattern[row][col]) {
          const px = offsetX + col * pixSize;
          const py = textY + row * pixSize;
          fillRect(px, py, pixSize, pixSize, ...text);
        }
      }
    }
  }

  const totalTextWidth = 3 * charW + 4 * Math.floor(scale * 4);
  const startX = Math.floor((size - totalTextWidth) / 2);

  drawPattern(sPattern, startX);
  drawPattern(qPattern, startX + charW + Math.floor(scale * 4));
  drawPattern(iPattern, startX + 2 * (charW + Math.floor(scale * 4)));

  return createPNG(size, size, pixels);
}

// Generate all icon sizes
const iconDir = path.join(__dirname);

[16, 48, 128].forEach(size => {
  const png = generateIcon(size);
  const filePath = path.join(iconDir, `icon${size}.png`);
  fs.writeFileSync(filePath, png);
  console.log(`Generated ${filePath} (${png.length} bytes)`);
});

console.log('Done! Icons generated.');
