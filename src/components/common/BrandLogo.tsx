import React, { useState, useEffect } from 'react';
import srsBundledLogo from '../../assets/srs-official-logo.png';

interface BrandLogoProps {
  src?: string;
  alt?: string;
  className?: string;
}

const DEFAULT_ASSET_PATHS = new Set([
  '',
  '/srs-logo.png',
  '/assets/aistudio/SRS_logo_5af24125.png',
]);

export const BrandLogo: React.FC<BrandLogoProps> = ({
  src,
  alt = 'SRS & Co (Pvt) Ltd',
  className = 'h-12 w-auto object-contain',
}) => {
  const cleanSrc = (src || '').trim();
  const isOfficialDefault = DEFAULT_ASSET_PATHS.has(cleanSrc);
  const initialSrc = isOfficialDefault ? srsBundledLogo : cleanSrc;

  const [currentSrc, setCurrentSrc] = useState<string>(initialSrc);
  const [fallbackLevel, setFallbackLevel] = useState<0 | 1 | 2>(isOfficialDefault ? 1 : 0);

  useEffect(() => {
    const nextIsDefault = DEFAULT_ASSET_PATHS.has(cleanSrc);
    setCurrentSrc(nextIsDefault ? srsBundledLogo : cleanSrc);
    setFallbackLevel(nextIsDefault ? 1 : 0);
  }, [cleanSrc]);

  if (fallbackLevel === 2) {
    return (
      <div className="inline-flex items-center gap-2.5 select-none">
        <svg viewBox="0 0 64 56" className="h-10 w-auto" fill="none" aria-hidden="true">
          <circle cx="14" cy="18" r="2.2" fill="#D4AF37" />
          <circle cx="23" cy="11" r="2.2" fill="#D4AF37" />
          <circle cx="32" cy="7" r="2.6" fill="#D4AF37" />
          <circle cx="41" cy="11" r="2.2" fill="#D4AF37" />
          <circle cx="50" cy="18" r="2.2" fill="#D4AF37" />
          <path
            d="M14 22 C21 29 24 29 24 16 C27 25 30 25 32 15 C34 25 37 25 40 16 C40 29 43 29 50 22 L46 34 C37 31 27 31 18 34 Z"
            fill="#C9A74B"
          />
          <line x1="8" y1="50" x2="56" y2="50" stroke="#C9A74B" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
        <div className="flex flex-col leading-none">
          <span className="text-xl font-black tracking-tight text-[#C9A74B]">SRS</span>
          <span className="text-[9px] font-bold tracking-wide text-[#C9A74B]">SRS &amp; Co (Pvt) Ltd</span>
        </div>
      </div>
    );
  }

  return (
    <img
      src={currentSrc}
      alt={alt}
      loading="eager"
      decoding="sync"
      className={`${className} block shrink-0`}
      onError={() => {
        if (fallbackLevel === 0) {
          setCurrentSrc(srsBundledLogo);
          setFallbackLevel(1);
        } else {
          setFallbackLevel(2);
        }
      }}
    />
  );
};
