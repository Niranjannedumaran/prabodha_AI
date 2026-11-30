import React from 'react';
import { AnimatedBrowserLoader } from '../uiverse/AnimatedBrowserLoader';
import { BouncingDotsLoader } from '../uiverse/BouncingDotsLoader';
import { SkeletonCardLoader } from '../uiverse/SkeletonCardLoader';

const ShimmerBlock: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div
    className={`relative overflow-hidden rounded-xl bg-[#8B2CF5]/[0.08] dark:bg-white/[0.06] ${className}`}
  >
    <div className="absolute inset-0 -translate-x-full animate-[shimmer_1.6s_infinite] bg-gradient-to-r from-transparent via-white/25 dark:via-white/[0.08] to-transparent" />
  </div>
);

/**
 * Engaging full-page skeleton shown while the landing page chunk hydrates or loads.
 */
export const MarketingSkeleton: React.FC = () => {
  return (
    <div
      aria-busy="true"
      aria-label="Loading Prabodha AI"
      className="min-h-screen bg-[#FAF8FF] dark:bg-[#090511] text-[#090511] dark:text-[#FAF8FF] px-4 sm:px-8 pt-6 pb-16"
    >
      <style>{`@keyframes shimmer { 100% { transform: translateX(100%); } }`}</style>

      {/* Navbar Skeleton */}
      <div className="max-w-[1160px] mx-auto flex items-center justify-between py-3 px-4 rounded-full border border-[#8B2CF5]/10 dark:border-white/[0.08] bg-white/60 dark:bg-white/[0.03] backdrop-blur-md mb-14">
        <div className="flex items-center gap-2.5">
          <ShimmerBlock className="w-8 h-8 rounded-lg" />
          <ShimmerBlock className="w-24 h-4 rounded-md" />
        </div>
        <div className="hidden md:flex items-center gap-6">
          <ShimmerBlock className="w-12 h-3 rounded-md" />
          <ShimmerBlock className="w-20 h-3 rounded-md" />
          <ShimmerBlock className="w-16 h-3 rounded-md" />
          <ShimmerBlock className="w-10 h-3 rounded-md" />
        </div>
        <div className="flex items-center gap-2">
          <ShimmerBlock className="hidden sm:block w-28 h-9 rounded-full" />
          <ShimmerBlock className="w-28 h-9 rounded-full" />
        </div>
      </div>

      {/* Hero Skeleton */}
      <div className="max-w-[1040px] mx-auto text-center space-y-6">
        <div className="flex justify-center">
          <ShimmerBlock className="w-48 h-7 rounded-full" />
        </div>
        <div className="space-y-3 max-w-2xl mx-auto">
          <ShimmerBlock className="w-full h-12 sm:h-14 rounded-2xl" />
          <ShimmerBlock className="w-4/5 mx-auto h-12 sm:h-14 rounded-2xl" />
        </div>
        <div className="space-y-2 max-w-lg mx-auto pt-1">
          <ShimmerBlock className="w-full h-4 rounded-md" />
          <ShimmerBlock className="w-3/4 mx-auto h-4 rounded-md" />
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <ShimmerBlock className="w-36 h-11 rounded-full" />
          <ShimmerBlock className="w-36 h-11 rounded-full" />
        </div>

        {/* Bento / Showcase Preview Skeleton */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-10 text-left">
          <div className="md:col-span-2 rounded-3xl border border-[#8B2CF5]/10 dark:border-white/[0.08] p-4 sm:p-6 space-y-4 bg-[#090511] overflow-hidden">
            <div className="flex items-center justify-between">
              <ShimmerBlock className="w-32 h-4 rounded-md" />
              <BouncingDotsLoader />
            </div>
            <div className="h-52 rounded-2xl overflow-hidden">
              <AnimatedBrowserLoader />
            </div>
          </div>
          <div className="rounded-3xl border border-[#8B2CF5]/10 dark:border-white/[0.08] p-6 space-y-4 bg-white/50 dark:bg-white/[0.02] flex flex-col items-center justify-center">
            <SkeletonCardLoader />
            <ShimmerBlock className="w-2/3 h-4 rounded-md" />
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * Engaging skeleton for Workspace screen transitions.
 */
export const WorkspaceScreenSkeleton: React.FC = () => {
  return (
    <div aria-busy="true" aria-label="Loading workspace screen" className="space-y-6 p-1">
      <style>{`@keyframes shimmer { 100% { transform: translateX(100%); } }`}</style>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-2">
          <ShimmerBlock className="w-48 h-7 rounded-lg" />
          <ShimmerBlock className="w-72 h-4 rounded-md" />
        </div>
        <ShimmerBlock className="w-36 h-10 rounded-full" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="rounded-2xl border border-[#8B2CF5]/10 dark:border-white/[0.08] p-5 space-y-3 bg-white/60 dark:bg-white/[0.02]"
          >
            <ShimmerBlock className="w-24 h-3.5 rounded-md" />
            <ShimmerBlock className="w-16 h-8 rounded-lg" />
            <ShimmerBlock className="w-full h-2 rounded-full" />
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-[#8B2CF5]/10 dark:border-white/[0.08] p-6 space-y-4 bg-white/60 dark:bg-white/[0.02]">
        <ShimmerBlock className="w-40 h-5 rounded-md" />
        <ShimmerBlock className="w-full h-56 rounded-xl" />
      </div>
    </div>
  );
};
