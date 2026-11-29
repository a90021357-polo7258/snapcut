/**
 * SNAP CUT Mobile QR Transfer Modal
 * ---------------------------------------------------------------------------
 * PC에서 작업 완료된 파일의 실물 다운로드 링크를 동적 QR 코드로 렌더링하여,
 * 스마트폰 카메라 스캔만으로 모바일에 즉시 다운로드할 수 있는 팝업.
 * (iLovePDF 벤치마킹 핵심 차별화 모바일 동기화 실물 결속 UX)
 * ---------------------------------------------------------------------------
 */

import { useState, useEffect } from "react";
import { Check, Copy, Smartphone, X, Loader2, ShieldCheck, Wifi, ExternalLink } from "lucide-react";

interface MobileQrModalProps {
  open: boolean;
  onClose: () => void;
  downloadUrl: string;
  filename: string;
}

export function MobileQrModal({ open, onClose, downloadUrl, filename }: MobileQrModalProps) {
  const [copied, setCopied] = useState(false);
  const [targetDownloadUrl, setTargetDownloadUrl] = useState<string>("");
  const [detectedIp, setDetectedIp] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    if (!open) {
      setTargetDownloadUrl("");
      setDetectedIp("");
      setLoading(true);
      return;
    }

    let isMounted = true;

    async function initMobileBridge() {
      setLoading(true);

      try {
        // 1. If downloadUrl is already a direct server download path
        if (downloadUrl.startsWith("http") && !downloadUrl.startsWith("blob:")) {
          if (isMounted) {
            setTargetDownloadUrl(downloadUrl);
            setLoading(false);
          }
          return;
        }

        // 2. Fetch the client blob and share via Fastify Mobile Bridge
        const res = await fetch(downloadUrl);
        const blob = await res.blob();

        const formData = new FormData();
        const effectiveName = filename || "snapcut_result.png";
        formData.append("file", blob, effectiveName);

        const bridgeRes = await fetch("/api/v1/mobile-bridge/share", {
          method: "POST",
          body: formData,
        });

        if (!bridgeRes.ok) {
          throw new Error(`Bridge response status: ${bridgeRes.status}`);
        }

        const data = await bridgeRes.json();
        if (isMounted) {
          setTargetDownloadUrl(data.directDownloadUrl || window.location.href);
          if (data.localIp) setDetectedIp(data.localIp);
          setLoading(false);
        }
      } catch (err) {
        console.warn("Mobile bridge fallback to current page URL:", err);
        if (isMounted) {
          setTargetDownloadUrl(window.location.href);
          setLoading(false);
        }
      }
    }

    initMobileBridge();

    return () => {
      isMounted = false;
    };
  }, [open, downloadUrl, filename]);

  const handleCopyLink = () => {
    if (!targetDownloadUrl) return;
    navigator.clipboard.writeText(targetDownloadUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (!open) return null;

  // 고화질 선명한 QR 코드 URL (280x280)
  const qrApiUrl = targetDownloadUrl
    ? `https://api.qrserver.com/v1/create-qr-code/?size=280x280&data=${encodeURIComponent(
        targetDownloadUrl,
      )}&bgcolor=ffffff&color=0f172a&margin=6`
    : "";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fade-in">
      <div className="relative w-full max-w-sm bg-white dark:bg-[#16181d] rounded-2xl shadow-2xl border border-slate-200/90 dark:border-white/10 p-6 text-slate-900 dark:text-white space-y-4">
        {/* Close button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/5 transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center text-[#FF4200]">
            <Smartphone className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-white leading-tight">
              스마트폰으로 실물 받기
            </h3>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
              기본 카메라로 QR을 비추면 다운로드 창이 열립니다
            </p>
          </div>
        </div>

        {/* QR Code Canvas Card */}
        <div className="p-4 rounded-xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/10 flex flex-col items-center justify-center space-y-3">
          <div className="w-52 h-52 bg-white p-2.5 rounded-xl shadow-xs border border-slate-200 flex items-center justify-center relative overflow-hidden">
            {loading ? (
              <div className="flex flex-col items-center gap-2 text-slate-400">
                <Loader2 className="w-7 h-7 animate-spin text-[#FF4200]" />
                <span className="text-[11px] font-medium text-slate-500">실물 파일 브릿지 생성 중...</span>
              </div>
            ) : qrApiUrl ? (
              <img
                src={qrApiUrl}
                alt="Download QR Code"
                className="w-full h-full object-contain"
                loading="eager"
              />
            ) : (
              <span className="text-xs text-red-500">QR 생성 실패</span>
            )}
          </div>

          <div className="text-center space-y-1 max-w-[260px]">
            <p className="text-xs font-bold text-slate-800 dark:text-slate-200 truncate" title={filename}>
              {filename}
            </p>
            <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-[10px] font-semibold">
              <ShieldCheck className="w-3 h-3" />
              <span>10분 만료 로컬 다운로드 웹 랜딩 연결</span>
            </div>
          </div>
        </div>

        {/* Network & Copy Link Bar */}
        <div className="pt-2 border-t border-slate-100 dark:border-white/5 flex items-center justify-between text-xs">
          <div className="flex items-center gap-1.5 text-[11px] text-slate-500 dark:text-slate-400">
            <Wifi className="w-3.5 h-3.5 text-blue-500" />
            <span className="font-mono text-[10px] bg-slate-100 dark:bg-white/5 px-1.5 py-0.5 rounded">
              {detectedIp || "연결됨"}
            </span>
          </div>
          <button
            type="button"
            onClick={handleCopyLink}
            disabled={loading || !targetDownloadUrl}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-white/10 hover:bg-slate-50 dark:hover:bg-white/5 text-slate-700 dark:text-slate-300 font-medium text-xs transition-colors cursor-pointer disabled:opacity-50"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                <span className="text-emerald-700 dark:text-emerald-400 font-bold">복사 완료!</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>주소 복사</span>
              </>
            )}
          </button>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="w-full py-2.5 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold text-xs hover:bg-slate-800 dark:hover:bg-slate-100 transition-colors cursor-pointer"
        >
          창 닫기
        </button>
      </div>
    </div>
  );
}
