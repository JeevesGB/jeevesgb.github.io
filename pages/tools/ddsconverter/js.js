// =========================================================================
// Helper Functions
// =========================================================================

function formatBytes(bytes) {
  if (bytes < 1024) return bytes + ' B';
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
  return (bytes / (1024 * 1024)).toFixed(2) + ' MB';
}

function stripExtension(filename) {
  const idx = filename.lastIndexOf('.');
  return idx > 0 ? filename.substring(0, idx) : filename;
}

function showStatus(el, message, type = 'info') {
  el.classList.remove(
    'dds-hidden',
    'dds-status--info',
    'dds-status--success',
    'dds-status--error'
  );
  if (type === 'error') {
    el.classList.add('dds-status--error');
  } else if (type === 'success') {
    el.classList.add('dds-status--success');
  } else {
    el.classList.add('dds-status--info');
  }
  el.textContent = message;
}

function hideStatus(el) {
  el.classList.add('dds-hidden');
}

function fourCCToString(fourCC) {
  return String.fromCharCode(
    fourCC & 0xFF,
    (fourCC >> 8) & 0xFF,
    (fourCC >> 16) & 0xFF,
    (fourCC >> 24) & 0xFF
  );
}

function stringToFourCC(str) {
  return (
    (str.charCodeAt(0) & 0xFF) |
    ((str.charCodeAt(1) & 0xFF) << 8) |
    ((str.charCodeAt(2) & 0xFF) << 16) |
    ((str.charCodeAt(3) & 0xFF) << 24)
  ) >>> 0;
}

function rgb565ToRgba(c) {
  const r5 = (c >> 11) & 0x1F;
  const g6 = (c >> 5) & 0x3F;
  const b5 = c & 0x1F;
  return [
    (r5 << 3) | (r5 >> 2),
    (g6 << 2) | (g6 >> 4),
    (b5 << 3) | (b5 >> 2),
    255
  ];
}

function rgbaToRgb565(r, g, b) {
  return ((r & 0xF8) << 8) | ((g & 0xFC) << 3) | (b >> 3);
}

function triggerDownload(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

// =========================================================================
// DDS Decoder (DXT1, DXT3, DXT5, Uncompressed 32-bit RGBA/BGRA, 24-bit RGB/BGR)
// =========================================================================

function decodeDXT1(view, offset, width, height) {
  const out = new Uint8ClampedArray(width * height * 4);
  const blocksX = Math.max(1, (width + 3) >> 2);
  const blocksY = Math.max(1, (height + 3) >> 2);
  let pos = offset;

  for (let by = 0; by < blocksY; by++) {
    for (let bx = 0; bx < blocksX; bx++) {
      const c0 = view.getUint16(pos, true);
      const c1 = view.getUint16(pos + 2, true);
      const code = view.getUint32(pos + 4, true);
      pos += 8;

      const colors = [rgb565ToRgba(c0), rgb565ToRgba(c1), [0, 0, 0, 255], [0, 0, 0, 255]];
      if (c0 > c1) {
        colors[2] = [
          Math.floor((2 * colors[0][0] + colors[1][0]) / 3),
          Math.floor((2 * colors[0][1] + colors[1][1]) / 3),
          Math.floor((2 * colors[0][2] + colors[1][2]) / 3),
          255
        ];
        colors[3] = [
          Math.floor((colors[0][0] + 2 * colors[1][0]) / 3),
          Math.floor((colors[0][1] + 2 * colors[1][1]) / 3),
          Math.floor((colors[0][2] + 2 * colors[1][2]) / 3),
          255
        ];
      } else {
        colors[2] = [
          Math.floor((colors[0][0] + colors[1][0]) / 2),
          Math.floor((colors[0][1] + colors[1][1]) / 2),
          Math.floor((colors[0][2] + colors[1][2]) / 2),
          255
        ];
        colors[3] = [0, 0, 0, 0];
      }

      for (let py = 0; py < 4; py++) {
        const y = by * 4 + py;
        if (y >= height) continue;
        for (let px = 0; px < 4; px++) {
          const x = bx * 4 + px;
          if (x >= width) continue;
          const idx = (code >> (2 * (4 * py + px))) & 0x3;
          const dst = (y * width + x) * 4;
          const col = colors[idx];
          out[dst] = col[0];
          out[dst + 1] = col[1];
          out[dst + 2] = col[2];
          out[dst + 3] = col[3];
        }
      }
    }
  }
  return out;
}

function decodeDXT3(view, offset, width, height) {
  const out = new Uint8ClampedArray(width * height * 4);
  const blocksX = Math.max(1, (width + 3) >> 2);
  const blocksY = Math.max(1, (height + 3) >> 2);
  let pos = offset;

  for (let by = 0; by < blocksY; by++) {
    for (let bx = 0; bx < blocksX; bx++) {
      const alphaLo = view.getUint32(pos, true);
      const alphaHi = view.getUint32(pos + 4, true);
      const c0 = view.getUint16(pos + 8, true);
      const c1 = view.getUint16(pos + 10, true);
      const code = view.getUint32(pos + 12, true);
      pos += 16;

      const colors = [rgb565ToRgba(c0), rgb565ToRgba(c1), [0, 0, 0, 255], [0, 0, 0, 255]];
      colors[2] = [
        Math.floor((2 * colors[0][0] + colors[1][0]) / 3),
        Math.floor((2 * colors[0][1] + colors[1][1]) / 3),
        Math.floor((2 * colors[0][2] + colors[1][2]) / 3),
        255
      ];
      colors[3] = [
        Math.floor((colors[0][0] + 2 * colors[1][0]) / 3),
        Math.floor((colors[0][1] + 2 * colors[1][1]) / 3),
        Math.floor((colors[0][2] + 2 * colors[1][2]) / 3),
        255
      ];

      for (let py = 0; py < 4; py++) {
        const y = by * 4 + py;
        if (y >= height) continue;
        for (let px = 0; px < 4; px++) {
          const x = bx * 4 + px;
          if (x >= width) continue;
          const pIdx = 4 * py + px;
          const a4 = pIdx < 8 ? (alphaLo >> (pIdx * 4)) & 0xF : (alphaHi >> ((pIdx - 8) * 4)) & 0xF;
          const alpha = a4 | (a4 << 4);
          const idx = (code >> (2 * pIdx)) & 0x3;
          const dst = (y * width + x) * 4;
          const col = colors[idx];
          out[dst] = col[0];
          out[dst + 1] = col[1];
          out[dst + 2] = col[2];
          out[dst + 3] = alpha;
        }
      }
    }
  }
  return out;
}

function decodeDXT5(view, offset, width, height) {
  const out = new Uint8ClampedArray(width * height * 4);
  const blocksX = Math.max(1, (width + 3) >> 2);
  const blocksY = Math.max(1, (height + 3) >> 2);
  let pos = offset;

  for (let by = 0; by < blocksY; by++) {
    for (let bx = 0; bx < blocksX; bx++) {
      const a0 = view.getUint8(pos);
      const a1 = view.getUint8(pos + 1);
      let alphaBits = 0n;
      for (let i = 0; i < 6; i++) {
        alphaBits |= BigInt(view.getUint8(pos + 2 + i)) << BigInt(i * 8);
      }

      const alphas = new Uint8Array(8);
      alphas[0] = a0;
      alphas[1] = a1;
      if (a0 > a1) {
        alphas[2] = Math.floor((6 * a0 + 1 * a1) / 7);
        alphas[3] = Math.floor((5 * a0 + 2 * a1) / 7);
        alphas[4] = Math.floor((4 * a0 + 3 * a1) / 7);
        alphas[5] = Math.floor((3 * a0 + 4 * a1) / 7);
        alphas[6] = Math.floor((2 * a0 + 5 * a1) / 7);
        alphas[7] = Math.floor((1 * a0 + 6 * a1) / 7);
      } else {
        alphas[2] = Math.floor((4 * a0 + 1 * a1) / 5);
        alphas[3] = Math.floor((3 * a0 + 2 * a1) / 5);
        alphas[4] = Math.floor((2 * a0 + 3 * a1) / 5);
        alphas[5] = Math.floor((1 * a0 + 4 * a1) / 5);
        alphas[6] = 0;
        alphas[7] = 255;
      }

      const c0 = view.getUint16(pos + 8, true);
      const c1 = view.getUint16(pos + 10, true);
      const code = view.getUint32(pos + 12, true);
      pos += 16;

      const colors = [rgb565ToRgba(c0), rgb565ToRgba(c1), [0, 0, 0, 255], [0, 0, 0, 255]];
      colors[2] = [
        Math.floor((2 * colors[0][0] + colors[1][0]) / 3),
        Math.floor((2 * colors[0][1] + colors[1][1]) / 3),
        Math.floor((2 * colors[0][2] + colors[1][2]) / 3),
        255
      ];
      colors[3] = [
        Math.floor((colors[0][0] + 2 * colors[1][0]) / 3),
        Math.floor((colors[0][1] + 2 * colors[1][1]) / 3),
        Math.floor((colors[0][2] + 2 * colors[1][2]) / 3),
        255
      ];

      for (let py = 0; py < 4; py++) {
        const y = by * 4 + py;
        if (y >= height) continue;
        for (let px = 0; px < 4; px++) {
          const x = bx * 4 + px;
          if (x >= width) continue;
          const pIdx = 4 * py + px;
          const aIdx = Number((alphaBits >> BigInt(pIdx * 3)) & 0x7n);
          const cIdx = (code >> (2 * pIdx)) & 0x3;
          const dst = (y * width + x) * 4;
          const col = colors[cIdx];
          out[dst] = col[0];
          out[dst + 1] = col[1];
          out[dst + 2] = col[2];
          out[dst + 3] = alphas[aIdx];
        }
      }
    }
  }
  return out;
}

function decodeUncompressed(view, offset, width, height, bpp, rMask, gMask, bMask, aMask) {
  const out = new Uint8ClampedArray(width * height * 4);
  const bytesPerPixel = bpp / 8;

  function getShiftAndScale(mask) {
    if (!mask) return { shift: 0, max: 0 };
    let shift = 0;
    let m = mask >>> 0;
    while ((m & 1) === 0 && shift < 32) {
      m >>>= 1;
      shift++;
    }
    return { shift, max: m };
  }

  const rInfo = getShiftAndScale(rMask);
  const gInfo = getShiftAndScale(gMask);
  const bInfo = getShiftAndScale(bMask);
  const aInfo = getShiftAndScale(aMask);

  let pos = offset;
  for (let i = 0; i < width * height; i++) {
    let pixel = 0;
    if (bytesPerPixel === 4) {
      pixel = view.getUint32(pos, true);
    } else if (bytesPerPixel === 3) {
      pixel =
        view.getUint8(pos) |
        (view.getUint8(pos + 1) << 8) |
        (view.getUint8(pos + 2) << 16);
    }
    pos += bytesPerPixel;

    const r = rInfo.max ? Math.round((((pixel >>> rInfo.shift) & rInfo.max) / rInfo.max) * 255) : 0;
    const g = gInfo.max ? Math.round((((pixel >>> gInfo.shift) & gInfo.max) / gInfo.max) * 255) : 0;
    const b = bInfo.max ? Math.round((((pixel >>> bInfo.shift) & bInfo.max) / bInfo.max) * 255) : 0;
    const a = aInfo.max ? Math.round((((pixel >>> aInfo.shift) & aInfo.max) / aInfo.max) * 255) : 255;

    const dst = i * 4;
    out[dst] = r;
    out[dst + 1] = g;
    out[dst + 2] = b;
    out[dst + 3] = a;
  }
  return out;
}

function parseDDS(buffer) {
  if (buffer.byteLength < 128) {
    throw new Error('File is too small to be a valid DDS file (must be at least 128 bytes).');
  }
  const view = new DataView(buffer);
  const magic = view.getUint32(0, true);
  if (magic !== 0x20534444) {
    throw new Error('Invalid DDS magic header. Make sure this is a real .dds texture file.');
  }

  const headerSize = view.getUint32(4, true);
  if (headerSize !== 124) {
    throw new Error(`Unexpected DDS header size (${headerSize}). Expected 124 bytes.`);
  }

  const height = view.getUint32(12, true);
  const width = view.getUint32(16, true);
  const mipMapCount = Math.max(1, view.getUint32(28, true));

  const pfFlags = view.getUint32(80, true);
  const pfFourCC = view.getUint32(84, true);
  const pfRGBBitCount = view.getUint32(88, true);
  const pfRMask = view.getUint32(92, true);
  const pfGMask = view.getUint32(96, true);
  const pfBMask = view.getUint32(100, true);
  const pfAMask = view.getUint32(104, true);

  const DDPF_FOURCC = 0x4;
  const DDPF_RGB = 0x40;

  let formatName = '';
  let rgba;

  if (pfFlags & DDPF_FOURCC) {
    const fourCCStr = fourCCToString(pfFourCC);
    if (fourCCStr === 'DXT1') {
      formatName = 'DXT1 (BC1)';
      rgba = decodeDXT1(view, 128, width, height);
    } else if (fourCCStr === 'DXT3') {
      formatName = 'DXT3 (BC2)';
      rgba = decodeDXT3(view, 128, width, height);
    } else if (fourCCStr === 'DXT5') {
      formatName = 'DXT5 (BC3)';
      rgba = decodeDXT5(view, 128, width, height);
    } else if (fourCCStr === 'DX10') {
      throw new Error(
        'This file uses a DX10 extended header (such as BC7 or BC4/BC5). Only DX9 formats (DXT1, DXT3, DXT5, uncompressed RGBA32/RGB24) are supported.'
      );
    } else {
      throw new Error(
        `Unsupported DDS compression format "${fourCCStr}". Supported formats: DXT1, DXT3, DXT5, and uncompressed RGBA32/BGRA32/RGB24/BGR24.`
      );
    }
  } else if (pfFlags & DDPF_RGB) {
    if (pfRGBBitCount === 32 || pfRGBBitCount === 24) {
      const isBGRA = pfBMask === 0x000000FF && pfRMask === 0x00FF0000;
      formatName = `${pfRGBBitCount}-bit ${isBGRA ? 'BGR' : 'RGB'}${pfRGBBitCount === 32 ? 'A' : ''}`;
      rgba = decodeUncompressed(view, 128, width, height, pfRGBBitCount, pfRMask, pfGMask, pfBMask, pfAMask);
    } else {
      throw new Error(
        `Unsupported uncompressed bit depth (${pfRGBBitCount}-bit). Only 32-bit RGBA/BGRA and 24-bit RGB/BGR are supported.`
      );
    }
  } else {
    throw new Error('Unsupported DDS pixel format. Supported formats: DXT1, DXT3, DXT5, and uncompressed RGBA32/RGB24.');
  }

  return { width, height, mipMapCount, formatName, rgba };
}

// =========================================================================
// DDS Encoder (DXT1, DXT5, Uncompressed RGBA32 + optional mipmaps)
// =========================================================================

function encodeColorBlock(pixels, writeFn, offset, isDXT1) {
  let minR = 255, minG = 255, minB = 255;
  let maxR = 0, maxG = 0, maxB = 0;

  for (let i = 0; i < 16; i++) {
    const p = i * 4;
    const r = pixels[p], g = pixels[p + 1], b = pixels[p + 2];
    if (r < minR) minR = r;
    if (g < minG) minG = g;
    if (b < minB) minB = b;
    if (r > maxR) maxR = r;
    if (g > maxG) maxG = g;
    if (b > maxB) maxB = b;
  }

  let c0 = rgbaToRgb565(maxR, maxG, maxB);
  let c1 = rgbaToRgb565(minR, minG, minB);

  if (c0 < c1) {
    const tmp = c0; c0 = c1; c1 = tmp;
  }

  if (isDXT1 && c0 === c1) {
    if (c0 < 0xFFFF) c0++;
    else c1--;
  }

  const col0 = rgb565ToRgba(c0);
  const col1 = rgb565ToRgba(c1);
  const palette = [
    col0,
    col1,
    [
      Math.floor((2 * col0[0] + col1[0]) / 3),
      Math.floor((2 * col0[1] + col1[1]) / 3),
      Math.floor((2 * col0[2] + col1[2]) / 3)
    ],
    [
      Math.floor((col0[0] + 2 * col1[0]) / 3),
      Math.floor((col0[1] + 2 * col1[1]) / 3),
      Math.floor((col0[2] + 2 * col1[2]) / 3)
    ]
  ];

  let indices = 0;
  for (let i = 0; i < 16; i++) {
    const p = i * 4;
    const r = pixels[p], g = pixels[p + 1], b = pixels[p + 2];
    let bestIdx = 0;
    let bestDist = Infinity;
    for (let k = 0; k < 4; k++) {
      const dr = r - palette[k][0];
      const dg = g - palette[k][1];
      const db = b - palette[k][2];
      const dist = dr * dr + dg * dg + db * db;
      if (dist < bestDist) {
        bestDist = dist;
        bestIdx = k;
      }
    }
    indices |= (bestIdx << (i * 2));
  }

  writeFn.setUint16(offset, c0, true);
  writeFn.setUint16(offset + 2, c1, true);
  writeFn.setUint32(offset + 4, indices >>> 0, true);
}

function encodeDXT1Mip(rgba, width, height) {
  const blocksX = Math.max(1, (width + 3) >> 2);
  const blocksY = Math.max(1, (height + 3) >> 2);
  const buf = new ArrayBuffer(blocksX * blocksY * 8);
  const view = new DataView(buf);
  const block = new Uint8Array(64);
  let pos = 0;

  for (let by = 0; by < blocksY; by++) {
    for (let bx = 0; bx < blocksX; bx++) {
      for (let py = 0; py < 4; py++) {
        const y = Math.min(height - 1, by * 4 + py);
        for (let px = 0; px < 4; px++) {
          const x = Math.min(width - 1, bx * 4 + px);
          const src = (y * width + x) * 4;
          const dst = (py * 4 + px) * 4;
          block[dst] = rgba[src];
          block[dst + 1] = rgba[src + 1];
          block[dst + 2] = rgba[src + 2];
          block[dst + 3] = 255;
        }
      }
      encodeColorBlock(block, view, pos, true);
      pos += 8;
    }
  }
  return new Uint8Array(buf);
}

function encodeDXT5Mip(rgba, width, height) {
  const blocksX = Math.max(1, (width + 3) >> 2);
  const blocksY = Math.max(1, (height + 3) >> 2);
  const buf = new ArrayBuffer(blocksX * blocksY * 16);
  const view = new DataView(buf);
  const block = new Uint8Array(64);
  let pos = 0;

  for (let by = 0; by < blocksY; by++) {
    for (let bx = 0; bx < blocksX; bx++) {
      let minA = 255, maxA = 0;
      for (let py = 0; py < 4; py++) {
        const y = Math.min(height - 1, by * 4 + py);
        for (let px = 0; px < 4; px++) {
          const x = Math.min(width - 1, bx * 4 + px);
          const src = (y * width + x) * 4;
          const dst = (py * 4 + px) * 4;
          const a = rgba[src + 3];
          block[dst] = rgba[src];
          block[dst + 1] = rgba[src + 1];
          block[dst + 2] = rgba[src + 2];
          block[dst + 3] = a;
          if (a < minA) minA = a;
          if (a > maxA) maxA = a;
        }
      }

      const a0 = maxA;
      const a1 = minA;
      view.setUint8(pos, a0);
      view.setUint8(pos + 1, a1);

      const alphas = [
        a0,
        a1,
        Math.floor((6 * a0 + 1 * a1) / 7),
        Math.floor((5 * a0 + 2 * a1) / 7),
        Math.floor((4 * a0 + 3 * a1) / 7),
        Math.floor((3 * a0 + 4 * a1) / 7),
        Math.floor((2 * a0 + 5 * a1) / 7),
        Math.floor((1 * a0 + 6 * a1) / 7)
      ];

      let alphaBits = 0n;
      for (let i = 0; i < 16; i++) {
        const a = block[i * 4 + 3];
        let bestIdx = 0;
        let bestDist = Infinity;
        for (let k = 0; k < 8; k++) {
          const d = Math.abs(a - alphas[k]);
          if (d < bestDist) {
            bestDist = d;
            bestIdx = k;
          }
        }
        alphaBits |= BigInt(bestIdx) << BigInt(i * 3);
      }

      for (let i = 0; i < 6; i++) {
        view.setUint8(pos + 2 + i, Number((alphaBits >> BigInt(i * 8)) & 0xFFn));
      }

      encodeColorBlock(block, view, pos + 8, false);
      pos += 16;
    }
  }
  return new Uint8Array(buf);
}

function encodeRGBA32Mip(rgba) {
  return new Uint8Array(rgba.buffer.slice(rgba.byteOffset, rgba.byteOffset + rgba.byteLength));
}

function generateMipChain(sourceCanvas, wantMipmaps) {
  const levels = [];
  let w = sourceCanvas.width;
  let h = sourceCanvas.height;

  const ctx = sourceCanvas.getContext('2d', { willReadFrequently: true });
  levels.push({ width: w, height: h, data: ctx.getImageData(0, 0, w, h).data });

  if (!wantMipmaps) return levels;

  let prevCanvas = sourceCanvas;
  while (w > 1 || h > 1) {
    const nw = Math.max(1, Math.floor(w / 2));
    const nh = Math.max(1, Math.floor(h / 2));
    const c = document.createElement('canvas');
    c.width = nw;
    c.height = nh;
    const cctx = c.getContext('2d', { willReadFrequently: true });
    cctx.imageSmoothingEnabled = true;
    cctx.imageSmoothingQuality = 'high';
    cctx.drawImage(prevCanvas, 0, 0, nw, nh);
    levels.push({ width: nw, height: nh, data: cctx.getImageData(0, 0, nw, nh).data });
    prevCanvas = c;
    w = nw;
    h = nh;
  }
  return levels;
}

function buildDDSFile(sourceCanvas, format, wantMipmaps) {
  const mips = generateMipChain(sourceCanvas, wantMipmaps);
  const chunks = [];
  let totalDataSize = 0;

  for (const mip of mips) {
    let encoded;
    if (format === 'DXT1') encoded = encodeDXT1Mip(mip.data, mip.width, mip.height);
    else if (format === 'DXT5') encoded = encodeDXT5Mip(mip.data, mip.width, mip.height);
    else encoded = encodeRGBA32Mip(mip.data);
    chunks.push(encoded);
    totalDataSize += encoded.byteLength;
  }

  const headerBuf = new ArrayBuffer(128);
  const view = new DataView(headerBuf);

  const width = sourceCanvas.width;
  const height = sourceCanvas.height;
  const isCompressed = format === 'DXT1' || format === 'DXT5';

  view.setUint32(0, 0x20534444, true);
  view.setUint32(4, 124, true);

  let flags = 0x1 | 0x2 | 0x4 | 0x1000;
  if (isCompressed) flags |= 0x80000;
  else flags |= 0x8;
  if (mips.length > 1) flags |= 0x20000;

  view.setUint32(8, flags, true);
  view.setUint32(12, height, true);
  view.setUint32(16, width, true);
  view.setUint32(20, isCompressed ? chunks[0].byteLength : width * 4, true);
  view.setUint32(24, 0, true);
  view.setUint32(28, mips.length > 1 ? mips.length : 0, true);

  view.setUint32(76, 32, true);
  if (isCompressed) {
    view.setUint32(80, 0x4, true);
    view.setUint32(84, stringToFourCC(format), true);
  } else {
    view.setUint32(80, 0x41, true);
    view.setUint32(84, 0, true);
    view.setUint32(88, 32, true);
    view.setUint32(92, 0x000000FF, true);
    view.setUint32(96, 0x0000FF00, true);
    view.setUint32(100, 0x00FF0000, true);
    view.setUint32(104, 0xFF000000, true);
  }

  let caps = 0x1000;
  if (mips.length > 1) caps |= 0x8 | 0x400000;
  view.setUint32(108, caps, true);

  const finalBytes = new Uint8Array(128 + totalDataSize);
  finalBytes.set(new Uint8Array(headerBuf), 0);
  let writePos = 128;
  for (const chunk of chunks) {
    finalBytes.set(chunk, writePos);
    writePos += chunk.byteLength;
  }

  return new Blob([finalBytes], { type: 'application/octet-stream' });
}

// =========================================================================
// UI Wiring: DDS -> PNG
// =========================================================================

const ddsDropZone = document.getElementById('ddsDropZone');
const ddsFileInput = document.getElementById('ddsFileInput');
const ddsStatus = document.getElementById('ddsStatus');
const ddsInfo = document.getElementById('ddsInfo');
const ddsDims = document.getElementById('ddsDims');
const ddsFmt = document.getElementById('ddsFmt');
const ddsMips = document.getElementById('ddsMips');
const ddsSize = document.getElementById('ddsSize');
const ddsPreviewCanvas = document.getElementById('ddsPreviewCanvas');
const ddsPlaceholder = document.getElementById('ddsPlaceholder');
const downloadPngBtn = document.getElementById('downloadPngBtn');

let currentDdsBaseName = 'texture';

function setupDropZone(zone, input, onFile) {
  zone.addEventListener('click', () => input.click());
  zone.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      input.click();
    }
  });
  input.addEventListener('change', (e) => {
    if (e.target.files && e.target.files[0]) onFile(e.target.files[0]);
  });
  zone.addEventListener('dragover', (e) => {
    e.preventDefault();
    zone.classList.add('dds-dropzone--dragover');
  });
  zone.addEventListener('dragleave', () => {
    zone.classList.remove('dds-dropzone--dragover');
  });
  zone.addEventListener('drop', (e) => {
    e.preventDefault();
    zone.classList.remove('dds-dropzone--dragover');
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      onFile(e.dataTransfer.files[0]);
    }
  });
}

function handleDDSFile(file) {
  hideStatus(ddsStatus);
  currentDdsBaseName = stripExtension(file.name);

  const reader = new FileReader();
  reader.onload = (e) => {
    try {
      const result = parseDDS(e.target.result);
      ddsPreviewCanvas.width = result.width;
      ddsPreviewCanvas.height = result.height;
      const ctx = ddsPreviewCanvas.getContext('2d');
      const imgData = new ImageData(result.rgba, result.width, result.height);
      ctx.putImageData(imgData, 0, 0);

      ddsPlaceholder.classList.add('dds-hidden');
      ddsInfo.classList.remove('dds-hidden');
      ddsDims.textContent = `${result.width} \u00d7 ${result.height}`;
      ddsFmt.textContent = result.formatName;
      ddsMips.textContent = result.mipMapCount;
      ddsSize.textContent = formatBytes(file.size);
      downloadPngBtn.disabled = false;

      showStatus(ddsStatus, `Decoded "${file.name}" successfully.`, 'success');
    } catch (err) {
      downloadPngBtn.disabled = true;
      ddsInfo.classList.add('dds-hidden');
      ddsPlaceholder.classList.remove('dds-hidden');
      ddsPreviewCanvas.width = 0;
      ddsPreviewCanvas.height = 0;
      showStatus(ddsStatus, err.message, 'error');
    }
  };
  reader.onerror = () => showStatus(ddsStatus, 'Failed to read the file.', 'error');
  reader.readAsArrayBuffer(file);
}

setupDropZone(ddsDropZone, ddsFileInput, handleDDSFile);

downloadPngBtn.addEventListener('click', () => {
  ddsPreviewCanvas.toBlob((blob) => {
    if (blob) triggerDownload(blob, `${currentDdsBaseName}.png`);
  }, 'image/png');
});

// =========================================================================
// UI Wiring: PNG -> DDS
// =========================================================================

const pngDropZone = document.getElementById('pngDropZone');
const pngFileInput = document.getElementById('pngFileInput');
const pngStatus = document.getElementById('pngStatus');
const pngInfo = document.getElementById('pngInfo');
const pngDims = document.getElementById('pngDims');
const pngName = document.getElementById('pngName');
const pngPreviewCanvas = document.getElementById('pngPreviewCanvas');
const pngPlaceholder = document.getElementById('pngPlaceholder');
const ddsExportFormat = document.getElementById('ddsExportFormat');
const generateMipmaps = document.getElementById('generateMipmaps');
const downloadDdsBtn = document.getElementById('downloadDdsBtn');

let currentPngBaseName = 'texture';
let loadedSourceCanvas = null;

function handleImageFile(file) {
  hideStatus(pngStatus);
  currentPngBaseName = stripExtension(file.name);

  const url = URL.createObjectURL(file);
  const img = new Image();
  img.onload = () => {
    URL.revokeObjectURL(url);
    loadedSourceCanvas = document.createElement('canvas');
    loadedSourceCanvas.width = img.naturalWidth;
    loadedSourceCanvas.height = img.naturalHeight;
    loadedSourceCanvas.getContext('2d').drawImage(img, 0, 0);

    pngPreviewCanvas.width = img.naturalWidth;
    pngPreviewCanvas.height = img.naturalHeight;
    pngPreviewCanvas.getContext('2d').drawImage(img, 0, 0);

    pngPlaceholder.classList.add('dds-hidden');
    pngInfo.classList.remove('dds-hidden');
    pngDims.textContent = `${img.naturalWidth} \u00d7 ${img.naturalHeight}`;
    pngName.textContent = file.name;
    downloadDdsBtn.disabled = false;

    showStatus(
      pngStatus,
      `Loaded "${file.name}" (${img.naturalWidth}\u00d7${img.naturalHeight}). Ready to export.`,
      'success'
    );
  };
  img.onerror = () => {
    URL.revokeObjectURL(url);
    downloadDdsBtn.disabled = true;
    showStatus(pngStatus, 'Could not load image file. Please select a valid PNG, JPG, or BMP.', 'error');
  };
  img.src = url;
}

setupDropZone(pngDropZone, pngFileInput, handleImageFile);

downloadDdsBtn.addEventListener('click', () => {
  if (!loadedSourceCanvas) return;
  try {
    const format = ddsExportFormat.value;
    const wantMips = generateMipmaps.checked;
    const blob = buildDDSFile(loadedSourceCanvas, format, wantMips);
    triggerDownload(blob, `${currentPngBaseName}.dds`);
    showStatus(
      pngStatus,
      `Exported ${currentPngBaseName}.dds (${format}${wantMips ? ', with mipmaps' : ''}, ${formatBytes(blob.size)}).`,
      'success'
    );
  } catch (err) {
    showStatus(pngStatus, `Export failed: ${err.message}`, 'error');
  }
});
