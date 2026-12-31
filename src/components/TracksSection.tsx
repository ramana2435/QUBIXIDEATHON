import { RevealOnScroll, SkillPill, MarkHighlight } from './ScrollChoreography';
import { event } from '../data/event';

export const TracksSection = () => {
  return (
    <section id="tracks" className="border-b border-cosmic-border py-20 relative z-10">
      <div className="container mx-auto px-6">
        <RevealOnScroll className="text-center mb-12">
          <h2 className="text-4xl font-bold text-slate-50 mb-4">
            <MarkHighlight accent="lime">Event Tracks</MarkHighlight>
          </h2>
          {/* AI Tracks - Highlighted and Attractive */}
          <div className="inline-flex items-center gap-3 bg-gradient-to-r from-electric-violet/30 via-electric-violet/20 to-transparent border-l-4 border-acid-lime rounded-lg px-6 py-3 backdrop-blur-sm">
            <div className="flex items-center gap-3">
              <span className="text-2xl sm:text-3xl font-black tracking-wider bg-gradient-to-r from-acid-lime via-electric-violet to-acid-lime bg-clip-text text-transparent animate-gradient bg-[length:200%_auto]">
                AI TRACKS
              </span>
              <div className="flex gap-1">
                <div className="w-2 h-2 bg-acid-lime rounded-full animate-pulse" />
                <div className="w-2 h-2 bg-electric-violet rounded-full animate-pulse" style={{ animationDelay: '0.3s' }} />
                <div className="w-2 h-2 bg-acid-lime rounded-full animate-pulse" style={{ animationDelay: '0.6s' }} />
              </div>
            </div>
          </div>
        </RevealOnScroll>

        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {event.tracks.map((track, idx) => (
            <RevealOnScroll key={track.id} delay={idx * 100}>
              <div
                className="group bg-cosmic-surface border border-cosmic-border rounded-xl p-8 hover:border-electric-violet hover:shadow-xl hover:shadow-electric-violet/20 transition-all duration-300 hover:-translate-y-2 h-full flex flex-col"
              >
                <div className="flex items-start gap-6 h-full">
                  {/* Track Number */}
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 rounded-xl bg-electric-violet/20 border-2 border-electric-violet flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <span className="text-3xl font-bold text-electric-violet">{track.number}</span>
                    </div>
                  </div>

                  {/* Track Content */}
                  <div className="flex-1 space-y-3 flex flex-col">
                    <h3 className="text-2xl font-bold text-acid-lime group-hover:text-electric-violet transition-colors duration-300">
                      {track.title}
                    </h3>
                    {track.subtitle && (
                      <p className="text-sm text-slate-400 italic border-l-2 border-electric-violet/50 pl-3">
                        {track.subtitle}
                      </p>
                    )}
                    <div className="flex items-center gap-2 text-sm">
                      <span className="px-3 py-1 bg-cosmic-dark border border-cosmic-border rounded-full text-electric-violet">
                        📍 {track.venue}
                      </span>
                    </div>
                    <p className="text-slate-300 leading-relaxed flex-grow">{track.description}</p>
                    
                    {/* Tech Stack Pills */}
                    <div className="flex flex-wrap gap-2 pt-2">
                      {track.id === 'tech-ai' && (
                        <>
                          <SkillPill label="AI/ML" variant="primary" />
                          <SkillPill label="Automation" variant="primary" />
                          <SkillPill label="IoT" variant="default" />
                        </>
                      )}
                      {track.id === 'management-ai' && (
                        <>
                          <SkillPill label="Business AI" variant="accent" />
                          <SkillPill label="Sustainability" variant="primary" />
                          <SkillPill label="Startups" variant="default" />
                        </>
                      )}
                      {track.id === 'agriculture-ai' && (
                        <>
                          <SkillPill label="Smart Farming" variant="accent" />
                          <SkillPill label="Precision AG" variant="primary" />
                          <SkillPill label="Crop AI" variant="default" />
                        </>
                      )}
                      {track.id === 'healthcare-ai' && (
                        <>
                          <SkillPill label="Medical AI" variant="primary" />
                          <SkillPill label="Diagnostics" variant="accent" />
                          <SkillPill label="Clinical ML" variant="default" />
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>

        {/* Key Metrics Banner */}
        <RevealOnScroll delay={400} className="mt-16 max-w-4xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { label: 'Days', value: event.keyMetrics.days },
              { label: 'AI Tracks', value: event.keyMetrics.tracks },
              { label: 'Venues', value: event.keyMetrics.venues },
              { label: 'Finalist Teams', value: event.keyMetrics.finalistTeams },
            ].map((metric, idx) => (
              <div
                key={idx}
                className="bg-cosmic-surface border border-cosmic-border rounded-xl p-6 text-center hover:border-electric-violet transition-all duration-300"
              >
                <div className="text-4xl font-bold text-acid-lime mb-2">{metric.value}</div>
                <div className="text-sm text-slate-400 uppercase tracking-wide">{metric.label}</div>
              </div>
            ))}
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
};
