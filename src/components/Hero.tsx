import { useState, useEffect, useRef } from 'react';
import { Calendar, MapPin } from 'lucide-react';
import { event } from '../data/event';

// Video Teaser Card Component - simplified to match working FounderVideoBg pattern
const VideoTeaserCard = ({ videoSrc }: { videoSrc: string }) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced && videoRef.current) {
      videoRef.current.pause();
    }
  }, []);

  return (
    <div className="relative aspect-video lg:aspect-[4/5] rounded-2xl overflow-hidden border-2 border-[#261447] shadow-2xl bg-cosmic-surface">
      {!hasError && (
        <video
          ref={videoRef}
          className="w-full h-full object-cover"
          src={videoSrc}
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          onError={() => setHasError(true)}
        >
          <track kind="captions" />
        </video>
      )}
      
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

              {/* Taglines - Professional Technical Design */}
              <div className="relative w-full">
                {/* IDEATE • INNOVATE • INCUBATE - Bold Technical */}
                <div className="relative inline-flex items-center gap-2 sm:gap-3 lg:gap-4 bg-gradient-to-r from-cosmic-surface/80 via-cosmic-surface/60 to-transparent border border-cosmic-border rounded-xl px-3 sm:px-6 py-3 sm:py-4 backdrop-blur-md max-w-full overflow-hidden">
                  {/* Animated circuit line */}
                  <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-acid-lime to-transparent opacity-50" />
                  
                  <div className="flex items-center gap-1.5 sm:gap-3 lg:gap-4 flex-nowrap">
                    <span className="text-sm sm:text-2xl lg:text-4xl font-black tracking-wide sm:tracking-wider text-acid-lime drop-shadow-[0_0_10px_rgba(198,246,57,0.5)] whitespace-nowrap">
                      IDEATE
                    </span>
                    <span className="text-electric-violet text-xs sm:text-xl lg:text-3xl animate-pulse">●</span>
                    <span className="text-sm sm:text-2xl lg:text-4xl font-black tracking-wide sm:tracking-wider text-electric-violet drop-shadow-[0_0_10px_rgba(124,58,237,0.5)] whitespace-nowrap">
                      INNOVATE
                    </span>
                    <span className="text-acid-lime text-xs sm:text-xl lg:text-3xl animate-pulse" style={{ animationDelay: '0.5s' }}>●</span>
                    <span className="text-sm sm:text-2xl lg:text-4xl font-black tracking-wide sm:tracking-wider text-acid-lime drop-shadow-[0_0_10px_rgba(198,246,57,0.5)] whitespace-nowrap">
                      INCUBATE
                    </span>
                  </div>
                  
                  {/* Bottom accent line */}
                  <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-electric-violet to-transparent opacity-50" />
                </div>
                
                {/* Glow effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-acid-lime/10 via-electric-violet/10 to-acid-lime/10 blur-xl -z-10" />
              </div>

              {/* Innovate Today, Lead Tomorrow - Attractive Badge */}
              <div className="relative">
                <div className="inline-flex items-center gap-3 bg-gradient-to-r from-electric-violet/40 via-electric-violet/30 to-transparent border-2 border-electric-violet rounded-xl px-6 py-4 backdrop-blur-md">
                  <div className="flex items-center gap-3">
                    <svg className="w-6 h-6 text-acid-lime animate-pulse" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" />
                    </svg>
                    <span className="text-xl sm:text-2xl lg:text-3xl font-bold bg-gradient-to-r from-slate-50 via-electric-violet to-acid-lime bg-clip-text text-transparent drop-shadow-[0_0_8px_rgba(124,58,237,0.6)]">
                      {event.tagline.split(' — ')[1]}
                    </span>
                  </div>
                  {/* Shimmer effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent animate-shimmer rounded-xl" />
                </div>
                {/* Glow */}
                <div className="absolute inset-0 bg-electric-violet/20 blur-2xl -z-10" />
              </div>

              {/* Conducted By - Prominent Badge After Taglines */}
              <div className="relative inline-block">
                <div className="bg-gradient-to-r from-electric-violet/30 via-electric-violet/20 to-transparent border-l-4 border-acid-lime rounded-lg px-6 py-4 backdrop-blur-sm">
                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-1.5 h-1.5 bg-acid-lime rounded-full mt-2 animate-pulse" />
                    <div>
                      <p className="text-xs text-slate-400 uppercase tracking-wider mb-1">Conducted by</p>
                      <p className="text-lg sm:text-xl lg:text-2xl font-bold text-slate-50 leading-tight">
                        Guru Nanak University
                      </p>
                      <p className="text-sm sm:text-base text-electric-violet font-semibold mt-1">
                        Ibrahimpatnam, Hyderabad
                      </p>
                      <div className="flex items-center gap-2 mt-2">
                        <div className="h-px w-8 bg-gradient-to-r from-acid-lime to-transparent" />
                        <p className="text-sm sm:text-base text-acid-lime font-bold uppercase tracking-wide">
                          UICSA Branch
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                {/* Subtle glow */}
                <div className="absolute inset-0 bg-electric-violet/10 blur-xl -z-10" />
              </div>

              {/* Eligibility - Open to All India */}
              <div className="relative">
                <div className="bg-gradient-to-r from-acid-lime/20 via-acid-lime/10 to-transparent border-l-4 border-electric-violet rounded-lg px-6 py-4 backdrop-blur-sm">
                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0">
                      <svg className="w-5 h-5 text-acid-lime" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-xs text-slate-400 uppercase tracking-wider mb-1">Eligibility</p>
                      <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
                        {event.eligibility}
                      </p>
                    </div>
                  </div>
                </div>
                {/* Subtle glow */}
                <div className="absolute inset-0 bg-acid-lime/5 blur-xl -z-10" />
              </div>
            </div>

            {/* Event Details */}
            <div className="flex flex-wrap items-center gap-4 sm:gap-6 text-slate-400">
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-electric-violet" />
                <span className="font-mono font-semibold text-slate-300 text-sm sm:text-base">{event.dates}</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-electric-violet" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="10" strokeWidth="2"/>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6l4 2"/>
                </svg>
                <span className="font-mono font-semibold text-slate-300 text-sm sm:text-base">{event.timings}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-5 h-5 text-electric-violet" />
                <span className="text-sm sm:text-base">{event.venueDetails}</span>
              </div>
            </div>

            {/* Prize Pool & Registration */}
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="bg-gradient-to-br from-electric-violet/20 to-electric-violet/5 border-2 border-electric-violet/30 rounded-xl p-4 sm:p-5">
                <p className="text-xs text-slate-400 uppercase tracking-wider mb-1">Total Prize Pool</p>
                <p className="text-3xl sm:text-4xl font-bold text-acid-lime mb-1">{event.prizePool.total}</p>
                <p className="text-xs sm:text-sm text-slate-300">{event.prizePool.description}</p>
              </div>
              <div className="bg-gradient-to-br from-acid-lime/20 to-acid-lime/5 border-2 border-acid-lime/30 rounded-xl p-4 sm:p-5">
                <p className="text-xs text-slate-400 uppercase tracking-wider mb-1">Registration Fee</p>
                <p className="text-3xl sm:text-4xl font-bold text-electric-violet mb-1">{event.registrationFee}</p>
                <p className="text-xs sm:text-sm text-slate-300">Per student entry</p>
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
          </div>

          {/* Right Column - Video Stage (order-2 on mobile, order-2 on desktop) */}
          <div className="relative order-2 w-full">
            <VideoTeaserCard
              videoSrc={event.heroMedia.teaserVideo.path}
            />
            {/* Glow Effect */}
            <div className="absolute -inset-4 bg-electric-violet/20 blur-3xl -z-10 rounded-full" />
          </div>
        </div>
      </div>

      {/* Kinetic Marquee Strip - Bold Technical Style */}
      <div className="absolute bottom-0 left-0 right-0 overflow-hidden border-t-2 border-electric-violet/30 bg-cosmic-surface/80 backdrop-blur-md">
        <div className="marquee-container">
          <div className="marquee-content">
            {Array(6)
              .fill(null)
              .map((_, i) => (
                <span
                  key={i}
                  className="inline-flex items-center gap-3 sm:gap-6 text-2xl sm:text-3xl lg:text-4xl font-black tracking-wider whitespace-nowrap px-6 sm:px-10"
                >
                  <span className="text-acid-lime drop-shadow-[0_0_8px_rgba(198,246,57,0.6)]">IDEATE</span>
                  <span className="text-electric-violet text-xl sm:text-2xl">●</span>
                  <span className="text-electric-violet drop-shadow-[0_0_8px_rgba(124,58,237,0.6)]">INNOVATE</span>
                  <span className="text-acid-lime text-xl sm:text-2xl">●</span>
                  <span className="text-acid-lime drop-shadow-[0_0_8px_rgba(198,246,57,0.6)]">INCUBATE</span>
                  <span className="text-electric-violet text-xl sm:text-2xl">●</span>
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
