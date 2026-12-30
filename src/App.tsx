import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { TracksSection } from './components/TracksSection';
import { SpeakersSection } from './components/SpeakersSection';
import { ScheduleSection } from './components/ScheduleSection';
import { SponsorsSection } from './components/SponsorsSection';
import { TeamSection } from './components/TeamSection';
import { event } from './data/event';

function App() {
  return (
    <div className="min-h-screen bg-cosmic-dark text-slate-50 overflow-x-hidden">
      <Navbar />
      <Hero />
      <TracksSection />
      <SpeakersSection />
      <ScheduleSection />
      <SponsorsSection />
      <TeamSection />

      {/* Footer */}
      <footer className="bg-cosmic-surface border-t border-cosmic-border">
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
