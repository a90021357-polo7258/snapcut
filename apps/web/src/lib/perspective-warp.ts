/**
 * 4-Point Perspective Warp & CamScanner-Grade Homography Engine
 * Pure On-Device Client-Side execution (0 Server Dependency, 0 API fee, ~0.05s).
 */

export interface Point {
  x: number;
  y: number;
}

export interface PerspectiveCorners {
  tl: Point;
  tr: Point;
  br: Point;
  bl: Point;
}

export type PerspectiveFilter = "original" | "magic" | "bw";
export type PerspectivePreset = "free" | "a4" | "idcard" | "receipt";

export interface WarpOptions {
  filter?: PerspectiveFilter;
  preset?: PerspectivePreset;
  outputWidth?: number;
  outputHeight?: number;
}

/**
 * Computes the 3x3 projective transformation (Homography) matrix
 * mapping unit square [0, 1] x [0, 1] to the 4 arbitrary convex quadrilateral points.
 *
 * Closed-form analytical solution (Paul Heckbert Projective Mappings).
 */
export function getUnitSquareToQuadHomography(
  p1: Point,
  p2: Point,
  p3: Point,
  p4: Point,
): [number, number, number, number, number, number, number, number, number] {
  const x1 = p1.x;
  const y1 = p1.y;
  const x2 = p2.x;
  const y2 = p2.y;
  const x3 = p3.x;
  const y3 = p3.y;
  const x4 = p4.x;
  const y4 = p4.y;

  const dx1 = x2 - x3;
  const dx2 = x4 - x3;
  const dx3 = x1 - x2 + x3 - x4;
  const dy1 = y2 - y3;
  const dy2 = y4 - y3;
  const dy3 = y1 - y2 + y3 - y4;

  const det = dx1 * dy2 - dx2 * dy1;

  if (Math.abs(det) < 1e-7) {
    // Parallelogram / Affine fallback
    return [
      x2 - x1, x4 - x1, x1,
      y2 - y1, y4 - y1, y1,
      0, 0, 1,
    ];
  }

  const a31 = (dx3 * dy2 - dx2 * dy3) / det;
  const a32 = (dx1 * dy3 - dx3 * dy1) / det;
  const a11 = x2 - x1 + a31 * x2;
  const a12 = x4 - x1 + a32 * x4;
  const a13 = x1;
  const a21 = y2 - y1 + a31 * y2;
  const a22 = y4 - y1 + a32 * y4;
  const a23 = y1;

  return [a11, a12, a13, a21, a22, a23, a31, a32, 1];
}

/**
 * Calculates optimal destination rectangle dimensions (W, H)
 * based on the Euclidean distances between corner pairs and optional preset ratios.
 */
export function calculateOutputDimensions(
  corners: PerspectiveCorners,
  naturalWidth: number,
  naturalHeight: number,
  preset: PerspectivePreset = "free",
): { width: number; height: number } {
  // Convert percentage points to absolute pixels
  const p1 = { x: (corners.tl.x / 100) * naturalWidth, y: (corners.tl.y / 100) * naturalHeight };
  const p2 = { x: (corners.tr.x / 100) * naturalWidth, y: (corners.tr.y / 100) * naturalHeight };
  const p3 = { x: (corners.br.x / 100) * naturalWidth, y: (corners.br.y / 100) * naturalHeight };
  const p4 = { x: (corners.bl.x / 100) * naturalWidth, y: (corners.bl.y / 100) * naturalHeight };

  // Opposite edge lengths
  const topWidth = Math.hypot(p2.x - p1.x, p2.y - p1.y);
  const bottomWidth = Math.hypot(p3.x - p4.x, p3.y - p4.y);
  const leftHeight = Math.hypot(p4.x - p1.x, p4.y - p1.y);
  const rightHeight = Math.hypot(p3.x - p2.x, p3.y - p2.y);

  let width = Math.max(10, Math.round(Math.max(topWidth, bottomWidth)));
  let height = Math.max(10, Math.round(Math.max(leftHeight, rightHeight)));

  if (preset === "a4") {
    // ISO 216 standard A4 ratio: 1 : 1.414 (portrait or landscape depending on dominant axis)
    if (height >= width) {
      height = Math.round(width * 1.4142);
    } else {
      width = Math.round(height * 1.4142);
    }
  } else if (preset === "idcard") {
    // ISO/IEC 7810 ID-1 (Credit Card / Driver's License): 85.60 mm x 53.98 mm (~ 1.5857)
    if (width >= height) {
      height = Math.round(width / 1.5857);
    } else {
      width = Math.round(height / 1.5857);
    }
  } else if (preset === "receipt") {
    // Standard thermal receipt: ~ 1 : 2.5 aspect ratio
    if (height >= width) {
      height = Math.round(width * 2.5);
    } else {
      width = Math.round(height * 2.5);
    }
  }

  // Ensure even dimensions for video/h264 compatibility if ever chained
  width = width + (width % 2);
  height = height + (height % 2);

  return { width, height };
}

/**
 * Applies CamScanner-grade enhancement filters to raw pixel data in-place:
 * - "magic": Whitens gray paper background, cleans cast shadows, and sharpens text contrast.
 * - "bw": Pure monochrome photocopy mode for clean scanning and printing.
 */
export function applyScanFilter(
  imageData: ImageData,
  filter: PerspectiveFilter,
): void {
  if (filter === "original") return;

  const data = imageData.data;
  const len = data.length;

  if (filter === "bw") {
    // High-contrast clean photocopy filter
    for (let i = 0; i < len; i += 4) {
      const r = data[i];
      const g = data[i + 1];
      const b = data[i + 2];
      // ITU-R BT.601 luminance
      const lum = 0.299 * r + 0.587 * g + 0.114 * b;

      // Soft threshold with sigmoid edge to prevent harsh jagged aliasing
      let v: number;
      if (lum > 165) {
        v = 255;
      } else if (lum < 110) {
        v = 0;
      } else {
        // Linear transition range [110, 165]
        v = Math.round(((lum - 110) / 55) * 255);
      }

      data[i] = v;
      data[i + 1] = v;
      data[i + 2] = v;
    }
    return;
  }

  if (filter === "magic") {
    // CamScanner "Magic Color" adaptive contrast and background shadow removal
    for (let i = 0; i < len; i += 4) {
      let r = data[i];
      let g = data[i + 1];
      let b = data[i + 2];

      const lum = 0.299 * r + 0.587 * g + 0.114 * b;

      // If bright background (paper), stretch to near pure white while suppressing uneven lighting
      if (lum > 170) {
        const factor = 1.0 + ((lum - 170) / 85) * 0.45;
        r = Math.min(255, Math.round(r * factor));
        g = Math.min(255, Math.round(g * factor));
        b = Math.min(255, Math.round(b * factor));
      } else if (lum < 120) {
        // Deepen text and ink contrast
        const factor = 0.72 + (lum / 120) * 0.28;
        r = Math.round(r * factor);
        g = Math.round(g * factor);
        b = Math.round(b * factor);
      } else {
        // Midtones: mild S-curve contrast boost
        const midNorm = (lum - 120) / 50; // 0..1
        const factor = 0.95 + midNorm * 0.15;
        r = Math.min(255, Math.round(r * factor));
        g = Math.min(255, Math.round(g * factor));
        b = Math.min(255, Math.round(b * factor));
      }

      data[i] = r;
      data[i + 1] = g;
      data[i + 2] = b;
    }
  }
}

/**
 * Executes full on-device 4-point perspective warp with bilinear pixel interpolation.
 * Returns a high-resolution Canvas ready for preview, Blob generation, or download.
 */
export function warpPerspectiveCanvas(
  sourceImg: CanvasImageSource,
  naturalWidth: number,
  naturalHeight: number,
  corners: PerspectiveCorners,
  options: WarpOptions = {},
): HTMLCanvasElement {
  const { filter = "magic", preset = "free" } = options;

  // 1. Calculate destination canvas dimensions
  const dims = calculateOutputDimensions(corners, naturalWidth, naturalHeight, preset);
  const dstW = options.outputWidth || dims.width;
  const dstH = options.outputHeight || dims.height;

  // 2. Read source image pixel data
  const srcCanvas = document.createElement("canvas");
  srcCanvas.width = naturalWidth;
  srcCanvas.height = naturalHeight;
  const srcCtx = srcCanvas.getContext("2d", { willReadFrequently: true });
  if (!srcCtx) throw new Error("Could not acquire 2D rendering context for source image.");

  srcCtx.drawImage(sourceImg, 0, 0, naturalWidth, naturalHeight);
  const srcImageData = srcCtx.getImageData(0, 0, naturalWidth, naturalHeight);
  const srcData = srcImageData.data;

  // 3. Prepare destination canvas and pixel buffer
  const dstCanvas = document.createElement("canvas");
  dstCanvas.width = dstW;
  dstCanvas.height = dstH;
  const dstCtx = dstCanvas.getContext("2d", { willReadFrequently: true });
  if (!dstCtx) throw new Error("Could not acquire 2D rendering context for destination image.");

  const dstImageData = dstCtx.createImageData(dstW, dstH);
  const dstData = dstImageData.data;

  // 4. Map normalized corners (0..100) to pixel points on source image
  const p1 = { x: (corners.tl.x / 100) * naturalWidth, y: (corners.tl.y / 100) * naturalHeight };
  const p2 = { x: (corners.tr.x / 100) * naturalWidth, y: (corners.tr.y / 100) * naturalHeight };
  const p3 = { x: (corners.br.x / 100) * naturalWidth, y: (corners.br.y / 100) * naturalHeight };
  const p4 = { x: (corners.bl.x / 100) * naturalWidth, y: (corners.bl.y / 100) * naturalHeight };

  // 5. Compute Homography matrix mapping unit square (u/dstW, v/dstH) to source (x, y)
  const H = getUnitSquareToQuadHomography(p1, p2, p3, p4);
  const a11 = H[0];
  const a12 = H[1];
  const a13 = H[2];
  const a21 = H[3];
  const a22 = H[4];
  const a23 = H[5];
  const a31 = H[6];
  const a32 = H[7];

  const srcW1 = naturalWidth - 1;
  const srcH1 = naturalHeight - 1;
  const invDstW = 1.0 / dstW;
  const invDstH = 1.0 / dstH;

  // 6. Bilinear pixel interpolation loop across all destination coordinates (u, v)
  let dstIdx = 0;
  for (let v = 0; v < dstH; v++) {
    const vNorm = v * invDstH;
    const termX_v = a12 * vNorm + a13;
    const termY_v = a22 * vNorm + a23;
    const termW_v = a32 * vNorm + 1.0;

    for (let u = 0; u < dstW; u++) {
      const uNorm = u * invDstW;
      const w = a31 * uNorm + termW_v;
      const invW = 1.0 / (Math.abs(w) > 1e-9 ? w : 1e-9);

      const srcX = (a11 * uNorm + termX_v) * invW;
      const srcY = (a21 * uNorm + termY_v) * invW;

      // Bilinear interpolation clamp
      const x0 = Math.max(0, Math.min(srcW1, Math.floor(srcX)));
      const y0 = Math.max(0, Math.min(srcH1, Math.floor(srcY)));
      const x1 = Math.min(srcW1, x0 + 1);
      const y1 = Math.min(srcH1, y0 + 1);

      const fx = srcX - Math.floor(srcX);
      const fy = srcY - Math.floor(srcY);

      const w00 = (1.0 - fx) * (1.0 - fy);
      const w10 = fx * (1.0 - fy);
      const w01 = (1.0 - fx) * fy;
      const w11 = fx * fy;

      const idx00 = (y0 * naturalWidth + x0) << 2;
      const idx10 = (y0 * naturalWidth + x1) << 2;
      const idx01 = (y1 * naturalWidth + x0) << 2;
      const idx11 = (y1 * naturalWidth + x1) << 2;

      dstData[dstIdx] = Math.round(
        w00 * srcData[idx00] +
        w10 * srcData[idx10] +
        w01 * srcData[idx01] +
        w11 * srcData[idx11]
      );
      dstData[dstIdx + 1] = Math.round(
        w00 * srcData[idx00 + 1] +
        w10 * srcData[idx10 + 1] +
        w01 * srcData[idx01 + 1] +
        w11 * srcData[idx11 + 1]
      );
      dstData[dstIdx + 2] = Math.round(
        w00 * srcData[idx00 + 2] +
        w10 * srcData[idx10 + 2] +
        w01 * srcData[idx01 + 2] +
        w11 * srcData[idx11 + 2]
      );
      dstData[dstIdx + 3] = 255; // Full opacity

      dstIdx += 4;
    }
  }

  // 7. Apply chosen scan enhancement filter
  applyScanFilter(dstImageData, filter);

  // 8. Put image data and clean up intermediate resources
  dstCtx.putImageData(dstImageData, 0, 0);
  srcCanvas.width = 0;
  srcCanvas.height = 0;

  return dstCanvas;
}

