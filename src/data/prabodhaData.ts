// ============================================================================
// PRABODHA AI V2 — INTERCONNECTED LOCAL MOCK DATA
// Strictly frontend local data. No backend, no APIs, no guaranteed outcomes.
// ============================================================================

export type SkillCategory =
  | 'Technical'
  | 'Professional'
  | 'Communication'
  | 'Problem solving'
  | 'Domain-specific'
  | 'Creative';

export type SkillVerificationState =
  | 'User declared'
  | 'AI inferred'
  | 'Assessment supported'
  | 'Evidence supported'
  | 'Independently verified';

export interface SkillItem {
  id: string;
  name: string;
  category: SkillCategory;
  description: string;
  currentLevel: number; // 0-100
  targetLevel: number; // 0-100
  confidence: number; // 0-100
  state: SkillVerificationState;
  trend: string;
  lastAssessed: string;
  missingSubskills: string[];
  dependencies: string[];
  whyItMatters: string;
  recommendedAction: string;
  relatedLearningIds: string[];
  relatedProjectIds: string[];
  evidenceIds: string[];
  assessmentHistory: { date: string; score: number; label: string }[];
}

export type CareerDomain = 'CS & Governance' | 'CA & Finance' | 'Medical' | 'Govt & Exams';

export interface CareerRole {
  id: string;
  title: string;
  domain: CareerDomain;
  category: string;
  interestArea: string;
  summary: string;
  responsibilities: string[];
  requiredCapabilities: string[];
  technicalSkills: { name: string; target: number }[];
  professionalSkills: { name: string; target: number }[];
  practicalExperience: string[];
  exampleProjects: string[];
  roadmapFocus: string[];
  relatedRoles: string[];
}

export interface LearningLesson {
  id: string;
  title: string;
  duration: string;
  completed: boolean;
  objectives: string[];
  explanation: string[];
  codeSnippet?: { language: string; code: string; caption: string };
  takeaways: string[];
  knowledgeCheck: {
    question: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  };
}

export interface LearningPath {
  id: string;
  title: string;
  skillId: string;
  objective: string;
  level: string;
  progress: number;
  modules: {
    id: string;
    title: string;
    lessons: LearningLesson[];
  }[];
}

export interface DocumentMock {
  id: string;
  title: string;
  fileType: string;
  pages: number;
  overview: string;
  keyConcepts: string[];
  relatedSkills: string[];
  suggestedQuestions: string[];
  sampleAnswer: string;
}

export type PracticeType = 'multiple-choice' | 'short-answer' | 'coding' | 'scenario' | 'reflection';

export interface PracticeExercise {
  id: string;
  title: string;
  skillId: string;
  skillName: string;
  type: PracticeType;
  difficulty: 'Foundational' | 'Intermediate' | 'Advanced';
  estimatedMinutes: number;
  prompt: string;
  options?: string[];
  correctIndex?: number;
  starterCode?: string;
  rubricHints: string[];
  explanation: string;
}

export interface AssessmentItem {
  id: string;
  title: string;
  skillCoverage: string[];
  questionCount: number;
  illustrativeDuration: string;
  status: 'recommended' | 'available' | 'completed';
  lastScore?: number;
  lastDate?: string;
  objective: string;
  rules: string[];
  questions: {
    id: string;
    skill: string;
    topic: string;
    question: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  }[];
}

export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  difficulty: 'Intermediate' | 'Advanced';
  estimatedEffort: string;
  requiredSkills: string[];
  problemStatement: string;
  learningObjectives: string[];
  deliverables: string[];
  evaluationCriteria: string[];
  status: 'not-started' | 'in-progress' | 'completed';
  milestones: {
    id: string;
    title: string;
    tasks: { id: string; label: string; done: boolean }[];
  }[];
  notes: string;
}

export type EvidenceType =
  | 'Project'
  | 'Certificate'
  | 'Assessment'
  | 'Work sample'
  | 'Experience'
  | 'Achievement';

export type EvidenceState =
  | 'Self-submitted'
  | 'Assessment-supported'
  | 'Evidence-supported'
  | 'Verified';

export interface EvidenceItem {
  id: string;
  title: string;
  type: EvidenceType;
  date: string;
  relatedSkill: string;
  description: string;
  source: string;
  verificationStatus: EvidenceState;
  isPublic: boolean;
}

export interface RoadmapMilestone {
  id: string;
  title: string;
  phase: string;
  objective: string;
  status: 'completed' | 'current' | 'upcoming';
  estimatedEffort: string;
  dependencies: string[];
  requiredSkills: string[];
  evidenceRequirement: string;
  completionCriteria: string;
  tasks: {
    id: string;
    title: string;
    kind: 'Learn' | 'Practice' | 'Project' | 'Assessment';
    done: boolean;
  }[];
}

export type GraphCategory =
  | 'IDENTITY'
  | 'KNOWLEDGE'
  | 'SKILLS'
  | 'EXPERIENCE'
  | 'ASSESSMENT'
  | 'EVIDENCE'
  | 'CAREER'
  | 'OUTCOMES';

export interface GraphNode {
  id: string;
  label: string;
  category: GraphCategory;
  x: number;
  y: number;
  subtitle: string;
  status: string;
  details: string;
  linkedId?: string;
}

export interface GraphEdge {
  from: string;
  to: string;
  strength: 'strong' | 'moderate' | 'gap';
  label?: string;
}

export type MentorMode = 'Learn' | 'Practice' | 'Evaluate' | 'Plan' | 'Reflect';

export interface MentorMessage {
  id: string;
  sender: 'user' | 'mentor';
  mode?: MentorMode;
  text: string;
  timestamp: string;
}

export interface MentorConversation {
  id: string;
  title: string;
  updatedAt: string;
  relatedSkill: string;
  messages: MentorMessage[];
}

export interface UserProfile {
  name: string;
  roleTitle: string;
  intro: string;
  education: string;
  experience: string;
  interests: string[];
  targetCareerId: string;
  targetDate: string;
  location?: string;
  email?: string;
  linkedinUrl?: string;
  githubUrl?: string;
  portfolioUrl?: string;
}

export const INITIAL_PROFILE: UserProfile = {
  name: 'Alex Rivera',
  roleTitle: 'Company Secretary Aspirant (ICSI)',
  intro:
    'Preparing for ICSI CS Professional with corporate laws, secretarial standards and board governance mastery.',
  education: 'B.Com — State University',
  experience: 'Corporate secretarial studies & ICSI module preparation',
  interests: ['Corporate Laws', 'Secretarial Standards', 'Compliance', 'Corporate Governance'],
  targetCareerId: 'company-secretary-icsi',
  targetDate: 'Q3 2027 (Illustrative)',
  location: 'Bengaluru, India',
  email: 'alex@prabodha.ai',
  linkedinUrl: 'https://linkedin.com/in/alex-rivera',
  githubUrl: 'https://github.com/alex-rivera',
  portfolioUrl: 'https://prabodha.ai/portfolio/alex',
};

export const INITIAL_SKILLS: SkillItem[] = [
  {
    id: 'react-arch',
    name: 'React Component Architecture',
    category: 'Technical',
    description: 'Designing composable, accessible, predictable component trees and state boundaries at scale.',
    currentLevel: 72,
    targetLevel: 90,
    confidence: 84,
    state: 'Assessment supported',
    trend: '+8% this month',
    lastAssessed: 'Nov 18, 2026',
    missingSubskills: ['Compound component APIs', 'Render-prop & slot inversion', 'Concurrent transition scheduling'],
    dependencies: ['TypeScript Type Systems', 'State Machine Design'],
    whyItMatters: 'Core capability for leading frontend architecture without brittle prop-drilling or re-render cascades.',
    recommendedAction: 'Complete Lesson 2 in Component Architecture & run the Slot Composition practice lab.',
    relatedLearningIds: ['path-react-arch'],
    relatedProjectIds: ['proj-design-tokens'],
    evidenceIds: ['ev-1', 'ev-3'],
    assessmentHistory: [
      { date: 'Sep 2026', score: 58, label: 'Initial Baseline' },
      { date: 'Oct 2026', score: 66, label: 'Mid-cycle Check' },
      { date: 'Nov 2026', score: 72, label: 'Architecture Diagnostic' },
    ],
  },
  {
    id: 'ts-systems',
    name: 'TypeScript Type Systems',
    category: 'Technical',
    description: 'Modeling domain invariants with discriminated unions, generics, and strict compile-time contracts.',
    currentLevel: 81,
    targetLevel: 88,
    confidence: 89,
    state: 'Evidence supported',
    trend: '+4% this month',
    lastAssessed: 'Nov 10, 2026',
    missingSubskills: ['Variadic tuple inference', 'Brand types for domain IDs'],
    dependencies: ['JavaScript Runtime Semantics'],
    whyItMatters: 'Prevents entire classes of integration bugs before code reaches review.',
    recommendedAction: 'Apply branded types in the Telemetry Workbench project.',
    relatedLearningIds: ['path-ts-contracts'],
    relatedProjectIds: ['proj-telemetry'],
    evidenceIds: ['ev-2'],
    assessmentHistory: [
      { date: 'Sep 2026', score: 72, label: 'Baseline' },
      { date: 'Nov 2026', score: 81, label: 'Type Safety Review' },
    ],
  },
  {
    id: 'web-perf',
    name: 'Web Performance & Core Vitals',
    category: 'Technical',
    description: 'Diagnosing layout shifts, hydration bottlenecks, bundle bloat, and main-thread scheduling.',
    currentLevel: 54,
    targetLevel: 85,
    confidence: 65,
    state: 'AI inferred',
    trend: '+2% this month',
    lastAssessed: 'Oct 22, 2026',
    missingSubskills: ['INP profiling', 'Code-splitting boundaries', 'Virtualization for dense graphs'],
    dependencies: ['React Component Architecture'],
    whyItMatters: 'Critical differentiator between mid-level UI implementation and senior systems ownership.',
    recommendedAction: 'Take the Web Performance Diagnostic to validate current baseline.',
    relatedLearningIds: ['path-perf'],
    relatedProjectIds: ['proj-telemetry'],
    evidenceIds: [],
    assessmentHistory: [{ date: 'Oct 2026', score: 54, label: 'Self-check' }],
  },
  {
    id: 'system-design-comm',
    name: 'Technical RFC & Architecture Writing',
    category: 'Communication',
    description: 'Structuring trade-off analyses, architectural decision records, and cross-team alignment briefs.',
    currentLevel: 68,
    targetLevel: 85,
    confidence: 76,
    state: 'Evidence supported',
    trend: '+6% this month',
    lastAssessed: 'Nov 14, 2026',
    missingSubskills: ['Quantifying migration risk', 'Concise executive summaries'],
    dependencies: ['React Component Architecture'],
    whyItMatters: 'Senior engineers multiply team clarity through written design proposals.',
    recommendedAction: 'Draft the Architecture Decision Record inside Project Studio.',
    relatedLearningIds: ['path-react-arch'],
    relatedProjectIds: ['proj-design-tokens'],
    evidenceIds: ['ev-4'],
    assessmentHistory: [{ date: 'Nov 2026', score: 68, label: 'Peer Rubric Mock' }],
  },
  {
    id: 'design-systems',
    name: 'Design Token & Accessibility Engineering',
    category: 'Creative',
    description: 'Translating Figma tokens into WCAG AA+ accessible, themeable UI primitives.',
    currentLevel: 76,
    targetLevel: 88,
    confidence: 82,
    state: 'Independently verified',
    trend: '+5% this month',
    lastAssessed: 'Nov 20, 2026',
    missingSubskills: ['Automated contrast regression gates'],
    dependencies: ['React Component Architecture'],
    whyItMatters: 'Ensures visual craft and keyboard/screen-reader parity across every product surface.',
    recommendedAction: 'Publish your token architecture case study to Evidence Portfolio.',
    relatedLearningIds: ['path-react-arch'],
    relatedProjectIds: ['proj-design-tokens'],
    evidenceIds: ['ev-1'],
    assessmentHistory: [
      { date: 'Oct 2026', score: 69, label: 'A11y Audit' },
      { date: 'Nov 2026', score: 76, label: 'Verified Review' },
    ],
  },
  {
    id: 'root-cause-debug',
    name: 'Systems Root-Cause Analysis',
    category: 'Problem solving',
    description: 'Isolating race conditions, state desynchronization, and distributed frontend failure modes.',
    currentLevel: 64,
    targetLevel: 82,
    confidence: 70,
    state: 'User declared',
    trend: 'Steady',
    lastAssessed: 'Not yet assessed',
    missingSubskills: ['Deterministic state replay', 'Network waterfall triage'],
    dependencies: ['TypeScript Type Systems'],
    whyItMatters: 'Reduces incident recovery time and strengthens production reliability.',
    recommendedAction: 'Complete the State Race Condition scenario in Practice Engine.',
    relatedLearningIds: ['path-perf'],
    relatedProjectIds: ['proj-telemetry'],
    evidenceIds: [],
    assessmentHistory: [],
  },
];

export const CAREER_ROLES: CareerRole[] = [
  {
    id: 'company-secretary-icsi',
    title: 'Company Secretary (CS Executive & Professional)',
    domain: 'CS & Governance',
    category: 'Corporate Governance',
    interestArea: 'Secretarial Compliance & Board Practice',
    summary:
      'Guides companies through board governance, statutory compliance, and ICSI CS Executive/Professional certification with filing-ready precision.',
    responsibilities: [
      'Draft board minutes, resolutions and statutory filings under the Companies Act 2013',
      'Ensure ROC/MCA compliance calendars, AOC-4, MGT-7 and DIR-12 filings stay on track',
      'Advise boards on Secretarial Standards, disclosures and governance best practices',
    ],
    requiredCapabilities: [
      'Companies Act 2013 & Rules mastery',
      'Secretarial Standards (SS-1 to SS-10) application',
      'Board meeting & resolution drafting',
      'Statutory compliance calendar management',
    ],
    technicalSkills: [
      { name: 'Corporate & Economic Laws', target: 90 },
      { name: 'Secretarial Standards & Governance', target: 88 },
      { name: 'Statutory Compliance & ROC Filings', target: 85 },
    ],
    professionalSkills: [
      { name: 'Board Reporting & Minutes', target: 86 },
      { name: 'Regulatory Communication', target: 82 },
    ],
    practicalExperience: [
      'Prepared SS-1 compliant board minutes packs for private and public companies',
      'Built an annual ROC compliance calendar covering AOC-4, MGT-7 and DIR-12',
    ],
    exampleProjects: ['Board Meeting Minutes & Resolutions File', 'Annual ROC Compliance Calendar'],
    roadmapFocus: ['CS Executive module mastery', 'Secretarial Standards drills', 'MCA filing case studies'],
    relatedRoles: ['compliance-officer-corporate', 'corporate-governance-advisor'],
  },
  {
    id: 'compliance-officer-corporate',
    title: 'Compliance Officer (MCA / SEBI / RBI)',
    domain: 'CS & Governance',
    category: 'Regulatory Compliance',
    interestArea: 'Statutory & Regulatory Compliance',
    summary:
      'Ensures organizations meet MCA, SEBI and RBI regulatory obligations through controls, audits and timely disclosures.',
    responsibilities: [
      'Monitor regulatory changes and map them to internal policies',
      'Run compliance audits and maintain evidence for regulators',
      'Coordinate filings, returns and inspection readiness',
    ],
    requiredCapabilities: [
      'Regulatory framework interpretation',
      'Compliance audit & controls testing',
      'Risk-based compliance planning',
      'Inspection & disclosure documentation',
    ],
    technicalSkills: [
      { name: 'Corporate & Economic Laws', target: 85 },
      { name: 'Board Meetings & Secretarial Practice', target: 82 },
      { name: 'Statutory Compliance & ROC Filings', target: 88 },
    ],
    professionalSkills: [
      { name: 'Risk & Controls Assessment', target: 84 },
      { name: 'Regulatory Reporting', target: 80 },
    ],
    practicalExperience: [
      'Maintained SEBI LODR compliance trackers for a listed entity',
      'Supported a ROC inspection with organized statutory records',
    ],
    exampleProjects: ['Regulatory Change Impact Matrix', 'Compliance Audit Working Papers'],
    roadmapFocus: ['MCA & SEBI circular tracking', 'Compliance audit simulations', 'Disclosure drafting'],
    relatedRoles: ['company-secretary-icsi', 'corporate-governance-advisor'],
  },
  {
    id: 'corporate-governance-advisor',
    title: 'Corporate Governance Advisor',
    domain: 'CS & Governance',
    category: 'Governance Advisory',
    interestArea: 'Board Advisory & ESG',
    summary:
      'Advises boards and leadership on governance structures, ESG disclosures, and stakeholder communication.',
    responsibilities: [
      'Design board charters, committees and delegation matrices',
      'Draft governance policies and ESG/sustainability disclosures',
      'Facilitate board evaluations and governance reviews',
    ],
    requiredCapabilities: [
      'Governance framework design',
      'ESG & sustainability reporting',
      'Board evaluation facilitation',
      'Policy drafting & stakeholder communication',
    ],
    technicalSkills: [
      { name: 'Secretarial Standards & Governance', target: 88 },
      { name: 'Corporate & Economic Laws', target: 85 },
      { name: 'Management & Financial Accounting', target: 80 },
    ],
    professionalSkills: [
      { name: 'Stakeholder Communication', target: 85 },
      { name: 'Policy Drafting', target: 82 },
    ],
    practicalExperience: [
      'Authored a board charter and committee terms of reference',
      'Prepared a BRSR-aligned ESG disclosure draft',
    ],
    exampleProjects: ['Board Charter & Committee Framework', 'ESG Disclosure Readiness Pack'],
    roadmapFocus: ['Governance codes & frameworks', 'ESG reporting standards', 'Board evaluation tools'],
    relatedRoles: ['company-secretary-icsi', 'compliance-officer-corporate'],
  },
  {
    id: 'chartered-accountant-ca',
    title: 'Chartered Accountant (CA Final & Articleship)',
    domain: 'CA & Finance',
    category: 'Finance & Accounting',
    interestArea: 'Taxation, Audit & Corporate Law',
    summary:
      'Prepares candidates for ICAI CA Intermediate & Final mastery across Financial Reporting, Direct/Indirect Tax, Auditing, and Strategic Finance.',
    responsibilities: [
      'Execute statutory audits, Ind AS financial reporting, and GST/Income Tax compliance',
      'Model corporate valuations, M&A tax structures, and treasury risk controls',
      'Synthesize case-study amendments and ICAI RTP/MTP mock problems under timed exam conditions',
    ],
    requiredCapabilities: [
      'Ind AS Financial Reporting & Consolidation',
      'Direct Tax & GST Compliance',
      'Statutory Auditing & Risk Assurance',
      'Strategic Financial Management',
    ],
    technicalSkills: [
      { name: 'Financial Reporting (Ind AS)', target: 88 },
      { name: 'Direct & Indirect Taxation', target: 85 },
      { name: 'Auditing & Professional Ethics', target: 84 },
    ],
    professionalSkills: [
      { name: 'Case-Study Interpretation', target: 85 },
      { name: 'Timed Exam Accuracy', target: 82 },
    ],
    practicalExperience: [
      'Completed statutory audit checklists and tax computation workpapers during articleship',
      'Solved 10+ full-syllabus ICAI mock papers with structured error logs',
    ],
    exampleProjects: ['Ind AS Consolidation Casebook', 'GST Input Tax Reconciliation Audit'],
    roadmapFocus: ['ICAI Past Paper Drills', 'Tax Amendment Revision', 'Full 3-Hour Mock Tests'],
    relatedRoles: ['banking-officer-ibps', 'upsc-civil-services'],
  },
  {
    id: 'medical-mbbs-neet-pg',
    title: 'Medical Graduate & NEET PG / INICET Track',
    domain: 'Medical',
    category: 'Medical & Clinical',
    interestArea: 'Clinical Medicine & Diagnostics',
    summary:
      'Structured preparation for MBBS clinical rotations, NEET PG / INICET diagnostics, high-yield pharmacology, and evidence-based patient care.',
    responsibilities: [
      'Master clinical vignettes across Medicine, Surgery, Pediatrics, and OB-GYN',
      'Correlate pathophysiology, lab markers, and first-line pharmacology rapidly',
      'Track high-yield revision cycles with spaced repetition and timed MCQ blocks',
    ],
    requiredCapabilities: [
      'Clinical Vignette Reasoning',
      'Pharmacology & Drug Interactions',
      'Pathology & Diagnostic Lab Correlation',
      'Anatomy & Physiology Foundations',
    ],
    technicalSkills: [
      { name: 'Clinical Medicine & Surgery', target: 90 },
      { name: 'Pharmacology & Pathology', target: 86 },
      { name: 'Rapid Differential Diagnosis', target: 85 },
    ],
    professionalSkills: [
      { name: 'Patient Communication & Ethics', target: 88 },
      { name: 'High-Yield MCQ Endurance', target: 84 },
    ],
    practicalExperience: [
      'Documented 50+ structured clinical case summaries during ward postings',
      'Completed grand-test analytics tracking weak organ-system accuracy',
    ],
    exampleProjects: ['High-Yield Clinical Vignette Log', 'Antimicrobial Stewardship Quick-Ref'],
    roadmapFocus: ['Integrated System Modules', 'Grand Test Error Review', 'Image-Based Questions'],
    relatedRoles: ['neet-ug-medical'],
  },
  {
    id: 'gate-engineering-aspirant',
    title: 'GATE Engineering & PSU Aspirant (CS / EC / ME)',
    domain: 'Govt & Exams',
    category: 'Graduate Aptitude Test',
    interestArea: 'Core Engineering & PSU',
    summary:
      'Targets top AIR ranks in GATE for IIT/IISc M.Tech admissions and Maharatna PSU recruitment through deep core fundamentals and numerical accuracy.',
    responsibilities: [
      'Solve multi-concept NAT and MSQ problems in Core Subjects + Engineering Math',
      'Build formula-derivation mastery rather than rote memorization',
      'Eliminate negative marking through virtual-calculator speed drills',
    ],
    requiredCapabilities: [
      'Core Subject Problem Solving',
      'Engineering Mathematics & Aptitude',
      'Virtual Calculator Numerical Precision',
      'Previous 20-Year PYQ Mastery',
    ],
    technicalSkills: [
      { name: 'Algorithms, OS & Computer Networks', target: 90 },
      { name: 'Engineering Mathematics & Logic', target: 86 },
      { name: 'Numerical & MSQ Precision', target: 85 },
    ],
    professionalSkills: [
      { name: '3-Hour Exam Pacing', target: 84 },
      { name: 'Error-Log Root Cause Analysis', target: 82 },
    ],
    practicalExperience: [
      'Completed topic-wise 20-year GATE PYQs with 85%+ accuracy',
      'Maintained a formula & mistake notebook across full-length mock series',
    ],
    exampleProjects: ['20-Year GATE PYQ Mastery Matrix', 'Full-Length Mock Calibration Log'],
    roadmapFocus: ['Core Concept Revision', 'PYQ Timed Sets', 'Full Mock Test Calibration'],
    relatedRoles: ['jee-advanced-engineering', 'banking-officer-ibps'],
  },
  {
    id: 'banking-officer-ibps',
    title: 'Banking & SSC Officer (IBPS PO / SBI / SSC CGL)',
    domain: 'Govt & Exams',
    category: 'Government Competitive Exams',
    interestArea: 'Quant, Reasoning & Banking',
    summary:
      'High-speed preparation for IBPS PO, SBI PO, RBI Grade B, and SSC CGL covering Quantitative Aptitude, Reasoning Puzzles, English, and Banking Awareness.',
    responsibilities: [
      'Solve seating arrangement, syllogism, and data interpretation sets under strict sectional timers',
      'Track daily RBI circulars, Union Budget highlights, and financial awareness',
      'Practice descriptive essay/letter writing and interview calibration for final selection',
    ],
    requiredCapabilities: [
      'Data Interpretation & Quantitative Speed',
      'Logical Puzzles & Analytical Reasoning',
      'Banking & Economic Awareness',
      'Reading Comprehension & Grammar',
    ],
    technicalSkills: [
      { name: 'Quantitative Aptitude & DI', target: 88 },
      { name: 'Reasoning Puzzles & Logic', target: 88 },
      { name: 'Banking & General Awareness', target: 84 },
    ],
    professionalSkills: [
      { name: 'Sectional Time Management', target: 90 },
      { name: 'Panel Interview Communication', target: 82 },
    ],
    practicalExperience: [
      'Completed 30+ Prelims & Mains sectional mocks above 95th percentile speed',
      'Compiled monthly banking & RBI policy briefs',
    ],
    exampleProjects: ['DI & Puzzle Speed Drill Tracker', 'Monthly RBI & Economy Digest'],
    roadmapFocus: ['Prelims Speed Calibration', 'Mains High-Level DI', 'Descriptive & Interview Prep'],
    relatedRoles: ['upsc-civil-services', 'chartered-accountant-ca'],
  },
  {
    id: 'upsc-civil-services',
    title: 'UPSC Civil Services & State PSC (IAS / IPS)',
    domain: 'Govt & Exams',
    category: 'Civil Services',
    interestArea: 'Governance, Polity & Policy',
    summary:
      'Comprehensive preparation for UPSC Prelims, Mains GS I–IV, Essay, Optional subject, and Personality Test with structured answer-writing practice.',
    responsibilities: [
      'Integrate static NCERT/standard references with daily current affairs and policy reports',
      'Write structured 150/250-word Mains answers with constitutional articles and data',
      'Analyze CSAT comprehension and quantitative reasoning for Prelims qualification',
    ],
    requiredCapabilities: [
      'Indian Polity, Economy & Governance',
      'Structured Mains Answer Writing',
      'Ethics, Integrity & Case Studies',
      'Current Affairs Synthesis',
    ],
    technicalSkills: [
      { name: 'GS Polity, Economy & History', target: 86 },
      { name: 'CSAT Analytical Reasoning', target: 82 },
      { name: 'Current Affairs & Policy Analysis', target: 88 },
    ],
    professionalSkills: [
      { name: 'Structured Answer & Essay Writing', target: 88 },
      { name: 'DAF & Board Interview Poise', target: 85 },
    ],
    practicalExperience: [
      'Evaluated 100+ daily Mains answers with time-bound 7-minute/question discipline',
      'Built consolidated revision notes across GS I–IV and Ethics',
    ],
    exampleProjects: ['Mains GS Answer Portfolio', 'Budget & Economic Survey Policy Brief'],
    roadmapFocus: ['NCERT + Core Polity', 'Daily Answer Writing', 'Prelims Test Series'],
    relatedRoles: ['banking-officer-ibps', 'chartered-accountant-ca'],
  },
  {
    id: 'jee-advanced-engineering',
    title: 'JEE Main & Advanced Engineering Entrance',
    domain: 'Govt & Exams',
    category: 'Engineering Entrance',
    interestArea: 'Physics, Chemistry & Mathematics',
    summary:
      'Builds deep analytical mastery in Mechanics, Electrodynamics, Calculus, Algebra, and Physical/Organic Chemistry for IIT/NIT admissions.',
    responsibilities: [
      'Derive multi-concept physics and calculus solutions from first principles',
      'Balance speed and accuracy across single-choice, multi-correct, and integer-type items',
      'Analyze mock-test accuracy vs. time-per-question using structured error logs',
    ],
    requiredCapabilities: [
      'Mechanics, Waves & Electrodynamics',
      'Calculus, Vectors & Coordinate Geometry',
      'Organic Mechanisms & Physical Chemistry',
    ],
    technicalSkills: [
      { name: 'Physics Problem Derivation', target: 88 },
      { name: 'Mathematics Calculus & Algebra', target: 88 },
      { name: 'Chemistry Concepts & Mechanisms', target: 85 },
    ],
    professionalSkills: [
      { name: 'Multi-Concept Exam Strategy', target: 85 },
      { name: 'Error-Log Revision Discipline', target: 84 },
    ],
    practicalExperience: [
      'Solved chapter-wise archive problems and full 6-hour JEE Advanced pattern mocks',
    ],
    exampleProjects: ['Physics First-Principles Formula Deck', 'Mock Error-Reduction Log'],
    roadmapFocus: ['Concept Derivation', 'Chapter Archive Sets', 'Full 3-Hour / 6-Hour Mocks'],
    relatedRoles: ['gate-engineering-aspirant'],
  },
  {
    id: 'neet-ug-medical',
    title: 'NEET UG Medical Entrance',
    domain: 'Medical',
    category: 'Medical Entrance',
    interestArea: 'Biology, Chemistry & Physics',
    summary:
      'Focused NCERT line-by-line mastery for Botany, Zoology, Organic/Inorganic Chemistry, and Medical Physics with 200-minute exam stamina.',
    responsibilities: [
      'Achieve 95%+ recall accuracy across NCERT Biology diagrams, tables, and exceptions',
      'Solve numerical Chemistry and Physics questions within 45 seconds per question',
      'Review OMR bubbling accuracy and negative-marking traps after every mock test',
    ],
    requiredCapabilities: [
      'NCERT Biology Line-by-Line Mastery',
      'Organic & Inorganic Reaction Recall',
      'Fast Physics Numerical Solving',
    ],
    technicalSkills: [
      { name: 'Botany & Zoology (NCERT)', target: 94 },
      { name: 'Chemistry Reactions & Stoichiometry', target: 88 },
      { name: 'Physics Formula Application', target: 82 },
    ],
    professionalSkills: [
      { name: '200-Minute Exam Stamina', target: 88 },
      { name: 'Assertion-Reason Precision', target: 86 },
    ],
    practicalExperience: [
      'Completed full NCERT Biology flashcards and 25+ full-syllabus OMR mock tests',
    ],
    exampleProjects: ['NCERT Biology High-Yield Flashcards', 'Assertion-Reason Mistake Bank'],
    roadmapFocus: ['NCERT Line Mastery', 'Timed 180-Q Drills', 'Mock Analytics'],
    relatedRoles: ['medical-mbbs-neet-pg'],
  },
];

export const LEARNING_PATHS: LearningPath[] = [
  {
    id: 'path-react-arch',
    title: 'Composable React & State Boundaries',
    skillId: 'react-arch',
    objective: 'Design flexible component APIs that stay maintainable as product complexity grows.',
    level: 'Intermediate → Advanced',
    progress: 65,
    modules: [
      {
        id: 'mod-1',
        title: 'Inversion of Control & Compound APIs',
        lessons: [
          {
            id: 'les-1',
            title: 'Why Configuration Props Break Down',
            duration: '12 min',
            completed: true,
            objectives: [
              'Identify prop-explosion anti-patterns early',
              'Separate layout ownership from state ownership',
            ],
            explanation: [
              'As a component grows across teams, boolean flags like `showHeader`, `compactFooter`, and `hasLeftIcon` create exponential combinations that are hard to test and harder to read.',
              'By inverting control with explicit subcomponents and slot composition, callers compose the exact structure they need while the parent manages shared context.',
            ],
            codeSnippet: {
              language: 'tsx',
              caption: 'Compound pattern with scoped context',
              code: `<GrowthCard>
  <GrowthCard.Header title="Skill Gap" badge="Priority" />
  <GrowthCard.Body>
    <SkillComparison current={72} target={90} />
  </GrowthCard.Body>
  <GrowthCard.Footer actionLabel="Open Practice" />
</GrowthCard>`,
            },
            takeaways: [
              'Prefer explicit composition over 10+ boolean configuration props.',
              'Keep shared state inside a small, well-typed Context provider.',
            ],
            knowledgeCheck: {
              question: 'What is the primary benefit of compound components over monolithic prop APIs?',
              options: [
                'They eliminate the need for TypeScript',
                'Callers control markup structure while sharing implicit state cleanly',
                'They automatically cache network requests',
              ],
              correctIndex: 1,
              explanation:
                'Compound components decouple visual arrangement from state logic, preventing prop explosion.',
            },
          },
          {
            id: 'les-2',
            title: 'Designing Predictable State Boundaries',
            duration: '15 min',
            completed: false,
            objectives: [
              'Co-locate ephemeral UI state near leaf nodes',
              'Lift only shared domain invariants to workspace context',
            ],
            explanation: [
              'Unnecessary global state causes widespread re-renders and makes components harder to reuse in isolation.',
              'Map every piece of state to its smallest common owner: form drafts stay local, while cross-screen progress (like completed roadmap tasks) lives in the workspace store.',
            ],
            takeaways: [
              'Co-locate state first; lift only when two sibling branches must synchronize.',
              'Derive computed values during render instead of duplicating them in state.',
            ],
            knowledgeCheck: {
              question: 'When should derived progress percentages be stored in React state?',
              options: [
                'Always, in a separate useEffect hook',
                'Never—compute them directly from the underlying tasks array',
                'Only inside localStorage',
              ],
              correctIndex: 1,
              explanation:
                'Computing derived values directly during render eliminates state synchronization bugs.',
            },
          },
        ],
      },
    ],
  },
  {
    id: 'path-perf',
    title: 'Web Performance & Main-Thread Profiling',
    skillId: 'web-perf',
    objective: 'Measure and eliminate interaction latency, layout shifts, and unnecessary bundle weight.',
    level: 'Intermediate',
    progress: 30,
    modules: [
      {
        id: 'mod-perf-1',
        title: 'Understanding INP & Frame Budgets',
        lessons: [
          {
            id: 'les-perf-1',
            title: 'Keeping Interactions Under 100ms',
            duration: '14 min',
            completed: false,
            objectives: [
              'Distinguish input delay, processing time, and presentation delay',
              'Use transitions for non-urgent filter updates',
            ],
            explanation: [
              'Interaction to Next Paint (INP) measures how quickly the interface visually responds to clicks, taps, and keystrokes.',
              'Splitting heavy filtering or graph recalculations away from immediate input feedback keeps typing and clicking crisp.',
            ],
            takeaways: [
              'Never block the main thread with synchronous heavy transforms on keystroke.',
              'Measure before optimizing.',
            ],
            knowledgeCheck: {
              question: 'Which Core Web Vital specifically measures responsiveness to user interactions?',
              options: ['LCP (Largest Contentful Paint)', 'INP (Interaction to Next Paint)', 'TTFB (Time to First Byte)'],
              correctIndex: 1,
              explanation: 'INP evaluates the latency of all click, tap, and keyboard interactions.',
            },
          },
        ],
      },
    ],
  },
];

export const DOCUMENT_MOCKS: DocumentMock[] = [
  {
    id: 'doc-1',
    title: 'Frontend_Architecture_RFC_Template.pdf',
    fileType: 'PDF Guide',
    pages: 14,
    overview:
      'A structured blueprint for proposing UI architecture changes, quantifying migration effort, and aligning engineering & design.',
    keyConcepts: ['Problem Framing', 'Non-Goals', 'Migration Sequencing', 'Rollback Criteria'],
    relatedSkills: ['Technical RFC & Architecture Writing', 'React Component Architecture'],
    suggestedQuestions: [
      'How do I frame non-goals so scope stays realistic?',
      'What metrics belong in a frontend RFC?',
    ],
    sampleAnswer:
      'Explicitly listing Non-Goals prevents silent scope creep during review. Pair each proposed change with one measurable engineering outcome such as bundle delta or interaction latency.',
  },
  {
    id: 'doc-2',
    title: 'WCAG_2.2_Interactive_Checklist.md',
    fileType: 'Markdown Spec',
    pages: 8,
    overview:
      'Practical verification criteria for keyboard focus order, contrast ratios, reduced-motion fallbacks, and ARIA landmarks.',
    keyConcepts: ['Focus Visible', 'Keyboard Traps', 'Contrast 4.5:1', 'Reduced Motion'],
    relatedSkills: ['Design Token & Accessibility Engineering'],
    suggestedQuestions: [
      'How should custom graph nodes expose keyboard navigation?',
      'What contrast ratio is required for muted secondary labels?',
    ],
    sampleAnswer:
      'Interactive graph nodes should support Tab/Arrow navigation or provide a synchronized accessible list view, and normal text must maintain at least 4.5:1 contrast.',
  },
];

export const PRACTICE_EXERCISES: PracticeExercise[] = [
  {
    id: 'prac-1',
    title: 'Slot Inversion Refactor',
    skillId: 'react-arch',
    skillName: 'React Component Architecture',
    type: 'multiple-choice',
    difficulty: 'Intermediate',
    estimatedMinutes: 6,
    prompt:
      'Your team has a `MilestoneCard` component with 14 boolean props controlling nested headers, badges, and footer actions. What is the cleanest architectural refactor?',
    options: [
      'Add a single `variantConfig` JSON string prop',
      'Expose composable subcomponents (`MilestoneCard.Header`, `MilestoneCard.Body`, `MilestoneCard.Actions`) via context',
      'Duplicate `MilestoneCard` into 6 separate files',
    ],
    correctIndex: 1,
    rubricHints: ['Look for inversion of control', 'Avoid prop explosion'],
    explanation:
      'Composable subcomponents preserve visual consistency while giving callers full structural flexibility without prop bloat.',
  },
  {
    id: 'prac-2',
    title: 'Discriminated Union State Guard',
    skillId: 'ts-systems',
    skillName: 'TypeScript Type Systems',
    type: 'coding',
    difficulty: 'Intermediate',
    estimatedMinutes: 10,
    prompt:
      'Refactor an assessment runner state that currently uses `{ loading: boolean; error?: string; result?: Score }` into a discriminated union that prevents impossible states.',
    starterCode: `type AssessmentState =
  | { status: 'idle' }
  | { status: 'running'; currentQuestion: number }
  | { status: 'error'; message: string }
  | { status: 'completed'; score: number };`,
    rubricHints: ['Each state branch should carry only valid fields', 'Use a literal `status` discriminant'],
    explanation:
      'Discriminated unions eliminate impossible combinations like `loading: true` alongside `error: "Failed"`.',
  },
  {
    id: 'prac-3',
    title: 'Triage Sudden INP Regression',
    skillId: 'web-perf',
    skillName: 'Web Performance & Core Vitals',
    type: 'scenario',
    difficulty: 'Advanced',
    estimatedMinutes: 8,
    prompt:
      'After shipping a new filterable Skill Matrix, users report a 320ms freeze on every keystroke in the search box. Outline your diagnostic and fix sequence.',
    rubricHints: ['Separate urgent input state from deferred list filtering', 'Profile main thread flamechart'],
    explanation:
      'Keep the input value immediate, wrap the expensive list filtering in `useDeferredValue` or `startTransition`, and virtualize rows if > 200 items.',
  },
  {
    id: 'prac-4',
    title: 'RFC Trade-off Reflection',
    skillId: 'system-design-comm',
    skillName: 'Technical RFC & Architecture Writing',
    type: 'reflection',
    difficulty: 'Foundational',
    estimatedMinutes: 5,
    prompt:
      'Describe a recent technical decision where you chose simplicity over abstraction. What did you intentionally leave out, and how would you explain that to a stakeholder?',
    rubricHints: ['State the constraint clearly', 'Connect simplicity to delivery speed or maintainability'],
    explanation:
      'Strong architectural communication explains not just what was built, but what complexity was deliberately deferred.',
  },
];

export const ASSESSMENTS: AssessmentItem[] = [
  {
    id: 'assess-react-diag',
    title: 'Frontend Architecture Diagnostic',
    skillCoverage: ['React Component Architecture', 'TypeScript Type Systems', 'Design Token & Accessibility Engineering'],
    questionCount: 4,
    illustrativeDuration: '8 min (Illustrative)',
    status: 'recommended',
    lastScore: 72,
    lastDate: 'Nov 18, 2026',
    objective: 'Evaluate your current understanding of component composition, state boundaries, and accessible UI contracts.',
    rules: [
      'Illustrative frontend diagnostic for personal reflection—not a certified industry exam.',
      'You can mark questions for review before submitting.',
      'Each answer includes a detailed architectural explanation after submission.',
    ],
    questions: [
      {
        id: 'q1',
        skill: 'React Component Architecture',
        topic: 'State Co-location',
        question: 'A search input inside a filter bar only affects a sibling table. Where should the search query state live?',
        options: [
          'In the root ApplicationProvider',
          'In the nearest common parent of the filter bar and table',
          'Inside `window.localStorage` only',
        ],
        correctIndex: 1,
        explanation: 'Co-locating state in the nearest common parent minimizes unnecessary re-renders.',
      },
      {
        id: 'q2',
        skill: 'TypeScript Type Systems',
        topic: 'Type Narrowing',
        question: 'Which pattern guarantees exhaustive handling of a union type in a `switch` statement?',
        options: [
          'Casting to `any` in the default branch',
          'Assigning the default branch value to `never`',
          'Using optional chaining on every property',
        ],
        correctIndex: 1,
        explanation: 'Assigning to `never` triggers a compile-time error if a new union member is added later.',
      },
      {
        id: 'q3',
        skill: 'Design Token & Accessibility Engineering',
        topic: 'Keyboard Focus',
        question: 'When a modal dialog opens, what should happen to keyboard focus?',
        options: [
          'Focus stays on the background page',
          'Focus moves inside the dialog and Escape closes it cleanly',
          'Outline styles are removed with `outline: none`',
        ],
        correctIndex: 1,
        explanation: 'Managing focus and Escape handling ensures keyboard and screen-reader users are never trapped.',
      },
      {
        id: 'q4',
        skill: 'React Component Architecture',
        topic: 'Derived Data',
        question: 'You have an array of roadmap tasks. How should `completionPercent` be maintained?',
        options: [
          'Compute it directly from `tasks` during render',
          'Store it in a second `useState` and sync via `useEffect`',
          'Fetch it from a separate timer',
        ],
        correctIndex: 0,
        explanation: 'Deriving values during render avoids stale state and extra render passes.',
      },
    ],
  },
  {
    id: 'assess-perf-diag',
    title: 'Web Performance Baseline',
    skillCoverage: ['Web Performance & Core Vitals', 'Systems Root-Cause Analysis'],
    questionCount: 3,
    illustrativeDuration: '6 min (Illustrative)',
    status: 'available',
    objective: 'Identify gaps in Core Web Vitals diagnostics, bundle splitting, and main-thread scheduling.',
    rules: [
      'Illustrative diagnostic using local evaluation.',
      'Results update your Skill Intelligence view locally.',
    ],
    questions: [
      {
        id: 'pq1',
        skill: 'Web Performance & Core Vitals',
        topic: 'CLS Prevention',
        question: 'What is the most reliable way to prevent Cumulative Layout Shift (CLS) on hero images?',
        options: [
          'Load images with `loading="lazy"` above the fold',
          'Specify explicit `width` and `height` or `aspect-ratio` reservations',
          'Animate `margin-top` on scroll',
        ],
        correctIndex: 1,
        explanation: 'Reserving layout space before the image decodes prevents content jumps.',
      },
      {
        id: 'pq2',
        skill: 'Web Performance & Core Vitals',
        topic: 'Bundle Splitting',
        question: 'When is route-level `React.lazy` most effective?',
        options: [
          'For heavy secondary screens not needed on initial load',
          'For every 10-line button component',
          'Inside a `useEffect` callback',
        ],
        correctIndex: 0,
        explanation: 'Splitting heavy secondary views reduces initial JavaScript parse and execution time.',
      },
      {
        id: 'pq3',
        skill: 'Systems Root-Cause Analysis',
        topic: 'Render Profiling',
        question: 'What is the first step before memoizing components with `React.memo`?',
        options: [
          'Wrap every component in the app',
          'Profile actual commit durations and identify unstable prop references',
          'Disable TypeScript strict mode',
        ],
        correctIndex: 1,
        explanation: 'Profiling reveals whether re-renders are actually costly and why they occur.',
      },
    ],
  },
];

export const INITIAL_PROJECTS: ProjectItem[] = [
  {
    id: 'proj-design-tokens',
    title: 'Token-Driven Design System Core',
    description:
      'Build a themeable, WCAG-compliant UI primitive set with semantic tokens, light/dark parity, and documented API contracts.',
    difficulty: 'Intermediate',
    estimatedEffort: '6–8 hours',
    requiredSkills: ['React Component Architecture', 'Design Token & Accessibility Engineering', 'Technical RFC & Architecture Writing'],
    problemStatement:
      'Teams often hardcode hex colors and inconsistent radii across screens, making theme updates and accessibility audits fragile.',
    learningObjectives: [
      'Author a two-tier token architecture (brand primitives + semantic surface tokens)',
      'Build accessible Button, Dialog, and Tabs primitives with keyboard parity',
    ],
    deliverables: [
      'Semantic CSS token sheet',
      'Accessible primitive components',
      'Short Architecture Decision Record (ADR)',
    ],
    evaluationCriteria: [
      'Zero hardcoded surface colors inside components',
      'Full keyboard navigation & visible focus rings',
      'Clear ADR explaining token naming trade-offs',
    ],
    status: 'in-progress',
    milestones: [
      {
        id: 'pm-1',
        title: 'Token Architecture & Contrast Audit',
        tasks: [
          { id: 'pt-1', label: 'Define light & dark semantic surface variables', done: true },
          { id: 'pt-2', label: 'Verify 4.5:1 contrast for muted & secondary text', done: true },
        ],
      },
      {
        id: 'pm-2',
        title: 'Accessible Primitives & ADR',
        tasks: [
          { id: 'pt-3', label: 'Implement Escape & focus-trap behavior on Dialog', done: false },
          { id: 'pt-4', label: 'Write 1-page ADR summarizing slot composition choice', done: false },
        ],
      },
    ],
    notes: 'Completed contrast checks on #FAF8FF and #090511 surfaces. Next: finalize Dialog focus return.',
  },
  {
    id: 'proj-telemetry',
    title: 'Real-Time Performance & Error Workbench',
    description:
      'Create an interactive diagnostic view that visualizes INP spikes, bundle budgets, and root-cause traces.',
    difficulty: 'Advanced',
    estimatedEffort: '10–12 hours',
    requiredSkills: ['Web Performance & Core Vitals', 'TypeScript Type Systems', 'Systems Root-Cause Analysis'],
    problemStatement:
      'Developers struggle to connect slow user interactions to specific component commits and bundle chunks.',
    learningObjectives: [
      'Model trace spans with strict discriminated unions',
      'Render responsive SVG performance timelines without layout thrashing',
    ],
    deliverables: [
      'Typed trace parser',
      'Interactive SVG timeline',
      'Optimization summary report',
    ],
    evaluationCriteria: [
      'Strict TypeScript coverage with zero `any`',
      'Smooth interaction under 100ms when filtering traces',
    ],
    status: 'not-started',
    milestones: [
      {
        id: 'pm-3',
        title: 'Trace Schema & Mock Generator',
        tasks: [
          { id: 'pt-5', label: 'Define discriminated union for span events', done: false },
          { id: 'pt-6', label: 'Build SVG timeline with zoom & hover inspection', done: false },
        ],
      },
    ],
    notes: '',
  },
];

export const INITIAL_EVIDENCE: EvidenceItem[] = [
  {
    id: 'ev-1',
    title: 'Multi-Theme Semantic Token Architecture',
    type: 'Project',
    date: 'Nov 20, 2026',
    relatedSkill: 'Design Token & Accessibility Engineering',
    description: 'Implemented 32 semantic CSS tokens with automated light/dark switching and WCAG AA contrast checks.',
    source: 'Project Studio',
    verificationStatus: 'Verified',
    isPublic: true,
  },
  {
    id: 'ev-2',
    title: 'Strict Domain Modeling with Discriminated Unions',
    type: 'Work sample',
    date: 'Nov 12, 2026',
    relatedSkill: 'TypeScript Type Systems',
    description: 'Refactored async workflow state machine to eliminate impossible loading/error combinations.',
    source: 'Code Review Sample',
    verificationStatus: 'Evidence-supported',
    isPublic: true,
  },
  {
    id: 'ev-3',
    title: 'Frontend Architecture Diagnostic (72%)',
    type: 'Assessment',
    date: 'Nov 18, 2026',
    relatedSkill: 'React Component Architecture',
    description: 'Completed 4-part diagnostic covering state co-location, derived values, and compound APIs.',
    source: 'Prabodha Assessment',
    verificationStatus: 'Assessment-supported',
    isPublic: false,
  },
  {
    id: 'ev-4',
    title: 'Component API Migration RFC Draft',
    type: 'Work sample',
    date: 'Nov 14, 2026',
    relatedSkill: 'Technical RFC & Architecture Writing',
    description: 'Authored trade-off analysis for incremental slot-based migration across 4 product modules.',
    source: 'Self-submitted',
    verificationStatus: 'Self-submitted',
    isPublic: false,
  },
];

export const INITIAL_ROADMAP: RoadmapMilestone[] = [
  {
    id: 'ms-1',
    title: 'Foundation: Type-Safe UI Primitives',
    phase: 'Phase 01',
    objective: 'Solidify TypeScript contracts and accessible token-driven UI foundations.',
    status: 'completed',
    estimatedEffort: '12 hours',
    dependencies: [],
    requiredSkills: ['TypeScript Type Systems', 'Design Token & Accessibility Engineering'],
    evidenceRequirement: 'Verified token architecture work sample',
    completionCriteria: 'All foundation tasks checked & baseline diagnostic completed.',
    tasks: [
      { id: 'rt-1', title: 'Complete TypeScript State Guard practice', kind: 'Practice', done: true },
      { id: 'rt-2', title: 'Publish Semantic Token Architecture evidence', kind: 'Project', done: true },
    ],
  },
  {
    id: 'ms-2',
    title: 'Core Architecture: Composable Systems',
    phase: 'Phase 02',
    objective: 'Master compound component APIs, state co-location, and RFC communication.',
    status: 'current',
    estimatedEffort: '16 hours',
    dependencies: ['Foundation: Type-Safe UI Primitives'],
    requiredSkills: ['React Component Architecture', 'Technical RFC & Architecture Writing'],
    evidenceRequirement: 'Completed Design System Core project + ADR',
    completionCriteria: 'Finish Lesson 2, complete Slot Inversion practice, and submit Project ADR.',
    tasks: [
      { id: 'rt-3', title: 'Lesson: Designing Predictable State Boundaries', kind: 'Learn', done: false },
      { id: 'rt-4', title: 'Practice: Slot Inversion Refactor', kind: 'Practice', done: true },
      { id: 'rt-5', title: 'Project: Complete Dialog focus-trap & ADR', kind: 'Project', done: false },
    ],
  },
  {
    id: 'ms-3',
    title: 'Systems Scale: Performance & Profiling',
    phase: 'Phase 03',
    objective: 'Close the Core Web Vitals gap and demonstrate production debugging capability.',
    status: 'upcoming',
    estimatedEffort: '18 hours',
    dependencies: ['Core Architecture: Composable Systems'],
    requiredSkills: ['Web Performance & Core Vitals', 'Systems Root-Cause Analysis'],
    evidenceRequirement: 'Performance Workbench project + Baseline Assessment',
    completionCriteria: 'Score ≥ 80% on Web Performance diagnostic and ship Telemetry Workbench.',
    tasks: [
      { id: 'rt-6', title: 'Assessment: Web Performance Baseline', kind: 'Assessment', done: false },
      { id: 'rt-7', title: 'Learn: Keeping Interactions Under 100ms', kind: 'Learn', done: false },
      { id: 'rt-8', title: 'Project: Real-Time Performance Workbench', kind: 'Project', done: false },
    ],
  },
];

export const GRAPH_NODES: GraphNode[] = [
  {
    id: 'n-identity',
    label: 'Alex Rivera',
    category: 'IDENTITY',
    x: 450,
    y: 260,
    subtitle: 'Personal Growth Core',
    status: 'Active Workspace',
    details: '3 yrs Frontend Experience · CS Degree · Focused on Design Systems & AI Interfaces.',
  },
  {
    id: 'n-career',
    label: 'Sr. Frontend Systems',
    category: 'CAREER',
    x: 730,
    y: 170,
    subtitle: 'Target Role',
    status: '72% Aligned',
    details: 'Target role requiring React Architecture (90%), TypeScript (88%), and Web Performance (85%).',
    linkedId: 'company-secretary-icsi',
  },
  {
    id: 'n-skill-react',
    label: 'React Architecture',
    category: 'SKILLS',
    x: 240,
    y: 140,
    subtitle: '72 / 90 Target',
    status: 'Assessment supported',
    details: 'Strong on basic composition; next gap is compound APIs & transition scheduling.',
    linkedId: 'react-arch',
  },
  {
    id: 'n-skill-ts',
    label: 'TypeScript Systems',
    category: 'SKILLS',
    x: 200,
    y: 290,
    subtitle: '81 / 88 Target',
    status: 'Evidence supported',
    details: 'Discriminated unions & strict contracts verified in recent code samples.',
    linkedId: 'ts-systems',
  },
  {
    id: 'n-skill-perf',
    label: 'Web Performance',
    category: 'SKILLS',
    x: 260,
    y: 420,
    subtitle: '54 / 85 Target (Gap)',
    status: 'AI inferred',
    details: 'Primary development gap for Senior Systems readiness. Needs baseline assessment.',
    linkedId: 'web-perf',
  },
  {
    id: 'n-knowledge-comp',
    label: 'State Boundaries Path',
    category: 'KNOWLEDGE',
    x: 450,
    y: 80,
    subtitle: '65% Complete',
    status: 'In Progress',
    details: 'Module 1: Inversion of Control & Compound Component APIs.',
    linkedId: 'path-react-arch',
  },
  {
    id: 'n-exp-tokens',
    label: 'Design System Core',
    category: 'EXPERIENCE',
    x: 660,
    y: 350,
    subtitle: 'Active Project',
    status: '2/4 Tasks Done',
    details: 'Building semantic light/dark tokens and accessible UI primitives.',
    linkedId: 'proj-design-tokens',
  },
  {
    id: 'n-assess-arch',
    label: 'Architecture Diagnostic',
    category: 'ASSESSMENT',
    x: 450,
    y: 440,
    subtitle: 'Score: 72%',
    status: 'Completed Nov 18',
    details: 'Measured state co-location, type narrowing, and keyboard accessibility.',
    linkedId: 'assess-react-diag',
  },
  {
    id: 'n-evidence-tok',
    label: 'Token Architecture',
    category: 'EVIDENCE',
    x: 740,
    y: 460,
    subtitle: 'Verified Evidence',
    status: 'Public Portfolio',
    details: '32 semantic CSS tokens with WCAG AA contrast verification.',
    linkedId: 'ev-1',
  },
  {
    id: 'n-outcome-m2',
    label: 'Phase 02 Milestone',
    category: 'OUTCOMES',
    x: 720,
    y: 70,
    subtitle: 'Current Milestone',
    status: 'In Progress',
    details: 'Composable Systems milestone on the Growth Roadmap.',
    linkedId: 'ms-2',
  },
];

export const GRAPH_EDGES: GraphEdge[] = [
  { from: 'n-identity', to: 'n-career', strength: 'strong', label: 'Target' },
  { from: 'n-identity', to: 'n-skill-react', strength: 'strong' },
  { from: 'n-identity', to: 'n-skill-ts', strength: 'strong' },
  { from: 'n-identity', to: 'n-skill-perf', strength: 'gap', label: 'Priority Gap' },
  { from: 'n-knowledge-comp', to: 'n-skill-react', strength: 'strong' },
  { from: 'n-skill-react', to: 'n-career', strength: 'strong' },
  { from: 'n-skill-ts', to: 'n-career', strength: 'strong' },
  { from: 'n-skill-perf', to: 'n-career', strength: 'gap', label: 'Needs +31%' },
  { from: 'n-exp-tokens', to: 'n-skill-react', strength: 'moderate' },
  { from: 'n-exp-tokens', to: 'n-evidence-tok', strength: 'strong' },
  { from: 'n-assess-arch', to: 'n-skill-react', strength: 'strong' },
  { from: 'n-assess-arch', to: 'n-skill-ts', strength: 'moderate' },
  { from: 'n-career', to: 'n-outcome-m2', strength: 'strong' },
  { from: 'n-exp-tokens', to: 'n-outcome-m2', strength: 'moderate' },
];

export const INITIAL_CONVERSATIONS: MentorConversation[] = [
  {
    id: 'conv-1',
    title: 'React State Boundaries & Milestone 2',
    updatedAt: 'Today, 09:40 AM',
    relatedSkill: 'React Component Architecture',
    messages: [
      {
        id: 'm1',
        sender: 'mentor',
        mode: 'Plan',
        text:
          'Good morning, Alex. You are currently at **69% readiness** for Senior Frontend Systems Engineer (1/3 tasks done in Phase 02: Core Architecture).\n\n1. **Finish Lesson 2** ("Designing Predictable State Boundaries") — ~15 min to raise React Architecture from 72%.\n2. **Complete Dialog focus-trap & ADR** in Project Studio to satisfy the Phase 02 evidence gate.\n3. **Run Web Performance Baseline** (6 min) to replace your 54% AI-inferred score with verified proof.',
        timestamp: '09:38 AM',
      },
      {
        id: 'm2',
        sender: 'user',
        text: 'How do I decide whether filter state belongs in URL params, Context, or local component state?',
        timestamp: '09:39 AM',
      },
      {
        id: 'm3',
        sender: 'mentor',
        mode: 'Learn',
        text: 'Use a three-question rule: (1) Should refreshing or sharing the link preserve the view? Use URL/hash state. (2) Do two distant sibling panels read it simultaneously? Lift to workspace context. (3) Is it ephemeral typing or hover state? Keep it local to the component.',
        timestamp: '09:40 AM',
      },
    ],
  },
  {
    id: 'conv-2',
    title: 'Closing the Web Performance Gap',
    updatedAt: 'Yesterday',
    relatedSkill: 'Web Performance & Core Vitals',
    messages: [
      {
        id: 'm4',
        sender: 'mentor',
        mode: 'Evaluate',
        text: 'Your Web Performance skill is currently AI-inferred at 54%. Taking the 6-minute Web Performance Baseline assessment will replace that inference with measured evidence.',
        timestamp: 'Yesterday, 4:15 PM',
      },
    ],
  },
];

export const ACTIVITY_FEED = [
  {
    id: 'act-1',
    title: 'Verified Evidence: Multi-Theme Semantic Token Architecture',
    meta: 'Evidence Portfolio · Design Token & Accessibility Engineering',
    time: '2d ago',
    route: 'portfolio' as const,
  },
  {
    id: 'act-2',
    title: 'Completed Frontend Architecture Diagnostic (72%)',
    meta: 'Assessment · +8% confidence on React Component Architecture',
    time: '4d ago',
    route: 'assessment' as const,
  },
  {
    id: 'act-3',
    title: 'Finished Lesson: Why Configuration Props Break Down',
    meta: 'Personalized Learning · Composable React Path',
    time: '5d ago',
    route: 'learn' as const,
  },
  {
    id: 'act-4',
    title: 'Added RFC Draft to Project Studio',
    meta: 'Project Studio · Token-Driven Design System Core',
    time: '1w ago',
    route: 'projects' as const,
  },
];
