export type SponsorTier = 'gold' | 'silver';

export interface SponsorTierInfo {
  name: string;
  price: string;
  benefits: string[];
}

export interface Sponsor {
  id: string;
  name: string;
  tier: SponsorTier;
  logoPath: string; // relative to public/media/logos/
  logoSlot: string;
  website?: string;
}

export interface SponsorshipInfo {
  tiers: Record<SponsorTier, SponsorTierInfo>;
  note: string;
  idealPartners: string[];
  whyPartner: string[];
  contacts: string[];
}

export const sponsorshipInfo: SponsorshipInfo = {
  tiers: {
    gold: {
      name: 'Gold Sponsor',
      price: '₹30,000/-',
      benefits: [
        'Premium Logo Placement',
        'Dedicated Promotional Stall',
        'Brand Presentation Opportunity',
        'Social Media Promotion',
        'Special Recognition',
      ],
    },
    silver: {
      name: 'Silver Sponsor',
      price: '₹20,000/-',
      benefits: [
        'Logo Placement',
        'Social Media Mention',
        'Brand Mention',
        'Certificate of Appreciation',
      ],
    },
  },
  note: 'Custom sponsorship requirements can be discussed.',
  idealPartners: [
    'Startups & Emerging Businesses',
    'IT & Technology Companies',
    'AI & Software Organizations',
    'Electronics & Hardware Brands',
    'Educational Institutions',
    'Food & Beverage Vendors',
  ],
  whyPartner: [
    'Brand Exposure',
    'Young Talent Engagement',
    'Industry Networking',
    'Product Showcasing',
    'Innovation Support',
  ],
  contacts: ['+91 9392592708', '+91 7981824951'],
};

// Sponsor logo wall slots (placeholders for future sponsors)
export const sponsors: Sponsor[] = [
  {
    id: 'sponsor-slot-01',
    name: 'Available Sponsor Slot',
    tier: 'gold',
    logoPath: 'sponsor-01.png',
    logoSlot: 'SPONSOR_LOGO_SLOT_01',
  },
  {
    id: 'sponsor-slot-02',
    name: 'Available Sponsor Slot',
    tier: 'gold',
    logoPath: 'sponsor-02.png',
    logoSlot: 'SPONSOR_LOGO_SLOT_02',
  },
  {
    id: 'sponsor-slot-03',
    name: 'Available Sponsor Slot',
    tier: 'silver',
    logoPath: 'sponsor-03.png',
    logoSlot: 'SPONSOR_LOGO_SLOT_03',
  },
  {
    id: 'sponsor-slot-04',
    name: 'Available Sponsor Slot',
    tier: 'silver',
    logoPath: 'sponsor-04.png',
    logoSlot: 'SPONSOR_LOGO_SLOT_04',
  },
  {
    id: 'sponsor-slot-05',
    name: 'Available Sponsor Slot',
    tier: 'silver',
    logoPath: 'sponsor-05.png',
    logoSlot: 'SPONSOR_LOGO_SLOT_05',
  },
  {
    id: 'sponsor-slot-06',
    name: 'Available Sponsor Slot',
    tier: 'silver',
    logoPath: 'sponsor-06.png',
    logoSlot: 'SPONSOR_LOGO_SLOT_06',
  },
];
