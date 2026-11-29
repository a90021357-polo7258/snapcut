import { spawn } from "node:child_process";
import { readFile } from "node:fs/promises";
import { PDFDocument } from "pdf-lib";
import { qpdfAvailable, resolveQpdf } from "./binaries.js";

/** @internal Shared qpdf CLI runner for doc-engine modules; not part of the public package API. */
export function runQpdf(args: string[], timeoutMs = 30_000): Promise<string> {
  const bin = resolveQpdf();
  if (!bin) throw new Error("qpdf binary not found (set QPDF_PATH or install qpdf)");
  return new Promise<string>((resolvePromise, reject) => {
    const child = spawn(bin, args, { stdio: ["ignore", "pipe", "pipe"] });
    let out = "";
    let err = "";
    let settled = false;
    const timer = setTimeout(() => {
      if (settled) return;
      settled = true;
      child.kill("SIGKILL");
      reject(new Error(`qpdf timed out after ${Math.round(timeoutMs / 1000)}s`));
    }, timeoutMs);
    child.stdout.on("data", (c: Buffer) => {
      out += c.toString("utf8");
    });
    child.stderr.on("data", (c: Buffer) => {
      err = (err + c.toString("utf8")).slice(-4096);
    });
    child.on("error", (e) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      reject(e);
    });
    child.on("close", (code, signal) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      // qpdf exit codes: 0 = success, 2 = errors (real failure),
      // 3 = warnings only (file processed successfully despite minor
      // structural quirks common in web-generated and scanned PDFs).
      if (code === 0 || code === 3) resolvePromise(out);
      else
        reject(new Error(`qpdf exited ${code ?? signal}: ${err.slice(-1000) || out.slice(-1000)}`));
    });
  });
}

/** Structural check; throws with qpdf's diagnostics on damage. */
export async function qpdfCheck(filePath: string): Promise<void> {
  if (qpdfAvailable()) {
    await runQpdf(["--check", filePath]);
    return;
  }
  const bytes = await readFile(filePath);
  await PDFDocument.load(bytes, { ignoreEncryption: true });
}

/**
 * True when the PDF requires a password to open. qpdf --requires-password
 * exits 0 when a password is required (2 = not encrypted, 3 = encrypted but
 * the correct password was supplied), so this cannot be a throw-on-nonzero
 * call.
 *
 * Verified against qpdf 12.1.0:
 *   encrypted fixture (no pw)  -> exit 0
 *   plain fixture              -> exit 2
 *   encrypted + correct pw     -> exit 3
 *   encrypted + wrong pw       -> exit 0
 */
export async function qpdfRequiresPassword(filePath: string): Promise<boolean> {
  const bin = resolveQpdf();
  if (!bin) {
    const bytes = await readFile(filePath);
    try {
      await PDFDocument.load(bytes, { ignoreEncryption: false });
      return false;
    } catch (err) {
      const msg = (err as Error).message || "";
      if (msg.toLowerCase().includes("encrypt")) return true;
      throw err;
    }
  }
  return new Promise<boolean>((resolvePromise, reject) => {
    const child = spawn(bin, ["--requires-password", filePath], {
      stdio: ["ignore", "ignore", "pipe"],
    });
    let settled = false;
    const timer = setTimeout(() => {
      if (settled) return;
      settled = true;
      child.kill("SIGKILL");
      reject(new Error("qpdf timed out after 30s"));
    }, 30_000);
    child.on("error", (e) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      reject(e);
    });
    child.on("close", (code) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      resolvePromise(code === 0);
    });
  });
}

export async function qpdfPageCount(filePath: string): Promise<number> {
  if (qpdfAvailable()) {
    const out = await runQpdf(["--show-npages", filePath]);
    const n = Number(out.trim());
    if (Number.isFinite(n)) return n;
  }
  const bytes = await readFile(filePath);
  const pdf = await PDFDocument.load(bytes, { ignoreEncryption: true });
  return pdf.getPageCount();
}
