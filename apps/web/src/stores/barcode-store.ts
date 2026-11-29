import { create } from "zustand";
import { formatHeaders } from "@/lib/api";

export type BarcodeType = "code128" | "ean13" | "upca" | "code39" | "itf14" | "datamatrix";

export interface BarcodeState {
  text: string;
  type: BarcodeType;
  scale: number;
  includeText: boolean;
  resultUrl: string | null;
  generating: boolean;
  error: string | null;

  setText: (text: string) => void;
  setType: (type: BarcodeType) => void;
  setScale: (scale: number) => void;
  setIncludeText: (includeText: boolean) => void;
  setResultUrl: (url: string | null) => void;
  setGenerating: (generating: boolean) => void;
  setError: (error: string | null) => void;
  generateBarcode: () => Promise<void>;
}

export const useBarcodeStore = create<BarcodeState>((set, get) => ({
  text: "8801043014828",
  type: "ean13",
  scale: 3,
  includeText: true,
  resultUrl: "/assets/showcase/barcode_generate_after.jpg",
  generating: false,
  error: null,

  setText: (text) => set({ text }),
  setType: (type) => set({ type }),
  setScale: (scale) => set({ scale }),
  setIncludeText: (includeText) => set({ includeText }),
  setResultUrl: (resultUrl) => set({ resultUrl }),
  setGenerating: (generating) => set({ generating }),
  setError: (error) => set({ error }),

  generateBarcode: async () => {
    const { text, type, scale, includeText } = get();
    if (!text.trim()) return;

    set({ generating: true, error: null });

    try {
      const res = await fetch("/api/v1/tools/image/barcode-generate", {
        method: "POST",
        headers: {
          ...formatHeaders(),
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ text: text.trim(), type, scale, includeText }),
      });

      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.error || `Request failed: ${res.status}`);
      }

      const data = await res.json();
      if (data.downloadUrl) {
        set({ resultUrl: data.downloadUrl });
      }
    } catch (err) {
      set({ error: err instanceof Error ? err.message : "바코드 생성 실패" });
    } finally {
      set({ generating: false });
    }
  },
}));
