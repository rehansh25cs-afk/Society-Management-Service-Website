import { useState } from 'react';
import AnimatedIcon from './AnimatedIcon';

/**
 * Image component with explicit aspect-ratio container and Linen Porcelain (#F4F3EE)
 * fallback if the image fails to load.
 */
export default function SafeImage({
  src,
  srcSet,
  alt,
  className = '',
  fit = 'cover',
  loading = 'lazy',
  width,
  height,
}) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        className="w-full h-full bg-[#F4F3EE] flex flex-col items-center justify-center gap-2 text-primary/60"
        role="img"
        aria-label={alt}
      >
        <AnimatedIcon name="apartment" size={32} className="text-champagne" />
        <span className="font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant">
          Puranik &amp; Associates
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      srcSet={srcSet}
      alt={alt}
      width={width}
      height={height}
      loading={loading}
      onError={() => setHasError(true)}
      className={`${fit === 'contain' ? 'object-contain' : 'object-cover'} ${className}`}
    />
  );
}
