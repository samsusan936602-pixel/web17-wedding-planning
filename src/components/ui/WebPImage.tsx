'use client';

import React from 'react';

interface WebPImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'lazy' | 'eager';
  eager?: boolean;
  [key: string]: unknown;
}

/**
 * Renders a <picture> with WebP source + JPG fallback.
 * Auto-adds loading="lazy" for non-eager images.
 */
export default function WebPImage({
  src,
  alt,
  className = '',
  loading,
  eager = false,
  ...rest
}: WebPImageProps) {
  const webpSrc = src.replace(/\.(jpg|jpeg|png)$/i, '.webp');
  const lazy = loading || (eager ? 'eager' : 'lazy');

  return (
    <picture>
      <source srcSet={webpSrc} type="image/webp" />
      <img
        src={src}
        alt={alt}
        className={className}
        loading={lazy}
        {...(eager ? { fetchPriority: 'high' } as React.ImgHTMLAttributes<HTMLImageElement> : {})}
        {...rest}
      />
    </picture>
  );
}
