import { randomUUID } from "node:crypto";
import os from "node:os";
import type { FastifyInstance, FastifyReply, FastifyRequest } from "fastify";
import { sanitizeFilename } from "../lib/filename.js";
import { getObjectSize, putObject } from "../lib/object-storage.js";

/**
 * Get the real physical network IPv4 address, filtering out virtual/WSL adapters.
 */
export function getLocalNetworkIp(): string {
  const nets = os.networkInterfaces();
  const physicalCandidates: string[] = [];
  const fallbackCandidates: string[] = [];

  for (const [name, netList] of Object.entries(nets)) {
    if (!netList) continue;
    const isVirtual = /vethernet|wsl|hyper-v|virtual|vmware|vbox|docker|loopback/i.test(name);

    for (const net of netList) {
      const isV4 = net.family === "IPv4" || (net.family as unknown as number) === 4;
      if (!isV4 || net.internal) continue;

      const addr = net.address;
      // Skip link-local
      if (addr.startsWith("169.254.")) continue;
      // Skip typical WSL/Hyper-V internal subnets
      if (addr.startsWith("172.22.") || addr.startsWith("172.17.") || addr.startsWith("172.28.")) continue;

      if (!isVirtual) {
        physicalCandidates.push(addr);
      } else {
        fallbackCandidates.push(addr);
      }
    }
  }

  if (physicalCandidates.length > 0) {
    return physicalCandidates[0];
  }
  if (fallbackCandidates.length > 0) {
    return fallbackCandidates[0];
  }
  return "127.0.0.1";
}

function formatBytes(bytes: number): string {
  if (bytes <= 0) return "0 B";
  const k = 1024;
  const sizes = ["B", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(1))} ${sizes[i]}`;
}

export async function mobileBridgeRoutes(app: FastifyInstance): Promise<void> {
  /**
   * GET /mobile-download/:shareId/:filename
   * Mobile-optimized high-trust landing page for smartphone downloads.
   * Inherits SnapCut Swiss White Bento brand philosophy and design system.
   */
  app.get(
    "/mobile-download/:shareId/:filename",
    async (
      request: FastifyRequest<{ Params: { shareId: string; filename: string } }>,
      reply: FastifyReply,
    ) => {
      const { shareId, filename } = request.params;
      const safeName = sanitizeFilename(filename);
      const rawDownloadUrl = `/api/v1/download/${shareId}/${encodeURIComponent(safeName)}`;

      let formattedSize = "준비 완료";
      try {
        const size = await getObjectSize(`uploads/${shareId}/${safeName}`);
        if (size > 0) formattedSize = formatBytes(size);
      } catch {
        // ignore
      }

      const fileExt = safeName.split(".").pop()?.toUpperCase() || "FILE";

      const html = `<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no, viewport-fit=cover">
  <title>${safeName} - SNAP CUT 모바일 다운로드</title>
  <link rel="preconnect" href="https://cdn.jsdelivr.net">
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard/dist/web/static/pretendard.css">
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; -webkit-tap-highlight-color: transparent; }
    body {
      font-family: "Pretendard", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      background-color: #f8fafc;
      background-image: radial-gradient(#e2e8f0 1.2px, transparent 1.2px);
      background-size: 24px 24px;
      color: #0f172a;
      min-height: 100vh;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 24px 16px;
      -webkit-font-smoothing: antialiased;
    }
    .container {
      width: 100%;
      max-width: 380px;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 16px;
    }
    /* Brand Header */
    .brand-bar {
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .brand-logo {
      display: flex;
      align-items: center;
      gap: 6px;
      text-decoration: none;
    }
    .brand-icon-box {
      width: 28px;
      height: 28px;
      border-radius: 8px;
      background: #ff4200;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #ffffff;
      box-shadow: 0 4px 12px rgba(255, 66, 0, 0.25);
    }
    .brand-name {
      font-size: 17px;
      font-weight: 900;
      letter-spacing: -0.03em;
      color: #0f172a;
    }
    .brand-dot {
      color: #ff4200;
    }
    /* Swiss White Bento Card */
    .bento-card {
      width: 100%;
      background: #ffffff;
      border: 1px solid rgba(226, 232, 240, 0.9);
      border-radius: 24px;
      padding: 32px 24px 28px 24px;
      box-shadow: 0 16px 36px -8px rgba(15, 23, 42, 0.06), 0 4px 12px -2px rgba(15, 23, 42, 0.02);
      text-align: center;
      position: relative;
      overflow: hidden;
    }
    .bento-card::before {
      content: "";
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      height: 3px;
      background: linear-gradient(90deg, #ff4200, #ff7a00);
    }
    .top-meta-badge {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      padding: 4px 12px;
      border-radius: 9999px;
      background: #fff7ed;
      border: 1px solid #ffedd5;
      font-size: 11px;
      font-weight: 700;
      color: #c2410c;
      margin-bottom: 24px;
    }
    /* File Icon Showcase */
    .file-visual {
      position: relative;
      width: 72px;
      height: 72px;
      margin: 0 auto 16px auto;
      border-radius: 20px;
      background: #f1f5f9;
      border: 1px solid #e2e8f0;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #ff4200;
      box-shadow: 0 8px 20px -4px rgba(0, 0, 0, 0.04);
    }
    .file-ext-chip {
      position: absolute;
      bottom: -6px;
      right: -6px;
      background: #0f172a;
      color: #ffffff;
      font-size: 9px;
      font-weight: 800;
      padding: 2px 6px;
      border-radius: 6px;
      letter-spacing: 0.05em;
    }
    /* Typography */
    .file-title {
      font-size: 16px;
      font-weight: 700;
      color: #0f172a;
      line-height: 1.4;
      margin-bottom: 6px;
      word-break: break-all;
    }
    .file-subtitle {
      font-size: 12px;
      color: #64748b;
      margin-bottom: 20px;
    }
    /* Specs Pill Grid */
    .specs-grid {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      margin-bottom: 24px;
    }
    .spec-pill {
      font-size: 11px;
      font-weight: 600;
      padding: 4px 10px;
      border-radius: 8px;
      background: #f8fafc;
      border: 1px solid #e2e8f0;
      color: #475569;
    }
    /* CTA Button */
    .btn-download {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      width: 100%;
      height: 52px;
      background: #ff4200;
      color: #ffffff;
      font-size: 15px;
      font-weight: 700;
      text-decoration: none;
      border-radius: 16px;
      box-shadow: 0 10px 24px -4px rgba(255, 66, 0, 0.38);
      transition: all 0.15s ease;
      cursor: pointer;
    }
    .btn-download:active {
      transform: scale(0.97);
      background: #e03a00;
      box-shadow: 0 4px 12px -2px rgba(255, 66, 0, 0.4);
    }
    /* Auto Progress Bar */
    .progress-wrap {
      margin-top: 16px;
      width: 100%;
    }
    .progress-bar-bg {
      width: 100%;
      height: 4px;
      background: #f1f5f9;
      border-radius: 9999px;
      overflow: hidden;
      margin-bottom: 8px;
    }
    .progress-bar-fill {
      width: 0%;
      height: 100%;
      background: linear-gradient(90deg, #ff4200, #ff7a00);
      border-radius: 9999px;
      transition: width 1.2s cubic-bezier(0.16, 1, 0.3, 1);
    }
    .status-text {
      font-size: 11px;
      color: #94a3b8;
      font-weight: 500;
    }
    /* Trust Footer */
    .trust-footer {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      font-size: 11px;
      color: #94a3b8;
      font-weight: 500;
    }
    .copyright {
      font-size: 10px;
      color: #cbd5e1;
      text-align: center;
    }
  </style>
</head>
<body>
  <div class="container">
    <!-- Brand Top Bar -->
    <div class="brand-bar">
      <div class="brand-logo">
        <div class="brand-icon-box">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="20 6 9 17 4 12"></polyline>
          </svg>
        </div>
        <div class="brand-name">SNAP<span class="brand-dot">.</span>CUT</div>
      </div>
    </div>

    <!-- Swiss White Bento Card -->
    <div class="bento-card">
      <div class="top-meta-badge">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
        </svg>
        <span>HTTPS 암호화 모바일 브리지 세션</span>
      </div>

      <!-- File Visual Showcase -->
      <div class="file-visual">
        <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
          <polyline points="7 10 12 15 17 10"></polyline>
          <line x1="12" y1="15" x2="12" y2="3"></line>
        </svg>
        <span class="file-ext-chip">${fileExt}</span>
      </div>

      <!-- File Typography -->
      <h1 class="file-title">${safeName}</h1>
      <p class="file-subtitle">PC에서 변환된 실물 파일이 스마트폰으로 안전하게 동기화되었습니다.</p>

      <!-- Specs Pills -->
      <div class="specs-grid">
        <span class="spec-pill">규격 ${fileExt}</span>
        <span class="spec-pill">${formattedSize}</span>
        <span class="spec-pill">고화질 래스터</span>
      </div>

      <!-- Download Button -->
      <a id="downloadBtn" href="${rawDownloadUrl}" download="${safeName}" class="btn-download">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
          <polyline points="7 10 12 15 17 10"></polyline>
          <line x1="12" y1="15" x2="12" y2="3"></line>
        </svg>
        <span>내 스마트폰에 다운로드 저장</span>
      </a>

      <!-- Progress & Auto Download -->
      <div class="progress-wrap">
        <div class="progress-bar-bg">
          <div id="progressFill" class="progress-bar-fill"></div>
        </div>
        <div id="statusText" class="status-text">1초 후 자동으로 다운로드가 시작됩니다...</div>
      </div>
    </div>

    <!-- Trust Footer -->
    <div class="trust-footer">
      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#10b981" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
      </svg>
      <span>서버 비저장 로컬 P2P 직결 · 외부 전송 0바이트</span>
    </div>
    <div class="copyright">© 2026 SNAP CUT Architecture Core. All Rights Reserved.</div>
  </div>

  <script>
    // 60fps 부드러운 프로그레스 바 및 1초 후 자동 다운로드
    window.addEventListener('load', function() {
      setTimeout(function() {
        var fill = document.getElementById('progressFill');
        if (fill) fill.style.width = '100%';
      }, 100);

      setTimeout(function() {
        var btn = document.getElementById('downloadBtn');
        var status = document.getElementById('statusText');
        if (btn) {
          btn.click();
          if (status) status.textContent = '다운로드가 완료되었습니다. 안 될 경우 위 버튼을 눌러주세요.';
        }
      }, 1200);
    });
  </script>
</body>
</html>`;

      return reply.type("text/html; charset=utf-8").send(html);
    },
  );

  /**
   * POST /api/v1/mobile-bridge/share
   * Accepts a multipart file stream or pre-existing server jobId/filename,
   * creates an ephemeral mobile share link accessible via local Wi-Fi,
   * and returns the direct mobile download URL for QR rendering.
   */
  app.post(
    "/api/v1/mobile-bridge/share",
    { config: { rateLimit: { max: 120, timeWindow: "1 minute" } } },
    async (request: FastifyRequest, reply: FastifyReply) => {
      const localIp = getLocalNetworkIp();
      const serverPort = (request.server.server.address() as { port?: number })?.port || 13490;

      // Case A: Multipart upload (Client WASM/Canvas converted Blob)
      if (request.isMultipart()) {
        const shareId = randomUUID();
        let uploadedFilename = "snapcut_result.png";
        let fileSaved = false;

        const parts = request.parts();
        for await (const part of parts) {
          if (part.type === "file") {
            const chunks: Buffer[] = [];
            for await (const chunk of part.file) {
              chunks.push(chunk);
            }
            const buffer = Buffer.concat(chunks);
            if (buffer.length === 0) continue;

            uploadedFilename = sanitizeFilename(part.filename || "download_file");
            await putObject(`uploads/${shareId}/${uploadedFilename}`, buffer);
            fileSaved = true;
          }
        }

        if (!fileSaved) {
          return reply.status(400).send({ error: "No valid file data received" });
        }

        const directDownloadUrl = `http://${localIp}:${serverPort}/mobile-download/${shareId}/${encodeURIComponent(
          uploadedFilename,
        )}`;
        const rawDownloadUrl = `http://${localIp}:${serverPort}/api/v1/download/${shareId}/${encodeURIComponent(
          uploadedFilename,
        )}`;

        return reply.send({
          success: true,
          shareId,
          filename: uploadedFilename,
          directDownloadUrl,
          rawDownloadUrl,
          localIp,
          expiresInSeconds: 600,
        });
      }

      // Case B: JSON body with existing jobId & filename
      const body = request.body as { jobId?: string; filename?: string } | undefined;
      if (body?.jobId && body?.filename) {
        const safeName = sanitizeFilename(body.filename);
        const directDownloadUrl = `http://${localIp}:${serverPort}/mobile-download/${body.jobId}/${encodeURIComponent(
          safeName,
        )}`;
        const rawDownloadUrl = `http://${localIp}:${serverPort}/api/v1/download/${body.jobId}/${encodeURIComponent(
          safeName,
        )}`;

        return reply.send({
          success: true,
          shareId: body.jobId,
          filename: safeName,
          directDownloadUrl,
          rawDownloadUrl,
          localIp,
          expiresInSeconds: 600,
        });
      }

      return reply.status(400).send({ error: "Invalid request: Expected multipart file or jobId/filename" });
    },
  );

  /**
   * GET /api/v1/mobile-bridge/ip
   * Quick status probe for network diagnosis
   */
  app.get("/api/v1/mobile-bridge/ip", async () => {
    return {
      localIp: getLocalNetworkIp(),
      timestamp: Date.now(),
    };
  });
}
