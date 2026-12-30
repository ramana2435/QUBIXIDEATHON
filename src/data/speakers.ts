export type SpeakerCategory = 'Resource Person' | 'Jury' | 'Founder';

export interface Speaker {
  id: string;
  name: string;
  category: SpeakerCategory;
  role: string;
  organization?: string;
  location?: string;
  linkedin?: string;
  experience?: string;
  education?: string[];
  overview: string;
  expertise?: string[];
  certifications?: string[];
  workshopSession?: string;
  suggestedTopics?: string[];
  imagePath: string; // relative to public/media/speakers/
  imageSlot: string;
  comingSoon?: boolean;
}

export const speakers: Speaker[] = [
  {
    id: 'viswadeep-m',
    name: 'Viswadeep M',
    category: 'Resource Person',
    role: 'Data Engineering Specialist',
    organization: 'Sanofi',
    experience: '10 Years in Data Engineering',
    education: [
      'B.Tech in Electronics and Communication Engineering (ECE), GITAM University, Visakhapatnam',
      'MSc in Data Science and AI, BITS Pilani, Hyderabad',
    ],
    overview: 'Data Engineering Specialist at Sanofi with a decade of experience architecting and scaling enterprise data platforms across life sciences, insurance, and the public sector—delivering analytical BI solutions, web applications, and scalable data lake architectures.',
    imagePath: 'viswadeep-m.webp',
    imageSlot: 'VISWADEEP_PHOTO_SLOT',
  },
  {
    id: 'vamshi-krishna',
    name: 'Vamshi Krishna Aluwala',
    category: 'Resource Person',
    role: 'AI Software Engineer | Generative AI & LLM Practitioner',
    organization: 'Matillion (Previously Mindsprint)',
    location: 'Bengaluru, India',
    linkedin: 'https://www.linkedin.com/in/vamshikrishnaaluwala/',
    overview: 'AI Software Engineer specializing in Artificial Intelligence, Generative AI, LLMs, RAG, AI Agents, Document AI, and Python-based applications powered by embeddings and vector databases—bridging prompt design to production systems.',
    expertise: [
      'Artificial Intelligence',
      'Generative AI',
      'Large Language Models (LLMs)',
      'Retrieval-Augmented Generation (RAG)',
      'AI Agents & Agentic AI',
      'Document AI',
      'Python & Vector Databases',
    ],
    certifications: [
      'AWS Certified AI Practitioner',
      'Microsoft Azure AI Fundamentals',
      'Microsoft Azure Administrator Associate',
      'Introduction to Agent Skills – Anthropic',
    ],
    workshopSession: 'Building AI Applications with LLMs & RAG: From Prompt to Production',
    suggestedTopics: [
      'Building AI Applications with LLMs and RAG',
      'Generative AI in Real-World Applications',
      'Introduction to Agentic AI',
      'From Prompt to Production',
      'Career Opportunities in AI Engineering',
    ],
    imagePath: 'vamshi-krishna.webp',
    imageSlot: 'VAMSHI_PHOTO_SLOT',
  },
  {
    id: 'jury-announcement',
    name: 'Jury Panel Lineup',
    category: 'Jury',
    role: 'Releasing Soon',
    overview: 'Our distinguished jury panel will be announced soon. Stay tuned for updates.',
    imagePath: 'jury-placeholder.webp',
    imageSlot: 'JURY_ANNOUNCEMENT_SLOT',
    comingSoon: true,
  },
  {
    id: 'founder-announcement',
    name: 'Guest Founders',
    category: 'Founder',
    role: 'Releasing Soon',
    overview: 'Inspiring startup founders and entrepreneurs will be announced soon. Stay tuned for updates.',
    imagePath: 'founder-placeholder.webp',
    imageSlot: 'FOUNDER_ANNOUNCEMENT_SLOT',
    comingSoon: true,
  },
];
