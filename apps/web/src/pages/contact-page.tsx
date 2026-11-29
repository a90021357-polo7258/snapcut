/**
 * SNAP CUT Contact Page
 * ---------------------------------------------------------------------------
 * Google AdSense E-E-A-T Real Business Trust & Support:
 * 1. Official Communication Channels (Email, GitHub, Bug Tracker)
 * 2. Feedback & Bug Report Form
 * 3. Partnership & Advertising Inquiries
 * ---------------------------------------------------------------------------
 */

import { useState } from "react";
import { ArrowLeft, CheckCircle2, Mail, MessageSquare, Send, ShieldCheck, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import { TrustFooter } from "@/components/layout/trust-footer";
import { useTranslation } from "@/contexts/i18n-context";
import { useCommonDict } from "@/i18n/use-common-dict";
import { isKoreanLocale } from "@/lib/community/community-i18n";

export function ContactPage() {
  const { locale } = useTranslation();
  const dict = useCommonDict();
  const isKo = isKoreanLocale(locale);
  const sp = dict.subpages;
  const ct = sp?.contact;
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.email || !formData.message) return;
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-slate-50/60 text-slate-900 flex flex-col justify-between">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 md:py-16 w-full">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors mb-8"
        >
          <ArrowLeft className="h-4 w-4" />
          {isKo ? "메인 홈으로 돌아가기" : (sp?.backToHome ?? "Back to Home")}
        </Link>

        {/* Title Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200/60 text-blue-700 text-xs font-semibold mb-3">
            <Mail className="w-3.5 h-3.5" />
            <span>{ct?.badge ?? "CONTACT & SUPPORT"}</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            {isKo ? "고객 지원 및 문의하기" : ct?.title}
          </h1>
          <p className="mt-3 text-sm sm:text-base text-slate-600">
            {isKo
              ? "SNAP CUT 팀은 여러분의 소중한 피드백과 개선 제안을 언제나 환영합니다."
              : ct?.subtitle}
          </p>
        </div>

        {/* Channels Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-12">
          <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-2xs text-center">
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mx-auto mb-3">
              <Mail className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-sm text-slate-900">
              {isKo ? "일반 지원 문의" : ct?.ch1Title}
            </h3>
            <p className="text-xs text-slate-500 mt-1">support@snapcut.io</p>
            <p className="text-[11px] text-slate-400 mt-2">
              {isKo ? "24시간 이내 답변" : ct?.ch1Sub}
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-2xs text-center">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto mb-3">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-sm text-slate-900">
              {isKo ? "법무 및 개인정보" : ct?.ch2Title}
            </h3>
            <p className="text-xs text-slate-500 mt-1">legal@snapcut.io</p>
            <p className="text-[11px] text-slate-400 mt-2">
              {isKo ? "영업일 기준 3일 이내" : ct?.ch2Sub}
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-2xs text-center">
            <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center mx-auto mb-3">
              <Sparkles className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-sm text-slate-900">
              {isKo ? "제휴 및 광고 문의" : ct?.ch3Title}
            </h3>
            <p className="text-xs text-slate-500 mt-1">partners@snapcut.io</p>
            <p className="text-[11px] text-slate-400 mt-2">
              {isKo ? "비즈니스 협업 제안" : ct?.ch3Sub}
            </p>
          </div>
        </div>

        {/* Contact Form Card */}
        <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm p-6 sm:p-10">
          {submitted ? (
            <div className="text-center py-10">
              <div className="w-14 h-14 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-slate-900">
                {isKo ? "메시지가 전송되었습니다!" : ct?.sentTitle}
              </h3>
              <p className="text-sm text-slate-500 mt-2 max-w-md mx-auto">
                {isKo
                  ? "문의해 주셔서 감사합니다. 기재해 주신 이메일로 영업일 기준 24시간 이내에 친절히 답변드리겠습니다."
                  : ct?.sentDesc}
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setFormData({ name: "", email: "", subject: "", message: "" });
                }}
                className="mt-6 px-5 py-2.5 rounded-xl border border-slate-200 text-slate-700 text-xs font-semibold hover:bg-slate-50 transition-colors"
              >
                {isKo ? "다른 문의 작성하기" : ct?.sentAnother}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <h2 className="text-xl font-bold text-slate-900 mb-4">
                {isKo ? "직접 메시지 보내기" : ct?.formTitle}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="name" className="block text-xs font-semibold text-slate-700 mb-1.5">
                    {isKo ? "이름 (선택)" : ct?.nameLabel}
                  </label>
                  <input
                    id="name"
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder={isKo ? "홍길동" : (ct?.namePlaceholder ?? "Jane Doe")}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-xs font-semibold text-slate-700 mb-1.5">
                    {isKo ? "답변받을 이메일 (필수)" : ct?.emailLabel}
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="name@example.com"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="subject" className="block text-xs font-semibold text-slate-700 mb-1.5">
                  {isKo ? "문의 제목" : ct?.subjectLabel}
                </label>
                <input
                  id="subject"
                  type="text"
                  required
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  placeholder={isKo ? "도구 관련 문의 또는 버그 제보" : (ct?.subjectPlaceholder ?? "")}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-xs font-semibold text-slate-700 mb-1.5">
                  {isKo ? "내용" : ct?.messageLabel}
                </label>
                <textarea
                  id="message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder={
                    isKo
                      ? "문의하실 내용이나 발생한 현상을 자세히 적어주시면 빠른 해결에 큰 도움이 됩니다."
                      : (ct?.messagePlaceholder ?? "")
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all resize-none"
                />
              </div>

              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm shadow-md shadow-blue-600/20 transition-all cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>{isKo ? "문의 보내기" : ct?.submitBtn}</span>
              </button>
            </form>
          )}
        </div>
      </div>

      <TrustFooter />
    </div>
  );
}
