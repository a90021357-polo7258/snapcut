import type { CropOptions, Sharp } from "../types.js";

export async function crop(image: Sharp, options: CropOptions): Promise<Sharp> {
  const metadata = await image.metadata();
  const imgWidth = metadata.width ?? 0;
  const imgHeight = metadata.height ?? 0;

  if (imgWidth <= 0 || imgHeight <= 0) {
    throw new Error("Invalid image dimensions");
  }

  // 지능형 단위 판별: unit이 percent로 설정되었으나 width/height가 100을 초과하면 픽셀 단위로 자동 정정
  const isPercent =
    options.unit === "percent" &&
    options.width <= 100 &&
    options.height <= 100 &&
    options.left <= 100 &&
    options.top <= 100;

  let left: number;
  let top: number;
  let width: number;
  let height: number;

  if (isPercent) {
    left = Math.round((Math.max(0, options.left) / 100) * imgWidth);
    top = Math.round((Math.max(0, options.top) / 100) * imgHeight);
    width = Math.round((Math.max(0.1, options.width) / 100) * imgWidth);
    height = Math.round((Math.max(0.1, options.height) / 100) * imgHeight);
  } else {
    left = Math.round(Math.max(0, options.left));
    top = Math.round(Math.max(0, options.top));
    width = Math.round(Math.max(1, options.width));
    height = Math.round(Math.max(1, options.height));
  }

  // 안전 클램핑 (Safe Boundary Clamping: 경계 초과 시 자동 보정)
  left = Math.max(0, Math.min(left, imgWidth - 1));
  top = Math.max(0, Math.min(top, imgHeight - 1));
  width = Math.max(1, Math.min(width, imgWidth - left));
  height = Math.max(1, Math.min(height, imgHeight - top));

  return image.extract({ left, top, width, height });
}
