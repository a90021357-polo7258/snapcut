import { AutoModel, AutoProcessor, env, RawImage } from "@huggingface/transformers";

// 브라우저 캐시 사용 강제 (2회차부터 로컬 캐시로 즉시 로드)
env.allowLocalModels = false;
env.useBrowserCache = true;

const MODEL_ID = "onnx-community/BiRefNet_lite-ONNX";

let modelPromise: Promise<any> | null = null;
let processorPromise: Promise<any> | null = null;
let loadedDevice: string | null = null;

async function getPipeline(device: "webgpu" | "wasm" = "webgpu") {
  // 디바이스가 바뀌었거나 아직 로드되지 않은 경우 초기화
  if (!modelPromise || loadedDevice !== device) {
    loadedDevice = device;
    self.postMessage({ type: "STATUS", status: "loading-model", device });

    modelPromise = AutoModel.from_pretrained(MODEL_ID, {
      device,
      dtype: device === "webgpu" ? "fp16" : "fp32",
      progress_callback: (info: any) => {
        if (info.status === "progress") {
          self.postMessage({
            type: "PROGRESS",
            stage: "downloading",
            progress: Math.round(info.progress || 0),
            loaded: info.loaded,
            total: info.total,
          });
        }
      },
    });

    processorPromise = AutoProcessor.from_pretrained(MODEL_ID);
  }

  const [model, processor] = await Promise.all([modelPromise, processorPromise]);
  return { model, processor };
}

self.addEventListener("message", async (e: MessageEvent) => {
  const { id, type, payload } = e.data;

  if (type === "INIT") {
    try {
      const device = payload?.device || "webgpu";
      await getPipeline(device);
      self.postMessage({ id, type: "INIT_SUCCESS", device });
    } catch (err) {
      self.postMessage({
        id,
        type: "INIT_ERROR",
        error: err instanceof Error ? err.message : String(err),
      });
    }
    return;
  }

  if (type === "PROCESS") {
    const startTime = performance.now();
    let currentDevice: "webgpu" | "wasm" = payload?.device || "webgpu";

    const runInference = async (device: "webgpu" | "wasm") => {
      self.postMessage({ id, type: "STATUS", status: "processing", device });

      const { model, processor } = await getPipeline(device);

      // 1. 이미지 로드
      const image = await RawImage.fromBlob(payload.blob);

      // 2. 전처리 (1024x1024 정규화)
      const { pixel_values } = await processor(image);

      // 3. 모델 추론 (BiRefNet_lite-ONNX: input_image -> output_image logits)
      const { output_image } = await model({ input_image: pixel_values });

      // 4. 알파 마스크 텐서(sigmoid -> 0..255) -> 원본 해상도로 리사이즈
      const mask = await RawImage.fromTensor(
        output_image[0].sigmoid().mul(255).to("uint8")
      ).resize(image.width, image.height);

      // 5. OffscreenCanvas에 원본 이미지 복사 후 알파 채널 합성
      const canvas = new OffscreenCanvas(image.width, image.height);
      const ctx = canvas.getContext("2d");
      if (!ctx) throw new Error("OffscreenCanvas 2D 컨텍스트 생성 실패");

      // 원본 이미지를 캔버스에 렌더링
      ctx.drawImage(image.toCanvas(), 0, 0);

      // RGBA 픽셀 데이터 획득 후 알파 채널(4 * t + 3)에 마스크 적용
      const pixelData = ctx.getImageData(0, 0, image.width, image.height);
      const maskData = mask.data;
      const totalPixels = maskData.length;

      for (let t = 0; t < totalPixels; ++t) {
        pixelData.data[4 * t + 3] = maskData[t];
      }

      ctx.putImageData(pixelData, 0, 0);

      // 6. 무손실 투명 PNG Blob으로 추출
      const outputBlob = await canvas.convertToBlob({ type: "image/png" });
      const duration = ((performance.now() - startTime) / 1000).toFixed(2);

      return { outputBlob, width: image.width, height: image.height, duration, device };
    };

    try {
      // 1차 시도: 요청된 디바이스 (WebGPU)
      const result = await runInference(currentDevice);
      self.postMessage({
        id,
        type: "SUCCESS",
        blob: result.outputBlob,
        width: result.width,
        height: result.height,
        duration: `${result.duration}s`,
        device: result.device,
      });
    } catch (primaryErr) {
      console.warn(`[Worker] ${currentDevice} 연산 실패, WASM 폴백 시도:`, primaryErr);

      // WebGPU 실패 시 브라우저 내 WASM 엔진으로 2차 자동 복구
      if (currentDevice === "webgpu") {
        try {
          currentDevice = "wasm";
          modelPromise = null; // 파이프라인 재초기화
          processorPromise = null;
          const fallbackResult = await runInference("wasm");
          self.postMessage({
            id,
            type: "SUCCESS",
            blob: fallbackResult.outputBlob,
            width: fallbackResult.width,
            height: fallbackResult.height,
            duration: `${fallbackResult.duration}s`,
            device: "wasm",
          });
          return;
        } catch (wasmErr) {
          console.error("[Worker] WASM 폴백마저 실패:", wasmErr);
        }
      }

      // 모든 온디바이스 시도 실패 시 에러 전송 (메인 스레드가 백엔드로 최종 우회)
      self.postMessage({
        id,
        type: "ERROR",
        error: primaryErr instanceof Error ? primaryErr.message : String(primaryErr),
      });
    }
  }
});
