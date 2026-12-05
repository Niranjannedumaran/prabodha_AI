import type { AcademicStream } from '../../data/streamsData';

export type ConversationKind = 'dm' | 'group' | 'community' | 'room';
export type MessageStatus = 'sent' | 'delivered' | 'read';

export interface CommunityPollOption {
  text: string;
  votes: string[];
}

export interface CommunityPoll {
  question: string;
  options: CommunityPollOption[];
  multiple?: boolean;
  anonymous?: boolean;
  closed?: boolean;
}

export interface CommunityEvent {
  name: string;
  description?: string;
  startsAt: string;
  link?: string;
  going: number;
  maybe: number;
  notGoing: number;
  myRsvp?: 'going' | 'maybe' | 'notgoing';
}

export interface CommunityMessage {
  id: string;
  senderId: string;
  senderName: string;
  text: string;
  time: string;
  /** 'image' renders an attachment chip, 'doc' a document chip, 'link' a link preview */
  kind?: 'text' | 'image' | 'doc' | 'link' | 'system' | 'poll' | 'event';
  poll?: CommunityPoll;
  event?: CommunityEvent;
  isAnnouncement?: boolean;
  attachmentName?: string;
  attachmentMeta?: string;
  linkUrl?: string;
  linkTitle?: string;
  replyToId?: string;
  status?: MessageStatus;
  reactions?: { emoji: string; by: string[] }[];
  edited?: boolean;
  pinned?: boolean;
  saved?: boolean;
}

export interface CommunityMember {
  id: string;
  name: string;
  initials: string;
  role: string;
  status: 'online' | 'studying' | 'idle' | 'away';
  mutual?: string;
  isAdmin?: boolean;
}

export interface Conversation {
  id: string;
  kind: ConversationKind;
  name: string;
  initials: string;
  accent: string;
  description?: string;
  memberCount?: number;
  onlineCount?: number;
  isPrivate?: boolean;
  isPinned?: boolean;
  isMuted?: boolean;
  isArchived?: boolean;
  unread: number;
  lastMessage: string;
  lastTime: string;
  messages: CommunityMessage[];
  /** group/community: admins + members shown in info panel */
  admins?: string[];
  memberIds?: string[];
  joined?: boolean;
  /** announcement channels: only admins may post */
  isAnnouncement?: boolean;
}

export interface DiscoverableCommunity {
  id: string;
  name: string;
  initials: string;
  accent: string;
  description: string;
  members: number;
  online: number;
  stream: AcademicStream;
  subject: string;
  kind: 'group' | 'community';
  visibility: 'public' | 'private';
  category: 'exam-prep' | 'doubt' | 'mock' | 'study-circle' | 'projects' | 'resources';
}

export const CATEGORY_LABELS: Record<DiscoverableCommunity['category'], string> = {
  'exam-prep': 'Exam Prep',
  doubt: 'Doubt Solving',
  mock: 'Mock Tests',
  'study-circle': 'Study Circles',
  projects: 'Projects',
  resources: 'Resources',
};

export const STREAM_LABELS: Record<AcademicStream, string> = {
  cs: 'Company Secretary (CS)',
  ca: 'Chartered Accountancy (CA)',
  engineering: 'Engineering',
  medical: 'Medical',
};

const STREAM_SUBJECTS: Record<AcademicStream, string[]> = {
  cs: ['Corporate & Economic Laws', 'Secretarial Standards', 'Governance', 'Tax Laws', 'Capital Markets'],
  ca: ['Financial Accounting', 'Taxation', 'Audit & Assurance', 'Cost Management', 'Corporate Laws'],
  engineering: ['Algorithms', 'Database Systems', 'Operating Systems', 'Networks', 'GATE CS'],
  medical: ['Anatomy', 'Physiology', 'Pharmacology', 'Pathology', 'NEET Prep'],
};

export const subjectsForStream = (stream: AcademicStream): string[] => STREAM_SUBJECTS[stream];

export const STREAM_COMMUNITY_TEMPLATES: Record<
  AcademicStream,
  { name: string; description: string; accent: string; category: DiscoverableCommunity['category'] }[]
> = {
  cs: [
    { name: 'CS Corporate Laws Hub', description: 'Companies Act 2013, Board Practice and ICSI case-law discussions.', accent: '#8B2CF5', category: 'exam-prep' },
    { name: 'CS Doubt-Solving Circle', description: 'Post your tricky Secretarial Standards questions — peers answer daily.', accent: '#0EA5E9', category: 'doubt' },
    { name: 'CS Mock Test Guild', description: 'Weekly mock analyses, percentile comparisons and debriefs.', accent: '#10B981', category: 'mock' },
    { name: 'CS Study Circle — Evening Batch', description: '45-min focused evening revision with accountability check-ins.', accent: '#F59E0B', category: 'study-circle' },
    { name: 'CS Resource Library', description: 'Shared notes, case-reading files and board-meeting templates.', accent: '#EC4899', category: 'resources' },
    { name: 'CS Project Collaborators', description: 'Mini-projects: board minutes, compliance checklists, filings.', accent: '#6366F1', category: 'projects' },
  ],
  ca: [
    { name: 'CA Final Prep Community', description: 'FR, SMC and Tax deep-dives for CA Final aspirants.', accent: '#8B2CF5', category: 'exam-prep' },
    { name: 'CA Doubt Desk', description: 'Conceptual doubts on Accounting Standards and Ind AS.', accent: '#0EA5E9', category: 'doubt' },
    { name: 'CA Mock League', description: 'Test-series debriefs, answer-writing practice and evaluation.', accent: '#10B981', category: 'mock' },
    { name: 'CA Morning Study Circle', description: '6 AM accountability batch — declare your plan, report by noon.', accent: '#F59E0B', category: 'study-circle' },
    { name: 'CA Resource Vault', description: 'Past papers, formula sheets and revision mnemonics.', accent: '#EC4899', category: 'resources' },
    { name: 'CA Case Study Group', description: 'Audit case studies and practical problem-solving sessions.', accent: '#6366F1', category: 'projects' },
  ],
  engineering: [
    { name: 'GATE CS Warriors', description: 'Core CS subjects, PYQs and test-series strategies for GATE.', accent: '#8B2CF5', category: 'exam-prep' },
    { name: 'Eng Doubt Resolution', description: 'DSA, DBMS and OS doubts answered by seniors.', accent: '#0EA5E9', category: 'doubt' },
    { name: 'Eng Mock Arena', description: 'Full-length mocks with section-wise analytics.', accent: '#10B981', category: 'mock' },
    { name: 'Eng Weekend Study Circle', description: 'Saturday deep-work sessions with timers and reviews.', accent: '#F59E0B', category: 'study-circle' },
    { name: 'Eng Resource Pool', description: 'Handwritten notes, GATE archives and NPTEL links.', accent: '#EC4899', category: 'resources' },
    { name: 'Eng Project Guild', description: 'Open-source and capstone collaboration groups.', accent: '#6366F1', category: 'projects' },
  ],
  medical: [
    { name: 'NEET UG Prep Hub', description: 'Physics, Chemistry, Biology revision and PYQ strategies.', accent: '#8B2CF5', category: 'exam-prep' },
    { name: 'Med Doubt Clinic', description: 'Conceptual doubts — diagrams and mnemonics welcome.', accent: '#0EA5E9', category: 'doubt' },
    { name: 'Med Mock Test Network', description: 'NEET-pattern mocks and rank-prediction discussions.', accent: '#10B981', category: 'mock' },
    { name: 'Med Daily Revision Circle', description: 'Anki-style rapid revision with daily check-ins.', accent: '#F59E0B', category: 'study-circle' },
    { name: 'Med Resource Shelf', description: 'NCERT notes, high-yield topics and mnemonics.', accent: '#EC4899', category: 'resources' },
    { name: 'Med Case Discussion', description: 'Clinical scenario discussions for theory mastery.', accent: '#6366F1', category: 'projects' },
  ],
};

export function buildDiscoverableCommunities(stream: AcademicStream): DiscoverableCommunity[] {
  const subjects = subjectsForStream(stream);
  const templates = STREAM_COMMUNITY_TEMPLATES[stream];
  return templates.map((t, i) => ({
    id: `${stream}-comm-${i}`,
    name: t.name,
    initials: t.name.split(' ').map((w) => w[0]).join('').slice(0, 2).toUpperCase(),
    accent: t.accent,
    description: t.description,
    members: 48 + ((i * 37 + stream.length * 13) % 420),
    online: 6 + ((i * 11) % 60),
    stream,
    subject: subjects[i % subjects.length],
    kind: i === 0 || i === 1 ? 'community' : 'group',
    visibility: i % 4 === 3 ? 'private' : 'public',
    category: t.category,
  }));
}

export const COMMUNITY_MEMBERS: CommunityMember[] = [
  { id: 'm1', name: 'Priya Sharma', initials: 'PS', role: 'CS aspirant · Lv 4', status: 'online', mutual: 'CS Daily 15m Circle' },
  { id: 'm2', name: 'Arjun Mehta', initials: 'AM', role: 'CS aspirant · Lv 3', status: 'studying', mutual: 'Mock & Review Guild' },
  { id: 'm3', name: 'Sneha Kulkarni', initials: 'SK', role: 'Top contributor', status: 'online', mutual: 'CS Career Aspirants' },
  { id: 'm4', name: 'Rohan Patel', initials: 'RP', role: 'CS aspirant · Lv 3', status: 'idle', mutual: 'CS Daily 15m Circle' },
  { id: 'm5', name: 'Ananya Iyer', initials: 'AI', role: 'New member', status: 'away', mutual: 'Secretarial Standards group' },
  { id: 'm6', name: 'Karan Desai', initials: 'KD', role: 'CS aspirant · Lv 2', status: 'online', mutual: 'Corporate Laws Hub' },
  { id: 'm7', name: 'Meera Nair', initials: 'MN', role: 'CS aspirant · Lv 3', status: 'studying', mutual: 'Mock & Review Guild' },
  { id: 'm8', name: 'Vikram Singh', initials: 'VS', role: 'Mentor · CS', status: 'online', mutual: 'Announcements' },
  { id: 'm9', name: 'Divya Reddy', initials: 'DR', role: 'CS aspirant · Lv 5', status: 'idle', mutual: 'Study Circles' },
  { id: 'm10', name: 'Amit Joshi', initials: 'AJ', role: 'CA crossover', status: 'away', mutual: 'Tax Laws group' },
  { id: 'm11', name: 'Neha Gupta', initials: 'NG', role: 'CS aspirant · Lv 4', status: 'online', mutual: 'Resource Library' },
  { id: 'm12', name: 'Farhan Khan', initials: 'FK', role: 'New member', status: 'studying', mutual: 'Doubt-Solving Circle' },
];

const S = (id: string, senderId: string, senderName: string, text: string, time: string, extra?: Partial<CommunityMessage>): CommunityMessage =>
  ({ id, senderId, senderName, text, time, ...extra });

export function buildSeedConversations(stream: AcademicStream): Conversation[] {
  const label = STREAM_LABELS[stream];
  return [
    {
      id: 'dm-priya', kind: 'dm', name: 'Priya Sharma', initials: 'PS', accent: '#8B2CF5',
      isPinned: true, unread: 2, lastMessage: 'Board minutes file notes — can you review?', lastTime: '10:24 AM',
      messages: [
        S('d1', 'me', 'You', `Hey! Ready for today's ${label} block?`, '9:58 AM'),
        S('d2', 'm1', 'Priya Sharma', 'Almost — finishing flashcards on Corporate Laws first', '10:02 AM'),
        S('d3', 'm1', 'Priya Sharma', 'Finished the block — Corporate & Economic Laws flashcards done. Evening revision circle?', '10:20 AM'),
        S('d4', 'me', 'You', 'In! Sending the case-reading notes now', '10:22 AM'),
        S('d5', 'm1', 'Priya Sharma', 'Board minutes file notes — can you review?', '10:24 AM', { kind: 'doc', attachmentName: 'Board_Minutes_Case_Study.pdf', attachmentMeta: '1.2 MB · PDF' }),
      ],
    },
    {
      id: 'dm-arjun', kind: 'dm', name: 'Arjun Mehta', initials: 'AM', accent: '#0EA5E9',
      unread: 1, lastMessage: 'Thanks — that quorum explanation helped', lastTime: 'Yesterday',
      messages: [
        S('a1', 'm2', 'Arjun Mehta', `Stuck on Companies Act 2013: Board Quorum. Any tips?`, '6:40 PM'),
        S('a2', 'me', 'You', 'Think notice period + attendance threshold. ICSI frames it as "interested director" trap', '6:55 PM'),
        S('a3', 'm2', 'Arjun Mehta', 'Thanks — that quorum explanation helped', '7:12 PM'),
      ],
    },
    {
      id: 'grp-daily', kind: 'group', name: 'Daily 15m Accountability Circle', initials: 'DC', accent: '#10B981',
      description: 'Declare your 15-minute study goal every morning, report back by evening.',
      memberCount: 142, onlineCount: 38, isPinned: true, unread: 4, lastMessage: 'Sneha: Day 12 complete — 4/4 check-ins this week', lastTime: '11:05 AM',
      admins: ['Sneha Kulkarni', 'Vikram Singh'], memberIds: ['m1', 'm2', 'm3', 'm4', 'm6', 'm7', 'm9'],
      messages: [
        S('g1', 'm3', 'Sneha Kulkarni', 'Morning check-in! Today we focus on Secretarial Standards — post your 15-min goal 👇', '7:00 AM', { kind: 'system' }),
        S('g2', 'm1', 'Priya Sharma', 'Goal: Board Meeting Minutes practice + 20 MCQs', '7:12 AM'),
        S('g3', 'm4', 'Rohan Patel', 'Goal: revise Capital Markets chapter + flashcards', '7:30 AM'),
        S('g4', 'm9', 'Divya Reddy', 'Day 12 complete — 4/4 check-ins this week 🔥', '11:05 AM', { reactions: [{ emoji: '🔥', by: ['m1', 'm2', 'me'] }] }),
      ],
    },
    {
      id: 'grp-mock', kind: 'group', name: 'Mock Test & Peer Review Guild', initials: 'MG', accent: '#F59E0B',
      description: 'Mock analyses, answer-writing practice and rubric feedback.',
      memberCount: 89, onlineCount: 21, unread: 2, lastMessage: 'Vikram: New debrief thread for Mock 7 is live', lastTime: '9:48 AM',
      admins: ['Vikram Singh'], memberIds: ['m2', 'm3', 'm8', 'm10'],
      messages: [
        S('k1', 'm8', 'Vikram Singh', 'New debrief thread for Mock 7 is live — drop your score + weak areas', '9:30 AM'),
        S('k2', 'm2', 'Arjun Mehta', 'Scored 71%. Governance section needs work — anyone share notes?', '9:42 AM'),
        S('k3', 'm8', 'Vikram Singh', 'Use the rubric: definition → provision → application → conclusion', '9:48 AM'),
        S('k4', 'm8', 'Vikram Singh', '', '9:50 AM', {
          kind: 'poll',
          poll: {
            question: 'Best time for the weekly Mock debrief?',
            options: [
              { text: 'Saturday 6 PM', votes: ['m1', 'm2', 'm8'] },
              { text: 'Sunday 10 AM', votes: ['m3'] },
              { text: 'Weekday evenings', votes: ['m4', 'm9'] },
            ],
          },
        }),
        S('k5', 'm8', 'Vikram Singh', '', '9:52 AM', {
          kind: 'event',
          event: {
            name: 'Mock 8 — Full Length Test',
            description: `Timed mock covering all ${label} modules. Results analyzed in guild.`,
            startsAt: 'Tomorrow · 10:00 AM',
            link: 'prabodha.ai/mock/8',
            going: 34, maybe: 12, notGoing: 3,
          },
        }),
      ],
    },
    {
      id: 'comm-main', kind: 'community', name: `${label} Community`, initials: 'PC', accent: '#8B2CF5',
      description: `Study groups, live events and peer support for ${label} learners.`,
      memberCount: 1284, onlineCount: 132, isMuted: true, unread: 7, lastMessage: 'Ananya: Just switched streams — this hub is well-paced', lastTime: '8:15 AM',
      admins: ['Vikram Singh', 'Sneha Kulkarni'], memberIds: ['m1', 'm2', 'm3', 'm4', 'm5', 'm6', 'm7', 'm8', 'm9', 'm10', 'm11', 'm12'],
      messages: [
        S('c1', 'm5', 'Ananya Iyer', `Just switched my stream to ${label}. The study blocks are well-paced — anyone else finding them helpful?`, '8:02 AM'),
        S('c2', 'm3', 'Sneha Kulkarni', 'Yes! Pair each block with the flashcards — doubles retention', '8:10 AM', { kind: 'link', linkUrl: 'prabodha.ai/learn', linkTitle: 'Prabodha Learn — Study Blocks' }),
        S('c3', 'm8', 'Vikram Singh', 'Weekly live doubt session this Saturday 6 PM — bring your hardest questions', '8:15 AM', { kind: 'system' }),
      ],
    },
    {
      id: 'ann-main', kind: 'community', name: 'Announcements', initials: 'AN', accent: '#F59E0B',
      description: `Official ${label} announcements — only admins can post.`,
      memberCount: 1284, onlineCount: 96, isMuted: true, isAnnouncement: true,
      unread: 1, lastMessage: 'Vikram Singh: Saturday live doubt session confirmed', lastTime: '8:15 AM',
      admins: ['Vikram Singh', 'Sneha Kulkarni'], memberIds: ['m1', 'm2', 'm3', 'm4', 'm5', 'm6', 'm7', 'm8', 'm9', 'm10', 'm11', 'm12'],
      messages: [
        S('n1', 'm8', 'Vikram Singh', `Welcome to the ${label} announcements channel. Important updates, events and policy notices appear here.`, 'Mon', { isAnnouncement: true, kind: 'system' }),
        S('n2', 'm3', 'Sneha Kulkarni', `📌 New study block "${label} — Secretarial Standards & Governance" is now live in Learn. Complete it before Saturday's session.`, 'Tue', { isAnnouncement: true, kind: 'link', linkUrl: 'prabodha.ai/learn', linkTitle: 'Prabodha Learn — Study Blocks' }),
        S('n3', 'm8', 'Vikram Singh', 'Saturday live doubt session confirmed — 6 PM IST. Bring your hardest questions; top-voted ones get answered first.', '8:15 AM', { isAnnouncement: true }),
      ],
    },
    {
      id: 'grp-career', kind: 'group', name: `${label} Career Aspirants`, initials: 'CA', accent: '#EC4899',
      description: 'Career track — articleship, job roles, interview prep.',
      memberCount: 215, onlineCount: 44, unread: 1, lastMessage: 'Neha: Interview thread for ICSI roles is pinned', lastTime: 'Yesterday',
      admins: ['Vikram Singh'], memberIds: ['m3', 'm9', 'm11'],
      messages: [
        S('r1', 'm11', 'Neha Gupta', 'Interview thread for ICSI roles is pinned above — add your questions', '5:20 PM'),
        S('r2', 'm9', 'Divya Reddy', 'Does anyone have the Company Secretary interview pattern from last cycle?', '5:44 PM'),
      ],
    },
  ];
}

export const INCOMING_POOL: { senderId: string; senderName: string; texts: string[] }[] = [
  { senderId: 'm1', senderName: 'Priya Sharma', texts: ['Quick doubt — does Board Quorum apply to committee meetings too?', 'Finished the evening flashcards ✅', 'Can someone share the Capital Markets notes?'] },
  { senderId: 'm2', senderName: 'Arjun Mehta', texts: ['Mock 8 drops tomorrow — ready?', 'That answer-writing tip worked, scored +9%'] },
  { senderId: 'm3', senderName: 'Sneha Kulkarni', texts: ['New case study posted in resources 📌', 'Reminder: Saturday live doubt session at 6 PM'] },
  { senderId: 'm8', senderName: 'Vikram Singh', texts: ['Great progress everyone — keep the streaks alive', 'Office hours tomorrow 5–6 PM, drop in'] },
  { senderId: 'm9', senderName: 'Divya Reddy', texts: ['Study circle notes are up — check the pinned message', 'Anyone up for a late-night revision round?'] },
];
