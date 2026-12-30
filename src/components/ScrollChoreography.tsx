import { useEffect, useRef, useState, type ReactNode } from 'react';

/**
 * Dynamic Text Highlighter - sweeps a highlight bar across key phrases as they enter viewport
 */
export function MarkHighlight({
  children,
  accent = 'lime',
}: {
  children: ReactNode;
  accent?: 'lime' | 'violet';
}) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setActive(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setActive(entry.isIntersecting);
      },
      { threshold: 0.1, rootMargin: '0px' }
    );
    
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const bg =
    accent === 'lime' 
      ? 'rgba(198, 246, 57, 0.35)' 
      : 'rgba(124, 58, 237, 0.4)';

  return (
    <span ref={ref} className="relative inline-block">
      <span
        aria-hidden="true"
        className="absolute inset-0 -z-10 rounded-md transition-all duration-1000 ease-out origin-left"
        style={{
          backgroundColor: bg,
          transform: active ? 'scaleX(1)' : 'scaleX(0)',
          transformOrigin: 'left',
        }}
      />
      <span className="relative px-2">{children}</span>
    </span>
  );
}

/**
 * Curved SVG Ribbon Connector - sweeping curved vector stroke that animates with scroll progress
 */
export function RibbonConnector() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        setProgress(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0);
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const dashOffset = 1200 - progress * 900;

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1200 400"
      preserveAspectRatio="none"
      className="pointer-events-none fixed inset-x-0 top-24 z-0 h-[75vh] w-full opacity-20 motion-reduce:hidden"
    >
      <path
        d="M-60,340 C240,60 460,520 740,180 C940,-50 1080,260 1260,90"
        fill="none"
        stroke="#7C3AED"
        strokeWidth="3"
        strokeDasharray="1200"
        strokeDashoffset={dashOffset}
      />
      <path
        d="M-60,360 C260,110 480,540 760,210 C960,-10 1100,290 1260,130"
        fill="none"
        stroke="#C6F639"
        strokeWidth="1.5"
        strokeDasharray="1200"
        strokeDashoffset={dashOffset + 140}
      />
    </svg>
  );
}

/**
 * Bidirectional Section Reveal - reversible enter/exit animations for content blocks
 */
export function RevealOnScroll({
  children,
  delay = 0,
  className = '',
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.1, rootMargin: '50px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      data-reveal={isVisible ? 'true' : 'false'}
      className={`transition-all duration-700 ease-out motion-reduce:transition-none ${className}`}
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
        transitionDelay: `${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

/**
 * Skill/Tech Tag Matrix - compact interactive pills with hover elevation
 */
export function SkillPill({
  label,
  variant = 'default',
}: {
  label: string;
  variant?: 'default' | 'primary' | 'accent';
}) {
  const styles = {
    default: 'bg-cosmic-surface border-cosmic-border text-slate-300 hover:border-electric-violet/50',
    primary: 'bg-electric-violet/10 border-electric-violet/40 text-electric-violet hover:bg-electric-violet/20',
    accent: 'bg-acid-lime/10 border-acid-lime/40 text-acid-lime hover:bg-acid-lime/20',
  };

  return (
    <span
      className={`inline-flex items-center px-3 py-1.5 text-xs font-medium border rounded-full 
        transition-all duration-200 hover:scale-105 hover:shadow-lg cursor-default
        motion-reduce:hover:scale-100 motion-reduce:hover:shadow-none
        ${styles[variant]}`}
    >
      {label}
    </span>
  );
}

/**
 * Full-Bleed Closing CTA Band - dramatic final call-to-action section
 */
export function ClosingCTA({
  title,
  subtitle,
  primaryAction,
  secondaryAction,
}: {
  title: string;
  subtitle: string;
  primaryAction: { label: string; href: string };
  secondaryAction?: { label: string; href: string };
}) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-electric-violet via-electric-violet/90 to-cosmic-dark py-20 lg:py-32">
      {/* Animated background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `
              radial-gradient(circle at 20% 50%, rgba(198, 246, 57, 0.4) 0%, transparent 50%),
              radial-gradient(circle at 80% 80%, rgba(198, 246, 57, 0.3) 0%, transparent 50%)
            `,
          }}
        />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          {/* Title */}
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight">
            {title}
          </h2>

          {/* Subtitle */}
          <p className="text-lg sm:text-xl text-slate-200 max-w-2xl mx-auto">
            {subtitle}
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-6">
            <a
              href={primaryAction.href}
              className="inline-flex items-center px-8 py-4 bg-acid-lime text-cosmic-dark font-bold text-lg rounded-lg 
                hover:bg-acid-lime/90 transition-all duration-200 hover:scale-105 hover:shadow-2xl
                motion-reduce:hover:scale-100"
            >
              {primaryAction.label}
            </a>
            {secondaryAction && (
              <a
                href={secondaryAction.href}
                className="inline-flex items-center px-8 py-4 bg-white/10 backdrop-blur-sm text-white font-semibold text-lg rounded-lg border-2 border-white/30
                  hover:bg-white/20 hover:border-white/50 transition-all duration-200
                  motion-reduce:hover:bg-white/10"
              >
                {secondaryAction.label}
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Decorative elements */}
      <div className="absolute -bottom-32 -left-32 w-64 h-64 bg-acid-lime/20 rounded-full blur-3xl" />
      <div className="absolute -top-32 -right-32 w-96 h-96 bg-acid-lime/10 rounded-full blur-3xl" />
    </section>
  );
}
