import React, { useState } from 'react';

interface CountryFlagProps {
  countryCode: string;
  countryName?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';
  shape?: 'circle' | 'rounded' | 'square';
  className?: string;
  showFallbackEmoji?: boolean;
  fallbackEmoji?: string;
}

const SIZE_MAP = {
  xs: 'w-4 h-4 text-[10px]',
  sm: 'w-6 h-6 text-xs',
  md: 'w-8 h-8 text-sm',
  lg: 'w-10 h-10 text-base',
  xl: 'w-14 h-14 text-xl',
  '2xl': 'w-20 h-20 text-3xl',
};

const IMG_SIZE_MAP = {
  xs: 'w-4 h-4',
  sm: 'w-6 h-6',
  md: 'w-8 h-8',
  lg: 'w-10 h-10',
  xl: 'w-14 h-14',
  '2xl': 'w-20 h-20',
};

export const CountryFlag: React.FC<CountryFlagProps> = ({
  countryCode = 'US',
  countryName = '',
  size = 'md',
  shape = 'circle',
  className = '',
  fallbackEmoji,
}) => {
  const [imgError, setImgError] = useState(false);
  const code = (countryCode || 'US').toLowerCase().trim();

  // FlagCDN provides high-res vector/raster flags for every ISO code
  const flagUrl = `https://flagcdn.com/w80/${code}.png`;

  const shapeClass =
    shape === 'circle'
      ? 'rounded-full'
      : shape === 'rounded'
      ? 'rounded-lg'
      : 'rounded-none';

  if (imgError) {
    return (
      <span
        className={`inline-flex items-center justify-center font-bold font-mono uppercase bg-slate-100 text-slate-700 border border-slate-300 shrink-0 ${shapeClass} ${SIZE_MAP[size]} ${className}`}
        title={countryName || countryCode}
      >
        {fallbackEmoji || countryCode.toUpperCase()}
      </span>
    );
  }

  return (
    <div
      className={`inline-flex items-center justify-center overflow-hidden shrink-0 bg-slate-100 border border-slate-200/90 shadow-2xs ${shapeClass} ${IMG_SIZE_MAP[size]} ${className}`}
      title={countryName || countryCode.toUpperCase()}
    >
      <img
        src={flagUrl}
        alt={countryName ? `${countryName} Flag` : `${countryCode} Flag`}
        className="w-full h-full object-cover"
        loading="lazy"
        referrerPolicy="no-referrer"
        onError={() => setImgError(true)}
      />
    </div>
  );
};
