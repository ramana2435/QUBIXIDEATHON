import { useState } from 'react';
import { schedule } from '../data/schedule';

export const ScheduleSection = () => {
  const [selectedDay, setSelectedDay] = useState<1 | 2>(1);

  const daySchedule = schedule.filter((item) => item.day === selectedDay);

  const getTypeColor = (type: string) => {
    const colors: Record<string, string> = {
      registration: 'bg-electric-violet/20 text-electric-violet border-electric-violet/30',
      ceremony: 'bg-acid-lime/20 text-acid-lime border-acid-lime/30',
      workshop: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
      evaluation: 'bg-orange-500/20 text-orange-400 border-orange-500/30',
      break: 'bg-slate-500/20 text-slate-400 border-slate-500/30',
      concert: 'bg-pink-500/20 text-pink-400 border-pink-500/30',
      results: 'bg-green-500/20 text-green-400 border-green-500/30',
    };
    return colors[type] || 'bg-cosmic-surface text-slate-400 border-cosmic-border';
  };

  return (
    <section id="schedule" className="border-b border-cosmic-border py-20 bg-cosmic-dark">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-slate-50 mb-4">Event Schedule</h2>
          <p className="text-slate-400">
            Two days of intensive innovation, learning, and collaboration
          </p>
        </div>

        {/* Day Switcher Tabs */}
        <div className="flex justify-center gap-4 mb-12">
          <button
            onClick={() => setSelectedDay(1)}
            className={`relative px-8 py-4 rounded-xl font-semibold transition-all duration-300 ${
              selectedDay === 1
                ? 'bg-electric-violet text-white scale-105 shadow-lg shadow-electric-violet/30'
                : 'bg-cosmic-surface text-slate-400 hover:text-slate-200 border border-cosmic-border hover:border-electric-violet/50'
            }`}
          >
            <div className="text-lg">Day 1</div>
            <div className="text-sm font-normal opacity-80">Friday, 22 Jan 2027</div>
            {selectedDay === 1 && (
              <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-12 h-1 bg-acid-lime rounded-full" />
            )}
          </button>
          <button
            onClick={() => setSelectedDay(2)}
            className={`relative px-8 py-4 rounded-xl font-semibold transition-all duration-300 ${
              selectedDay === 2
                ? 'bg-electric-violet text-white scale-105 shadow-lg shadow-electric-violet/30'
                : 'bg-cosmic-surface text-slate-400 hover:text-slate-200 border border-cosmic-border hover:border-electric-violet/50'
            }`}
          >
            <div className="text-lg">Day 2</div>
            <div className="text-sm font-normal opacity-80">Saturday, 23 Jan 2027 (Finale)</div>
            {selectedDay === 2 && (
              <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-12 h-1 bg-acid-lime rounded-full" />
            )}
          </button>
        </div>

        {/* Schedule Items */}
        <div className="max-w-4xl mx-auto space-y-4">
          {daySchedule.map((item, idx) => (
            <div
              key={item.id}
              className="bg-cosmic-surface border border-cosmic-border rounded-xl p-6 hover:border-electric-violet/50 transition-all duration-300 hover:shadow-lg"
              style={{
                animation: `fadeInUp 0.5s ease-out ${idx * 0.1}s both`,
              }}
            >
              <div className="flex flex-col md:flex-row gap-6">
                {/* Time Badge */}
                <div className="flex-shrink-0">
                  <div className="inline-flex items-center justify-center px-4 py-2 bg-electric-violet/20 border border-electric-violet/50 rounded-lg">
                    <span className="text-electric-violet font-mono font-semibold text-sm whitespace-nowrap">
                      {item.time}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1 space-y-3">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="text-xl font-semibold text-slate-50">{item.title}</h3>
                    <span
                      className={`flex-shrink-0 px-3 py-1 rounded-full text-xs uppercase tracking-wide border ${getTypeColor(
                        item.type
                      )}`}
                    >
                      {item.type}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-slate-400">
                    <span>📍</span>
                    <span>{item.venue}</span>
                  </div>
                  <p className="text-slate-300 leading-relaxed">{item.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          [style*="animation"] {
            animation: none !important;
          }
        }
      `}</style>
    </section>
  );
};
