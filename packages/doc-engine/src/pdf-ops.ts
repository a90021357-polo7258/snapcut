import { readFile, writeFile } from "node:fs/promises";
import { degrees, PDFDocument } from "pdf-lib";
import { qpdfAvailable } from "./binaries.js";
import { runQpdf } from "./qpdf.js";

// qpdf page ranges: digits, commas, hyphens, r-prefixed (r1 = last), and z (last page).
const RANGE_RE = /^[0-9rz][0-9rz,-]*$/i;

export function assertValidRange(range: string): void {
  if (!RANGE_RE.test(range) || range.length > 200) {
    throw new Error(`Invalid page range: ${range.slice(0, 50)}`);
  }
}

function assertPassword(pw: string): void {
  if (pw.length === 0 || pw.length > 256) throw new Error("Password must be 1-256 characters");
}

/** Pure JS fallback using pdf-lib when qpdf binary is not present on the host system. */
export async function pdfLibMerge(inputPaths: string[], outPath: string): Promise<void> {
  const mergedPdf = await PDFDocument.create();
  for (const p of inputPaths) {
    const bytes = await readFile(p);
    const pdf = await PDFDocument.load(bytes, { ignoreEncryption: true });
    const copiedPages = await mergedPdf.copyPages(pdf, pdf.getPageIndices());
    for (const page of copiedPages) {
      mergedPdf.addPage(page);
    }
  }
  const mergedBytes = await mergedPdf.save();
  await writeFile(outPath, mergedBytes);
}

/** Merge inputs (>= 2) into outPath, full pages, input order. */
export async function qpdfMerge(inputPaths: string[], outPath: string): Promise<void> {
  if (inputPaths.length < 2) throw new Error("qpdfMerge needs at least two inputs");
  if (qpdfAvailable()) {
    await runQpdf(["--empty", "--pages", ...inputPaths, "--", outPath], 60_000);
    return;
  }
  await pdfLibMerge(inputPaths, outPath);
}

/** Resolve qpdf-style page token ("1", "z", "r1") to 1-based page number. */
function resolveQpdfEndpoint(token: string, totalPages: number): number {
  const t = token.trim().toLowerCase();
  if (t === "z") return totalPages;
  if (t.startsWith("r")) {
    const offset = Number.parseInt(t.slice(1), 10);
    if (Number.isFinite(offset) && offset >= 1) {
      return totalPages - offset + 1;
    }
  }
  const num = Number.parseInt(t, 10);
  return Number.isFinite(num) ? num : 1;
}

/** Parse qpdf range/spec (e.g. "1-3,5,r1,2-z") into 0-based page indices. */
function parseQpdfRangeIndices(spec: string, totalPages: number): number[] {
  if (totalPages <= 0) return [];
  const indices: number[] = [];
  for (const part of spec.split(",")) {
    const trimmed = part.trim();
    if (!trimmed) continue;
    if (trimmed.includes("-")) {
      const [rawStart, rawEnd] = trimmed.split("-", 2);
      const start = Math.max(1, Math.min(totalPages, resolveQpdfEndpoint(rawStart, totalPages)));
      const end = Math.max(1, Math.min(totalPages, resolveQpdfEndpoint(rawEnd, totalPages)));
      const step = start <= end ? 1 : -1;
      for (let p = start; step > 0 ? p <= end : p >= end; p += step) {
        indices.push(p - 1);
      }
    } else {
      const p = resolveQpdfEndpoint(trimmed, totalPages);
      if (p >= 1 && p <= totalPages) {
        indices.push(p - 1);
      }
    }
  }
  return indices;
}

/** Pure JS fallback using pdf-lib to extract/reorder pages when qpdf is unavailable. */
async function pdfLibCopyPages(inputPath: string, spec: string, outPath: string): Promise<void> {
  const bytes = await readFile(inputPath);
  const srcPdf = await PDFDocument.load(bytes, { ignoreEncryption: true });
  const indices = parseQpdfRangeIndices(spec, srcPdf.getPageCount());
  const outPdf = await PDFDocument.create();
  if (indices.length > 0) {
    const copied = await outPdf.copyPages(srcPdf, indices);
    for (const page of copied) {
      outPdf.addPage(page);
    }
  }
  await writeFile(outPath, await outPdf.save());
}

/** Extract a page range (qpdf syntax, e.g. "1-3", "1,3,5", "2-z") into outPath. */
export async function qpdfSplitRanges(
  inputPath: string,
  range: string,
  outPath: string,
): Promise<void> {
  assertValidRange(range);
  if (qpdfAvailable()) {
    await runQpdf([inputPath, "--pages", ".", range, "--", outPath], 60_000);
    return;
  }
  await pdfLibCopyPages(inputPath, range, outPath);
}

/** Rotate by +angle (90|180|270) applied to a page range (default all: "1-z"). */
export async function qpdfRotate(
  inputPath: string,
  angle: 90 | 180 | 270,
  range: string,
  outPath: string,
): Promise<void> {
  assertValidRange(range);
  if (qpdfAvailable()) {
    await runQpdf([`--rotate=+${angle}:${range}`, inputPath, outPath], 60_000);
    return;
  }
  const bytes = await readFile(inputPath);
  const pdf = await PDFDocument.load(bytes, { ignoreEncryption: true });
  const indices = new Set(parseQpdfRangeIndices(range, pdf.getPageCount()));
  const pages = pdf.getPages();
  for (const idx of indices) {
    const page = pages[idx];
    if (page) {
      const currentAngle = page.getRotation().angle;
      page.setRotation(degrees((currentAngle + angle) % 360));
    }
  }
  await writeFile(outPath, await pdf.save());
}

/*
 * Security note: passwords are passed as argv elements to spawn() (no shell).
 * They are visible in /proc/<pid>/cmdline for the ~1s process lifetime. This
 * is acceptable for the single-tenant container threat model. If multi-tenant
 * isolation is ever needed, switch to qpdf's --password-file or @argfile
 * syntax with a 0600 temp file in the scratch dir, deleted in a finally block.
 */

/** AES-256 encrypt with user + owner passwords (qpdf --encrypt user owner 256 --). */
export async function qpdfEncrypt(
  inputPath: string,
  userPassword: string,
  ownerPassword: string,
  outPath: string,
): Promise<void> {
  assertPassword(userPassword);
  assertPassword(ownerPassword);
  await runQpdf(
    [inputPath, "--encrypt", userPassword, ownerPassword, "256", "--", outPath],
    60_000,
  );
}

/** Decrypt with a known password; qpdf rejects wrong passwords with exit 2. */
export async function qpdfDecrypt(
  inputPath: string,
  password: string,
  outPath: string,
): Promise<void> {
  assertPassword(password);
  await runQpdf([`--password=${password}`, "--decrypt", inputPath, outPath], 60_000);
}

/**
 * Arbitrary qpdf pages spec against a single input (extract "1-3", explicit
 * reorder "3,1,2", inverse keep-sets computed by callers). Same validated
 * grammar as the wave-1 range ops.
 */
export async function qpdfPagesSpec(
  inputPath: string,
  spec: string,
  outPath: string,
): Promise<void> {
  assertValidRange(spec);
  if (qpdfAvailable()) {
    await runQpdf([inputPath, "--pages", ".", spec, "--", outPath], 60_000);
    return;
  }
  await pdfLibCopyPages(inputPath, spec, outPath);
}

/**
 * Internal variant of qpdfPagesSpec that validates the grammar (charset) but
 * NOT the 200-character length cap. Use ONLY for specs built programmatically
 * from validated integers (e.g. keepPages derived from parsePageSpec output),
 * never for raw user input.
 *
 * Trust boundary: the caller guarantees every number in the spec originated
 * from parsePageSpec (which validates bounds against the real page count).
 * We still verify the characters are safe for the qpdf CLI.
 */
export async function qpdfPagesSpecUnchecked(
  inputPath: string,
  spec: string,
  outPath: string,
): Promise<void> {
  if (!RANGE_RE.test(spec)) {
    throw new Error(`Invalid page range: ${spec.slice(0, 50)}`);
  }
  if (qpdfAvailable()) {
    await runQpdf([inputPath, "--pages", ".", spec, "--", outPath], 60_000);
    return;
  }
  await pdfLibCopyPages(inputPath, spec, outPath);
}

export async function qpdfLinearize(inputPath: string, outPath: string): Promise<void> {
  if (qpdfAvailable()) {
    await runQpdf(["--linearize", inputPath, outPath], 60_000);
    return;
  }
  const bytes = await readFile(inputPath);
  const pdf = await PDFDocument.load(bytes, { ignoreEncryption: true });
  await writeFile(outPath, await pdf.save({ useObjectStreams: true }));
}

/**
 * Repair: qpdf's reader recovers damaged xref/structure where possible and
 * the rewrite produces a clean file. Damaged-beyond-recovery inputs reject
 * with qpdf's diagnostics.
 */
export async function qpdfRepair(inputPath: string, outPath: string): Promise<void> {
  if (qpdfAvailable()) {
    await runQpdf([inputPath, outPath], 60_000);
    return;
  }
  const bytes = await readFile(inputPath);
  const pdf = await PDFDocument.load(bytes, { ignoreEncryption: true });
  await writeFile(outPath, await pdf.save());
}
