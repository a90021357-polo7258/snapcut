import { AnimatePresence, motion } from "framer-motion";
import { ExternalLink, LogOut, Settings } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { SOURCE_DOCS_URL } from "@/lib/source-url";
import { useTranslation } from "@/contexts/i18n-context";
import { useAuth } from "@/hooks/use-auth";
import { getCommonDictForLocale, useCommonDict } from "@/i18n/use-common-dict";
import { clearToken } from "@/lib/api";
import { SNAP_POPOVER_EXIT, SNAP_POPOVER_SPRING } from "@/lib/motion-tokens";
import { cn } from "@/lib/utils";

interface AvatarDropdownProps {
  onSettingsClick: () => void;
  variant?: "light" | "dark";
  compact?: boolean;
}

export function AvatarDropdown({ onSettingsClick, variant = "light", compact = false }: AvatarDropdownProps) {
  const { t } = useTranslation();
  const commonDict = useCommonDict();
  const { authEnabled, isAuthenticated } = useAuth();
  const [open, setOpen] = useState(false);
  const [tokenVersion, setTokenVersion] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onCleared = () => {
      setOpen(false);
      setTokenVersion((v) => v + 1);
    };
    window.addEventListener("snapotter:auth-cleared", onCleared);
    return () => window.removeEventListener("snapotter:auth-cleared", onCleared);
  }, []);

  void tokenVersion;
  const hasToken = isAuthenticated || Boolean(localStorage.getItem("snapotter-token"));
  const username = localStorage.getItem("snapotter-username") || "admin";
  const initial = username.charAt(0).toUpperCase();
  const loginButtonLabel =
    commonDict.toolUi?.loginButton ?? getCommonDictForLocale("en").toolUi?.loginButton ?? "Log in";

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    if (open) {
      document.addEventListener("mousedown", handleClickOutside);
      document.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  if (authEnabled && !hasToken) {
    return (
      <button
        type="button"
        onClick={() => {
          window.location.href = "/login";
        }}
        className={cn(
          "rounded-full font-semibold transition-colors whitespace-nowrap shrink-0",
          compact ? "px-2.5 py-1 text-[11px]" : "px-3 py-1 text-xs",
          variant === "dark"
            ? "bg-white/10 text-white hover:bg-white/20 border border-white/15"
            : "bg-slate-100 text-slate-800 hover:bg-slate-200 border border-slate-200/90",
        )}
        data-testid="login-button"
      >
        {loginButtonLabel}
      </button>
    );
  }

  const handleLogout = async () => {
    try {
      const res = await fetch("/api/auth/logout", { method: "POST" });
      const data = await res.json().catch(() => ({}));
      clearToken();
      localStorage.removeItem("snapotter-username");
      if (data.logoutUrl) {
        window.location.href = data.logoutUrl;
      } else {
        window.location.href = "/login";
      }
    } catch {
      clearToken();
      localStorage.removeItem("snapotter-username");
      window.location.href = "/login";
    }
  };

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="w-7 h-7 rounded-full bg-primary text-[#1a1814] flex items-center justify-center text-xs font-semibold hover:opacity-90 transition-opacity"
        aria-label={username}
        data-testid="user-menu"
      >
        {initial}
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            data-lenis-prevent="true"
            initial={{ opacity: 0, y: 6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1, transition: SNAP_POPOVER_SPRING }}
            exit={{ opacity: 0, y: 4, scale: 0.985, transition: SNAP_POPOVER_EXIT }}
            className={cn(
              "absolute top-full mt-2 end-0 w-56 rounded-2xl border shadow-xl z-50 overflow-hidden p-1.5",
              variant === "dark"
                ? "bg-[#222] border-white/10 text-[#e0e0e0]"
                : "bg-white border-slate-200/90 text-foreground",
            )}
          >
            {/* User info */}
            <div
              className={cn(
                "px-3 py-2 text-xs font-bold truncate",
                variant === "dark" ? "text-[#e0e0e0]" : "text-slate-900",
              )}
            >
              {username}
            </div>

            <div className={cn("border-t my-1", variant === "dark" ? "border-white/10" : "border-slate-100")} />

            {/* Settings */}
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                onSettingsClick();
              }}
              className={cn(
                "w-full text-start px-3 py-2 rounded-xl text-xs font-medium flex items-center gap-2 transition-colors cursor-pointer",
                variant === "dark"
                  ? "hover:bg-white/10 text-[#e0e0e0]"
                  : "hover:bg-slate-100 text-slate-700 hover:text-slate-900",
              )}
            >
              <Settings className="h-3.5 w-3.5 text-slate-500" />
              {t.common.settings}
            </button>

            {/* Docs */}
            <a
              href={SOURCE_DOCS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                "w-full text-start px-3 py-2 rounded-xl text-xs font-medium flex items-center gap-2 transition-colors",
                variant === "dark"
                  ? "hover:bg-white/10 text-[#e0e0e0]"
                  : "hover:bg-slate-100 text-slate-700 hover:text-slate-900",
              )}
            >
              <ExternalLink className="h-3.5 w-3.5 text-slate-500" />
              {t.settings.about.docsLink}
            </a>

            {/* API Reference */}
            <a
              href="/api/docs"
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                "w-full text-start px-3 py-2 rounded-xl text-xs font-medium flex items-center gap-2 transition-colors",
                variant === "dark"
                  ? "hover:bg-white/10 text-[#e0e0e0]"
                  : "hover:bg-slate-100 text-slate-700 hover:text-slate-900",
              )}
            >
              <ExternalLink className="h-3.5 w-3.5 text-slate-500" />
              {t.settings.about.apiRefLink}
            </a>

            {authEnabled && (
              <>
                <div
                  className={cn("border-t my-1", variant === "dark" ? "border-white/10" : "border-slate-100")}
                />
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    handleLogout();
                  }}
                  className={cn(
                    "w-full text-start px-3 py-2 rounded-xl text-xs font-medium flex items-center gap-2 transition-colors cursor-pointer",
                    variant === "dark"
                      ? "hover:bg-white/10 text-[#e0e0e0]"
                      : "hover:bg-rose-50 text-rose-600",
                  )}
                >
                  <LogOut className="h-3.5 w-3.5" />
                  {t.auth.logout}
                </button>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
