import { APP_VERSION } from "@snapotter/shared";
import { SOURCE_CODE_URL, SOURCE_DOCS_URL, SOURCE_ISSUES_URL } from "@/lib/source-url";
import { AnimatePresence, motion } from "framer-motion";
import { BookOpen, ExternalLink, Github, HelpCircle, Keyboard, X } from "lucide-react";
import { useEffect, useRef } from "react";
import { useTranslation } from "@/contexts/i18n-context";
import { useFocusTrap } from "@/hooks/use-focus-trap";
import { formatShortcut } from "@/hooks/use-keyboard-shortcuts";
import {
  SNAP_BACKDROP_EXIT,
  SNAP_BACKDROP_TRANSITION,
  SNAP_MODAL_BACKDROP_CLASS,
  SNAP_MODAL_EXIT,
  SNAP_MODAL_PANEL_CLASS,
  SNAP_MODAL_SPRING,
} from "@/lib/motion-tokens";
import { cn } from "@/lib/utils";

interface HelpDialogProps {
  open: boolean;
  onClose: () => void;
}

const SHORTCUTS = [
  { keys: "mod+k", description: "Focus search bar" },
  { keys: "mod+/", description: "Go to tools" },
  { keys: "mod+enter", description: "Process file" },
  { keys: "mod+s", description: "Download result" },
  { keys: "mod+shift+d", description: "Toggle theme" },
  { keys: "mod+alt+1", description: "Go to Resize" },
  { keys: "mod+alt+2", description: "Go to Crop" },
  { keys: "mod+alt+3", description: "Go to Compress" },
  { keys: "mod+alt+4", description: "Go to Convert" },
  { keys: "mod+alt+5", description: "Go to Remove Background" },
  { keys: "mod+alt+6", description: "Go to Watermark Text" },
  { keys: "mod+alt+7", description: "Go to Strip Metadata" },
  { keys: "mod+alt+8", description: "Go to Image Info" },
];

export function HelpDialog({ open, onClose }: HelpDialogProps) {
  const { t } = useTranslation();
  const dialogRef = useRef<HTMLDivElement>(null);
  useFocusTrap(dialogRef, open);
  useEffect(() => {
    if (!open) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: SNAP_BACKDROP_TRANSITION }}
            exit={{ opacity: 0, transition: SNAP_BACKDROP_EXIT }}
            aria-hidden="true"
            className={SNAP_MODAL_BACKDROP_CLASS}
            onClick={onClose}
          />

          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="help-dialog-title"
            data-lenis-prevent="true"
            initial={{ scale: 0.96, opacity: 0, y: 12 }}
            animate={{ scale: 1, opacity: 1, y: 0, transition: SNAP_MODAL_SPRING }}
            exit={{ scale: 0.97, opacity: 0, y: 8, transition: SNAP_MODAL_EXIT }}
            className={cn(
              "relative z-10 w-full max-w-lg max-h-[85dvh] flex flex-col overflow-hidden",
              SNAP_MODAL_PANEL_CLASS,
            )}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200/80 dark:border-white/10 shrink-0">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-[#FF4200]/10 text-[#FF4200] border border-[#FF4200]/20 flex items-center justify-center shrink-0">
                  <HelpCircle className="h-4 w-4" />
                </div>
                <h2 id="help-dialog-title" className="text-base font-extrabold text-slate-900 dark:text-white tracking-tight">
                  {t.help.heading}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="w-8 h-8 rounded-xl flex items-center justify-center hover:bg-slate-100 dark:hover:bg-white/10 transition-colors text-slate-400 hover:text-slate-700 dark:hover:text-white cursor-pointer"
                aria-label={t.a11y.closeHelp}
              >
                <X className="h-4 w-4" />
              </button>
            </div>

        {/* Content */}
        <div data-lenis-prevent="true" className="flex-1 overflow-y-auto p-5 space-y-6">
          {/* Getting started */}
          <section className="space-y-2">
            <div className="flex items-center gap-2 text-foreground">
              <BookOpen className="h-4 w-4" />
              <h3 className="text-sm font-semibold">{t.help.gettingStarted.heading}</h3>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Select a tool from the sidebar or search for one with <Kbd keys="mod+k" />. Upload a
              file by dragging it onto the page or clicking the upload area. Adjust settings and
              download your result.
            </p>
          </section>

          {/* Keyboard shortcuts */}
          <section className="space-y-3">
            <div className="flex items-center gap-2 text-foreground">
              <Keyboard className="h-4 w-4" />
              <h3 className="text-sm font-semibold">{t.help.keyboardShortcuts.heading}</h3>
            </div>
            <div className="rounded-lg border border-border overflow-hidden">
              {SHORTCUTS.map((s, i) => (
                <div
                  key={s.keys}
                  className={`flex items-center justify-between px-3 py-2 text-sm ${
                    i !== SHORTCUTS.length - 1 ? "border-b border-border" : ""
                  }`}
                >
                  <span className="text-muted-foreground">{s.description}</span>
                  <Kbd keys={s.keys} />
                </div>
              ))}
            </div>
          </section>

          {/* Links */}
          <section className="space-y-2">
            <div className="flex items-center gap-2 text-foreground">
              <Github className="h-4 w-4" />
              <h3 className="text-sm font-semibold">{t.help.resources.heading}</h3>
            </div>
            <div className="flex flex-col gap-1.5">
              <a
                href={SOURCE_CODE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-sm text-primary hover:underline"
              >
                {t.help.resources.githubLink}
                <ExternalLink className="h-3 w-3" />
              </a>
              <a
                href={SOURCE_ISSUES_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-sm text-primary hover:underline"
              >
                {t.help.resources.reportIssueLink}
                <ExternalLink className="h-3 w-3" />
              </a>
              <a
                href={SOURCE_DOCS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-sm text-primary hover:underline"
              >
                {t.help.resources.docsLink}
                <ExternalLink className="h-3 w-3" />
              </a>
              <a
                href="/api/docs"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-sm text-primary hover:underline"
              >
                {t.help.resources.apiRefLink}
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </section>

          {/* Version */}
          <div className="text-xs text-muted-foreground pt-2 border-t border-border">
            SNAP CUT v{APP_VERSION}
          </div>
        </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

function Kbd({ keys }: { keys: string }) {
  return (
    <kbd className="px-1.5 py-0.5 rounded bg-muted border border-border text-xs font-mono text-muted-foreground">
      {formatShortcut(keys)}
    </kbd>
  );
}
