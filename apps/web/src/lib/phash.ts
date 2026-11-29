/**
 * Client-Side Perceptual Hash (pHash) Engine
 * -------------------------------------------------------------
 * 1. Resizes input image to 32x32 grayscale
 * 2. Applies 2D Discrete Cosine Transform (DCT)
 * 3. Extracts top-left 8x8 frequency matrix (excluding DC 0,0)
 * 4. Generates 64-bit perceptual fingerprint binary & hex string
 * 5. Computes Hamming distance and subpixel similarity %
 */

export interface PHashResult {
  hex: string;
  bits: number[]; // 64 bits (0 or 1)
  dctMatrix?: number[][];
}

export async function computePHashFromUrl(imageUrl: string): Promise<PHashResult> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      try {
        const result = computePHashFromImage(img);
        resolve(result);
      } catch (err) {
        reject(err);
      }
    };
    img.onerror = () => reject(new Error("Failed to load image for pHash"));
    img.src = imageUrl;
  });
}

export function computePHashFromImage(img: HTMLImageElement | HTMLCanvasElement): PHashResult {
  const size = 32;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Could not create 2D canvas context");

  // Draw & downscale
  ctx.drawImage(img, 0, 0, size, size);
  const imgData = ctx.getImageData(0, 0, size, size);
  const gray: number[][] = [];

  // Convert to grayscale 32x32 matrix
  for (let y = 0; y < size; y++) {
    const row: number[] = [];
    for (let x = 0; x < size; x++) {
      const idx = (y * size + x) * 4;
      const r = imgData.data[idx];
      const g = imgData.data[idx + 1];
      const b = imgData.data[idx + 2];
      // ITU-R 601-2 luma transform
      const val = 0.299 * r + 0.587 * g + 0.114 * b;
      row.push(val);
    }
    gray.push(row);
  }

  // 32x32 DCT (Discrete Cosine Transform)
  const dct: number[][] = [];
  const c: number[] = new Array(size).fill(1);
  c[0] = 1 / Math.sqrt(2);

  for (let u = 0; u < 8; u++) {
    const dctRow: number[] = [];
    for (let v = 0; v < 8; v++) {
      let sum = 0;
      for (let x = 0; x < size; x++) {
        for (let y = 0; y < size; y++) {
          sum +=
            gray[y][x] *
            Math.cos(((2 * x + 1) * u * Math.PI) / (2 * size)) *
            Math.cos(((2 * y + 1) * v * Math.PI) / (2 * size));
        }
      }
      sum *= (2 / size) * c[u] * c[v];
      dctRow.push(sum);
    }
    dct.push(dctRow);
  }

  // Extract top-left 8x8 (64 coefficients)
  const vals: number[] = [];
  for (let u = 0; u < 8; u++) {
    for (let v = 0; v < 8; v++) {
      // Exclude DC component (0,0) from median/mean calculation
      if (u === 0 && v === 0) continue;
      vals.push(dct[u][v]);
    }
  }

  // Calculate median
  const sorted = [...vals].sort((a, b) => a - b);
  const median = sorted[Math.floor(sorted.length / 2)];

  // Generate 64 bits (1 if >= median, 0 otherwise)
  const bits: number[] = [];
  let hexStr = "";
  let currentNibble = 0;

  for (let i = 0; i < 64; i++) {
    const u = Math.floor(i / 8);
    const v = i % 8;
    const bit = dct[u][v] > median ? 1 : 0;
    bits.push(bit);

    currentNibble = (currentNibble << 1) | bit;
    if (i % 4 === 3) {
      hexStr += currentNibble.toString(16);
      currentNibble = 0;
    }
  }

  return {
    hex: hexStr.padStart(16, "0").toUpperCase(),
    bits,
    dctMatrix: dct,
  };
}

export function hammingDistance(hex1: string, hex2: string): number {
  if (hex1.length !== hex2.length) return 64;
  let dist = 0;
  for (let i = 0; i < hex1.length; i++) {
    const n1 = parseInt(hex1[i], 16);
    const n2 = parseInt(hex2[i], 16);
    let xor = n1 ^ n2;
    while (xor > 0) {
      dist += xor & 1;
      xor >>= 1;
    }
  }
  return dist;
}

export function similarityFromDistance(distance: number): number {
  // 64-bit max distance -> percentage
  const sim = Math.max(0, Math.min(100, Math.round(((64 - distance) / 64) * 100 * 10) / 10));
  return sim;
}

export interface ScannedItem {
  filename: string;
  width: number;
  height: number;
  fileSize: number;
  format: string;
  thumbnail: string;
  phash: string;
  bits: number[];
}

export async function runClientSideScan(
  files: File[],
  threshold: number,
  onProgress?: (pct: number) => void
): Promise<{
  totalImages: number;
  uniqueImages: number;
  spaceSaveable: number;
  duplicateGroups: Array<{
    groupId: number;
    files: Array<{
      filename: string;
      similarity: number;
      width: number;
      height: number;
      fileSize: number;
      format: string;
      isBest: boolean;
      thumbnail: string | null;
      phash: string;
      bits: number[];
    }>;
  }>;
}> {
  const items: ScannedItem[] = [];

  for (let i = 0; i < files.length; i++) {
    const f = files[i];
    const url = URL.createObjectURL(f);

    const dims = await new Promise<{ w: number; h: number }>((resolve) => {
      const img = new Image();
      img.onload = () => resolve({ w: img.naturalWidth, h: img.naturalHeight });
      img.onerror = () => resolve({ w: 800, h: 600 });
      img.src = url;
    });

    const phashRes = await computePHashFromUrl(url).catch(() => ({
      hex: "0000000000000000",
      bits: new Array(64).fill(0),
    }));

    const ext = f.name.split(".").pop()?.toLowerCase() ?? "jpg";

    items.push({
      filename: f.name,
      width: dims.w,
      height: dims.h,
      fileSize: f.size,
      format: ext,
      thumbnail: url,
      phash: phashRes.hex,
      bits: phashRes.bits,
    });

    if (onProgress) {
      onProgress(Math.round(((i + 1) / files.length) * 100));
    }
  }

  // Group by pHash Hamming Distance <= threshold
  const visited = new Set<number>();
  const duplicateGroups: Array<{
    groupId: number;
    files: Array<{
      filename: string;
      similarity: number;
      width: number;
      height: number;
      fileSize: number;
      format: string;
      isBest: boolean;
      thumbnail: string | null;
      phash: string;
      bits: number[];
    }>;
  }> = [];

  let groupIdCounter = 1;
  let spaceSaveable = 0;

  for (let i = 0; i < items.length; i++) {
    if (visited.has(i)) continue;
    const currentGroupIndices = [i];

    for (let j = i + 1; j < items.length; j++) {
      if (visited.has(j)) continue;
      const dist = hammingDistance(items[i].phash, items[j].phash);
      if (dist <= threshold) {
        currentGroupIndices.push(j);
      }
    }

    if (currentGroupIndices.length > 1) {
      for (const idx of currentGroupIndices) visited.add(idx);

      // Determine best (highest resolution x fileSize balance)
      let bestIdxInGroup = 0;
      let maxScore = -1;
      for (let k = 0; k < currentGroupIndices.length; k++) {
        const it = items[currentGroupIndices[k]];
        const score = it.width * it.height + it.fileSize * 0.1;
        if (score > maxScore) {
          maxScore = score;
          bestIdxInGroup = k;
        }
      }

      const baseItem = items[currentGroupIndices[0]];
      const groupFiles = currentGroupIndices.map((idx, k) => {
        const it = items[idx];
        const dist = hammingDistance(baseItem.phash, it.phash);
        const similarity = similarityFromDistance(dist);
        return {
          filename: it.filename,
          similarity: k === 0 ? 100 : similarity,
          width: it.width,
          height: it.height,
          fileSize: it.fileSize,
          format: it.format,
          isBest: k === bestIdxInGroup,
          thumbnail: it.thumbnail,
          phash: it.phash,
          bits: it.bits,
        };
      });

      // Calculate potential space savings
      let groupSaveable = 0;
      for (let k = 0; k < groupFiles.length; k++) {
        if (k !== bestIdxInGroup) {
          groupSaveable += groupFiles[k].fileSize;
        }
      }
      spaceSaveable += groupSaveable;

      duplicateGroups.push({
        groupId: groupIdCounter++,
        files: groupFiles,
      });
    }
  }

  const duplicatesCount = duplicateGroups.reduce((acc, g) => acc + g.files.length, 0);
  const uniqueImages = items.length - duplicatesCount;

  return {
    totalImages: items.length,
    uniqueImages,
    spaceSaveable,
    duplicateGroups,
  };
}

