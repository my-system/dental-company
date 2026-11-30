'use client';

import React, { useState } from 'react';
import Image from 'next/image';

interface ClinicalImageProps {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
  fallbackTitle?: string;
}

export function ClinicalImage({
  src,
  alt,
  className = 'object-cover',
  sizes = '(max-width: 768px) 100vw, 50vw',
  priority = false,
  fallbackTitle,
}: ClinicalImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full bg-gradient-to-br from-[#F2EFE9] via-[#EDF4F2] to-[#DFDBD2] flex flex-col items-center justify-center p-6 text-center"
      >
        <span className="font-editorial text-xl text-[#1E4D44] tracking-tight">
          {fallbackTitle ?? 'ALBA DENTAL STUDIO'}
        </span>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
