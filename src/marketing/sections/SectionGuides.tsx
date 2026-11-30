import React from 'react';

export const SectionGuides: React.FC<{ hideTopDots?: boolean; hideBottomDots?: boolean }> = () => null;

export const HatchedDivider: React.FC = () => (
  <div aria-hidden="true" className="w-full bg-[var(--bg-base)] py-2 sm:py-3">
    <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
      <div className="h-px w-full bg-gradient-to-r from-transparent via-[rgba(91,25,201,0.14)] dark:via-[#C98AFF]/15 to-transparent" />
    </div>
  </div>
);
