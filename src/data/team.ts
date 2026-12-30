export type TeamRole = 
  | 'President'
  | 'Vice President'
  | 'General Secretary'
  | 'Joint Secretary'
  | 'Technical Head'
  | 'Projects & Innovation Head'
  | 'Event & Public Relations Head'
  | 'Treasurer & Sponsorship Head'
  | 'Marketing & Outreach Head'
  | 'Design Media Operational Head';

export type CommitteeType = 'Technical' | 'Design Media' | 'Event & Treasures' | 'Project & Innovation' | 'Marketing';

export interface ExecutiveMember {
  id: string;
  name: string;
  role: TeamRole;
  program: string;
  year: string;
}

export interface CommitteeMember {
  name: string;
  program: string;
  year: string;
  isHead?: boolean;
}

export interface Committee {
  name: CommitteeType;
  head: string;
  members: CommitteeMember[];
}

export const executives: ExecutiveMember[] = [
  {
    id: 'president',
    name: 'G. Meher Hasika',
    role: 'President',
    program: 'BCA',
    year: 'Third Year',
  },
  {
    id: 'vice-president',
    name: 'B. Vamshika',
    role: 'Vice President',
    program: 'BCA',
    year: 'Third Year',
  },
  {
    id: 'general-secretary',
    name: 'G. Ashritha',
    role: 'General Secretary',
    program: 'MCA',
    year: 'Second Year',
  },
  {
    id: 'joint-secretary',
    name: 'M. Niharika Yadav',
    role: 'Joint Secretary',
    program: 'BCA',
    year: 'Second Year',
  },
  {
    id: 'technical-head',
    name: 'Maroof / Ch. Muni Shankar',
    role: 'Technical Head',
    program: 'MCA',
    year: 'Second Year',
  },
  {
    id: 'projects-innovation-head',
    name: 'K. Chandradeep Dhoni',
    role: 'Projects & Innovation Head',
    program: 'BCA',
    year: 'Second Year',
  },
  {
    id: 'event-pr-head',
    name: 'M. Ramana',
    role: 'Event & Public Relations Head',
    program: 'MCA',
    year: 'Second Year',
  },
  {
    id: 'treasurer-sponsorship-head',
    name: 'M. Ramana',
    role: 'Treasurer & Sponsorship Head',
    program: 'MCA',
    year: 'Second Year',
  },
  {
    id: 'marketing-outreach-head',
    name: 'B. Akash',
    role: 'Marketing & Outreach Head',
    program: 'MCA',
    year: 'Second Year',
  },
  {
    id: 'design-media-head',
    name: 'A. Varun Kumar',
    role: 'Design Media Operational Head',
    program: 'BCA',
    year: 'Second Year',
  },
];

export const committees: Committee[] = [
  {
    name: 'Technical',
    head: 'Maroof / Muni Shankar',
    members: [
      { name: 'Maroof / Muni Shankar', program: 'MCA', year: '2nd Year', isHead: true },
      { name: 'Ramana', program: 'MCA', year: '2nd Year' },
      { name: 'Satyam Shekhar', program: 'BCA', year: '2nd Year' },
      { name: 'Piyush', program: 'BCA', year: '2nd Year' },
      { name: 'Abdul', program: 'Digital Forensic', year: '1st Year' },
      { name: 'Sandhya', program: 'MCA', year: '1st Year' },
      { name: 'Pranitha', program: 'MCA', year: '1st Year' },
    ],
  },
  {
    name: 'Design Media',
    head: 'Varun',
    members: [
      { name: 'Varun', program: 'BCA', year: '2nd Year', isHead: true },
      { name: 'Madhan', program: 'BCA', year: '2nd Year' },
      { name: 'Niharika', program: 'BCA', year: '2nd Year' },
      { name: 'Lasya', program: 'Digital Forensic', year: '1st Year' },
      { name: 'Lalitha', program: 'MCA', year: '1st Year' },
      { name: 'Sowmya', program: 'MCA', year: '1st Year' },
      { name: 'Ashritha', program: 'MCA', year: '2nd Year' },
      { name: 'Munishankar', program: 'MCA', year: '2nd Year' },
    ],
  },
  {
    name: 'Event & Treasures',
    head: 'Ramana',
    members: [
      { name: 'Ramana', program: 'MCA', year: '2nd Year', isHead: true },
      { name: 'Lokesh', program: 'Digital Forensic', year: '1st Year' },
      { name: 'Ameena', program: 'MCA', year: '1st Year' },
      { name: 'Arbeena', program: 'BCA', year: '1st Year' },
      { name: 'Archana', program: 'Digital Forensic', year: '1st Year' },
      { name: 'Prem Singh', program: 'MCA', year: '2nd Year' },
      { name: 'Dhoni', program: 'BCA', year: '2nd Year' },
      { name: 'Vishnu', program: 'BCA', year: '1st Year' },
    ],
  },
  {
    name: 'Project & Innovation',
    head: 'K. Dhoni',
    members: [
      { name: 'K. Dhoni', program: 'BCA', year: '2nd Year', isHead: true },
      { name: 'Sandhya', program: 'MCA', year: '1st Year' },
      { name: 'Pranitha', program: 'MCA', year: '1st Year' },
      { name: 'Safoora', program: 'BCA', year: '1st Year' },
      { name: 'Hasika', program: 'BCA', year: '3rd Year' },
      { name: 'Vamshika', program: 'BCA', year: '3rd Year' },
      { name: 'Vishnu', program: 'BCA', year: '1st Year' },
      { name: 'Surjana', program: 'MCA', year: '2nd Year' },
    ],
  },
  {
    name: 'Marketing',
    head: 'Akash',
    members: [
      { name: 'Akash', program: 'MCA', year: '2nd Year', isHead: true },
      { name: 'Hasika', program: 'BCA', year: '3rd Year' },
      { name: 'Vamshika', program: 'BCA', year: '3rd Year' },
      { name: 'Ashritha', program: 'MCA', year: '2nd Year' },
      { name: 'Munishankar', program: 'MCA', year: '2nd Year' },
      { name: 'Niharika', program: 'BCA', year: '2nd Year' },
      { name: 'Dhoni', program: 'BCA', year: '2nd Year' },
      { name: 'Lalitha', program: 'MCA', year: '1st Year' },
      { name: 'Sandhya', program: 'MCA', year: '1st Year' },
      { name: 'Arbeena', program: 'BCA', year: '1st Year' },
      { name: 'Sai Tharun', program: 'Digital Forensic', year: '1st Year' },
      { name: 'Bhavita', program: 'Digital Forensic', year: '1st Year' },
    ],
  },
];

// Combined export for convenience
export const team = {
  executives,
  committees,
};
