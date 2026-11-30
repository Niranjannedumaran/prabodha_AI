import React from 'react';

interface PrabodhaLogoProps {
  className?: string;
  variant?: 'light' | 'dark';
  size?: 'sm' | 'md' | 'lg';
}

export const PrabodhaLogo: React.FC<PrabodhaLogoProps> = ({
  className = '',
  variant = 'dark',
  size = 'md',
}) => {
  const isLight = variant === 'light';
  
  const iconSizes = {
    sm: 'w-6 h-6',
    md: 'w-8 h-8',
    lg: 'w-10 h-10',
  };

  const textSizes = {
    sm: 'text-lg',
    md: 'text-xl',
    lg: 'text-2xl',
  };

  return (
    <div className={`inline-flex items-center gap-2.5 font-display font-bold tracking-tight select-none ${className}`}>
      {/* 4-point diamond star emblem */}
      <div className={`relative ${iconSizes[size]} flex items-center justify-center rounded-xl ${isLight ? 'bg-white/10 text-white' : 'bg-[#EDE7FA] text-[#7652C8]'} shadow-soft-sm transition-transform duration-300 group-hover:scale-105`}>
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          className="w-3/5 h-3/5 transition-transform duration-500 hover:rotate-90"
        >
          <path d="M12 2C12 7.5 7.5 12 2 12C7.5 12 12 16.5 12 22C12 16.5 16.5 12 22 12C16.5 12 12 7.5 12 2Z" />
        </svg>
      </div>

      <div className="flex items-center gap-1.5">
        <span className={`tracking-tight font-extrabold ${isLight ? 'text-white' : 'text-[#17151D]'} ${textSizes[size]}`}>
          Prabodha
        </span>
        <span className={`text-[10px] font-semibold tracking-wider uppercase px-1.5 py-0.5 rounded-full ${isLight ? 'bg-white/20 text-white' : 'bg-[#EDE7FA] text-[#7652C8]'}`}>
          AI
        </span>
      </div>
    </div>
  );
};

