import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { MediaSlot } from './MediaSlot';
import { sponsors, sponsorshipInfo } from '../data/sponsors';

export const SponsorsSection = () => {
  const [copiedContact, setCopiedContact] = useState<string | null>(null);

  const copyToClipboard = (contact: string) => {
    navigator.clipboard.writeText(contact);
    setCopiedContact(contact);
    setTimeout(() => setCopiedContact(null), 2000);
  };

  return (
    <section id="sponsors" className="border-b border-cosmic-border py-20 bg-cosmic-dark">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-slate-50 mb-4">Partner With Us</h2>
          <p className="text-slate-300 max-w-2xl mx-auto">
            Join us in empowering the next generation of innovators. Multiple sponsorship
            opportunities available.
          </p>
        </div>

        {/* Sponsorship Tiers */}
        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto mb-16">
          {Object.entries(sponsorshipInfo.tiers).map(([tier, info]) => (
            <div
              key={tier}
              className="bg-cosmic-surface border-2 border-electric-violet/50 rounded-2xl p-8 hover:border-electric-violet hover:shadow-xl hover:shadow-electric-violet/20 transition-all duration-300"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-bold text-acid-lime">{info.name}</h3>
                <span className="text-2xl font-bold text-electric-violet">{info.price}</span>
              </div>
              <ul className="space-y-3">
                {info.benefits.map((benefit, idx) => (
                  <li key={idx} className="text-slate-300 flex items-start gap-3">
                    <span className="text-acid-lime text-xl flex-shrink-0">✓</span>
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Why Partner Section */}
        <div className="bg-cosmic-surface border border-cosmic-border rounded-2xl p-8 max-w-4xl mx-auto mb-16">
          <h3 className="text-2xl font-bold text-slate-50 mb-6 text-center">Why Partner?</h3>
          <div className="grid md:grid-cols-3 gap-6">
            {sponsorshipInfo.whyPartner.map((reason, idx) => (
              <div
                key={idx}
                className="text-center p-4 bg-cosmic-dark rounded-lg border border-cosmic-border"
              >
                <p className="text-slate-300 font-medium">{reason}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Contact Section with Click-to-Copy */}
        <div className="bg-gradient-to-r from-electric-violet/20 to-acid-lime/20 border-2 border-electric-violet/50 rounded-2xl p-8 max-w-3xl mx-auto mb-16">
          <div className="text-center space-y-6">
            <h3 className="text-2xl font-bold text-slate-50">Get in Touch</h3>
            <p className="text-slate-300 italic">{sponsorshipInfo.note}</p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              {sponsorshipInfo.contacts.map((contact, idx) => (
                <button
                  key={idx}
                  onClick={() => copyToClipboard(contact)}
                  className="group relative w-full sm:w-auto px-6 py-3 bg-cosmic-surface hover:bg-cosmic-dark border-2 border-electric-violet rounded-lg transition-all duration-200 hover:scale-105"
                >
                  <div className="flex items-center justify-center gap-3">
                    <span className="text-electric-violet font-mono font-semibold">
                      {contact}
                    </span>
                    {copiedContact === contact ? (
                      <Check className="w-5 h-5 text-acid-lime" />
                    ) : (
                      <Copy className="w-5 h-5 text-slate-400 group-hover:text-electric-violet transition-colors" />
                    )}
                  </div>
                  {copiedContact === contact && (
                    <span className="absolute -top-10 left-1/2 -translate-x-1/2 px-3 py-1 bg-acid-lime text-cosmic-dark text-sm font-semibold rounded shadow-lg whitespace-nowrap">
                      Copied!
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Ideal Partners */}
        <div className="max-w-4xl mx-auto mb-16">
          <h3 className="text-2xl font-bold text-slate-50 mb-6 text-center">
            Ideal Exhibitors & Partners
          </h3>
          <div className="flex flex-wrap justify-center gap-3">
            {sponsorshipInfo.idealPartners.map((partner, idx) => (
              <span
                key={idx}
                className="px-4 py-2 bg-cosmic-surface border border-cosmic-border rounded-full text-sm text-slate-300 hover:border-electric-violet hover:text-electric-violet transition-all"
              >
                {partner}
              </span>
            ))}
          </div>
        </div>

        {/* Sponsor Logo Wall */}
        <div className="max-w-5xl mx-auto">
          <h3 className="text-2xl font-semibold text-center text-slate-50 mb-8">
            Sponsorship Opportunities
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {sponsors.map((sponsor) => (
              <div
                key={sponsor.id}
                className="bg-cosmic-surface border border-cosmic-border rounded-xl p-6 hover:border-electric-violet/50 transition-all duration-300 hover:shadow-lg"
              >
                <MediaSlot
                  src={`/media/logos/${sponsor.logoPath}`}
                  alt={sponsor.name}
                  slot={sponsor.logoSlot}
                  aspectRatio="aspect-video"
                  className="rounded-lg"
                />
                <div className="mt-3 text-center">
                  <span
                    className={`inline-block px-3 py-1 rounded-full text-xs uppercase tracking-wide ${
                      sponsor.tier === 'gold'
                        ? 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/50'
                        : 'bg-slate-500/20 text-slate-400 border border-slate-500/50'
                    }`}
                  >
                    {sponsor.tier}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
