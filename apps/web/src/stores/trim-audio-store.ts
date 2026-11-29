import { create } from "zustand";

interface TrimAudioState {
  startS: number;
  endS: number;
  duration: number;
  isPlaying: boolean;
  isReady: boolean;
  zoom: number;

  setStartS: (s: number) => void;
  setEndS: (e: number) => void;
  setRange: (s: number, e: number) => void;
  setDuration: (d: number) => void;
  setIsPlaying: (p: boolean) => void;
  setIsReady: (r: boolean) => void;
  setZoom: (z: number) => void;
  applyPreset: (seconds: number) => void;
  reset: () => void;
}

export const useTrimAudioStore = create<TrimAudioState>((set, get) => ({
  startS: 0,
  endS: 10,
  duration: 0,
  isPlaying: false,
  isReady: false,
  zoom: 1,

  setStartS: (s) => {
    const { endS, duration } = get();
    const clampedStart = Math.max(0, Math.min(s, Math.max(0, endS - 0.1)));
    set({ startS: Number(clampedStart.toFixed(2)) });
  },

  setEndS: (e) => {
    const { startS, duration } = get();
    const maxLimit = duration > 0 ? duration : 99999;
    const clampedEnd = Math.min(maxLimit, Math.max(e, startS + 0.1));
    set({ endS: Number(clampedEnd.toFixed(2)) });
  },

  setRange: (s, e) => {
    const { duration } = get();
    const maxLimit = duration > 0 ? duration : 99999;
    const clampedStart = Math.max(0, Math.min(s, e - 0.1));
    const clampedEnd = Math.min(maxLimit, Math.max(e, clampedStart + 0.1));
    set({
      startS: Number(clampedStart.toFixed(2)),
      endS: Number(clampedEnd.toFixed(2)),
    });
  },

  setDuration: (d) => {
    const validDuration = Math.max(0, d);
    const { endS } = get();
    set({
      duration: Number(validDuration.toFixed(2)),
      // If default endS is 10 and duration is smaller or much larger, adapt smoothly
      endS: endS === 10 && validDuration < 10 ? Number(validDuration.toFixed(2)) : endS,
    });
  },

  setIsPlaying: (isPlaying) => set({ isPlaying }),
  setIsReady: (isReady) => set({ isReady }),
  setZoom: (zoom) => set({ zoom: Math.max(0.5, Math.min(4, zoom)) }),

  applyPreset: (seconds) => {
    const { startS, duration } = get();
    if (seconds <= 0) {
      // 0 means select full audio
      set({ startS: 0, endS: duration > 0 ? Number(duration.toFixed(2)) : 10 });
      return;
    }
    const maxLimit = duration > 0 ? duration : 99999;
    const targetEnd = Math.min(maxLimit, startS + seconds);
    set({ endS: Number(targetEnd.toFixed(2)) });
  },

  reset: () =>
    set({
      startS: 0,
      endS: 10,
      duration: 0,
      isPlaying: false,
      isReady: false,
      zoom: 1,
    }),
}));

