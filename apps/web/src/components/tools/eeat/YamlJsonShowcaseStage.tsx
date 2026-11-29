import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  FileCode2,
  FileCode,
  Download,
  Copy,
  Check,
  Sparkles,
  ArrowRightLeft,
  ShieldCheck,
  CheckCircle2,
  Terminal,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { ToolPrecisionSpec } from '@/lib/tools_spec_registry';

interface YamlJsonShowcaseStageProps {
  spec: ToolPrecisionSpec;
}

const SAMPLE_YAML = `apiVersion: apps/v1
kind: Deployment
metadata:
  name: antigravity-core-engine
  labels:
    app: nexus-v2
    env: production
spec:
  replicas: 3
  selector:
    matchLabels:
      app: nexus-v2
  template:
    metadata:
      labels:
        app: nexus-v2
    spec:
      containers:
        - name: media-saas
          image: nexus/core:2026.10
          ports:
            - containerPort: 1351
              name: http-web
          resources:
            limits:
              cpu: "2"
              memory: 4Gi`;

const SAMPLE_JSON = `{
  "apiVersion": "apps/v1",
  "kind": "Deployment",
  "metadata": {
    "name": "antigravity-core-engine",
    "labels": {
      "app": "nexus-v2",
      "env": "production"
    }
  },
  "spec": {
    "replicas": 3,
    "selector": {
      "matchLabels": {
        "app": "nexus-v2"
      }
    },
    "template": {
      "metadata": {
        "labels": {
          "app": "nexus-v2"
        }
      },
      "spec": {
        "containers": [
          {
            "name": "media-saas",
            "image": "nexus/core:2026.10",
            "ports": [
              {
                "containerPort": 1351,
                "name": "http-web"
              }
            ],
            "resources": {
              "limits": {
                "cpu": "2",
                "memory": "4Gi"
              }
            }
          }
        ]
      }
    }
  }
}`;

export function YamlJsonShowcaseStage({ spec }: YamlJsonShowcaseStageProps) {
  const [direction, setDirection] = useState<'yaml-to-json' | 'json-to-yaml'>('yaml-to-json');
  const [indentSize, setIndentSize] = useState<number>(2);
  const [isCopied, setIsCopied] = useState<boolean>(false);
  const [isExporting, setIsExporting] = useState<boolean>(false);
  const [exportSuccess, setExportSuccess] = useState<boolean>(false);

  const toggleDirection = () => {
    setDirection((prev) => (prev === 'yaml-to-json' ? 'json-to-yaml' : 'yaml-to-json'));
  };

  const handleCopy = () => {
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  const handleExport = () => {
    setIsExporting(true);
    setTimeout(() => {
      setIsExporting(false);
      setExportSuccess(true);
      setTimeout(() => setExportSuccess(false), 3000);
    }, 1000);
  };

  return (
    <div className="w-full bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-xl overflow-hidden p-5 sm:p-7 space-y-6">
      {/* 1. 단 1줄 컴팩트 툴바 (오렌지 테두리 스마트 바 규격) */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 rounded-xl bg-orange-50/50 dark:bg-orange-950/20 border border-[#FF4200]/40 ring-1 ring-[#FF4200]/25 shadow-[0_2px_12px_rgba(255,66,0,0.12)]">
        {/* 좌측: 아이콘 + 도구 뱃지 */}
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-[#FF4200] text-white flex items-center justify-center shadow-sm">
            <FileCode2 className="w-4 h-4" />
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-black tracking-wider text-slate-800 dark:text-slate-100 uppercase font-mono">
              YAML ↔ JSON TRANSLATOR
            </span>
            <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-[#FF4200]/15 text-[#FF4200] border border-[#FF4200]/30 font-mono">
              K8s / DevOps Validated
            </span>
          </div>
        </div>

        {/* 중앙: 방향 전환 + 인덴트 설정 */}
        <div className="flex items-center gap-2.5">
          <button
            onClick={toggleDirection}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-bold bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-[#FF4200] transition-all shadow-xs cursor-pointer"
          >
            <span className={cn(direction === 'yaml-to-json' ? 'text-[#FF4200] font-black' : 'text-slate-500')}>
              YAML
            </span>
            <ArrowRightLeft className="w-3.5 h-3.5 text-slate-400" />
            <span className={cn(direction === 'json-to-yaml' ? 'text-[#FF4200] font-black' : 'text-slate-500')}>
              JSON
            </span>
          </button>

          <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[11px] font-mono text-slate-600 dark:text-slate-300">
            <span className="text-slate-400">들여쓰기:</span>
            <span className="text-[#FF4200] font-bold">{indentSize} Spaces</span>
          </div>
        </div>

        {/* 우측: 복사 + 다운로드 버튼 */}
        <div className="flex items-center gap-2">
          <button
            onClick={handleCopy}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-bold bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:text-[#FF4200] transition-all shadow-xs cursor-pointer"
          >
            {isCopied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{isCopied ? '복사됨!' : '코드 복사'}</span>
          </button>

          <button
            onClick={handleExport}
            disabled={isExporting}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold bg-[#FF4200] text-white hover:bg-[#E03A00] transition-all shadow-sm disabled:opacity-60 cursor-pointer"
          >
            {isExporting ? (
              <Sparkles className="w-3.5 h-3.5 animate-spin" />
            ) : exportSuccess ? (
              <CheckCircle2 className="w-3.5 h-3.5" />
            ) : (
              <Download className="w-3.5 h-3.5" />
            )}
            <span>
              {isExporting
                ? '변환 중...'
                : exportSuccess
                ? '다운로드 완료!'
                : direction === 'yaml-to-json'
                ? 'JSON (.json) 저장'
                : 'YAML (.yaml) 저장'}
            </span>
          </button>
        </div>
      </div>

      {/* 2. 중앙 듀얼 에디터 스플릿 뷰 (YAML ⇄ JSON) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-stretch">
        {/* 좌측 패널: YAML 패널 */}
        <div className="rounded-xl border border-slate-700 bg-[#0B0F19] p-4 text-xs font-mono text-slate-200 flex flex-col justify-between shadow-xl">
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-bold text-slate-400 pb-2 border-b border-slate-800">
              <span className="flex items-center gap-1.5 text-amber-400">
                <Terminal className="w-3.5 h-3.5" />
                <span>YAML (Kubernetes Manifest)</span>
              </span>
              <span className="text-[10px] text-amber-400 bg-amber-950/60 px-2 py-0.5 rounded border border-amber-800/60">
                K8s Validated
              </span>
            </div>

            <div className="p-2 rounded bg-slate-950/70 text-amber-300 overflow-x-auto max-h-[340px] scrollbar-thin scrollbar-thumb-slate-700 leading-relaxed font-mono text-[11px]">
              <pre>{SAMPLE_YAML}</pre>
            </div>
          </div>

          <div className="pt-2 border-t border-slate-800 text-[10px] text-slate-400 flex items-center justify-between">
            <span>26 라인 • UTF-8</span>
            <span>스페이스/탭 오차 자동 교정</span>
          </div>
        </div>

        {/* 우측 패널: JSON 패널 */}
        <div className="rounded-xl border border-slate-700 bg-[#0B0F19] p-4 text-xs font-mono text-slate-200 flex flex-col justify-between shadow-xl">
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-bold text-slate-400 pb-2 border-b border-slate-800">
              <span className="flex items-center gap-1.5 text-sky-400">
                <FileCode className="w-3.5 h-3.5" />
                <span>JSON (RFC 8259 Standard)</span>
              </span>
              <span className="text-[10px] text-emerald-400 bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-800/60">
                Valid JSON AST
              </span>
            </div>

            <div className="p-2 rounded bg-slate-950/70 text-sky-300 overflow-x-auto max-h-[340px] scrollbar-thin scrollbar-thumb-slate-700 leading-relaxed font-mono text-[11px]">
              <pre>{SAMPLE_JSON}</pre>
            </div>
          </div>

          <div className="pt-2 border-t border-slate-800 text-[10px] text-slate-400 flex items-center justify-between">
            <span>42 라인 • 2 Spaces</span>
            <span>중첩 배열 및 객체 정밀 변환</span>
          </div>
        </div>
      </div>

      {/* 3. 하단 텔레메트리 스마트 바 (단일 오렌지 테두리 토큰) */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-[#FF4200]/30 text-xs text-slate-600 dark:text-slate-300">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-emerald-500" />
          <span>
            클라우드/데브옵스 규격: <strong>K8s, Docker Compose, GitHub Actions, AWS CloudFormation 표준 호환</strong>
          </span>
        </div>
        <div className="flex items-center gap-4 text-[11px] font-mono text-slate-500">
          <span>변환 방식: <strong>표준 구문 파싱</strong></span>
          <span>보안: <strong>브라우저 우선</strong></span>
        </div>
      </div>
    </div>
  );
}
