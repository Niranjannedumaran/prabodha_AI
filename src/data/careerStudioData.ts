import { AppScreen } from '../context/WorkspaceContext';

export interface KnowledgeArticle {
  id: string;
  title: string;
  category: 'Architecture' | 'Performance' | 'TypeScript' | 'System Design' | 'Career';
  readMinutes: number;
  progress: number; // 0-100
  relatedSkill: string;
  author: string;
  published: string;
  excerpt: string;
  aiSummary: string[];
  body: string[];
}

export interface KnowledgeVideo {
  id: string;
  title: string;
  duration: string;
  watchedPercent: number;
  relatedSkill: string;
  instructor: string;
  takeaways: string[];
}

export interface KnowledgeGuide {
  id: string;
  title: string;
  relatedSkill: string;
  stepsCount: number;
  summary: string;
  checklist: string[];
}

export interface JobOpportunity {
  id: string;
  title: string;
  company: string;
  location: string;
  workType: 'Remote' | 'Hybrid' | 'On-site';
  level: 'Internship' | 'Entry-Level' | 'Mid-Senior';
  compensation: string;
  posted: string;
  requiredSkills: string[];
  roleAlignment: string;
  applyUrl: string;
  highlights: string[];
}

export type ApplicationStage =
  | 'applied'
  | 'assessment'
  | 'interview'
  | 'offer'
  | 'rejected';

export interface JobApplication {
  id: string;
  jobId?: string;
  roleTitle: string;
  company: string;
  stage: ApplicationStage;
  appliedDate: string;
  deadline?: string;
  interviewDate?: string;
  followUpReminder?: string;
  recruiterNotes: string;
  linkedScreen?: AppScreen;
}

export interface InterviewQuestion {
  id: string;
  roleTrack: string;
  type: 'Role-Specific' | 'Coding' | 'Communication';
  difficulty: 'Foundational' | 'Intermediate' | 'Senior';
  question: string;
  relatedSkill: string;
  rubric: string[];
  sampleOutline: string;
}

export const KNOWLEDGE_ARTICLES: KnowledgeArticle[] = [
  {
    id: 'art-1',
    title: 'Designing Predictable State Boundaries in Large React Apps',
    category: 'Architecture',
    readMinutes: 7,
    progress: 65,
    relatedSkill: 'React Component Architecture',
    author: 'Prabodha Editorial · Systems',
    published: 'Updated Nov 2026',
    excerpt:
      'A practical decision framework for choosing between URL state, workspace context, and local ephemeral state without prop-drilling.',
    aiSummary: [
      'Keep hover, draft inputs, and dropdown visibility local to the leaf component.',
      'Persist view-defining filters in URL/hash state so refreshes preserve context.',
      'Only lift state to Context when multiple distant panels react to shared mutations.',
    ],
    body: [
      'Most frontend complexity comes not from missing libraries, but from state living at the wrong boundary. When ephemeral UI flags live in global stores, every keystroke triggers cascading re-renders.',
      'Apply the Three-Question Boundary Rule before creating any shared state: (1) Should sharing the URL recreate this exact view? (2) Do distant sibling panels mutate and observe it simultaneously? (3) Is it strictly transient interaction state?',
      'By keeping component contracts explicit with slot composition rather than boolean prop matrices, teams reduce refactor risk and keep verification tests simple.',
    ],
  },
  {
    id: 'art-2',
    title: 'Core Web Vitals Under 100ms: Diagnosing INP & Main-Thread Bottlenecks',
    category: 'Performance',
    readMinutes: 9,
    progress: 20,
    relatedSkill: 'Web Performance & Core Vitals',
    author: 'Prabodha Editorial · Performance',
    published: 'Updated Nov 2026',
    excerpt:
      'How to isolate long animation frames, defer non-critical hydration, and keep Interaction to Next Paint consistently below 100ms.',
    aiSummary: [
      'Break up synchronous >50ms tasks using code-splitting and deferred state transitions.',
      'Avoid layout thrashing by batching DOM reads before writes and animating GPU transforms.',
      'Measure real-user P75 INP rather than relying solely on synthetic lab scores.',
    ],
    body: [
      'Interaction to Next Paint (INP) measures the latency from user input to the next visual frame across the entire session lifecycle—not just initial page load.',
      'Code-splitting heavy dashboard modules with React.lazy ensures the initial bundle stays lean while secondary screens load on demand with skeleton feedback.',
      'When profiling slow tabs, check whether expensive table sorting or SVG recalculations run on every input event instead of being memoized.',
    ],
  },
  {
    id: 'art-3',
    title: 'Discriminated Unions & Exhaustive Contracts in TypeScript',
    category: 'TypeScript',
    readMinutes: 6,
    progress: 100,
    relatedSkill: 'TypeScript Type Systems',
    author: 'Prabodha Editorial · Languages',
    published: 'Oct 2026',
    excerpt:
      'Replace optional boolean bags with tagged union states so invalid UI combinations become impossible at compile time.',
    aiSummary: [
      'Model async states as { status: "loading" } | { status: "error" } | { status: "ready" }.',
      'Use `never` exhaustiveness checks in reducers and switches to catch unhandled variants.',
      'Colocate strict runtime guards at API/storage boundaries while keeping internal types clean.',
    ],
    body: [
      'Boolean flags like `isLoading`, `isError`, and `hasData` multiply exponentially into impossible states. Discriminated unions guarantee that error messages only exist when status equals "error".',
      'Pairing union types with an `assertNever` helper turns missing switch cases into immediate compiler feedback during feature iteration.',
    ],
  },
  {
    id: 'art-4',
    title: 'Writing Architecture Decision Records (ADRs) Reviewers Actually Read',
    category: 'System Design',
    readMinutes: 5,
    progress: 0,
    relatedSkill: 'Technical RFC & Architecture Writing',
    author: 'Prabodha Editorial · Leadership',
    published: 'Nov 2026',
    excerpt:
      'Structure trade-offs, rejected alternatives, and rollout risks into a crisp one-page engineering brief.',
    aiSummary: [
      'Lead with the decision context and measurable constraints before proposing solutions.',
      'Document at least two rejected alternatives with explicit reasons why they failed.',
      'Define rollback triggers and observability checks up front.',
    ],
    body: [
      'Strong senior engineers communicate decisions by framing constraints first. Reviewers should understand the cost of inaction within 30 seconds of opening your ADR.',
      'Always capture what you did NOT choose—future maintainers gain far more clarity from rejected options than from the winning diagram alone.',
    ],
  },
];

export const KNOWLEDGE_VIDEOS: KnowledgeVideo[] = [
  {
    id: 'vid-1',
    title: 'Compound Component APIs Live Refactor (14m Walkthrough)',
    duration: '14:20',
    watchedPercent: 75,
    relatedSkill: 'React Component Architecture',
    instructor: 'Prabodha Studio',
    takeaways: [
      'Convert prop-heavy modals into composable Trigger, Content, and Footer slots.',
      'Preserve accessible keyboard focus trapping inside portal layers.',
    ],
  },
  {
    id: 'vid-2',
    title: 'Flamegraph Deep Dive: Fixing Real-World INP Spikes',
    duration: '18:05',
    watchedPercent: 15,
    relatedSkill: 'Web Performance & Core Vitals',
    instructor: 'Prabodha Performance Lab',
    takeaways: [
      'Identify forced synchronous layouts in Chrome DevTools Performance trace.',
      'Use CSS transform + opacity instead of top/left animations.',
    ],
  },
  {
    id: 'vid-3',
    title: 'Communicating System Trade-Offs in Senior Interviews',
    duration: '11:40',
    watchedPercent: 0,
    relatedSkill: 'Technical RFC & Architecture Writing',
    instructor: 'Career Readiness Lab',
    takeaways: [
      'Structure answers around constraints -> options -> chosen trade-off -> mitigation.',
      'Anchor claims in concrete project evidence rather than generic buzzwords.',
    ],
  },
];

export const KNOWLEDGE_GUIDES: KnowledgeGuide[] = [
  {
    id: 'guide-1',
    title: 'Production React Architecture Checklist',
    relatedSkill: 'React Component Architecture',
    stepsCount: 5,
    summary: 'Verify state boundaries, accessibility primitives, and error fallbacks before shipping.',
    checklist: [
      'Every async panel handles loading skeleton, empty state, and ErrorBoundary fallback.',
      'Filter & navigation state stays synchronized with URL/hash when shareable.',
      'Keyboard Tab, Escape, and ARIA labels verified on all modals and drawers.',
      'No duplicate business logic across sibling screens.',
      'Bundle chunks split by route with React.lazy + Suspense.',
    ],
  },
  {
    id: 'guide-2',
    title: 'Core Web Vitals Baseline Audit Guide',
    relatedSkill: 'Web Performance & Core Vitals',
    stepsCount: 4,
    summary: 'Step-by-step protocol to benchmark LCP, CLS, and INP on mobile & desktop.',
    checklist: [
      'Throttle CPU 4x in DevTools and record a filter/sort interaction trace.',
      'Check main-thread chunks > 50ms and extract heavy computations.',
      'Verify explicit width/height or aspect ratios on media to hold CLS < 0.05.',
      'Document before/after P75 numbers as Evidence in your Portfolio.',
    ],
  },
];

export const JOB_OPPORTUNITIES: JobOpportunity[] = [
  {
    id: 'job-1',
    title: 'Senior Frontend Systems Engineer',
    company: 'Linearity Labs',
    location: 'Bengaluru / Remote',
    workType: 'Hybrid',
    level: 'Mid-Senior',
    compensation: '₹32L – ₹44L · Equity',
    posted: '2d ago',
    requiredSkills: [
      'React Component Architecture',
      'TypeScript Type Systems',
      'Design Token & Accessibility Engineering',
      'Web Performance & Core Vitals',
    ],
    roleAlignment: 'role-fe-systems',
    applyUrl: '#apply-linearity',
    highlights: [
      'Own composable UI primitive architecture across 12 product surfaces',
      'Drive Core Web Vitals (<100ms INP) and design token governance',
    ],
  },
  {
    id: 'job-2',
    title: 'Frontend Engineering Intern (Design Systems & AI UI)',
    company: 'Veridian Cloud',
    location: 'Remote · India / Global',
    workType: 'Remote',
    level: 'Internship',
    compensation: '₹45,000 / mo · PPO Track',
    posted: '1d ago',
    requiredSkills: [
      'React Component Architecture',
      'TypeScript Type Systems',
      'Design Token & Accessibility Engineering',
    ],
    roleAlignment: 'role-fe-systems',
    applyUrl: '#apply-veridian-intern',
    highlights: [
      'Pair with staff UI engineers on interactive AI copilot surfaces',
      'Ship accessible React + Tailwind primitives with automated visual tests',
    ],
  },
  {
    id: 'job-3',
    title: 'Associate Frontend & Performance Engineer',
    company: 'PulseGrid Telemetry',
    location: 'Hyderabad / Hybrid',
    workType: 'Hybrid',
    level: 'Entry-Level',
    compensation: '₹14L – ₹18L',
    posted: '3d ago',
    requiredSkills: [
      'React Component Architecture',
      'TypeScript Type Systems',
      'Web Performance & Core Vitals',
      'Systems Root-Cause Analysis',
    ],
    roleAlignment: 'role-fe-systems',
    applyUrl: '#apply-pulsegrid',
    highlights: [
      'Build real-time SVG telemetry dashboards and worker-backed charts',
      'Strong mentorship path toward Senior Systems Engineer',
    ],
  },
  {
    id: 'job-4',
    title: 'Product Engineering Intern — Growth & Analytics',
    company: 'Kinetix AI',
    location: 'Remote',
    workType: 'Remote',
    level: 'Internship',
    compensation: '₹40,000 / mo',
    posted: '5d ago',
    requiredSkills: [
      'React Component Architecture',
      'Technical RFC & Architecture Writing',
      'TypeScript Type Systems',
    ],
    roleAlignment: 'role-design-eng',
    applyUrl: '#apply-kinetix',
    highlights: [
      'Design interactive data visualizations and user onboarding flows',
      'Present weekly architecture demos directly to founders',
    ],
  },
];

export const INITIAL_APPLICATIONS: JobApplication[] = [
  {
    id: 'app-1',
    jobId: 'job-1',
    roleTitle: 'Senior Frontend Systems Engineer',
    company: 'Linearity Labs',
    stage: 'interview',
    appliedDate: 'Nov 24',
    interviewDate: 'Dec 04 · 3:00 PM',
    followUpReminder: 'Review Web Performance ADR before panel',
    recruiterNotes: 'Recruiter liked the Multi-Theme Semantic Token Architecture evidence.',
    linkedScreen: 'portfolio',
  },
  {
    id: 'app-2',
    jobId: 'job-3',
    roleTitle: 'Associate Frontend & Performance Engineer',
    company: 'PulseGrid Telemetry',
    stage: 'assessment',
    appliedDate: 'Nov 28',
    deadline: 'Dec 03',
    followUpReminder: 'Complete 45-min React rendering diagnostic',
    recruiterNotes: 'Take-home focuses on optimizing a 1,000-row virtualized grid.',
    linkedScreen: 'practice',
  },
  {
    id: 'app-3',
    jobId: 'job-2',
    roleTitle: 'Frontend Engineering Intern (Design Systems & AI UI)',
    company: 'Veridian Cloud',
    stage: 'applied',
    appliedDate: 'Nov 30',
    followUpReminder: 'Send portfolio link with Dialog focus-trap sample on Dec 06',
    recruiterNotes: 'Application submitted with tailored Design Systems resume v2.',
    linkedScreen: 'projects',
  },
];

export const INTERVIEW_QUESTIONS: InterviewQuestion[] = [
  {
    id: 'iq-1',
    roleTrack: 'Senior Frontend Systems Engineer',
    type: 'Role-Specific',
    difficulty: 'Senior',
    question:
      'How do you design a Dialog or Modal primitive that supports arbitrary layouts without prop explosion, while guaranteeing keyboard focus trapping?',
    relatedSkill: 'React Component Architecture',
    rubric: [
      'Proposes compound slot composition (Root, Trigger, Content, Footer) over boolean prop flags.',
      'Explains focus restoration on close, Escape handling, and aria-modal semantics.',
      'Addresses portal rendering and scroll-lock edge cases cleanly.',
    ],
    sampleOutline:
      'Use Context inside Dialog.Root to coordinate open state and trigger ref. Wrap Content in a Portal with a focus-trap effect that captures Tab/Shift+Tab and restores focus to Trigger on unmount.',
  },
  {
    id: 'iq-2',
    roleTrack: 'Senior Frontend Systems Engineer',
    type: 'Coding',
    difficulty: 'Intermediate',
    question:
      'Write or walk through a strategy to diagnose and reduce an Interaction to Next Paint (INP) spike from 340ms down to under 100ms on a filterable table.',
    relatedSkill: 'Web Performance & Core Vitals',
    rubric: [
      'Identifies main-thread blocking via Performance flamegraph (scripting vs rendering/paint).',
      'Separates urgent input updates from expensive filtering/sorting (memoization or startTransition).',
      'Avoids layout thrashing and excessive DOM nodes (virtualization / chunking).',
    ],
    sampleOutline:
      'Measure long animation frames first, keep input controlled immediately, wrap non-urgent row re-renders in useTransition/useDeferredValue, and virtualize off-screen rows.',
  },
  {
    id: 'iq-3',
    roleTrack: 'All Engineering Roles',
    type: 'Communication',
    difficulty: 'Foundational',
    question:
      'Tell me about a technical architecture trade-off you documented or defended recently where two teams disagreed on scope.',
    relatedSkill: 'Technical RFC & Architecture Writing',
    rubric: [
      'Frames objective constraints (latency, accessibility, timeline) before personal preference.',
      'Explains the rejected option fairly and why it fell short.',
      'Quantifies the outcome or verification criteria agreed upon.',
    ],
    sampleOutline:
      'Start with the shared constraint, compare Option A vs Option B objectively using an ADR, and close with the measurable post-launch signal.',
  },
];

export interface ScoreboardEntry {
  id: string;
  name: string;
  roleTrack: string;
  cohortOrRegion: string;
  xp: number;
  streakDays: number;
  verifiedSkills: number;
}

export const LOCAL_SCOREBOARD_PEERS: ScoreboardEntry[] = [
  {
    id: 'loc-1',
    name: 'Ananya Sharma',
    roleTrack: 'Frontend Systems Lead',
    cohortOrRegion: 'Engineering Org · Q4',
    xp: 1620,
    streakDays: 14,
    verifiedSkills: 6,
  },
  {
    id: 'loc-2',
    name: 'Rohan Deshmukh',
    roleTrack: 'Full-Stack Platform',
    cohortOrRegion: 'Engineering Org · Q4',
    xp: 1430,
    streakDays: 9,
    verifiedSkills: 5,
  },
  {
    id: 'loc-3',
    name: 'Meera Nair',
    roleTrack: 'Design Systems Eng.',
    cohortOrRegion: 'Engineering Org · Q4',
    xp: 1295,
    streakDays: 8,
    verifiedSkills: 5,
  },
  {
    id: 'loc-4',
    name: 'Kabir Verma',
    roleTrack: 'Web Performance Eng.',
    cohortOrRegion: 'Engineering Org · Q4',
    xp: 1120,
    streakDays: 5,
    verifiedSkills: 4,
  },
  {
    id: 'loc-5',
    name: 'Ishita Patel',
    roleTrack: 'Frontend Developer',
    cohortOrRegion: 'Engineering Org · Q4',
    xp: 940,
    streakDays: 4,
    verifiedSkills: 3,
  },
  {
    id: 'loc-6',
    name: 'Devansh Kulkarni',
    roleTrack: 'Junior React Engineer',
    cohortOrRegion: 'Engineering Org · Q4',
    xp: 785,
    streakDays: 3,
    verifiedSkills: 2,
  },
];

export const GLOBAL_SCOREBOARD_LEADERS: ScoreboardEntry[] = [
  {
    id: 'glb-1',
    name: 'Kenji Takahashi',
    roleTrack: 'Principal UI Architect',
    cohortOrRegion: 'Tokyo, JP',
    xp: 3420,
    streakDays: 29,
    verifiedSkills: 9,
  },
  {
    id: 'glb-2',
    name: 'Elena Rostova',
    roleTrack: 'Distributed Web Systems',
    cohortOrRegion: 'Berlin, DE',
    xp: 2890,
    streakDays: 21,
    verifiedSkills: 8,
  },
  {
    id: 'glb-3',
    name: 'Priya Menon',
    roleTrack: 'Staff Frontend Eng.',
    cohortOrRegion: 'Bengaluru, IN',
    xp: 2340,
    streakDays: 18,
    verifiedSkills: 7,
  },
  {
    id: 'glb-4',
    name: 'Marcus Vance',
    roleTrack: 'Accessibility & Design Sys.',
    cohortOrRegion: 'Toronto, CA',
    xp: 1780,
    streakDays: 12,
    verifiedSkills: 6,
  },
  {
    id: 'glb-5',
    name: 'Sofia Lindqvist',
    roleTrack: 'TypeScript Runtime Eng.',
    cohortOrRegion: 'Stockholm, SE',
    xp: 1410,
    streakDays: 10,
    verifiedSkills: 5,
  },
  {
    id: 'glb-6',
    name: 'Arjun Mehta',
    roleTrack: 'Senior Product Engineer',
    cohortOrRegion: 'Mumbai, IN',
    xp: 1090,
    streakDays: 6,
    verifiedSkills: 4,
  },
];
