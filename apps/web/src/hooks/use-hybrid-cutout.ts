import { useState, useRef, useCallback, useEffect } from "react";
import { formatHeaders } from "@/lib/api";

export interface HybridCutoutOptions {
  quality?: "fast" | "balanced" | "best" | "ultra";
  subject?: "people" | "products" | "general";
  forceServer?: boolean;
}

export interface HybridCutoutResult {
  downloadUrl: string;
  blob?: Blob;
  activeEngine: "webgpu" | "server";
  duration: string;
  isFallback?: boolean;
}

export function useHybridCutout() {
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [stage, setStage] = useState<string>("");
  const [activeEngine, setActiveEngine] = useState<"webgpu" | "server" | null>(null);
  const [error, setError] = useState<string | null>(null);

  const workerRef = useRef<Worker | null>(null);

  // 1. WebGPU 지원 검사 (어댑터 존재 여부 포함)
  const checkWebGpuSupport = useCallback(async (): Promise<boolean> => {
    try {
      if (typeof navigator === "undefined" || !("gpu" in navigator)) {
        return false;
      }
      const gpu = (navigator as any).gpu;
      if (!gpu || typeof gpu.requestAdapter !== "function") {
        return false;
      }
      const adapter = await gpu.requestAdapter();
      return !!adapter;
    } catch {
      return false;
    }
  }, []);

  // Worker 종료 관리
  useEffect(() => {
    return () => {
      if (workerRef.current) {
        workerRef.current.terminate();
        workerRef.current = null;
      }
    };
  }, []);

  // 2. Tier 2: 고성능 백엔드 SOTA BiRefNet 호출 (202 Accepted + SSE 비동기 잡 지원)
  const processViaServer = useCallback(
    async (file: File, options?: HybridCutoutOptions): Promise<HybridCutoutResult> => {
      const startTime = performance.now();
      setActiveEngine("server");
      setStage("SOTA Cloud AI 정밀 연산 중...");

      const clientJobId = typeof crypto !== "undefined" && crypto.randomUUID
        ? crypto.randomUUID()
        : `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;

      const formData = new FormData();
      formData.append("file", file);
      formData.append("clientJobId", clientJobId);
      if (options) {
        formData.append(
          "settings",
          JSON.stringify({
            quality: options.quality || "balanced",
            subject: options.subject || "people",
          })
        );
      }

      const headers = formatHeaders();
      const response = await fetch("/api/v1/tools/image/remove-background", {
        method: "POST",
        headers,
        body: formData,
      });

      if (!response.ok) {
        const body = await response.json().catch(() => null);
        throw new Error(body?.details || body?.error || `서버 처리 실패: ${response.status}`);
      }

      const result = await response.json();

      // If the backend returns 200 directly with downloadUrl
      if (response.status === 200 && result?.downloadUrl) {
        const duration = ((performance.now() - startTime) / 1000).toFixed(2);
        return {
          downloadUrl: result.downloadUrl,
          activeEngine: "server",
          duration: `${duration}s`,
        };
      }

      // If the backend returns 202 Accepted, wait for SSE job completion
      const targetJobId = result?.jobId || clientJobId;
      return new Promise<HybridCutoutResult>((resolve, reject) => {
        let timer: NodeJS.Timeout | null = null;
        const es = new EventSource(`/api/v1/jobs/${targetJobId}/progress`);

        const cleanup = () => {
          if (timer) clearTimeout(timer);
          es.close();
        };

        timer = setTimeout(() => {
          cleanup();
          reject(new Error("Cloud AI server processing timed out (90s)."));
        }, 90000);

        es.onmessage = (event) => {
          try {
            const data = JSON.parse(event.data);
            if (data.type === "single") {
              if (typeof data.percent === "number") {
                setProgress(Math.max(10, Math.min(95, data.percent)));
              }
              if (data.stage) {
                setStage(data.stage);
              }
              if (data.phase === "complete" && data.result) {
                cleanup();
                const duration = ((performance.now() - startTime) / 1000).toFixed(2);
                resolve({
                  downloadUrl: data.result.downloadUrl,
                  activeEngine: "server",
                  duration: `${duration}s`,
                });
              } else if (data.phase === "failed") {
                cleanup();
                reject(new Error(data.error || "Server processing failed"));
              }
            }
          } catch {
            // ignore malformed frame
          }
        };

        es.onerror = () => {
          // SSE connection dropped; continue waiting for timer or server
        };
      });
    },
    []
  );

  // 3. 하이브리드 자동 라우팅 실행
  const executeCutout = useCallback(
    async (file: File, options?: HybridCutoutOptions): Promise<HybridCutoutResult> => {
      setIsProcessing(true);
      setError(null);
      setProgress(10);

      // Ultra 고화질 솜털 모드이거나 강제 서버 옵션인 경우 -> 즉시 Tier 2 백엔드 직행
      if (options?.quality === "ultra" || options?.forceServer) {
        try {
          const res = await processViaServer(file, options);
          setIsProcessing(false);
          setProgress(100);
          return res;
        } catch (err) {
          setIsProcessing(false);
          const msg = err instanceof Error ? err.message : "누끼 처리에 실패했습니다.";
          setError(msg);
          throw err;
        }
      }

      // 기기 WebGPU 지원 여부 사전 프로빙
      const hasWebGpu = await checkWebGpuSupport();

      // WebGPU 미지원 기기 (모바일 구형, 인앱 브라우저 등) -> 투명하게 Tier 2 백엔드 즉시 라우팅
      if (!hasWebGpu) {
        try {
          const res = await processViaServer(file, options);
          setIsProcessing(false);
          setProgress(100);
          return res;
        } catch (err) {
          setIsProcessing(false);
          const msg = err instanceof Error ? err.message : "누끼 처리에 실패했습니다.";
          setError(msg);
          throw err;
        }
      }

      // Tier 1: WebGPU 온디바이스 시도
      setActiveEngine("webgpu");
      setStage("브라우저 WebGPU 가속 준비 중...");

      return new Promise<HybridCutoutResult>((resolve, reject) => {
        try {
          if (!workerRef.current) {
            workerRef.current = new Worker(
              new URL("../workers/remove-bg.worker.ts", import.meta.url),
              { type: "module" }
            );
          }

          const worker = workerRef.current;
          const reqId = `${Date.now()}-${Math.random()}`;

          let fallbackTimer: NodeJS.Timeout | null = null;

          const resetFallbackTimer = () => {
            if (fallbackTimer) clearTimeout(fallbackTimer);
            // 25초 이상 무응답(스톨)일 때 클라우드 엔진으로 신속 폴백
            fallbackTimer = setTimeout(async () => {
              setStage("클라우드 엔진으로 전환 중...");
              try {
                const serverResult = await processViaServer(file, options);
                setIsProcessing(false);
                setProgress(100);
                resolve({ ...serverResult, isFallback: true });
              } catch (err) {
                setIsProcessing(false);
                reject(err);
              }
            }, 25000);
          };

          resetFallbackTimer();

          const handleMessage = async (e: MessageEvent) => {
            const data = e.data;
            resetFallbackTimer();

            if (data.type === "PROGRESS") {
              setProgress(Math.min(90, data.progress));
              setStage(`AI 모델 브라우저 캐싱 중 (${data.progress}%)...`);
            } else if (data.type === "STATUS") {
              if (data.status === "loading-model") {
                setProgress(20);
                setStage("AI 엔진 로딩 중...");
              } else if (data.status === "processing") {
                setProgress(60);
                setStage("브라우저 WebGPU 서브픽셀 분리 중...");
              }
            } else if (data.type === "SUCCESS" && data.id === reqId) {
              if (fallbackTimer) clearTimeout(fallbackTimer);
              worker.removeEventListener("message", handleMessage);

              const downloadUrl = URL.createObjectURL(data.blob);
              setIsProcessing(false);
              setProgress(100);
              setStage("완료!");

              resolve({
                downloadUrl,
                blob: data.blob,
                activeEngine: data.device === "server" ? "server" : "webgpu",
                duration: data.duration,
              });
            } else if (data.type === "ERROR" && data.id === reqId) {
              console.error("[useHybridCutout] Worker error occurred:", data.error);
              if (fallbackTimer) clearTimeout(fallbackTimer);
              worker.removeEventListener("message", handleMessage);

              // WebGPU Worker 에러 발생 시 Tier 2 백엔드로 폴백 시도
              setStage("클라우드 고성능 엔진으로 자동 복구 중...");
              try {
                const serverResult = await processViaServer(file, options);
                setIsProcessing(false);
                setProgress(100);
                resolve({ ...serverResult, isFallback: true });
              } catch (serverErr) {
                console.error("[useHybridCutout] Server fallback also failed:", serverErr);
                setIsProcessing(false);
                reject(new Error("누끼 분리에 실패했습니다. 다시 시도해주세요."));
              }
            }
          };

          worker.addEventListener("message", handleMessage);

          // Worker에 연산 요청 전송
          worker.postMessage({
            id: reqId,
            type: "PROCESS",
            payload: { blob: file, device: "webgpu" },
          });
        } catch {
          // Worker 생성 자체 실패 시 즉시 백엔드로 우회
          processViaServer(file, options)
            .then((res) => resolve({ ...res, isFallback: true }))
            .catch(reject)
            .finally(() => setIsProcessing(false));
        }
      });
    },
    [checkWebGpuSupport, processViaServer]
  );

  return {
    executeCutout,
    isProcessing,
    progress,
    stage,
    activeEngine,
    error,
    checkWebGpuSupport,
  };
}
