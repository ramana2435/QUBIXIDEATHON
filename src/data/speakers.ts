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
  // Resource Persons
  {
    id: 'koti-konda',
    name: 'Koti Konda',
    category: 'Resource Person',
    role: 'Resource Person & Lead Mentor',
    organization: 'KSR Datavizon',
    linkedin: 'https://linkedin.com/in/ksreddy1',
    experience: '12+ Years in Data, Machine Learning & Generative AI',
    education: ['Generative AI, AI & ML, Data Science & Tech Careers'],
    overview: 'Koti Konda is an accomplished industry mentor and resource person at KSR Datavizon with over 12 years of experience in Data, Machine Learning, and Generative AI. He specializes in simplifying complex AI concepts and delivering real-world, industry-focused training that helps learners and aspiring professionals build successful careers in AI and technology.',
    expertise: [
      'Generative AI & Large Language Model (LLM) Applications',
      'Artificial Intelligence & Machine Learning Workflows',
      'Data Science, Analytics & Real-World Project Implementation',
      'Hands-On Technical Training & Simplifying AI for Learners',
      'AI & Tech Career Mentorship and Industry Readiness',
    ],
    workshopSession: 'Delivering an interactive session on Generative AI, practical AI tools, and building career readiness in emerging technologies on 22nd January 2027.',
    imagePath: 'koti-konda.jpg',
    imageSlot: 'KOTI_KONDA_PHOTO_SLOT',
  },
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

  // Startup Founders
  {
    id: 'mahesh-dasireddy',
    name: 'Mahesh Dasireddy',
    category: 'Founder',
    role: 'Founder & Chief Executive Officer',
    organization: 'KSR Datavizon',
    linkedin: 'https://linkedin.com/in/mahesh-dasireddy-06323252',
    overview: 'Mahesh Dasireddy is the Founder and visionary leader of KSR Datavizon, an enterprise specializing in cutting-edge Data Science, Artificial Intelligence, and Sustainable Technology Solutions. With extensive industry expertise across VLSI, semiconductor technologies, scalable data pipelines, and emerging AI architectures, he has spearheaded impactful technological innovations and skill-development initiatives.',
    expertise: [
      'AI & Machine Learning Enterprise Solutions',
      'Data Engineering, Scalable Analytics & Cloud Infrastructure',
      'VLSI & Semiconductor Engineering Practices',
      'Technology Entrepreneurship & Startup Incubation',
      'Academic & Corporate Collaborative Ecosystems',
    ],
    workshopSession: 'Delivering an expert session on "How to Build Startups with AI" and "Industry Readiness in Emerging Technologies" on 22nd January 2027.',
    imagePath: 'mahesh-dasireddy.jpg',
    imageSlot: 'MAHESH_DASIREDDY_PHOTO_SLOT',
  },

  // Jury & Coming Soon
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
