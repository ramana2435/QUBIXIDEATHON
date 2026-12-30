import { useState, useEffect } from 'react';
import { Calendar, MapPin, Users } from 'lucide-react';
import { MediaSlot } from './MediaSlot';
import { event } from '../data/event';

export const Hero = () => {
  const [countdown, setCountdown] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [videoLoaded, setVideoLoaded] = useState(false);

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

  const handlePlayVideo = () => {
    setVideoLoaded(true);
  };

  return (
    <section className="relative min-h-screen pt-32 pb-20 overflow-hidden bg-cosmic-dark">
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
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Content */}
          <div className="space-y-8">
            {/* Presented By Badge */}
            <div className="inline-flex items-center px-4 py-2 bg-electric-violet/20 border border-electric-violet/50 rounded-full">
              <span className="text-sm text-electric-violet font-medium uppercase tracking-wide">
                {event.presentedBy}
              </span>
            </div>

            {/* Main Title */}
            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-acid-lime tracking-tight leading-none">
                {event.name}
              </h1>
              <p className="text-xl sm:text-2xl lg:text-3xl text-slate-300 font-light">
                {event.tagline.split(' — ')[0]}
              </p>
              <p className="text-base sm:text-lg text-electric-violet font-semibold">
                {event.tagline.split(' — ')[1]}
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

          {/* Right Column - Video/Poster Stage */}
          <div className="relative">
            <div className="relative aspect-[9/16] lg:aspect-[4/5] rounded-2xl overflow-hidden border-2 border-electric-violet/30 shadow-2xl">
              {!videoLoaded ? (
                <>
                  {/* Poster Thumbnail */}
                  <MediaSlot
                    src={event.heroMedia.posterImage}
                    alt="QUBIX Ideathon Poster"
                    slot="POSTER_SLOT"
                    className="w-full h-full"
                  />
                  {/* Play Button Overlay */}
                  <button
                    onClick={handlePlayVideo}
                    className="absolute inset-0 flex items-center justify-center bg-cosmic-dark/40 hover:bg-cosmic-dark/60 transition-all duration-300 group"
                    aria-label="Play teaser video"
                  >
                    <div className="w-20 h-20 rounded-full bg-acid-lime/90 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <div className="w-0 h-0 border-t-8 border-t-transparent border-l-12 border-l-cosmic-dark border-b-8 border-b-transparent ml-1" />
                    </div>
                  </button>
                </>
              ) : (
                <video
                  src={event.heroMedia.teaserVideo.path}
                  controls
                  autoPlay
                  className="w-full h-full object-cover"
                >
                  <track kind="captions" />
                </video>
              )}
            </div>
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
