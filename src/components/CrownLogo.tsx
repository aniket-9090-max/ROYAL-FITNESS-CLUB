import React from 'react';

interface CrownLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  showSubtitle?: boolean;
}

export const CrownLogo: React.FC<CrownLogoProps> = ({ 
  className = '', 
  size = 'md',
  showSubtitle = true 
}) => {
  const iconSize = size === 'sm' ? 24 : size === 'lg' ? 36 : 28;
  const titleSize = size === 'sm' ? 'text-sm' : size === 'lg' ? 'text-xl' : 'text-base';
  
  return (
    <div className={`flex items-center gap-3 select-none ${className}`}>
      {/* Crown emblem in royal gold line art */}
      <div className="relative flex items-center justify-center p-2 rounded-lg bg-white/[0.03] border border-[#D4AF62]/20 text-[#D4AF62] shadow-[0_0_15px_rgba(212,175,98,0.08)]">
        <svg 
          width={iconSize} 
          height={iconSize} 
          viewBox="0 0 24 24" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
          className="text-[#D4AF62]"
        >
          {/* Five-point royal crown with central peak and jewels */}
          <path 
            d="M3 8L6.5 17H17.5L21 8L16 11.5L12 5L8 11.5L3 8Z" 
            stroke="currentColor" 
            strokeWidth="1.5" 
            strokeLinecap="round" 
            strokeLinejoin="round"
          />
          {/* Base bar */}
          <path 
            d="M5.5 19H18.5" 
            stroke="currentColor" 
            strokeWidth="2" 
            strokeLinecap="round"
          />
          {/* Crown tip jewels */}
          <circle cx="12" cy="4" r="1" fill="currentColor" />
          <circle cx="3" cy="7" r="1" fill="currentColor" />
          <circle cx="21" cy="7" r="1" fill="currentColor" />
        </svg>
      </div>

      {/* Brand Typography */}
      <div className="flex flex-col leading-tight">
        <span className={`font-display font-bold tracking-[0.18em] text-[#F5F3EE] uppercase ${titleSize}`}>
          Royal
        </span>
        <span className="text-[10px] tracking-[0.25em] text-[#D4AF62] font-semibold uppercase -mt-0.5">
          Fitness Club
        </span>
      </div>
    </div>
  );
};
