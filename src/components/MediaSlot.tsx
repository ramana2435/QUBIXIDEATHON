import { useState } from 'react';

interface MediaSlotProps {
  src: string;
  alt: string;
  slot: string;
  className?: string;
  aspectRatio?: string;
}

export const MediaSlot = ({ src, alt, slot, className = '', aspectRatio = 'aspect-video' }: MediaSlotProps) => {
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState(false);

  return (
    <div className={`relative ${aspectRatio} ${className}`}>
      {!error ? (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          onLoad={() => setLoaded(true)}
          onError={() => setError(true)}
          className={`w-full h-full object-cover transition-opacity duration-300 ${
            loaded ? 'opacity-100' : 'opacity-0'
          }`}
        />
      ) : (
        <div className="w-full h-full border-2 border-dashed border-cosmic-border bg-cosmic-surface flex items-center justify-center">
          <span className="text-slate-500 text-sm uppercase tracking-wide">{slot}</span>
        </div>
      )}
    </div>
  );
};
