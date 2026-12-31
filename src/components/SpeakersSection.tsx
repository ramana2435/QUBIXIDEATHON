import { useState } from 'react';
import { X, ExternalLink } from 'lucide-react';
import { MediaSlot } from './MediaSlot';
import { speakers, type Speaker, type SpeakerCategory } from '../data/speakers';

export const SpeakersSection = () => {
  const [selectedCategory, setSelectedCategory] = useState<SpeakerCategory | 'All'>('All');
  const [selectedSpeaker, setSelectedSpeaker] = useState<Speaker | null>(null);

  const categories: Array<SpeakerCategory | 'All'> = ['All', 'Resource Person', 'Jury', 'Founder'];

  const filteredSpeakers =
    selectedCategory === 'All'
      ? speakers
      : speakers.filter((s) => s.category === selectedCategory);

  const openModal = (speaker: Speaker) => {
    if (!speaker.comingSoon) {
      setSelectedSpeaker(speaker);
      document.body.style.overflow = 'hidden';
    }
  };

  const closeModal = () => {
    setSelectedSpeaker(null);
    document.body.style.overflow = 'unset';
  };

  return (
    <section id="speakers" className="border-b border-cosmic-border py-20 relative z-10">
      <div className="container mx-auto px-6">
        {/* Animated Title with Spectacular Highlighting */}
        <div className="text-center mb-6">
          <div className="relative inline-block">
            {/* Animated glow pulses */}
            <div className="absolute -inset-8 bg-gradient-to-r from-acid-lime/30 via-electric-violet/30 to-acid-lime/30 rounded-3xl blur-3xl animate-pulse opacity-60" />
            <div className="absolute -inset-6 bg-gradient-to-r from-electric-violet/40 via-acid-lime/40 to-electric-violet/40 rounded-3xl blur-2xl animate-pulse opacity-50" style={{ animationDelay: '0.5s' }} />
            
            {/* Main title container */}
            <div className="relative bg-gradient-to-br from-cosmic-surface/90 via-cosmic-dark/80 to-cosmic-surface/90 backdrop-blur-xl rounded-2xl border-4 border-transparent p-8 overflow-hidden">
              {/* Animated border gradient */}
              <div className="absolute inset-0 rounded-2xl" style={{
                background: 'linear-gradient(90deg, #C6F639, #7C3AED, #C6F639)',
                backgroundSize: '200% 100%',
                animation: 'gradient 8s ease infinite',
                padding: '4px',
                WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                WebkitMaskComposite: 'xor',
                maskComposite: 'exclude'
              }} />
              
              {/* Title text with multiple effects */}
              <h2 className="relative text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-tight">
                <span className="block bg-gradient-to-r from-acid-lime via-white to-electric-violet bg-clip-text text-transparent animate-gradient bg-[length:200%_auto] drop-shadow-[0_0_30px_rgba(198,246,57,0.8)]">
                  Resource Persons &
                </span>
                <span className="block bg-gradient-to-r from-electric-violet via-acid-lime to-white bg-clip-text text-transparent animate-gradient bg-[length:200%_auto] mt-2 drop-shadow-[0_0_30px_rgba(124,58,237,0.8)]">
                  Special Guests
                </span>
              </h2>
              
              {/* Animated accent lines */}
              <div className="absolute top-4 left-4 w-16 h-1 bg-gradient-to-r from-acid-lime to-transparent animate-shimmer" />
              <div className="absolute bottom-4 right-4 w-16 h-1 bg-gradient-to-l from-electric-violet to-transparent animate-shimmer" style={{ animationDelay: '0.5s' }} />
              
              {/* Corner decorations */}
              <div className="absolute top-0 left-0 w-6 h-6 border-t-4 border-l-4 border-acid-lime rounded-tl-xl animate-pulse" />
              <div className="absolute top-0 right-0 w-6 h-6 border-t-4 border-r-4 border-electric-violet rounded-tr-xl animate-pulse" style={{ animationDelay: '0.3s' }} />
              <div className="absolute bottom-0 left-0 w-6 h-6 border-b-4 border-l-4 border-electric-violet rounded-bl-xl animate-pulse" style={{ animationDelay: '0.6s' }} />
              <div className="absolute bottom-0 right-0 w-6 h-6 border-b-4 border-r-4 border-acid-lime rounded-br-xl animate-pulse" style={{ animationDelay: '0.9s' }} />
            </div>
          </div>
        </div>

        {/* Subtitle with highlight animation */}
        <div className="text-center mb-16">
          <div className="relative inline-block">
            <p className="text-lg sm:text-xl lg:text-2xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
              Learn from{' '}
              <span className="relative inline-block">
                <span className="relative z-10 font-bold text-acid-lime">industry experts</span>
                <span className="absolute inset-0 bg-acid-lime/20 blur-lg animate-pulse" />
              </span>
              {' '}and{' '}
              <span className="relative inline-block">
                <span className="relative z-10 font-bold text-electric-violet">innovators</span>
                <span className="absolute inset-0 bg-electric-violet/20 blur-lg animate-pulse" style={{ animationDelay: '0.5s' }} />
              </span>
              {' '}shaping the future of AI
            </p>
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-2.5 rounded-full font-medium transition-all duration-200 ${
                selectedCategory === category
                  ? 'bg-electric-violet text-white scale-105 shadow-lg'
                  : 'bg-cosmic-surface text-slate-400 hover:text-slate-200 border border-cosmic-border hover:border-electric-violet/50'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Speaker Cards Grid */}
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {filteredSpeakers.map((speaker) => (
            <div
              key={speaker.id}
              onClick={() => openModal(speaker)}
              className={`bg-cosmic-surface border border-cosmic-border rounded-xl p-6 space-y-4 transition-all duration-300 ${
                speaker.comingSoon
                  ? 'opacity-75 cursor-not-allowed'
                  : 'hover:border-electric-violet hover:shadow-xl hover:shadow-electric-violet/20 cursor-pointer hover:-translate-y-1'
              }`}
            >
              <MediaSlot
                src={`/media/speakers/${speaker.imagePath}`}
                alt={speaker.name}
                slot={speaker.imageSlot}
                aspectRatio="aspect-square"
                className="rounded-lg overflow-hidden"
              />
              <div>
                <div className="inline-block text-xs uppercase tracking-wide text-electric-violet mb-2 px-3 py-1 bg-electric-violet/10 rounded-full">
                  {speaker.category}
                </div>
                <h3 className="text-xl font-semibold text-acid-lime">{speaker.name}</h3>
                <p className="text-sm text-slate-300 mt-1">{speaker.role}</p>
                {speaker.organization && (
                  <p className="text-sm text-slate-400 mt-1">{speaker.organization}</p>
                )}
                {speaker.workshopSession && (
                  <div className="mt-3 p-3 bg-cosmic-dark rounded-lg border border-cosmic-border">
                    <p className="text-xs text-electric-violet uppercase tracking-wide mb-1">
                      Workshop
                    </p>
                    <p className="text-sm text-slate-300">{speaker.workshopSession}</p>
                  </div>
                )}
                {!speaker.comingSoon && (
                  <p className="text-sm text-slate-500 mt-3">Click to view full profile →</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Speaker Modal */}
      {selectedSpeaker && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-cosmic-dark/90 backdrop-blur-sm"
          onClick={closeModal}
        >
          <div
            className="relative bg-cosmic-surface border-2 border-electric-violet rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={closeModal}
              className="absolute top-4 right-4 p-2 rounded-full bg-cosmic-dark hover:bg-electric-violet transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5 text-slate-300" />
            </button>

            {/* Modal Content */}
            <div className="p-8 space-y-6">
              {/* Header */}
              <div className="flex items-start gap-6">
                <MediaSlot
                  src={`/media/speakers/${selectedSpeaker.imagePath}`}
                  alt={selectedSpeaker.name}
                  slot={selectedSpeaker.imageSlot}
                  aspectRatio="aspect-square"
                  className="w-32 h-32 rounded-xl overflow-hidden flex-shrink-0"
                />
                <div className="flex-1">
                  <div className="inline-block text-xs uppercase tracking-wide text-electric-violet mb-2 px-3 py-1 bg-electric-violet/10 rounded-full">
                    {selectedSpeaker.category}
                  </div>
                  <h3 className="text-3xl font-bold text-acid-lime">{selectedSpeaker.name}</h3>
                  <p className="text-lg text-slate-300 mt-2">{selectedSpeaker.role}</p>
                  {selectedSpeaker.organization && (
                    <p className="text-slate-400 mt-1">{selectedSpeaker.organization}</p>
                  )}
                  {selectedSpeaker.location && (
                    <p className="text-sm text-slate-500 mt-1">📍 {selectedSpeaker.location}</p>
                  )}
                </div>
              </div>

              {/* Overview */}
              <div>
                <h4 className="text-sm text-electric-violet uppercase tracking-wide mb-2">
                  Overview
                </h4>
                <p className="text-slate-300 leading-relaxed">{selectedSpeaker.overview}</p>
              </div>

              {/* Experience */}
              {selectedSpeaker.experience && (
                <div>
                  <h4 className="text-sm text-electric-violet uppercase tracking-wide mb-2">
                    Experience
                  </h4>
                  <p className="text-slate-300">{selectedSpeaker.experience}</p>
                </div>
              )}

              {/* Education */}
              {selectedSpeaker.education && selectedSpeaker.education.length > 0 && (
                <div>
                  <h4 className="text-sm text-electric-violet uppercase tracking-wide mb-2">
                    Education
                  </h4>
                  <ul className="space-y-2">
                    {selectedSpeaker.education.map((edu, idx) => (
                      <li key={idx} className="text-slate-300 flex items-start gap-2">
                        <span className="text-acid-lime mt-1">•</span>
                        <span>{edu}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Workshop Session */}
              {selectedSpeaker.workshopSession && (
                <div className="p-4 bg-cosmic-dark rounded-lg border border-cosmic-border">
                  <h4 className="text-sm text-electric-violet uppercase tracking-wide mb-2">
                    Workshop Session
                  </h4>
                  <p className="text-lg text-slate-300 font-semibold">
                    {selectedSpeaker.workshopSession}
                  </p>
                </div>
              )}

              {/* Suggested Topics */}
              {selectedSpeaker.suggestedTopics && selectedSpeaker.suggestedTopics.length > 0 && (
                <div>
                  <h4 className="text-sm text-electric-violet uppercase tracking-wide mb-2">
                    Key Takeaways
                  </h4>
                  <ul className="space-y-2">
                    {selectedSpeaker.suggestedTopics.map((topic, idx) => (
                      <li key={idx} className="text-slate-300 flex items-start gap-2">
                        <span className="text-acid-lime mt-1">✓</span>
                        <span>{topic}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Expertise */}
              {selectedSpeaker.expertise && selectedSpeaker.expertise.length > 0 && (
                <div>
                  <h4 className="text-sm text-electric-violet uppercase tracking-wide mb-3">
                    Expertise
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedSpeaker.expertise.map((skill, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1.5 bg-cosmic-dark text-slate-300 rounded-full text-sm border border-cosmic-border"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Certifications */}
              {selectedSpeaker.certifications && selectedSpeaker.certifications.length > 0 && (
                <div>
                  <h4 className="text-sm text-electric-violet uppercase tracking-wide mb-2">
                    Certifications
                  </h4>
                  <ul className="space-y-2">
                    {selectedSpeaker.certifications.map((cert, idx) => (
                      <li key={idx} className="text-slate-300 flex items-start gap-2">
                        <span className="text-acid-lime mt-1">🏆</span>
                        <span>{cert}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* LinkedIn */}
              {selectedSpeaker.linkedin && (
                <div className="pt-4 border-t border-cosmic-border">
                  <a
                    href={selectedSpeaker.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-electric-violet hover:bg-electric-violet/90 text-white font-semibold rounded-lg transition-all"
                  >
                    View LinkedIn Profile
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
