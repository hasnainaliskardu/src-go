import React, { useState } from 'react';
import { Building2 } from 'lucide-react';

interface ImageWithFallbackProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  fallbackSrc?: string;
}

export const ImageWithFallback: React.FC<ImageWithFallbackProps> = ({
  src,
  alt = 'SRC Architectural Property',
  className = '',
  ...props
}) => {
  const [error, setError] = useState(false);

  // Normalize path: in production (Vercel), assets in public/ are served from /assets/
  const resolvedSrc = src?.startsWith('/src/assets/')
    ? src.replace('/src/assets/', '/assets/')
    : src;

  if (error || !src) {
    return (
      <div
        className={`bg-gradient-to-br from-neutral-100 to-neutral-200 flex flex-col items-center justify-center text-neutral-400 p-6 text-center ${className}`}
      >
        <Building2 className="w-8 h-8 mb-2 opacity-50 stroke-[1.5]" />
        <span className="text-xs font-medium text-neutral-500 uppercase tracking-wider">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={resolvedSrc}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setError(true)}
      className={className}
      {...props}
    />
  );
};
