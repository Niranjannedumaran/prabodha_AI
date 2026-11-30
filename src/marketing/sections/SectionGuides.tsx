import React from 'react';

export const SectionGuides: React.FC<{ hideTopDots?: boolean; hideBottomDots?: boolean }> = ({
  hideTopDots = false,
  hideBottomDots = false,
}) => (
  <div className="section-guides" aria-hidden="true">
    {!hideTopDots && (
      <>
        <span className="section-guide-dot section-guide-dot--left section-guide-dot--top" />
        <span className="section-guide-dot section-guide-dot--right section-guide-dot--top" />
      </>
    )}
    {!hideBottomDots && (
      <>
        <span className="section-guide-dot section-guide-dot--left section-guide-dot--bottom" />
        <span className="section-guide-dot section-guide-dot--right section-guide-dot--bottom" />
      </>
    )}
  </div>
);

export const HatchedDivider: React.FC = () => (
  <div
    aria-hidden="true"
    className="section-guided section-guided--light relative w-full h-7 sm:h-9 bg-[var(--bg-base)] border-y border-[rgba(91,25,201,0.12)] dark:border-[rgba(201,138,255,0.14)]"
  >
    <div className="h-full mx-[var(--section-guide-inset)] hatched-band border-x border-[rgba(91,25,201,0.12)] dark:border-[rgba(201,138,255,0.14)]" />
  </div>
);
