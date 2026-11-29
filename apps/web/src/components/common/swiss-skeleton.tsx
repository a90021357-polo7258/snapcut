import React from "react";
import { cn } from "@/lib/utils";

export interface SwissSkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  className?: string;
}

/**
 * Swiss Studio Bento Atomic Skeleton Block
 * Hardware-accelerated shimmer wave with dark mode compatibility and 8pt grid tokens.
 */
export function SwissSkeleton({ className, ...props }: SwissSkeletonProps) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-lg bg-slate-200/60 dark:bg-white/[0.06]",
        "after:absolute after:inset-0 after:-translate-x-full after:animate-swiss-shimmer",
        "after:bg-gradient-to-r after:from-transparent after:via-white/60 dark:after:via-white/[0.1] after:to-transparent",
        className
      )}
      {...props}
    />
  );
}

/**
 * 1:1 Precise Skeleton for Creator Community Pipeline Card
 * Guarantees Cumulative Layout Shift (CLS) = 0.00
 */
export function CommunityCardSkeleton() {
  return (
    <div className="flex flex-col p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#1a1b1e] border border-slate-200/80 dark:border-white/10 shadow-2xs space-y-3.5">
      {/* Thumbnail Aspect Video Skeleton */}
      <SwissSkeleton className="w-full aspect-video rounded-xl" />

      {/* Author & Category Badge Header */}
      <div className="flex items-center justify-between pt-0.5">
        <div className="flex items-center gap-2">
          <SwissSkeleton className="w-7 h-7 rounded-full shrink-0" />
          <div className="space-y-1">
            <SwissSkeleton className="w-20 h-3 rounded" />
            <SwissSkeleton className="w-12 h-2.5 rounded" />
          </div>
        </div>
        <SwissSkeleton className="w-16 h-5 rounded-full" />
      </div>

      {/* Title & Description Lines */}
      <div className="space-y-1.5 pt-1">
        <SwissSkeleton className="w-4/5 h-4.5 rounded" />
        <SwissSkeleton className="w-full h-3 rounded" />
        <SwissSkeleton className="w-2/3 h-3 rounded" />
      </div>

      {/* Pipeline Steps Preview Pill */}
      <div className="flex items-center gap-1.5 pt-1">
        <SwissSkeleton className="w-16 h-5 rounded-md" />
        <SwissSkeleton className="w-16 h-5 rounded-md" />
        <SwissSkeleton className="w-16 h-5 rounded-md" />
      </div>

      {/* Footer Stats & CTA Row */}
      <div className="pt-2.5 mt-auto border-t border-slate-100 dark:border-white/5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <SwissSkeleton className="w-10 h-3.5 rounded" />
          <SwissSkeleton className="w-10 h-3.5 rounded" />
        </div>
        <SwissSkeleton className="w-20 h-7 rounded-lg" />
      </div>
    </div>
  );
}

/**
 * 1:1 Precise Skeleton for Pipeline Stage Card
 */
export function PipelineStageSkeleton({ stepNumber }: { stepNumber?: number }) {
  return (
    <div className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-[#1a1b1e] border border-slate-200/80 dark:border-white/10 shadow-2xs space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-slate-100 dark:bg-white/5 border border-slate-200/60 dark:border-white/10 flex items-center justify-center text-xs font-mono font-bold text-slate-400">
            {stepNumber ? `0${stepNumber}` : "--"}
          </div>
          <div className="space-y-1">
            <SwissSkeleton className="w-28 h-4 rounded" />
            <SwissSkeleton className="w-44 h-3 rounded" />
          </div>
        </div>
        <SwissSkeleton className="w-14 h-5 rounded-full" />
      </div>

      {/* Config Box */}
      <div className="p-3.5 rounded-xl bg-slate-50/70 dark:bg-white/[0.02] border border-slate-200/60 dark:border-white/5 space-y-2">
        <div className="flex items-center justify-between">
          <SwissSkeleton className="w-24 h-3 rounded" />
          <SwissSkeleton className="w-12 h-3 rounded" />
        </div>
        <SwissSkeleton className="w-full h-8 rounded-lg" />
      </div>

      {/* Bottom status & action */}
      <div className="flex items-center justify-between pt-1">
        <SwissSkeleton className="w-20 h-4 rounded" />
        <SwissSkeleton className="w-24 h-8 rounded-xl" />
      </div>
    </div>
  );
}

/**
 * 1:1 Precise Skeleton for Manuscript / Article Generator
 */
export function ManuscriptSkeleton() {
  return (
    <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#1a1b1e] border border-slate-200/80 dark:border-white/10 shadow-2xs space-y-5">
      {/* Title */}
      <div className="space-y-2">
        <SwissSkeleton className="w-20 h-4 rounded-md" />
        <SwissSkeleton className="w-4/5 h-7 rounded-lg" />
        <SwissSkeleton className="w-1/2 h-4 rounded" />
      </div>

      {/* Meta Bar */}
      <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200/60 dark:border-white/5 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <SwissSkeleton className="w-24 h-3.5 rounded" />
          <SwissSkeleton className="w-20 h-3.5 rounded" />
        </div>
        <SwissSkeleton className="w-16 h-5 rounded-full" />
      </div>

      {/* Paragraph 1 */}
      <div className="space-y-2 pt-2">
        <SwissSkeleton className="w-1/3 h-5 rounded" />
        <SwissSkeleton className="w-full h-3.5 rounded" />
        <SwissSkeleton className="w-[96%] h-3.5 rounded" />
        <SwissSkeleton className="w-[92%] h-3.5 rounded" />
        <SwissSkeleton className="w-[75%] h-3.5 rounded" />
      </div>

      {/* Paragraph 2 */}
      <div className="space-y-2 pt-2">
        <SwissSkeleton className="w-2/5 h-5 rounded" />
        <SwissSkeleton className="w-full h-3.5 rounded" />
        <SwissSkeleton className="w-[98%] h-3.5 rounded" />
        <SwissSkeleton className="w-[85%] h-3.5 rounded" />
      </div>
    </div>
  );
}
