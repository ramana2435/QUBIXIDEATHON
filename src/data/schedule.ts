export type ScheduleItemType = 'registration' | 'ceremony' | 'movement' | 'submission' | 'presentation' | 'break' | 'workshop' | 'evaluation' | 'announcement' | 'concert' | 'results';

export interface ScheduleItem {
  id: string;
  day: 1 | 2;
  time: string;
  title: string;
  venue: string;
  description: string;
  type: ScheduleItemType;
}

export const schedule: ScheduleItem[] = [
  // Day 1 — Friday, 22 Jan 2027
  {
    id: 'day1-registration',
    day: 1,
    time: '09:00–09:30 AM',
    title: 'Registration & Check-In',
    venue: 'Auditorium Entrance',
    description: 'Verify teams from GNIT, GNITC, and GNU; distribute badges/kits',
    type: 'registration',
  },
  {
    id: 'day1-inauguration',
    day: 1,
    time: '09:30–10:30 AM',
    title: 'Inauguration',
    venue: 'Auditorium',
    description: 'Opening ceremony, welcome address, event & theme briefing',
    type: 'ceremony',
  },
  {
    id: 'day1-movement',
    day: 1,
    time: '10:30–11:00 AM',
    title: 'Venue Movement & Setup',
    venue: 'Auditorium → 4 Dept. Labs',
    description: 'Participants move to assigned department labs by theme',
    type: 'movement',
  },
  {
    id: 'day1-submission',
    day: 1,
    time: '11:00–11:30 AM',
    title: 'Idea Submission & Template Briefing',
    venue: '4 Dept. Labs',
    description: 'Teams finalize and submit ideas using the official template',
    type: 'submission',
  },
  {
    id: 'day1-drafting',
    day: 1,
    time: '11:30–12:30 PM',
    title: 'Presentation Drafting',
    venue: '4 Dept. Labs',
    description: 'Teams prepare initial idea decks across all 4 themes',
    type: 'presentation',
  },
  {
    id: 'day1-lunch',
    day: 1,
    time: '12:30–01:30 PM',
    title: 'Lunch Break',
    venue: 'Designated Area',
    description: 'Lunch for participants, faculty, and resource persons',
    type: 'break',
  },
  {
    id: 'day1-workshop',
    day: 1,
    time: '01:30–03:30 PM',
    title: 'Technical Workshop',
    venue: 'Auditorium / Labs',
    description: 'Hands-on technical session led by Resource Person',
    type: 'workshop',
  },
  {
    id: 'day1-evaluation',
    day: 1,
    time: '03:30–05:45 PM',
    title: 'PPT Presentation & Round 2 Evaluation',
    venue: '4 Dept. Labs',
    description: 'Continuation, refinement, and Round 2 evaluation',
    type: 'evaluation',
  },
  {
    id: 'day1-wrapup',
    day: 1,
    time: '05:45–06:00 PM',
    title: 'Wrap-Up & Announcements',
    venue: 'Auditorium / Labs',
    description: 'Day 1 summary, Day 2 reporting instructions, and dismissal',
    type: 'announcement',
  },

  // Day 2 — Saturday, 23 Jan 2027
  {
    id: 'day2-intro',
    day: 2,
    time: '10:00–11:00 AM',
    title: 'Morning Intro Session',
    venue: 'Auditorium',
    description: 'Recap of Day 1, Day 2 rules, judging criteria & turn order',
    type: 'ceremony',
  },
  {
    id: 'day2-panel-evaluation',
    day: 2,
    time: '11:00 AM–01:00 PM',
    title: 'Panel Evaluation (20 Finalist Teams)',
    venue: 'Auditorium',
    description: 'Final presentations by 20 shortlisted teams before the Panel Team (~5–6 mins/team)',
    type: 'evaluation',
  },
  {
    id: 'day2-lunch',
    day: 2,
    time: '01:00–02:00 PM',
    title: 'Lunch Break',
    venue: 'Designated Area',
    description: 'Lunch break while panel finalizes scores',
    type: 'break',
  },
  {
    id: 'day2-concert',
    day: 2,
    time: '02:00–03:00 PM',
    title: 'Band Performance (Concert)',
    venue: 'Auditorium',
    description: 'Cultural engagement session while results are tabulated',
    type: 'concert',
  },
  {
    id: 'day2-results',
    day: 2,
    time: '03:00–04:00 PM',
    title: 'Results & Vote of Thanks',
    venue: 'Auditorium',
    description: 'Winner announcement, prizes/certificates, and closing remarks',
    type: 'results',
  },
];
