import { useState, useEffect, useRef } from 'react';
import { Menu, X, Users, Calendar, Award, Briefcase, Target } from 'lucide-react';
import { MediaSlot } from './MediaSlot';
import { HorizontalIconDock, type DockIconItem } from './HorizontalIconDock';
import { event } from '../data/event';

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('tracks');
  const [hoveredSection, setHoveredSection] = useState<string | null>(null);
  const [pillStyle, setPillStyle] = useState({ left: 0, width: 0 });
  const navLinksRef = useRef<{ [key: string]: HTMLAnchorElement | null }>({});

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      // Detect active section based on scroll position
      const sections = ['tracks', 'speakers', 'schedule', 'sponsors', 'team'];
      for (const sectionId of sections) {
        const element = document.getElementById(sectionId);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 150 && rect.bottom >= 150) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    // Update pill position based on active or hovered section
    const targetSection = hoveredSection || activeSection;
    const targetLink = navLinksRef.current[targetSection];
    if (targetLink) {
      setPillStyle({
        left: targetLink.offsetLeft,
        width: targetLink.offsetWidth,
      });
    }
  }, [activeSection, hoveredSection]);

  const navLinks = [
    { label: 'Tracks', href: '#tracks', id: 'tracks' },
    { label: 'Speakers', href: '#speakers', id: 'speakers' },
    { label: 'Schedule', href: '#schedule', id: 'schedule' },
    { label: 'Sponsors', href: '#sponsors', id: 'sponsors' },
    { label: 'Team', href: '#team', id: 'team' },
  ];

  // Icon Dock Items
  const dockItems: DockIconItem[] = [
    {
      id: 'tracks',
      label: 'Tracks',
      href: '#tracks',
      icon: <Target className="w-5 h-5" />,
    },
    {
      id: 'speakers',
      label: 'Speakers',
      href: '#speakers',
      icon: <Users className="w-5 h-5" />,
    },
    {
      id: 'schedule',
      label: 'Schedule',
      href: '#schedule',
      icon: <Calendar className="w-5 h-5" />,
    },
    {
      id: 'sponsors',
      label: 'Sponsors',
      href: '#sponsors',
      icon: <Award className="w-5 h-5" />,
    },
    {
      id: 'team',
      label: 'Team',
      href: '#team',
      icon: <Briefcase className="w-5 h-5" />,
    },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string, id: string) => {
    e.preventDefault();
    setActiveSection(id);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 overflow-x-clip ${
          isScrolled
            ? 'bg-cosmic-dark/80 backdrop-blur-xl border-b border-cosmic-border shadow-lg'
            : 'bg-transparent'
        }`}
      >
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-between h-24">
            {/* Logo Section - GNU and NEXORA only */}
            <div className="flex items-center gap-6 sm:gap-8 lg:gap-10">
              <MediaSlot
                src={event.institutionalLogos.gnu.path}
                alt="GNU University"
                slot={event.institutionalLogos.gnu.slot}
                aspectRatio="aspect-video"
                className="w-24 sm:w-32 lg:w-40 h-auto"
              />
              <MediaSlot
                src={event.institutionalLogos.nexora.path}
                alt="NEXORA"
                slot={event.institutionalLogos.nexora.slot}
                aspectRatio="aspect-video"
                className="w-24 sm:w-32 lg:w-40 h-auto"
              />
            </div>

            {/* Desktop Nav Links - Sliding Glass Pill Track */}
            <div className="hidden md:flex items-center gap-8">
              {/* Pill Track Container */}
              <nav className="relative bg-[#170C2E]/75 backdrop-blur-md border border-[#261447] rounded-full p-1">
                {/* Animated Active Pill Indicator */}
                <div
                  className="absolute top-1 bottom-1 rounded-full bg-[#7C3AED]/35 border-t border-[#C6F639]/40 pointer-events-none transition-all duration-300 ease-out motion-reduce:transition-none"
                  style={{
                    left: `${pillStyle.left}px`,
                    width: `${pillStyle.width}px`,
                  }}
                />

                {/* Nav Links */}
                <div className="relative flex items-center gap-1">
                  {navLinks.map((link) => (
                    <a
                      key={link.id}
                      ref={(el) => (navLinksRef.current[link.id] = el)}
                      href={link.href}
                      onClick={(e) => handleNavClick(e, link.href, link.id)}
                      onMouseEnter={() => setHoveredSection(link.id)}
                      onMouseLeave={() => setHoveredSection(null)}
                      className={`relative z-10 px-5 py-2 text-sm font-medium rounded-full transition-colors duration-200 motion-reduce:transition-none ${
                        activeSection === link.id
                          ? 'text-slate-50'
                          : 'text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              </nav>
            </div>

            {/* CTA Button + Icon Dock + Mobile Menu Toggle */}
            <div className="flex items-center gap-4">
              {/* Icon Dock - Mobile only */}
              <HorizontalIconDock 
                items={dockItems} 
                direction="left"
                className="md:hidden" 
              />
              
              <a
                href="#register"
                className="hidden sm:inline-flex items-center px-6 py-2.5 bg-acid-lime text-cosmic-dark font-bold rounded-lg hover:bg-acid-lime/90 transition-all duration-200 hover:scale-105"
              >
                Register / Pitch
              </a>
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="md:hidden p-2 text-slate-300 hover:text-acid-lime transition-colors"
                aria-label="Toggle menu"
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Drawer */}
      <div
        className={`fixed inset-0 z-40 md:hidden transition-opacity duration-300 ${
          isMobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div
          className="absolute inset-0 bg-cosmic-dark/90 backdrop-blur-sm"
          onClick={() => setIsMobileMenuOpen(false)}
        />
        <div
          className={`absolute top-20 right-0 left-0 bg-cosmic-surface border-t border-cosmic-border p-6 transition-transform duration-300 ${
            isMobileMenuOpen ? 'translate-y-0' : '-translate-y-full'
          }`}
        >
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href, link.id)}
                className="text-lg text-slate-300 hover:text-acid-lime transition-colors py-2"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#register"
              className="inline-flex items-center justify-center px-6 py-3 bg-acid-lime text-cosmic-dark font-bold rounded-lg hover:bg-acid-lime/90 transition-all mt-4"
            >
              Register / Pitch
            </a>
          </div>
        </div>
      </div>
    </>
  );
};
