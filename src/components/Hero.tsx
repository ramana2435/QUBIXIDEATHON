import { useState, useEffect, useRef } from 'react';
import { Calendar, MapPin, Users } from 'lucide-react';
import { MarkHighlight } from './ScrollChoreography';
import { event } from '../data/event';

// Video Teaser Card Component with fallback
const VideoTeaserCard = ({ videoSrc, posterSrc }: { videoSrc: string; posterSrc: string }) => {
  const [hasError, setHasError] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // Try to play the video after a short delay (helps with mobile autoplay)
    const playTimer = setTimeout(() => {
      video.play().catch((err) => {
        console.log('Autoplay prevented:', err);
        // Autoplay prevented is not an error - video exists but needs user interaction
        // Don't set hasError for autoplay prevention
      });
    }, 100);

    return () => clearTimeout(playTimer);
  }, []);

  const handleError = (e: React.SyntheticEvent<HTMLVideoElement, Event>) => {
    const video = e.currentTarget;
    const error = video.error;
    
    // Only show fallback for actual network/decode errors, not autoplay issues
    if (error && (error.code === MediaError.MEDIA_ERR_NETWORK || error.code === MediaError.MEDIA_ERR_SRC_NOT_SUPPORTED)) {
      console.error('Video load error:', error);
      setHasError(true);
    }
  };

  const handleLoadedData = () => {
    setHasError(false);
  };

  return (
    <div className="relative aspect-video lg:aspect-[4/5] rounded-2xl overflow-hidden border-2 border-[#261447] shadow-2xl bg-cosmic-surface">
      {/* Video with poster - autoplays and loops */}
      <video
        ref={videoRef}
        src={videoSrc}
        poster={posterSrc || undefined}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        onError={handleError}
        onLoadedData={handleLoadedData}
        className="w-full h-full object-cover"
        style={{ display: hasError ? 'none' : 'block' }}
      >
        <track kind="captions" />
      </video>
      
      {/* Fallback UI only when video actually fails to load */}
      {hasError && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-cosmic-surface">
          <div className="text-center space-y-4 p-6">
            <div className="w-20 h-20 mx-auto rounded-full bg-electric-violet/20 border-2 border-electric-violet flex items-center justify-center">
              <svg className="w-10 h-10 text-acid-lime" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
            </div>
            <div>
              <p className="text-slate-50 font-semibold text-lg">Watch QUBIX Teaser</p>
              <p className="text-slate-400 text-sm mt-1">Event Promo Video</p>
            </div>
            <div className="text-xs text-slate-500 uppercase tracking-wider">TEASER_REEL</div>
          </div>
        </div>
      )}
    </div>
  );
};

export const Hero = () => {
  const [countdown, setCountdown] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const calculateCountdown = () => {
      const targetDate = new Date(event.isoDate).getTime();
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference > 0) {
        setCountdown({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((difference % (1000 * 60)) / 1000),
        });
      }
    };

    calculateCountdown();
    const interval = setInterval(calculateCountdown, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen pt-24 pb-20 overflow-hidden z-10">
      {/* Cosmic Grid Background */}
      <div className="absolute inset-0 opacity-20">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `
              radial-gradient(circle at 20% 50%, rgba(124, 58, 237, 0.3) 0%, transparent 50%),
              radial-gradient(circle at 80% 80%, rgba(198, 246, 57, 0.2) 0%, transparent 50%),
              linear-gradient(to bottom, transparent 0%, rgba(124, 58, 237, 0.1) 100%)
            `,
          }}
        />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:grid lg:grid-cols-2 gap-8 lg:gap-12 items-start lg:items-center">
          {/* Left Column - Content (order-1 on mobile, order-1 on desktop) */}
          <div className="space-y-6 lg:space-y-8 order-1 w-full">
            {/* Presented By Badge */}
            <div className="inline-flex items-center px-4 py-2 bg-electric-violet/20 border border-electric-violet/50 rounded-full">
              <span className="text-sm text-electric-violet font-medium uppercase tracking-wide">
                {event.presentedBy}
              </span>
            </div>

            {/* Main Title with Professional Technical Styling */}
            <div className="space-y-6">
              {/* QUBIX IDEATHON - Technical Border Frame */}
              <div className="relative inline-block">
                {/* Animated corner borders */}
                <div className="absolute -top-2 -left-2 w-16 h-16 border-l-4 border-t-4 border-acid-lime rounded-tl-lg" />
                <div className="absolute -top-2 -right-2 w-16 h-16 border-r-4 border-t-4 border-electric-violet rounded-tr-lg" />
                <div className="absolute -bottom-2 -left-2 w-16 h-16 border-l-4 border-b-4 border-electric-violet rounded-bl-lg" />
                <div className="absolute -bottom-2 -right-2 w-16 h-16 border-r-4 border-b-4 border-acid-lime rounded-br-lg" />
                
                {/* Main title with gradient and glow */}
                <div className="relative px-8 py-6 bg-gradient-to-br from-cosmic-dark via-cosmic-surface to-cosmic-dark border-2 border-cosmic-border rounded-xl">
                  {/* Background tech pattern */}
                  <div className="absolute inset-0 opacity-10">
                    <div className="absolute inset-0" style={{
                      backgroundImage: `repeating-linear-gradient(90deg, #7C3AED 0px, transparent 1px, transparent 20px),
                                       repeating-linear-gradient(0deg, #C6F639 0px, transparent 1px, transparent 20px)`
                    }} />
                  </div>
                  
                  {/* Title text */}
                  <h1 className="relative text-5xl sm:text-6xl lg:text-8xl font-bold tracking-tight leading-none">
                    <span className="block bg-gradient-to-r from-acid-lime via-electric-violet to-acid-lime bg-clip-text text-transparent animate-gradient bg-[length:200%_auto]">
                      QUBIX IDEATHON
                    </span>
                  </h1>
                  
                  {/* Accent line */}
                  <div className="mt-4 h-1 bg-gradient-to-r from-transparent via-acid-lime to-transparent" />
                  
                  {/* Tech decorations */}
                  <div className="absolute top-2 right-2 flex gap-1">
                    <div className="w-2 h-2 bg-acid-lime rounded-full animate-pulse" />
                    <div className="w-2 h-2 bg-electric-violet rounded-full animate-pulse" style={{ animationDelay: '0.5s' }} />
                    <div className="w-2 h-2 bg-acid-lime rounded-full animate-pulse" style={{ animationDelay: '1s' }} />
                  </div>
                </div>
                
                {/* Glow effect */}
                <div className="absolute inset-0 bg-acid-lime/20 blur-2xl -z-10" />
              </div>

              {/* Taglines */}
              <p className="text-2xl sm:text-3xl lg:text-4xl text-slate-300 font-light leading-tight">
                <MarkHighlight accent="lime">{event.tagline.split(' — ')[0]}</MarkHighlight>
              </p>
              <p className="text-lg sm:text-xl text-electric-violet font-semibold">
                <MarkHighlight accent="violet">{event.tagline.split(' — ')[1]}</MarkHighlight>
              </p>
            </div>

            {/* Event Details */}
            <div className="flex flex-wrap items-center gap-6 text-slate-400">
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-electric-violet" />
                <span className="font-mono font-semibold text-slate-300">{event.dates}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-5 h-5 text-electric-violet" />
                <span>{event.venueDetails}</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="w-5 h-5 text-electric-violet" />
                <span>{event.keyMetrics.finalistTeams} Teams</span>
              </div>
            </div>

            {/* Live Countdown */}
            <div className="bg-cosmic-surface border-2 border-electric-violet/30 rounded-2xl p-4 sm:p-6">
              <p className="text-xs sm:text-sm text-slate-400 uppercase tracking-wide mb-4">
                Event Starts In
              </p>
              <div className="grid grid-cols-4 gap-2 sm:gap-4">
                {[
                  { label: 'Days', value: countdown.days },
                  { label: 'Hours', value: countdown.hours },
                  { label: 'Mins', value: countdown.minutes },
                  { label: 'Secs', value: countdown.seconds },
                ].map((item) => (
                  <div key={item.label} className="text-center">
                    <div className="text-2xl sm:text-3xl lg:text-4xl font-bold text-acid-lime font-mono">
                      {String(item.value).padStart(2, '0')}
                    </div>
                    <div className="text-xs text-slate-500 uppercase mt-1">{item.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Campus Pills */}
            <div className="flex flex-wrap items-center gap-3">
              {event.participatingInstitutions.map((campus, idx) => (
                <span
                  key={idx}
                  className="px-4 py-2 bg-cosmic-surface border border-cosmic-border rounded-full text-sm text-slate-300 font-medium"
                >
                  {campus}
                </span>
              ))}
            </div>
          </div>

          {/* Right Column - Video Stage (order-2 on mobile, order-2 on desktop) */}
          <div className="relative order-2 w-full">
            <VideoTeaserCard
              videoSrc={event.heroMedia.teaserVideo.path}
              posterSrc={event.heroMedia.posterImage}
            />
            {/* Glow Effect */}
            <div className="absolute -inset-4 bg-electric-violet/20 blur-3xl -z-10 rounded-full" />
          </div>
        </div>
      </div>

      {/* Kinetic Marquee Strip */}
      <div className="absolute bottom-0 left-0 right-0 overflow-hidden border-t-2 border-electric-violet/30 bg-cosmic-surface/50 backdrop-blur-sm">
        <div className="marquee-container">
          <div className="marquee-content">
            {Array(4)
              .fill(null)
              .map((_, i) => (
                <span
                  key={i}
                  className="inline-flex items-center gap-4 sm:gap-8 text-lg sm:text-2xl font-bold whitespace-nowrap px-4 sm:px-8"
                >
                  <span className="text-acid-lime">IDEATE</span>
                  <span className="text-electric-violet">✦</span>
                  <span className="text-acid-lime">INNOVATE</span>
                  <span className="text-electric-violet">✦</span>
                  <span className="text-acid-lime">INCUBATE</span>
                  <span className="text-electric-violet">✦</span>
                </span>
              ))}
          </div>
        </div>
      </div>

      <style>{`
        .marquee-container {
          display: flex;
          overflow: hidden;
          user-select: none;
          padding: 1rem 0;
        }

        .marquee-content {
          display: flex;
          animation: marquee 25s linear infinite;
        }

        .marquee-container:hover .marquee-content {
          animation-play-state: paused;
        }

        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .marquee-content {
            animation: none;
          }
        }

        /* Play button triangle */
        .border-l-12 {
          border-left-width: 12px;
        }
      `}</style>
    </section>
  );
};
