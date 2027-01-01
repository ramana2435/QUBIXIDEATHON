export interface EventTrack {
  id: string;
  number: string;
  title: string;
  subtitle?: string;
  venue: string;
  description: string;
}

export interface EventInfo {
  name: string;
  tagline: string;
  presentedBy: string;
  participatingInstitutions: string[];
  eligibility: string;
  dates: string;
  isoDate: string;
  timings: string;
  prizePool: {
    total: string;
    description: string;
  };
  registrationFee: string;
  keyMetrics: {
    days: number;
    tracks: number;
    venues: number;
    finalistTeams: number;
  };
  venueDetails: string;
  institutionalLogos: {
    gnu: { path: string; slot: string };
    nexora: { path: string; slot: string };
    uicsa: { path: string; slot: string };
  };
  heroMedia: {
    teaserVideo: { path: string; slot: string };
    posterImage: string;
  };
  tracks: EventTrack[];
}

export const event: EventInfo = {
  name: 'QUBIX IDEATHON',
  tagline: 'Ideate • Innovate • Incubate — Innovate Today, Lead Tomorrow',
  presentedBy: 'Conducted by Guru Nanak University, Ibrahimpatnam, Hyderabad — UICSA Branch',
  participatingInstitutions: ['GNIT', 'GNITC', 'GNU'],
  eligibility: 'Open to all students, innovators, and aspiring entrepreneurs across India — All colleges and universities welcome',
  dates: '22–23 January 2027',
  isoDate: '2027-01-22T09:00:00+05:30',
  timings: '9:30 AM - 4:00 PM',
  prizePool: {
    total: '₹12,000',
    description: 'Total prize pool divided across 4 AI domains',
  },
  registrationFee: '₹150 per student',
  keyMetrics: {
    days: 2,
    tracks: 4,
    venues: 5,
    finalistTeams: 20,
  },
  venueDetails: 'Shaheed Bhagat Singh Auditorium + UICSA Department Labs in PG Block',
  institutionalLogos: {
    gnu: {
      path: '/media/logos/gnu-logo.jpg',
      slot: 'GNU_LOGO_SLOT',
    },
    nexora: {
      path: '/media/logos/nexora-logo.jpg',
      slot: 'NEXORA_LOGO_SLOT',
    },
    uicsa: {
      path: '/media/logos/uicsa-logo.jpg',
      slot: 'UICSA_LOGO_SLOT',
    },
  },
  heroMedia: {
    teaserVideo: {
      path: '/media/video/qubix-teaser.mp4',
      slot: 'HERO_REEL_SLOT',
    },
    posterImage: '', // No poster - video will show first frame
  },
  tracks: [
    {
      id: 'tech-ai',
      number: '01',
      title: 'Technology with AI',
      venue: 'Department Lab 1',
      description: 'Develop intelligent solutions using artificial intelligence, automation, and emerging technologies.',
    },
    {
      id: 'management-ai',
      number: '02',
      title: 'Management & Business with AI',
      subtitle: 'Sustainable Development & Business Innovation',
      venue: 'Department Lab 2',
      description: 'Create innovative AI-driven solutions that promote startups, sustainable development, and business growth.',
    },
    {
      id: 'agriculture-ai',
      number: '03',
      title: 'Agriculture with AI',
      venue: 'Department Lab 3',
      description: 'Transform agriculture through smart farming, crop monitoring, and precision agriculture.',
    },
    {
      id: 'healthcare-ai',
      number: '04',
      title: 'Healthcare with AI',
      venue: 'Department Lab 4',
      description: 'Explore AI-driven healthcare solutions for better diagnosis, clinical workflows, and patient care.',
    },
  ],
};
