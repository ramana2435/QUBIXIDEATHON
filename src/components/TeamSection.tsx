import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { team } from '../data/team';
import { facultyCoordinators } from '../data/faculty';
import { MediaSlot } from './MediaSlot';

export const TeamSection = () => {
  const [expandedCommittee, setExpandedCommittee] = useState<string | null>(null);

  const toggleCommittee = (name: string) => {
    setExpandedCommittee(expandedCommittee === name ? null : name);
  };

  return (
    <section id="team" className="border-b border-cosmic-border py-20 relative z-10">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-slate-50 mb-4">Organizing Team</h2>
          <p className="text-slate-400">Meet the passionate team bringing QUBIX to life</p>
        </div>

        {/* Faculty Coordinators */}
        <div className="mb-16">
          <h3 className="text-2xl font-semibold text-acid-lime text-center mb-8">
            Faculty Coordinators
          </h3>
          <div className="grid sm:grid-cols-2 gap-6 max-w-2xl mx-auto">
            {facultyCoordinators.map((faculty) => (
              <div
                key={faculty.id}
                className="bg-gradient-to-br from-electric-violet/10 to-cosmic-surface border-2 border-electric-violet/30 rounded-xl p-6 text-center hover:border-acid-lime/50 hover:shadow-xl hover:shadow-electric-violet/20 transition-all duration-300 hover:-translate-y-1"
              >
                <MediaSlot
                  src={`/media/faculty/${faculty.imagePath}`}
                  alt={faculty.name}
                  slot={faculty.imageSlot}
                  aspectRatio="aspect-square"
                  className="w-24 h-24 mx-auto mb-4 rounded-full object-cover border-4 border-electric-violet/50"
                />
                <h4 className="text-xl font-bold text-slate-50 mb-1">{faculty.name}</h4>
                <p className="text-sm text-electric-violet font-semibold">{faculty.designation}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Executive Leadership */}
        <div className="mb-16">
          <h3 className="text-2xl font-semibold text-acid-lime text-center mb-8">
            Executive Leadership
          </h3>
          <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {team.executives.map((member, idx) => (
              <div
                key={member.id}
                className="bg-cosmic-surface border border-cosmic-border rounded-xl p-6 text-center hover:border-electric-violet hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
                style={{
                  animation: `fadeIn 0.5s ease-out ${idx * 0.05}s both`,
                }}
              >
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-electric-violet/20 border-2 border-electric-violet flex items-center justify-center">
                  <span className="text-2xl font-bold text-electric-violet">
                    {member.name.charAt(0)}
                  </span>
                </div>
                <h4 className="text-lg font-semibold text-slate-50 mb-1">{member.name}</h4>
                <p className="text-sm text-electric-violet font-medium mb-2">{member.role}</p>
                <p className="text-xs text-slate-400">
                  {member.program} • {member.year}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Committees (Collapsible) */}
        <div>
          <h3 className="text-2xl font-semibold text-acid-lime text-center mb-8">Committees</h3>
          <div className="max-w-5xl mx-auto space-y-4">
            {team.committees.map((committee) => {
              const isExpanded = expandedCommittee === committee.name;
              return (
                <div
                  key={committee.name}
                  className="bg-cosmic-surface border border-cosmic-border rounded-xl overflow-hidden hover:border-electric-violet/50 transition-all duration-300"
                >
                  {/* Committee Header */}
                  <button
                    onClick={() => toggleCommittee(committee.name)}
                    className="w-full px-6 py-5 flex items-center justify-between hover:bg-cosmic-dark/50 transition-colors"
                  >
                    <div className="flex items-center gap-4 text-left">
                      <div className="w-12 h-12 rounded-lg bg-electric-violet/20 border border-electric-violet flex items-center justify-center flex-shrink-0">
                        <span className="text-xl font-bold text-electric-violet">
                          {committee.members.length}
                        </span>
                      </div>
                      <div>
                        <h4 className="text-xl font-semibold text-slate-50">{committee.name}</h4>
                        <p className="text-sm text-slate-400">Head: {committee.head}</p>
                      </div>
                    </div>
                    <ChevronDown
                      className={`w-6 h-6 text-electric-violet transition-transform duration-300 ${
                        isExpanded ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {/* Committee Members (Collapsible) */}
                  <div
                    className={`overflow-hidden transition-all duration-300 ${
                      isExpanded ? 'max-h-[1000px]' : 'max-h-0'
                    }`}
                  >
                    <div className="px-6 pb-6 pt-2 border-t border-cosmic-border">
                      <div className="grid sm:grid-cols-2 gap-3">
                        {committee.members.map((member, idx) => (
                          <div
                            key={idx}
                            className={`p-4 rounded-lg border transition-all ${
                              member.isHead
                                ? 'bg-electric-violet/10 border-electric-violet/50'
                                : 'bg-cosmic-dark border-cosmic-border hover:border-electric-violet/30'
                            }`}
                          >
                            <div className="flex items-start gap-3">
                              <span
                                className={`text-lg flex-shrink-0 ${
                                  member.isHead ? 'text-acid-lime' : 'text-slate-500'
                                }`}
                              >
                                {member.isHead ? '★' : '•'}
                              </span>
                              <div className="flex-1 min-w-0">
                                <p
                                  className={`font-medium truncate ${
                                    member.isHead ? 'text-acid-lime' : 'text-slate-300'
                                  }`}
                                >
                                  {member.name}
                                </p>
                                <p className="text-xs text-slate-500">
                                  {member.program} • {member.year}
                                </p>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(10px);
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
