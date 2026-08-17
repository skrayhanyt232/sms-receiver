import React from 'react';
import { Radio, Shield, Zap, Sparkles } from 'lucide-react';

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg';
  showBadge?: boolean;
  className?: string;
  onClick?: () => void;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  size = 'md',
  showBadge = true,
  className = '',
  onClick,
}) => {
  const isSm = size === 'sm';
  const isLg = size === 'lg';

  return (
    <div
      onClick={onClick}
      className={`inline-flex items-center gap-2.5 sm:gap-3 select-none ${
        onClick ? 'cursor-pointer group' : ''
      } ${className}`}
      id="brand-logo"
    >
      {/* Sleek Modern Logo Icon Badge */}
      <div
        className={`relative flex items-center justify-center rounded-2xl bg-gradient-to-tr from-sky-600 via-cyan-500 to-blue-600 shadow-md shadow-sky-500/20 group-hover:scale-105 group-hover:shadow-sky-500/35 transition-all duration-300 shrink-0 ${
          isSm ? 'w-8 h-8 rounded-xl' : isLg ? 'w-12 h-12 rounded-2xl' : 'w-10 h-10 rounded-2xl'
        }`}
      >
        <div className="absolute inset-0 rounded-2xl bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
        <Radio className={`text-white ${isSm ? 'w-4 h-4' : isLg ? 'w-6 h-6' : 'w-5 h-5'}`} />
        
        {/* Subtle glowing status dot */}
        <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-400 border-2 border-white ring-1 ring-emerald-500/30"></span>
      </div>

      {/* Brand Typography: Virtual / Number */}
      <div className="flex flex-col justify-center">
        <div className="flex items-center gap-1.5 leading-none">
          <span
            className={`font-black tracking-tight text-slate-950 font-heading ${
              isSm ? 'text-base' : isLg ? 'text-2xl sm:text-3xl' : 'text-xl sm:text-2xl'
            }`}
          >
            Virtual
          </span>

          <span
            className={`font-bold text-sky-500 opacity-80 select-none ${
              isSm ? 'text-sm' : isLg ? 'text-2xl' : 'text-lg'
            }`}
          >
            /
          </span>

          <span
            className={`font-black tracking-tight bg-gradient-to-r from-sky-600 via-cyan-600 to-blue-700 bg-clip-text text-transparent font-heading ${
              isSm ? 'text-base' : isLg ? 'text-2xl sm:text-3xl' : 'text-xl sm:text-2xl'
            }`}
          >
            Number
          </span>

          {showBadge && (
            <span className="ml-1 px-1.5 py-0.5 text-[9px] font-extrabold uppercase tracking-wider bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-md shadow-2xs hidden sm:inline-flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping"></span>
              LIVE
            </span>
          )}
        </div>

        <p className="text-[10px] sm:text-[11px] text-slate-500 font-medium tracking-wide mt-0.5 hidden sm:block">
          Free Instant Virtual SMS & OTP Verification
        </p>
      </div>
    </div>
  );
};
