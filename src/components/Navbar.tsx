import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { MediaSlot } from './MediaSlot';
import { event } from '../data/event';

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Tracks', href: '#tracks' },
    { label: 'Speakers', href: '#speakers' },
    { label: 'Schedule', href: '#schedule' },
    { label: 'Sponsors', href: '#sponsors' },
    { label: 'Team', href: '#team' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-cosmic-dark/80 backdrop-blur-xl border-b border-cosmic-border shadow-lg'
            : 'bg-transparent'
        }`}
      >
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-between h-24">
            {/* Logo Section */}
            <div className="flex items-center gap-2 sm:gap-3 lg:gap-5">
              <MediaSlot
                src={event.institutionalLogos.gnu.path}
                alt="GNU"
                slot={event.institutionalLogos.gnu.slot}
                aspectRatio="aspect-video"
                className="w-16 sm:w-20 lg:w-28 h-auto"
              />
              <MediaSlot
                src={event.institutionalLogos.uicsa.path}
                alt="UICSA"
                slot={event.institutionalLogos.uicsa.slot}
                aspectRatio="aspect-video"
                className="w-16 sm:w-20 lg:w-28 h-auto"
              />
              <MediaSlot
                src={event.institutionalLogos.nexora.path}
                alt="NEXORA"
                slot={event.institutionalLogos.nexora.slot}
                aspectRatio="aspect-video"
                className="w-16 sm:w-20 lg:w-28 h-auto"
              />
            </div>

            {/* Desktop Nav Links */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="text-slate-300 hover:text-acid-lime transition-colors duration-200 font-medium"
                >
                  {link.label}
                </a>
              ))}
            </div>

            {/* CTA Button + Mobile Menu Toggle */}
            <div className="flex items-center gap-4">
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
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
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
