import { chmodSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const PNG_SIGNATURE = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
const MAX_IMAGE_BYTES = 1_048_576;
const MAX_DIMENSION = 1024;

const CRC_TABLE = new Uint32Array(256);
for (let n = 0; n < 256; n++) {
  let c = n;
  for (let k = 0; k < 8; k++) {
    c = (c & 1) !== 0 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  }
  CRC_TABLE[n] = c >>> 0;
}

function computeCrc32(buf: Buffer): number {
  let crc = 0xffffffff;
  for (let i = 0; i < buf.byteLength; i++) {
    crc = CRC_TABLE[(crc ^ buf[i]) & 0xff] ^ (crc >>> 8);
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function validatePngImage(bytes: Buffer): void {
  if (bytes.byteLength < 64 || bytes.byteLength > MAX_IMAGE_BYTES) {
    throw new Error(`Invalid image byte length: ${bytes.byteLength}`);
  }
  if (!bytes.subarray(0, 8).equals(PNG_SIGNATURE)) {
    throw new Error('Invalid PNG signature');
  }

  let offset = 8;
  let sawIhdr = false;
  let sawIdat = false;
  let sawIend = false;

  while (offset < bytes.byteLength) {
    if (offset + 12 > bytes.byteLength) {
      throw new Error('Truncated PNG chunk header');
    }
    const length = bytes.readUInt32BE(offset);
    const type = bytes.subarray(offset + 4, offset + 8).toString('ascii');
    const chunkEnd = offset + 8 + length;
    if (chunkEnd + 4 > bytes.byteLength) {
      throw new Error(`Truncated PNG chunk ${type}`);
    }
    const expectedCrc = bytes.readUInt32BE(chunkEnd);
    const actualCrc = computeCrc32(bytes.subarray(offset + 4, chunkEnd));
    if (expectedCrc !== actualCrc) {
      throw new Error(`CRC32 mismatch in PNG chunk ${type}`);
    }

    if (offset === 8) {
      if (type !== 'IHDR' || length !== 13) {
        throw new Error(`Expected 13-byte IHDR first, found ${type}`);
      }
      const width = bytes.readUInt32BE(offset + 8);
      const height = bytes.readUInt32BE(offset + 12);
      if (width < 1 || width > MAX_DIMENSION || height < 1 || height > MAX_DIMENSION) {
        throw new Error(`Dimensions ${width}x${height} out of bounds`);
      }
      sawIhdr = true;
    } else if (type === 'IDAT') {
      sawIdat = true;
    } else if (type === 'IEND') {
      sawIend = true;
      if (chunkEnd + 4 !== bytes.byteLength) {
        throw new Error('Trailing bytes after IEND chunk');
      }
    }

    offset = chunkEnd + 4;
  }

  if (!sawIhdr || !sawIdat || !sawIend) {
    throw new Error('Incomplete PNG stream');
  }
}

function run(): void {
  const sourcePath = fileURLToPath(new URL('./entry.png', import.meta.url));
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
  const outputPath = join(outputDir, 'entry.png');

  const imageBytes = readFileSync(sourcePath);
  validatePngImage(imageBytes);

  mkdirSync(dirname(outputPath), { recursive: true, mode: 0o755 });
  writeFileSync(outputPath, imageBytes, { mode: 0o644 });
  try {
    chmodSync(outputPath, 0o644);
  } catch {
    // Windows ignores POSIX mode bits; Linux container applies 0644.
  }
}

run();
