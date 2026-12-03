import React, { useMemo, useState } from 'react';
import {
  FALLBACK_ILLUSTRATION,
  IllustrationCategory,
  selectIllustration,
} from './IllustrationRegistry';

export interface MascotIllustrationProps {
  category: IllustrationCategory;
  seedKey?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  altOverride?: string;
  className?: string;
}

const sizeClasses: Record<NonNullable<MascotIllustrationProps['size']>, string> = {
  xs: 'w-16 h-16',
  sm: 'w-24 h-24',
  md: 'w-36 h-36',
  lg: 'w-48 h-48 sm:w-56 sm:h-56',
  xl: 'w-60 h-60 sm:w-72 sm:h-72',
};

export const MascotIllustration: React.FC<MascotIllustrationProps> = ({
  category,
  seedKey = 'default',
  size = 'md',
  altOverride,
  className = '',
}) => {
  const asset = useMemo(() => selectIllustration(category, seedKey), [category, seedKey]);
  const [failed, setFailed] = useState(false);

  const src = failed ? FALLBACK_ILLUSTRATION.src : asset.src;
  const alt = altOverride ?? asset.alt;

  return (
    <div className={`relative inline-flex items-center justify-center select-none ${sizeClasses[size]} ${className}`}>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-3 rounded-full bg-[#8B2CF5]/12 dark:bg-[#8B2CF5]/25 blur-2xl"
      />
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        onError={() => {
          if (!failed) setFailed(true);
        }}
        className="relative z-10 w-full h-full object-contain drop-shadow-[0_14px_28px_rgba(91,25,201,0.18)]"
      />
    </div>
  );
};
