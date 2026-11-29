import { CheckCircle2, Loader2, WifiOff } from "lucide-react";
import { useTranslation } from "@/contexts/i18n-context";
import { useConnectionStore } from "@/stores/connection-store";

export function ConnectionBanner() {
  const { t } = useTranslation();
  const status = useConnectionStore((s) => s.status);

  // 브라우저 우선(WASM/WebGPU) 구조이므로 백엔드(:13490) 부재 시 disconnected 재연결 배너를 전면 억제
  // (브라우저 네트워크 자체가 단절된 offline 상태일 때만 안내)
  if (status === "connected" || status === "disconnected") return null;

  const config = {
    disconnected: {
      bg: "bg-amber-500 dark:bg-amber-600",
      text: "text-amber-950 dark:text-amber-50",
      icon: <Loader2 className="h-4 w-4 animate-spin" />,
      message: t.errors.reconnecting,
    },
    offline: {
      bg: "bg-amber-500 dark:bg-amber-600",
      text: "text-amber-950 dark:text-amber-50",
      icon: <WifiOff className="h-4 w-4" />,
      message: t.errors.offline,
    },
    reconnected: {
      bg: "bg-emerald-500 dark:bg-emerald-600",
      text: "text-emerald-950 dark:text-emerald-50",
      icon: <CheckCircle2 className="h-4 w-4" />,
      message: t.errors.connected,
    },
  }[status];

  return (
    <div
      role="status"
      aria-live="polite"
      className={`fixed top-0 left-0 right-0 z-[60] flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium transition-transform duration-300 ${config.bg} ${config.text}`}
    >
      {config.icon}
      {config.message}
    </div>
  );
}
