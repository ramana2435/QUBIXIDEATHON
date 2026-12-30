import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { TracksSection } from './components/TracksSection';
import { SpeakersSection } from './components/SpeakersSection';
import { ScheduleSection } from './components/ScheduleSection';
import { SponsorsSection } from './components/SponsorsSection';
import { TeamSection } from './components/TeamSection';
import { FounderVideoBg } from './components/FounderVideoBg';
import { RibbonConnector, ClosingCTA } from './components/ScrollChoreography';
import { event } from './data/event';

function App() {
  return (
    <div className="min-h-screen bg-cosmic-dark text-slate-50 overflow-x-hidden relative">
      {/* Video Background - Behind Everything */}
      <FounderVideoBg />
      
      {/* Animated SVG Ribbon Connector */}
      <RibbonConnector />

      {/* Main Content - Above Background */}
      <Navbar />
      <Hero />
      <TracksSection />
      <SpeakersSection />
      <ScheduleSection />
      <SponsorsSection />
      <TeamSection />

      {/* Closing CTA Band */}
      <ClosingCTA
        title="Ready to Transform Your Ideas?"
        subtitle="Join 20 finalist teams at QUBIX Ideathon 2027. Register now and be part of the AI revolution."
        primaryAction={{
          label: 'Register / Pitch Your Idea',
          href: '#register',
        }}
        secondaryAction={{
          label: 'Learn More',
          href: '#tracks',
        }}
      />

      {/* Footer */}
      <footer className="bg-cosmic-surface border-t border-cosmic-border relative z-10">
        <div className="container mx-auto px-6 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-slate-400">
              © 2027 {event.name}. Organized by {event.presentedBy}
            </p>
            <div className="flex items-center gap-6">
              {event.participatingInstitutions.map((institution, idx) => (
                <span key={idx} className="text-slate-500 text-sm">
                  {institution}
                </span>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
