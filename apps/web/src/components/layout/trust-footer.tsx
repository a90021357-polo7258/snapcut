import { ShieldCheck, Sparkles } from "lucide-react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";
import { SnapCutFormatLogo } from "@/components/brand/SnapCutFormatLogo";
import { useCommonDict } from "@/i18n/use-common-dict";
import { SOURCE_CODE_URL } from "@/lib/source-url";

interface TrustFooterProps {
  variant?: "static" | "fixed";
  className?: string;
}

export function TrustFooter({ variant = "static", className }: TrustFooterProps) {
  const isFixed = variant === "fixed";
  const navigate = useNavigate();
  const location = useLocation();
  const dict = useCommonDict();
  const f = dict.footer;

  const handleViewClick = (viewName: "about" | "architecture" | "guide" | "faq" | "contact" | "privacy" | "terms" | "cookies") => {
    if (location.pathname !== "/") {
      navigate(`/?view=${viewName}`);
      return;
    }
    window.dispatchEvent(
      new CustomEvent("snapotter-select-view", { detail: { view: viewName } }),
    );
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleLobbyClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (location.pathname !== "/") {
      navigate("/");
    }
    window.dispatchEvent(
      new CustomEvent("snapotter-select-category", { detail: { category: "all" } }),
    );
    const mainEl = document.getElementById("main-content");
    if (mainEl) {
      mainEl.scrollTo({ top: 0, behavior: "smooth" });
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      className={cn(
        "w-full transition-colors",
        isFixed
          ? "w-full bg-[#0a0e17] text-slate-300 border-t border-slate-800/80 pointer-events-auto pt-16 pb-10 sm:pt-20 sm:pb-12 md:pt-24 md:pb-14 overflow-hidden shadow-[inset_0_2px_0_rgba(255,255,255,0.06)]"
          : "mt-20 border-t border-slate-200/80 bg-white py-12 text-slate-600",
        className,
      )}
    >
      {/* Subtle Ambient Glow strictly contained in footer */}
      {isFixed && (
        <div 
          aria-hidden="true" 
          className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgba(16,185,129,0.07),transparent)] pointer-events-none" 
        />
      )}

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {/* Col 1: Service */}
          <div>
            <div className="mb-3 -ml-1.5 flex items-center">
              <SnapCutFormatLogo
                size="sm"
                showBadge={true}
                badgeText="Suite"
                inverted={isFixed}
                className={isFixed ? "dark" : ""}
              />
            </div>
            <ul className={cn("flex flex-col gap-2 text-xs", isFixed ? "text-slate-400" : "text-slate-500")}>
              <li>
                <button
                  type="button"
                  onClick={handleLobbyClick}
                  className={cn("transition-colors text-left cursor-pointer font-medium", isFixed ? "hover:text-emerald-300" : "hover:text-slate-900")}
                >
                  {f.lobbyHub}
                </button>
              </li>
              <li>
                <Link to="/automate" className={cn("transition-colors", isFixed ? "hover:text-emerald-300" : "hover:text-slate-900")}>
                  {f.automate}
                </Link>
              </li>
              <li>
                <Link to="/editor" className={cn("transition-colors", isFixed ? "hover:text-emerald-300" : "hover:text-slate-900")}>
                  {f.editor}
                </Link>
              </li>
              <li>
                <Link to="/vault" className={cn("transition-colors", isFixed ? "hover:text-emerald-300" : "hover:text-slate-900")}>
                  {f.vault}
                </Link>
              </li>
              <li>
                <Link
                  to="/community"
                  className={cn(
                    "inline-flex items-center gap-1.5 transition-colors cursor-pointer",
                    isFixed ? "hover:text-emerald-300" : "hover:text-slate-900"
                  )}
                >
                  <span>{f.community}</span>
                  <span className="px-1.5 py-0.2 rounded text-[9px] font-bold font-mono bg-[#FF4200]/10 text-[#FF4200] border border-[#FF4200]/25">
                    HOT
                  </span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 2: Support */}
          <div>
            <p className={cn("mb-3 text-sm font-bold", isFixed ? "text-slate-100" : "text-slate-900")}>
              {f.supportTitle}
            </p>
            <ul className={cn("flex flex-col gap-2 text-xs", isFixed ? "text-slate-400" : "text-slate-500")}>
              <li>
                <button
                  type="button"
                  onClick={() => handleViewClick("guide")}
                  className={cn("inline-flex items-center gap-1.5 transition-colors text-left cursor-pointer", isFixed ? "hover:text-emerald-300" : "hover:text-slate-900")}
                >
                  <span>{f.guide}</span>
                  <span className="px-1.5 py-0.2 rounded text-[9px] font-bold font-mono bg-[#FF4200]/10 text-[#FF4200] border border-[#FF4200]/25">
                    HOT
                  </span>
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleViewClick("architecture")}
                  className={cn("transition-colors text-left cursor-pointer", isFixed ? "hover:text-emerald-300" : "hover:text-slate-900")}
                >
                  {f.arch}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleViewClick("faq")}
                  className={cn("transition-colors text-left cursor-pointer", isFixed ? "hover:text-emerald-300" : "hover:text-slate-900")}
                >
                  {f.faq}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleViewClick("about")}
                  className={cn("transition-colors text-left cursor-pointer", isFixed ? "hover:text-emerald-300" : "hover:text-slate-900")}
                >
                  {f.about}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleViewClick("contact")}
                  className={cn("transition-colors text-left cursor-pointer", isFixed ? "hover:text-emerald-300" : "hover:text-slate-900")}
                >
                  {f.contact}
                </button>
              </li>
              <li>
                <a
                  href={SOURCE_CODE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn("transition-colors", isFixed ? "hover:text-emerald-300" : "hover:text-slate-900")}
                >
                  {f.github}
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Legal & Trust (AdSense E-E-A-T Mandatory) */}
          <div>
            <p className={cn("mb-3 text-sm font-bold", isFixed ? "text-slate-100" : "text-slate-900")}>
              {f.legalTitle}
            </p>
            <ul className={cn("flex flex-col gap-2 text-xs", isFixed ? "text-slate-400" : "text-slate-500")}>
              <li>
                <button
                  type="button"
                  onClick={() => handleViewClick("privacy")}
                  className={cn("font-medium transition-colors text-left cursor-pointer", isFixed ? "text-slate-300 hover:text-emerald-300" : "text-slate-700 hover:text-slate-900")}
                >
                  {f.privacy}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleViewClick("terms")}
                  className={cn("transition-colors text-left cursor-pointer", isFixed ? "hover:text-emerald-300" : "hover:text-slate-900")}
                >
                  {f.terms}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleViewClick("cookies")}
                  className={cn("transition-colors text-left cursor-pointer", isFixed ? "hover:text-emerald-300" : "hover:text-slate-900")}
                >
                  {f.cookies}
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Privacy & Engine */}
          <div>
            <p className={cn("mb-3 text-sm font-bold", isFixed ? "text-slate-100" : "text-slate-900")}>
              {f.securityTitle}
            </p>
            <div
              className={cn(
                "p-3 rounded-xl border text-[11px] leading-relaxed",
                isFixed
                  ? "bg-slate-900/90 border-slate-700/60 text-slate-300 shadow-inner"
                  : "bg-slate-50 border-slate-200/60 text-slate-600",
              )}
            >
              <div
                className={cn(
                  "flex items-center gap-1.5 font-bold mb-1",
                  isFixed ? "text-emerald-400" : "text-emerald-700",
                )}
              >
                <ShieldCheck className="w-3.5 h-3.5" /> HTTPS · ~1h Auto-Delete · Browser Tools
              </div>
              {f.securityDesc}
            </div>
          </div>
        </div>

        {/* AGPLv3 & Trademark Disclaimer */}
        <div
          className={cn(
            "mt-8 border-t pt-6 text-xs space-y-1.5",
            isFixed ? "border-slate-800 text-slate-500" : "border-slate-100 text-slate-400",
          )}
        >
          <p>
            © 2026 SNAP CUT Media Micro-SaaS. Based on SnapOtter under{" "}
            <a
              href="https://www.gnu.org/licenses/agpl-3.0.html"
              rel="license noopener noreferrer"
              target="_blank"
              className={cn("underline", isFixed ? "hover:text-slate-300" : "hover:text-slate-600")}
            >
              AGPLv3
            </a>
            {" · "}
            <a
              href={SOURCE_CODE_URL}
              rel="noopener noreferrer"
              target="_blank"
              className={cn("underline", isFixed ? "hover:text-emerald-300" : "hover:text-slate-700")}
            >
              소스 코드 (AGPL-3.0)
            </a>
            .
          </p>
          <p className={cn("text-[11px] leading-normal", isFixed ? "text-slate-500" : "text-slate-400")}>
            {f.disclaimer}
          </p>
        </div>
      </div>
    </footer>
  );
}
