import { useEffect, useRef, useState } from 'react';

export function FounderVideoBg() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced && videoRef.current) {
      videoRef.current.pause();
    }
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#0D061A]"
    >
      {!hasError && (
        <video
          ref={videoRef}
          className="h-full w-full object-cover opacity-35 motion-reduce:hidden"
          src="/media/video/founder-journey-bg.mp4"
          poster="/media/video/founder-journey-poster.webp"
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          onError={() => setHasError(true)}
        />
      )}
      <div
        className="absolute inset-0 bg-[#0D061A]/70"
        style={{
          background:
            'radial-gradient(circle at 50% 25%, rgba(13, 6, 26, 0.45) 0%, rgba(13, 6, 26, 0.92) 78%)',
        }}
      />
    </div>
  );
}
