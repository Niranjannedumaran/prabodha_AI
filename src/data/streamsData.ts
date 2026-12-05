import {
  AssessmentItem,
  DocumentMock,
  EvidenceItem,
  GraphEdge,
  GraphNode,
  LearningPath,
  PracticeExercise,
  ProjectItem,
  RoadmapMilestone,
  SkillCategory,
  SkillItem,
  SkillVerificationState,
  UserProfile,
} from './prabodhaData';
import type {
  InterviewQuestion,
  JobOpportunity,
  KnowledgeArticle,
  KnowledgeGuide,
  KnowledgeVideo,
} from './careerStudioData';

export type AcademicStream = 'cs' | 'ca' | 'engineering' | 'medical';

export interface StreamFlashcard {
  id: string;
  stream: AcademicStream;
  front: string;
  back: string;
  topic: string;
}

export interface StreamMeta {
  id: AcademicStream;
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  subjects: string[];
  careerDirections: string[];
  defaultCareerId: string;
  accentHex: string;
  badgeTone: 'violet' | 'lime' | 'info' | 'success';
  recommendedTopics: { title: string; duration: string; tag: string }[];
  studyBlocks: { day: string; focus: string; minutes: number }[];
  sampleProjects: { title: string; level: string; outcome: string }[];
}

export const ACADEMIC_STREAMS: StreamMeta[] = [
  {
    id: 'cs',
    name: 'Company Secretary (CS)',
    shortName: 'CS',
    tagline: 'Corporate Governance, Compliance & Secretarial Practice',
    description:
      'Corporate & Economic Laws, Secretarial Standards, Board Meetings, Statutory Compliance (ROC filings), and ICSI CS Executive/Professional preparation.',
    subjects: [
      'Corporate & Economic Laws',
      'Secretarial Standards & Governance',
      'Board Meetings & Secretarial Practice',
      'Statutory Compliance & ROC Filings',
      'Management & Financial Accounting',
    ],
    careerDirections: [
      'Company Secretary (ICSI CS Professional)',
      'Compliance Officer (MCA / SEBI / RBI)',
      'Corporate Governance Advisor',
    ],
    defaultCareerId: 'company-secretary-icsi',
    accentHex: '#8B2CF5',
    badgeTone: 'violet',
    recommendedTopics: [
      { title: 'Companies Act 2013: Board Quorum, Notice & Resolutions', duration: '18m', tag: 'Corporate Laws' },
      { title: 'Secretarial Standard-1 & SS-2: Meeting Procedures', duration: '16m', tag: 'Secretarial Standards' },
      { title: 'Annual ROC Filings: AOC-4, MGT-7 & DIR-12 Compliance', duration: '20m', tag: 'Compliance' },
    ],
    studyBlocks: [
      { day: 'Mon–Tue', focus: 'Corporate Laws & ICSI Case Reading', minutes: 50 },
      { day: 'Wed–Thu', focus: 'Secretarial Standards & Board Practice', minutes: 50 },
      { day: 'Fri–Sat', focus: 'Compliance Calendar, PYQs & Mock Tests', minutes: 60 },
    ],
    sampleProjects: [
      { title: 'Board Meeting Minutes & Resolutions File', level: 'CS Executive', outcome: 'SS-1 Compliant Minutes Pack' },
      { title: 'Annual ROC Compliance Calendar', level: 'CS Professional', outcome: 'AOC-4 / MGT-7 Filing Tracker' },
    ],
  },
  {
    id: 'ca',
    name: 'Chartered Accountancy (CA)',
    shortName: 'CA',
    tagline: 'Accounting, Auditing, Tax & Corporate Law',
    description:
      'Financial Reporting (Ind AS), Auditing & Assurance, Direct & Indirect Taxation (GST), Corporate Laws, and Cost & Management Accounting.',
    subjects: [
      'Financial Reporting (Ind AS)',
      'Auditing & Assurance',
      'Direct & Indirect Taxation',
      'Corporate & Allied Laws',
      'Cost & Management Accounting',
    ],
    careerDirections: [
      'Chartered Accountant (CA Final & Articleship)',
      'Banking & SSC Officer (IBPS PO / SBI / SSC CGL)',
    ],
    defaultCareerId: 'chartered-accountant-ca',
    accentHex: '#10B981',
    badgeTone: 'success',
    recommendedTopics: [
      { title: 'Ind AS 115 Revenue Recognition — 5-Step Case Walkthrough', duration: '20m', tag: 'Financial Reporting' },
      { title: 'GST Input Tax Credit Blocked Credits (Sec 17(5))', duration: '15m', tag: 'Taxation' },
      { title: 'SA 700 Series: Forming an Audit Opinion & Key Audit Matters', duration: '16m', tag: 'Auditing' },
    ],
    studyBlocks: [
      { day: 'Mon–Tue', focus: 'Financial Reporting & Ind AS Standards', minutes: 60 },
      { day: 'Wed–Thu', focus: 'Direct Tax & GST Case Computations', minutes: 60 },
      { day: 'Fri–Sat', focus: 'Auditing Standards & ICAI RTP Mocks', minutes: 75 },
    ],
    sampleProjects: [
      { title: 'Ind AS Consolidation Casebook', level: 'CA Final', outcome: 'Balance Sheet Elimination Workpaper' },
      { title: 'GST ITC Reconciliation Audit', level: 'CA Inter', outcome: 'GSTR-2B vs Books Variance Report' },
    ],
  },
  {
    id: 'engineering',
    name: 'Engineering',
    shortName: 'Engineering',
    tagline: 'Core Engineering, Applied Math & Technical Aptitude',
    description:
      'Core engineering disciplines (Mechanical, Electrical, Electronics, Civil), Engineering Mathematics, Thermodynamics, Signals & Systems, and GATE/PSU readiness.',
    subjects: [
      'Engineering Mathematics',
      'Thermodynamics & Fluid Mechanics',
      'Circuits, Signals & Control Systems',
      'Structural & CAD Design',
      'Technical Aptitude & GATE',
    ],
    careerDirections: [
      'GATE Engineering & PSU Aspirant (CS / EC / ME)',
      'JEE Main & Advanced Engineering Entrance',
    ],
    defaultCareerId: 'gate-engineering-aspirant',
    accentHex: '#3B82F6',
    badgeTone: 'info',
    recommendedTopics: [
      { title: 'Eigenvalues, Differential Equations & Laplace Transforms', duration: '18m', tag: 'Engg. Math' },
      { title: 'Bode Plots & Stability Margins in Control Systems', duration: '20m', tag: 'Control Systems' },
      { title: 'First & Second Law Exergy Analysis Problems', duration: '16m', tag: 'Thermodynamics' },
    ],
    studyBlocks: [
      { day: 'Mon–Tue', focus: 'Engineering Mathematics & Linear Algebra', minutes: 50 },
      { day: 'Wed–Thu', focus: 'Core Discipline Problem Solving', minutes: 60 },
      { day: 'Fri–Sat', focus: 'GATE 20-Yr PYQ Timed Sets', minutes: 75 },
    ],
    sampleProjects: [
      { title: 'PID Thermal Control Loop Simulation', level: 'Intermediate', outcome: 'Step-Response & Stability Report' },
      { title: '20-Year GATE Core PYQ Mastery Matrix', level: 'Advanced', outcome: 'Error-Log & Accuracy Calibration' },
    ],
  },
  {
    id: 'medical',
    name: 'Medical',
    shortName: 'Medical',
    tagline: 'Biology, Anatomy, Pharmacology & Clinical Care',
    description:
      'Human Anatomy & Physiology, Pathology, Pharmacology, Clinical Vignettes, NCERT Biology, and NEET UG / NEET PG / INICET preparation.',
    subjects: [
      'Human Anatomy & Physiology',
      'Pharmacology & Therapeutics',
      'Pathology & Microbiology',
      'Clinical Medicine & Diagnostics',
      'Medical Biology (NCERT)',
    ],
    careerDirections: [
      'Medical Graduate & NEET PG / INICET Track',
      'NEET UG Medical Entrance',
    ],
    defaultCareerId: 'medical-mbbs-neet-pg',
    accentHex: '#EC4899',
    badgeTone: 'lime',
    recommendedTopics: [
      { title: 'Autonomic Pharmacology: Receptor Selectivity & Antidotes', duration: '16m', tag: 'Pharmacology' },
      { title: 'Cardiovascular Physiology: Pressure-Volume Loops', duration: '18m', tag: 'Physiology' },
      { title: 'High-Yield Clinical Vignette Triage Framework', duration: '14m', tag: 'Clinical' },
    ],
    studyBlocks: [
      { day: 'Mon–Tue', focus: 'Anatomy, Physiology & Organ Systems', minutes: 60 },
      { day: 'Wed–Thu', focus: 'Pharmacology & Pathology Correlation', minutes: 60 },
      { day: 'Fri–Sat', focus: 'Clinical Vignettes & Grand Test Review', minutes: 75 },
    ],
    sampleProjects: [
      { title: 'High-Yield Clinical Vignette Case Log', level: 'Clinical', outcome: '50 Structured Differential Diagnoses' },
      { title: 'Antimicrobial Spectrum Quick Reference', level: 'Foundational', outcome: 'Organism-to-First-Line Matrix' },
    ],
  },
];

export const STREAM_FLASHCARDS: StreamFlashcard[] = [
  {
    id: 'fc-cs-1',
    stream: 'cs',
    topic: 'Corporate Laws',
    front: 'Minimum number of Board meetings a company must hold in a calendar year under Section 173?',
    back: 'At least 4 meetings, with no gap exceeding 120 days between consecutive meetings.',
  },
  {
    id: 'fc-cs-2',
    stream: 'cs',
    topic: 'Secretarial Standards',
    front: 'Quorum requirement for a Board meeting under Secretarial Standard-1?',
    back: 'One-third of total Board strength or two directors, whichever is higher.',
  },
  {
    id: 'fc-ca-1',
    stream: 'ca',
    topic: 'Ind AS 115',
    front: 'What is the 5-step model for Revenue Recognition under Ind AS 115?',
    back: '1) Identify contract, 2) Identify performance obligations, 3) Determine transaction price, 4) Allocate price, 5) Recognize when obligation is satisfied.',
  },
  {
    id: 'fc-ca-2',
    stream: 'ca',
    topic: 'GST Law',
    front: 'Under Section 17(5) CGST Act, when is ITC on motor vehicles allowed?',
    back: 'Allowed when used for further supply, transportation of passengers, imparting driving training, or transportation of goods.',
  },
  {
    id: 'fc-eng-1',
    stream: 'engineering',
    topic: 'Control Systems',
    front: 'What condition guarantees BIBO stability for a linear time-invariant (LTI) system?',
    back: 'All poles of the closed-loop transfer function must lie strictly in the left-half of the s-plane (negative real parts).',
  },
  {
    id: 'fc-eng-2',
    stream: 'engineering',
    topic: 'Thermodynamics',
    front: 'State the Clausius inequality for any cyclic process.',
    back: 'Cyclic integral of dQ/T ≤ 0; equals 0 for reversible cycles and < 0 for irreversible cycles.',
  },
  {
    id: 'fc-med-1',
    stream: 'medical',
    topic: 'Pharmacology',
    front: 'What is the specific antidote for Organophosphate poisoning and why?',
    back: 'Atropine (muscarinic antagonist for secretions/bronchospasm) + Pralidoxime (reactivates acetylcholinesterase before aging).',
  },
  {
    id: 'fc-med-2',
    stream: 'medical',
    topic: 'Physiology',
    front: 'Which phase of the cardiac cycle has the highest myocardial oxygen consumption?',
    back: 'Isovolumetric ventricular contraction (developing peak wall tension against closed valves).',
  },
];

export const STREAM_ASSESSMENTS: Record<AcademicStream, AssessmentItem> = {
  cs: {
    id: 'assess-stream-cs',
    title: 'CS Stream: Corporate Laws & Secretarial Practice Diagnostic',
    skillCoverage: ['Corporate & Economic Laws', 'Secretarial Standards & Governance'],
    questionCount: 2,
    illustrativeDuration: '5 mins',
    status: 'recommended',
    objective: 'Calibrate Companies Act provisions, Board procedures, and ICSI secretarial standards.',
    rules: ['ICSI-pattern MCQs', 'Updates Assessment History'],
    questions: [
      {
        id: 'csq-1',
        skill: 'Corporate & Economic Laws',
        topic: 'Board Meetings',
        question: 'Every company shall hold a Board of Directors meeting at least how many times in every calendar year?',
        options: ['2 times', '4 times', '6 times', '12 times'],
        correctIndex: 1,
        explanation: 'Section 173(1) requires at least 4 Board meetings per calendar year with max 120-day gap.',
      },
      {
        id: 'csq-2',
        skill: 'Secretarial Standards & Governance',
        topic: 'SS-1 Quorum',
        question: 'Under Secretarial Standard-1, quorum for a Board meeting is:',
        options: [
          'One-third of total strength or two directors, whichever is higher',
          'One-half of the total directors',
          'All directors present at the meeting',
          'Two directors only',
        ],
        correctIndex: 0,
        explanation: 'SS-1 prescribes quorum as one-third of Board strength or two directors, whichever is higher.',
      },
    ],
  },
  ca: {
    id: 'assess-stream-ca',
    title: 'CA Stream: Ind AS, Auditing & GST Diagnostic',
    skillCoverage: ['Financial Reporting (Ind AS)', 'Direct & Indirect Taxation'],
    questionCount: 2,
    illustrativeDuration: '6 mins',
    status: 'recommended',
    objective: 'Verify conceptual precision in Indian Accounting Standards, GST ITC, and Auditing Standards.',
    rules: ['ICAI case-style MCQs', 'Updates Assessment History'],
    questions: [
      {
        id: 'caq-1',
        skill: 'Financial Reporting (Ind AS)',
        topic: 'Ind AS 116 Leases',
        question: 'Under Ind AS 116, a lessee generally recognizes which pair on the balance sheet at lease commencement?',
        options: [
          'Only monthly rent expense',
          'Right-of-Use (ROU) Asset and Lease Liability',
          'Contingent liability note only',
          'Goodwill and Deferred Tax Asset',
        ],
        correctIndex: 1,
        explanation: 'Ind AS 116 requires lessees to recognize a Right-of-Use asset and corresponding lease liability.',
      },
      {
        id: 'caq-2',
        skill: 'Direct & Indirect Taxation',
        topic: 'GST Time of Supply',
        question: 'For supply of goods under forward charge, what is the general Time of Supply under Section 12(2) CGST Act?',
        options: [
          'Date of annual audit',
          'Earlier of date of issue of invoice or last date to issue invoice',
          'Date of receipt of payment only',
          'End of financial year',
        ],
        correctIndex: 1,
        explanation: 'Notification 66/2017-CT fixes time of supply of goods (forward charge) to invoice date or due date to issue invoice.',
      },
    ],
  },
  engineering: {
    id: 'assess-stream-eng',
    title: 'Engineering Stream: Core Math & Systems Diagnostic',
    skillCoverage: ['Engineering Mathematics', 'Control & Thermal Systems'],
    questionCount: 2,
    illustrativeDuration: '6 mins',
    status: 'recommended',
    objective: 'Benchmark Engineering Mathematics, LTI system stability, and fundamental engineering aptitude.',
    rules: ['GATE-pattern conceptual items', 'Updates Assessment History'],
    questions: [
      {
        id: 'engq-1',
        skill: 'Engineering Mathematics',
        topic: 'Linear Algebra',
        question: 'If a 3×3 real symmetric matrix has eigenvalues 2, 5, and -1, what is its determinant?',
        options: ['6', '-10', '10', '0'],
        correctIndex: 1,
        explanation: 'The determinant equals the product of eigenvalues: 2 × 5 × (-1) = -10.',
      },
      {
        id: 'engq-2',
        skill: 'Control & Thermal Systems',
        topic: 'Stability',
        question: 'In a Routh-Hurwitz array, a sign change in the first column indicates:',
        options: [
          'Zero steady-state error',
          'Roots in the right-half s-plane (system instability)',
          'Purely imaginary poles only',
          'Infinite gain margin',
        ],
        correctIndex: 1,
        explanation: 'Each sign change in the first column corresponds to one pole in the right-half s-plane.',
      },
    ],
  },
  medical: {
    id: 'assess-stream-med',
    title: 'Medical Stream: Clinical Vignettes & Pharmacology',
    skillCoverage: ['Pharmacology & Therapeutics', 'Clinical Medicine & Physiology'],
    questionCount: 2,
    illustrativeDuration: '6 mins',
    status: 'recommended',
    objective: 'Test rapid clinical reasoning, drug mechanism mastery, and physiology fundamentals.',
    rules: ['NEET PG / Clinical vignette style', 'Updates Assessment History'],
    questions: [
      {
        id: 'medq-1',
        skill: 'Pharmacology & Therapeutics',
        topic: 'Toxicology',
        question: 'A patient presents with miosis, respiratory depression, and needle-track marks. What is the immediate antidote?',
        options: ['Flumazenil', 'Naloxone', 'N-acetylcysteine', 'Protamine sulfate'],
        correctIndex: 1,
        explanation: 'Naloxone is a competitive opioid receptor antagonist that rapidly reverses opioid-induced respiratory depression.',
      },
      {
        id: 'medq-2',
        skill: 'Clinical Medicine & Physiology',
        topic: 'Renal Physiology',
        question: 'Where does loop diuretic (Furosemide) primarily inhibit the Na+-K+-2Cl- cotransporter?',
        options: [
          'Proximal convoluted tubule',
          'Thick ascending limb of Loop of Henle',
          'Distal convoluted tubule',
          'Collecting duct',
        ],
        correctIndex: 1,
        explanation: 'Loop diuretics inhibit NKCC2 in the thick ascending limb of the Loop of Henle.',
      },
    ],
  },
};

const STREAM_SKILL_CATEGORY: Record<AcademicStream, SkillCategory> = {
  cs: 'Domain-specific',
  ca: 'Domain-specific',
  engineering: 'Technical',
  medical: 'Domain-specific',
};

const STREAM_SKILL_STATES: SkillVerificationState[] = [
  'Assessment supported',
  'AI inferred',
  'Evidence supported',
  'User declared',
];

const buildStreamSkills = (stream: StreamMeta): SkillItem[] =>
  stream.subjects.map((subject, i) => ({
    id: `stream-skill-${stream.id}-${i}`,
    name: subject,
    category: STREAM_SKILL_CATEGORY[stream.id],
    description: `${subject} capability within the ${stream.name} stream — ${stream.tagline.toLowerCase()}.`,
    currentLevel: 45 + ((i * 13 + stream.id.length * 7) % 40),
    targetLevel: 85 + (i % 3) * 5,
    confidence: 55 + ((i * 11) % 35),
    state: STREAM_SKILL_STATES[i % STREAM_SKILL_STATES.length],
    trend: i % 2 === 0 ? '+4% / 30d' : 'Stable',
    lastAssessed: 'Nov 2026',
    missingSubskills: [
      `${subject} applied problem sets`,
      'Exam-style MCQ drills',
      'Timed revision cycles',
    ],
    dependencies: stream.subjects.filter((_, j) => j !== i).slice(0, 2),
    whyItMatters: `Core ${stream.shortName} stream subject — directly mapped to ${stream.careerDirections[0]}.`,
    recommendedAction: `Complete the ${stream.shortName} "${subject}" module and pass its diagnostic assessment.`,
    relatedLearningIds: [],
    relatedProjectIds: [],
    evidenceIds: [],
    assessmentHistory: [
      { date: 'Oct 2026', score: 52 + i * 6, label: 'Stream Baseline' },
      { date: 'Nov 2026', score: 61 + i * 6, label: 'Mid-cycle Check' },
    ],
  }));

export const STREAM_SKILLS: Record<AcademicStream, SkillItem[]> = {
  cs: buildStreamSkills(ACADEMIC_STREAMS[0]),
  ca: buildStreamSkills(ACADEMIC_STREAMS[1]),
  engineering: buildStreamSkills(ACADEMIC_STREAMS[2]),
  medical: buildStreamSkills(ACADEMIC_STREAMS[3]),
};

export const getStreamPracticeExercises = (streamId: AcademicStream): PracticeExercise[] => {
  const stream = ACADEMIC_STREAMS.find((s) => s.id === streamId) ?? ACADEMIC_STREAMS[0];
  const drillExercises: PracticeExercise[] = STREAM_FLASHCARDS.filter(
    (c) => c.stream === stream.id
  ).map((card) => ({
    id: `prac-${card.id}`,
    title: `${card.topic} Flashcard Drill`,
    skillId: `stream-${stream.id}`,
    skillName: card.topic,
    type: 'reflection',
    difficulty: 'Intermediate',
    estimatedMinutes: 4,
    prompt: card.front,
    rubricHints: [card.topic, `${stream.shortName} stream drill`],
    explanation: card.back,
  }));
  const topicExercises: PracticeExercise[] = stream.recommendedTopics.map((t, i) => ({
    id: `prac-${stream.id}-topic-${i}`,
    title: t.title,
    skillId: `stream-${stream.id}`,
    skillName: t.tag,
    type: 'reflection',
    difficulty: 'Intermediate',
    estimatedMinutes: Math.max(5, parseInt(t.duration, 10) || 10),
    prompt: `Explain "${t.title}" in your own words, then give one applied example relevant to the ${stream.name} stream.`,
    rubricHints: [t.tag, 'Conceptual clarity', 'Applied example'],
    explanation: `Focus area: ${t.tag} · recommended study block ${t.duration}.`,
  }));
  return [...drillExercises, ...topicExercises];
};

const buildStreamProjects = (stream: StreamMeta): ProjectItem[] =>
  [...stream.sampleProjects, {
    title: `${stream.shortName} Capstone: ${stream.recommendedTopics[0].title}`,
    level: 'Capstone',
    outcome: `Portfolio-ready ${stream.shortName} deliverable`,
  }].map((p, i) => ({
    id: `proj-${stream.id}-${i}`,
    title: p.title,
    description: `${p.outcome} — built for the ${stream.name} stream (${stream.tagline}).`,
    difficulty: i === 2 ? 'Advanced' : 'Intermediate',
    estimatedEffort: i === 2 ? '3–4 weeks' : '2 weeks',
    requiredSkills: stream.subjects.slice(0, 3),
    problemStatement: `Design and deliver "${p.title}" demonstrating ${stream.shortName} stream mastery for ${stream.careerDirections[0]}.`,
    learningObjectives: [
      `Apply ${stream.subjects[0]} in a realistic scenario`,
      `Produce a measurable outcome: ${p.outcome}`,
      'Document key decisions in an ADR',
    ],
    deliverables: [p.outcome, 'README + evidence notes'],
    evaluationCriteria: ['Correctness', 'Completeness', 'Documentation quality'],
    status: 'not-started' as const,
    milestones: [
      {
        id: `pm-${stream.id}-${i}-1`,
        title: 'Plan & scaffold',
        tasks: [
          { id: 't1', label: 'Define scope & rubric', done: false },
          { id: 't2', label: 'Set up workspace', done: false },
        ],
      },
      {
        id: `pm-${stream.id}-${i}-2`,
        title: 'Build core deliverable',
        tasks: [
          { id: 't3', label: 'Implement core work', done: false },
          { id: 't4', label: 'Self-review vs rubric', done: false },
        ],
      },
    ],
    notes: '',
  }));

export const STREAM_PROJECTS: Record<AcademicStream, ProjectItem[]> = {
  cs: buildStreamProjects(ACADEMIC_STREAMS[0]),
  ca: buildStreamProjects(ACADEMIC_STREAMS[1]),
  engineering: buildStreamProjects(ACADEMIC_STREAMS[2]),
  medical: buildStreamProjects(ACADEMIC_STREAMS[3]),
};

const buildStreamEvidence = (stream: StreamMeta): EvidenceItem[] => [
  {
    id: `ev-${stream.id}-1`,
    title: stream.sampleProjects[0].title,
    type: 'Project',
    date: 'Nov 2026',
    relatedSkill: stream.subjects[0],
    description: stream.sampleProjects[0].outcome,
    source: `${stream.shortName} Project Studio`,
    verificationStatus: 'Evidence-supported',
    isPublic: false,
  },
  {
    id: `ev-${stream.id}-2`,
    title: `${stream.shortName} Stream Diagnostic`,
    type: 'Assessment',
    date: 'Oct 2026',
    relatedSkill: stream.subjects[1] ?? stream.subjects[0],
    description: `Diagnostic score on ${stream.tagline}.`,
    source: 'Prabodha Assessment',
    verificationStatus: 'Assessment-supported',
    isPublic: true,
  },
  {
    id: `ev-${stream.id}-3`,
    title: `${stream.subjects[0]} Certification Track`,
    type: 'Certificate',
    date: 'Sep 2026',
    relatedSkill: stream.subjects[0],
    description: `Completed the ${stream.subjects[0]} certification sequence.`,
    source: 'Prabodha Learn',
    verificationStatus: 'Self-submitted',
    isPublic: false,
  },
  {
    id: `ev-${stream.id}-4`,
    title: `${stream.careerDirections[0]} Readiness Portfolio`,
    type: 'Work sample',
    date: 'Nov 2026',
    relatedSkill: stream.subjects[2] ?? stream.subjects[0],
    description: `Work samples aligned to ${stream.careerDirections[0]}.`,
    source: 'Evidence Portfolio',
    verificationStatus: 'Evidence-supported',
    isPublic: true,
  },
  {
    id: `ev-${stream.id}-5`,
    title: `${stream.shortName} Study Cadence`,
    type: 'Achievement',
    date: 'Ongoing',
    relatedSkill: stream.subjects[0],
    description: `Consistent ${stream.studyBlocks[0].day} ${stream.studyBlocks[0].focus} blocks.`,
    source: 'Growth Analytics',
    verificationStatus: 'Verified',
    isPublic: false,
  },
];

export const STREAM_EVIDENCE: Record<AcademicStream, EvidenceItem[]> = {
  cs: buildStreamEvidence(ACADEMIC_STREAMS[0]),
  ca: buildStreamEvidence(ACADEMIC_STREAMS[1]),
  engineering: buildStreamEvidence(ACADEMIC_STREAMS[2]),
  medical: buildStreamEvidence(ACADEMIC_STREAMS[3]),
};

const buildStreamRoadmap = (stream: StreamMeta): RoadmapMilestone[] =>
  [
    { idx: 0, title: `${stream.shortName} Foundations`, phase: 'Phase 01', block: stream.studyBlocks[0], topic: stream.recommendedTopics[0], status: 'current' as const },
    { idx: 1, title: `${stream.shortName} Core Mastery`, phase: 'Phase 02', block: stream.studyBlocks[1], topic: stream.recommendedTopics[1] ?? stream.recommendedTopics[0], status: 'upcoming' as const },
    { idx: 2, title: `${stream.shortName} Capstone & Placement`, phase: 'Phase 03', block: stream.studyBlocks[2], topic: stream.recommendedTopics[2] ?? stream.recommendedTopics[0], status: 'upcoming' as const },
  ].map((p) => ({
    id: `rm-${stream.id}-${p.idx + 1}`,
    title: p.title,
    phase: p.phase,
    objective: `Master ${p.block.focus} and ${p.topic.title} for ${stream.careerDirections[0]}.`,
    status: p.status,
    estimatedEffort: `${p.block.minutes * 3}m / week`,
    dependencies: p.idx === 0 ? [] : [`rm-${stream.id}-${p.idx}`],
    requiredSkills: stream.subjects.slice(0, 3),
    evidenceRequirement: stream.sampleProjects[p.idx]?.outcome ?? 'Portfolio deliverable',
    completionCriteria: `Pass the ${stream.shortName} checkpoint diagnostic at 80%+ and publish linked evidence.`,
    tasks: [
      { id: 't1', title: `Learn: ${p.topic.title}`, kind: 'Learn' as const, done: false },
      { id: 't2', title: `Practice: ${p.block.focus} drills`, kind: 'Practice' as const, done: false },
      { id: 't3', title: `Project: ${stream.sampleProjects[p.idx]?.title ?? 'Capstone build'}`, kind: 'Project' as const, done: false },
      { id: 't4', title: `Assessment: ${stream.shortName} checkpoint`, kind: 'Assessment' as const, done: false },
    ],
  }));

export const STREAM_ROADMAP: Record<AcademicStream, RoadmapMilestone[]> = {
  cs: buildStreamRoadmap(ACADEMIC_STREAMS[0]),
  ca: buildStreamRoadmap(ACADEMIC_STREAMS[1]),
  engineering: buildStreamRoadmap(ACADEMIC_STREAMS[2]),
  medical: buildStreamRoadmap(ACADEMIC_STREAMS[3]),
};

const buildStreamJobs = (stream: StreamMeta): JobOpportunity[] => {
  const careers = stream.careerDirections;
  const base = {
    location: 'Remote / Hybrid',
    workType: 'Hybrid' as const,
    roleAlignment: `role-${stream.id}`,
  };
  return [
    {
      ...base,
      id: `job-${stream.id}-1`,
      title: careers[0],
      company: `${stream.shortName}First Labs`,
      level: 'Mid-Senior',
      compensation: '₹28L – ₹40L · Equity',
      posted: '2d ago',
      requiredSkills: stream.subjects.slice(0, 3),
      applyUrl: `#apply-${stream.id}-1`,
      highlights: [
        `Lead ${stream.subjects[0]} initiatives across product surfaces`,
        `Own ${stream.careerDirections[0]} outcomes with measurable impact`,
      ],
    },
    {
      ...base,
      id: `job-${stream.id}-2`,
      title: `${stream.shortName} Specialist — Early Career`,
      company: 'Meridian Partners',
      level: 'Entry-Level',
      compensation: '₹12L – ₹18L',
      posted: '1d ago',
      requiredSkills: stream.subjects.slice(0, 2),
      applyUrl: `#apply-${stream.id}-2`,
      highlights: [
        `Rotational ownership of ${stream.subjects[0]} deliverables`,
        `Mentorship path toward ${stream.careerDirections[0]}`,
      ],
    },
    {
      ...base,
      workType: 'Remote',
      id: `job-${stream.id}-3`,
      title: `${stream.shortName} Intern — Applied Practice`,
      company: 'NorthGrid Systems',
      level: 'Internship',
      compensation: '₹45,000 / mo · PPO Track',
      posted: '4d ago',
      requiredSkills: stream.subjects.slice(0, 2),
      applyUrl: `#apply-${stream.id}-3`,
      highlights: [
        `Ship real ${stream.subjects[0]} work with staff mentors`,
        `Portfolio-ready evidence for ${stream.careerDirections[0]}`,
      ],
    },
    {
      ...base,
      id: `job-${stream.id}-4`,
      title: careers[1] ?? careers[0],
      company: 'Public Sector / Exam Track',
      location: 'Pan-India',
      level: 'Entry-Level',
      compensation: 'As per notification',
      posted: '1w ago',
      requiredSkills: stream.subjects.slice(0, 3),
      applyUrl: `#apply-${stream.id}-4`,
      highlights: [
        `Exam-pattern preparation aligned to ${stream.subjects.join(', ')}`,
        `Structured revision sprints via Prabodha Roadmap`,
      ],
    },
  ];
};

export const STREAM_JOBS: Record<AcademicStream, JobOpportunity[]> = {
  cs: buildStreamJobs(ACADEMIC_STREAMS[0]),
  ca: buildStreamJobs(ACADEMIC_STREAMS[1]),
  engineering: buildStreamJobs(ACADEMIC_STREAMS[2]),
  medical: buildStreamJobs(ACADEMIC_STREAMS[3]),
};

const STREAM_INTERVIEW_TYPES: Record<AcademicStream, InterviewQuestion['type'][]> = {
  cs: ['Role-Specific', 'Coding', 'Communication', 'Role-Specific'],
  ca: ['Role-Specific', 'Communication', 'Role-Specific', 'Communication'],
  engineering: ['Role-Specific', 'Coding', 'Communication', 'Role-Specific'],
  medical: ['Role-Specific', 'Communication', 'Role-Specific', 'Communication'],
};

const buildStreamInterviews = (stream: StreamMeta): InterviewQuestion[] =>
  STREAM_INTERVIEW_TYPES[stream.id].map((type, i) => {
    const subject = stream.subjects[i % stream.subjects.length];
    const topic = stream.recommendedTopics[i % stream.recommendedTopics.length];
    const career = stream.careerDirections[0];
    const prompts: Record<InterviewQuestion['type'], string> = {
      'Role-Specific': `Walk me through how you would apply ${subject} to a real ${career} engagement.`,
      Coding: `Solve a focused ${subject} problem and explain your reasoning and complexity trade-offs.`,
      Communication: `Explain ${subject} to a non-specialist stakeholder and justify your recommended approach.`,
    };
    return {
      id: `iv-${stream.id}-${i + 1}`,
      roleTrack: career,
      type,
      difficulty: (['Foundational', 'Intermediate', 'Senior'] as const)[i % 3],
      question: prompts[type],
      relatedSkill: subject,
      rubric: ['Structure & clarity', 'Domain accuracy', 'Applied reasoning'],
      sampleOutline: [
        `Frame the ${subject} problem and constraints`,
        `Reference ${topic.title} as the core concept`,
        'Give a concrete worked example',
        `Connect the answer to ${career} outcomes`,
      ].join(' → '),
    };
  });

export const STREAM_INTERVIEWS: Record<AcademicStream, InterviewQuestion[]> = {
  cs: buildStreamInterviews(ACADEMIC_STREAMS[0]),
  ca: buildStreamInterviews(ACADEMIC_STREAMS[1]),
  engineering: buildStreamInterviews(ACADEMIC_STREAMS[2]),
  medical: buildStreamInterviews(ACADEMIC_STREAMS[3]),
};

// ---------- Stream profile & knowledge-hub content ----------

export const STREAM_PROFILE_DEFAULTS: Record<AcademicStream, Partial<UserProfile>> = {
  cs: {
    roleTitle: 'Company Secretary Aspirant (ICSI)',
    intro:
      'Preparing for ICSI CS Professional with corporate laws, secretarial standards and board governance mastery.',
    education: 'B.Com — State University',
    experience: 'Corporate secretarial studies & ICSI module preparation',
    interests: ['Corporate Laws', 'Secretarial Standards', 'Compliance', 'Corporate Governance'],
  },
  ca: {
    roleTitle: 'Chartered Accountant Aspirant',
    intro:
      'Preparing for CA Final with Ind AS financial reporting, GST taxation and audit assurance mastery.',
    education: 'B.Com — State University',
    experience: '2 years in statutory audit and taxation',
    interests: ['Financial Reporting', 'GST', 'Auditing', 'Corporate Law'],
  },
  engineering: {
    roleTitle: 'GATE Engineering Aspirant',
    intro:
      'Cracking GATE Core with engineering mathematics, control systems and thermodynamics preparation.',
    education: 'B.Tech — State Engineering College',
    experience: 'Final-year GATE preparation track',
    interests: ['Engineering Mathematics', 'Control Systems', 'Thermodynamics', 'GATE'],
  },
  medical: {
    roleTitle: 'MBBS Graduate · NEET PG Aspirant',
    intro:
      'Preparing for NEET PG with clinical pharmacology, physiology and pathology mastery.',
    education: 'MBBS — State Medical University',
    experience: 'Clinical rotations and NEET PG preparation',
    interests: ['Pharmacology', 'Physiology', 'Pathology', 'Clinical Medicine'],
  },
};

const streamCardsFor = (stream: AcademicStream) =>
  STREAM_FLASHCARDS.filter((c) => c.stream === stream);

const buildStreamMcq = (stream: AcademicStream, seed: number) => {
  const cards = streamCardsFor(stream);
  const card = cards[seed % Math.max(1, cards.length)] ?? STREAM_FLASHCARDS[0];
  const pool = cards.filter((c) => c.id !== card.id);
  const distractors = [0, 1]
    .map((offset) => pool[(seed + offset) % Math.max(1, pool.length)]?.back)
    .filter((b): b is string => Boolean(b));
  const options = [card.back, ...distractors].slice(0, 3);
  while (options.length < 3) options.push('Review the core concept again');
  const correctIndex = seed % options.length;
  const tmp = options[0];
  options[0] = options[correctIndex];
  options[correctIndex] = tmp;
  return {
    question: card.front,
    options,
    correctIndex,
    explanation: card.back,
  };
};

export function getStreamArticles(stream: AcademicStream): KnowledgeArticle[] {
  const meta = ACADEMIC_STREAMS.find((s) => s.id === stream) ?? ACADEMIC_STREAMS[0];
  const [primary, secondary, tertiary] = meta.subjects;
  const topics = meta.recommendedTopics;
  const career = meta.careerDirections[0];
  const block = meta.studyBlocks[0];
  return [
    {
      id: `art-${stream}-1`,
      title: `Mastering ${primary}: A Structured ${meta.shortName} Study Framework`,
      category: 'Career',
      readMinutes: 8,
      progress: 0,
      relatedSkill: primary,
      author: `Prabodha Editorial · ${meta.shortName}`,
      published: 'Updated Nov 2026',
      excerpt: `A practical framework for ${primary.toLowerCase()} preparation aligned to ${career}.`,
      aiSummary: [
        `Anchor daily study inside your ${block.focus} block (${block.day}).`,
        `Connect every ${primary} concept to a concrete ${career} outcome.`,
        `Revisit ${secondary.toLowerCase()} weekly to strengthen cross-subject retention.`,
      ],
      body: [
        `${primary} rewards structured repetition. Map each concept to an exam-style question and a career application before moving on.`,
        `Use the ${block.day} ${block.focus} block for deep work on ${primary}, then reinforce it with ${topics[0].title}.`,
        `Track mastery against the ${career} benchmark and convert weak areas into focused practice drills.`,
      ],
    },
    {
      id: `art-${stream}-2`,
      title: `${secondary} Essentials: From Basics to Exam Readiness`,
      category: 'Architecture',
      readMinutes: 7,
      progress: 0,
      relatedSkill: secondary,
      author: `Prabodha Editorial · ${meta.shortName}`,
      published: 'Updated Nov 2026',
      excerpt: `Build a reliable ${secondary.toLowerCase()} foundation with high-yield revision checkpoints.`,
      aiSummary: [
        `Start with definitions and core mechanisms of ${secondary}.`,
        `Solve ${topics[1]?.title ?? topics[0].title} style problems under time pressure.`,
        `Link ${secondary} answers to ${career} scenarios in interviews.`,
      ],
      body: [
        `${secondary} forms the backbone of ${meta.shortName} assessments. Prioritize accuracy over speed until your recall is automatic.`,
        `Pair each study session with a flashcard drill so ${secondary} terminology stays sharp.`,
        `When you can explain ${secondary} without notes, you are ready for applied questions.`,
      ],
    },
    {
      id: `art-${stream}-3`,
      title: `Exam Strategy for ${meta.shortName}: Timeboxing, Revision & Mock Analysis`,
      category: 'System Design',
      readMinutes: 6,
      progress: 0,
      relatedSkill: tertiary,
      author: `Prabodha Editorial · ${meta.shortName}`,
      published: 'Updated Nov 2026',
      excerpt: `A repeatable exam-day protocol covering timeboxing, question triage and post-mock review.`,
      aiSummary: [
        `Allocate fixed time per section and never let one question stall the paper.`,
        `Review every wrong answer within 24 hours using your stream flashcards.`,
        `Simulate real conditions with timed mocks from the Assessment module.`,
      ],
      body: [
        `High scorers win on process, not just knowledge. Decide your triage order before the exam starts.`,
        `After each mock, log the exact concept that failed and schedule a ${block.focus} revision block for it.`,
        `Confidence comes from repeated exposure—pace your ${meta.studyBlocks.map((b) => b.focus).join(', ')} blocks consistently.`,
      ],
    },
    {
      id: `art-${stream}-4`,
      title: `From Study to Career: Packaging ${meta.shortName} Evidence for ${career}`,
      category: 'Career',
      readMinutes: 5,
      progress: 0,
      relatedSkill: primary,
      author: `Prabodha Editorial · ${meta.shortName}`,
      published: 'Updated Nov 2026',
      excerpt: `Turn ${primary} and ${secondary} mastery into portfolio evidence recruiters can verify.`,
      aiSummary: [
        `Document solved problems and mock scores as portfolio evidence.`,
        `Tailor your resume summary to ${career} requirements.`,
        `Prepare STAR-style answers linking ${primary} to real outcomes.`,
      ],
      body: [
        `Employers and examiners reward demonstrated competence. Capture every completed drill and project in your Evidence portfolio.`,
        `Your ${meta.sampleProjects[0].title} project is a strong talking point—rehearse explaining its decisions.`,
        `Align your next roadmap phase with the skills ${career} roles actually screen for.`,
      ],
    },
  ];
}

export function getStreamVideos(stream: AcademicStream): KnowledgeVideo[] {
  const meta = ACADEMIC_STREAMS.find((s) => s.id === stream) ?? ACADEMIC_STREAMS[0];
  const [primary, secondary] = meta.subjects;
  return [
    {
      id: `vid-${stream}-1`,
      title: `${primary} Walkthrough: ${meta.recommendedTopics[0].title} (12m)`,
      duration: '12:30',
      watchedPercent: 60,
      relatedSkill: primary,
      instructor: `Prabodha ${meta.shortName} Studio`,
      takeaways: [
        `Master ${meta.recommendedTopics[0].title} step-by-step`,
        `Connect ${primary} fundamentals to ${meta.careerDirections[0]} outcomes`,
      ],
    },
    {
      id: `vid-${stream}-2`,
      title: `${secondary} Deep Dive: Exam Pattern & High-Yield Shortcuts (15m)`,
      duration: '15:10',
      watchedPercent: 20,
      relatedSkill: secondary,
      instructor: `Prabodha ${meta.shortName} Lab`,
      takeaways: [
        `High-yield ${secondary} shortcuts for timed papers`,
        `Common traps in ${meta.careerDirections[0]} assessments`,
      ],
    },
    {
      id: `vid-${stream}-3`,
      title: `Communicating ${primary} in ${meta.careerDirections[0]} Interviews (11m)`,
      duration: '11:05',
      watchedPercent: 0,
      relatedSkill: primary,
      instructor: 'Career Readiness Lab',
      takeaways: [
        'Structure answers around constraints → options → trade-off',
        'Anchor claims in project evidence rather than buzzwords',
      ],
    },
  ];
}

export function getStreamGuides(stream: AcademicStream): KnowledgeGuide[] {
  const meta = ACADEMIC_STREAMS.find((s) => s.id === stream) ?? ACADEMIC_STREAMS[0];
  const [primary, secondary] = meta.subjects;
  return [
    {
      id: `guide-${stream}-1`,
      title: `${meta.shortName} Exam Readiness Checklist`,
      relatedSkill: primary,
      stepsCount: 5,
      summary: `Verify ${meta.subjects.join(', ')} coverage before your next mock assessment.`,
      checklist: [
        `Complete one timed drill inside every ${meta.studyBlocks[0].focus} block.`,
        `Review every missed ${primary} flashcard within 24 hours.`,
        `Attempt a full ${meta.careerDirections[0]} mock and log weak topics.`,
        `Update your Evidence portfolio with the latest solved problems.`,
        `Rehearse one ${meta.careerDirections[0]} interview answer out loud.`,
      ],
    },
    {
      id: `guide-${stream}-2`,
      title: `${primary} Revision Protocol`,
      relatedSkill: primary,
      stepsCount: 4,
      summary: `A spaced-repetition protocol for durable ${primary.toLowerCase()} mastery.`,
      checklist: [
        `Day 1: learn the concept and solve two exam-style questions.`,
        `Day 3: redo the questions from memory, then check the flashcard.`,
        `Day 7: teach the concept aloud and identify gaps.`,
        `Day 14: mixed-revision drill covering ${secondary} alongside ${primary}.`,
      ],
    },
  ];
}

export function getStreamDocuments(stream: AcademicStream): DocumentMock[] {
  const meta = ACADEMIC_STREAMS.find((s) => s.id === stream) ?? ACADEMIC_STREAMS[0];
  const [primary, secondary] = meta.subjects;
  return [
    {
      id: `doc-${stream}-1`,
      title: `${meta.shortName}_Exam_Syllabus_Handbook.pdf`,
      fileType: 'PDF Guide',
      pages: 12 + meta.subjects.length,
      overview: `Official-pattern ${meta.shortName} syllabus handbook covering ${meta.subjects.join(', ')} with exam-focused revision maps.`,
      keyConcepts: meta.subjects.slice(0, 4),
      relatedSkills: meta.subjects.slice(0, 4),
      suggestedQuestions: meta.recommendedTopics.slice(0, 3).map((t) => t.title),
      sampleAnswer: `A strong ${meta.shortName} answer links ${primary} fundamentals to ${meta.careerDirections[0]} outcomes with structured reasoning.`,
    },
    {
      id: `doc-${stream}-2`,
      title: `${primary}_Rapid_Revision_Notes.pdf`,
      fileType: 'PDF Notes',
      pages: 8,
      overview: `Condensed revision notes for ${primary} with high-yield points and common exam traps.`,
      keyConcepts: [primary, secondary ?? primary],
      relatedSkills: [primary],
      suggestedQuestions: [
        `Explain ${meta.recommendedTopics[0].title}`,
        `Compare key ideas in ${primary} and ${secondary ?? primary}`,
      ],
      sampleAnswer: `Structure your answer around definition, mechanism, application and a worked example tied to ${meta.careerDirections[0]}.`,
    },
  ];
}

export function getStreamLearningPaths(stream: AcademicStream): LearningPath[] {
  const meta = ACADEMIC_STREAMS.find((s) => s.id === stream) ?? ACADEMIC_STREAMS[0];
  const topicCount = meta.recommendedTopics.length;
  return meta.subjects.slice(0, 2).map((subject, pi) => ({
    id: `path-${stream}-${pi}`,
    title: `${meta.shortName} Core: ${subject}`,
    skillId: `stream-skill-${stream}-${pi}`,
    objective: `Build verified ${subject.toLowerCase()} capability for ${meta.careerDirections[0]}.`,
    level: 'Foundational → Intermediate',
    progress: pi === 0 ? 40 : 15,
    modules: [
      {
        id: `mod-${stream}-${pi}`,
        title: `${subject} Fundamentals`,
        lessons: [0, 1].map((li) => {
          const topic = meta.recommendedTopics[(pi + li) % topicCount];
          return {
            id: `les-${stream}-${pi}-${li}`,
            title: topic.title,
            duration: topic.duration,
            completed: pi === 0 && li === 0,
            objectives: [
              `Explain the core ideas behind ${topic.title}`,
              `Apply ${subject} concepts to ${meta.careerDirections[0]} scenarios`,
            ],
            explanation: [
              `${topic.title} is a ${topic.tag.toLowerCase()} focus area within ${subject}.`,
              `Connect it to your ${meta.studyBlocks[li % meta.studyBlocks.length].focus} practice block and verify with a quick recall check.`,
            ],
            takeaways: [
              `Revisit ${subject} flashcards after each session.`,
              `Log focus minutes to keep your ${meta.shortName} streak alive.`,
            ],
            knowledgeCheck: buildStreamMcq(stream, pi * 2 + li),
          };
        }),
      },
    ],
  }));
}

export interface StreamGraphData {
  nodes: GraphNode[];
  edges: GraphEdge[];
}

const STREAM_GRAPH_POSITIONS = [
  { x: 240, y: 140 },
  { x: 200, y: 290 },
  { x: 260, y: 420 },
];

export function getStreamGraph(
  stream: AcademicStream,
  identity: { name: string; careerTitle: string; experience?: string }
): StreamGraphData {
  const meta = ACADEMIC_STREAMS.find((s) => s.id === stream) ?? ACADEMIC_STREAMS[0];
  const skills = STREAM_SKILLS[stream];
  const projects = STREAM_PROJECTS[stream];
  const evidence = STREAM_EVIDENCE[stream];
  const roadmap = STREAM_ROADMAP[stream];
  const assessment = STREAM_ASSESSMENTS[stream];
  const path = getStreamLearningPaths(stream)[0];
  const currentMs = roadmap.find((m) => m.status === 'current') ?? roadmap[0];
  const biggestGap = [...skills].sort(
    (a, b) => b.targetLevel - b.currentLevel - (a.targetLevel - a.currentLevel)
  )[0];

  const skillNodes: GraphNode[] = skills.slice(0, 3).map((s, i) => ({
    id: `n-skill-${stream}-${i}`,
    label: s.name,
    category: 'SKILLS',
    x: STREAM_GRAPH_POSITIONS[i].x,
    y: STREAM_GRAPH_POSITIONS[i].y,
    subtitle: `${s.currentLevel} / ${s.targetLevel} Target`,
    status: s.state,
    details: s.missingSubskills.length
      ? `${s.description} Next gap: ${s.missingSubskills[0]}.`
      : s.description,
    linkedId: s.id,
  }));
  const gapNodeId =
    skillNodes.find((n) => n.label === biggestGap?.name)?.id ?? skillNodes[2]?.id;

  const nodes: GraphNode[] = [
    {
      id: 'n-identity',
      label: identity.name,
      category: 'IDENTITY',
      x: 450,
      y: 260,
      subtitle: `${meta.shortName} Learner`,
      status: 'Active Workspace',
      details: `${identity.experience ?? 'Focused study'} · ${meta.name} track · ${meta.subjects
        .slice(0, 3)
        .join(', ')}.`,
    },
    {
      id: 'n-career',
      label: identity.careerTitle,
      category: 'CAREER',
      x: 730,
      y: 170,
      subtitle: 'Target Role',
      status: biggestGap
        ? `${Math.max(0, 100 - (biggestGap.targetLevel - biggestGap.currentLevel))}% Aligned`
        : '50% Aligned',
      details: `Target role requiring ${skills[0]?.name ?? meta.subjects[0]}, ${
        skills[1]?.name ?? meta.subjects[1]
      }, and ${skills[2]?.name ?? meta.subjects[2]} mastery.`,
      linkedId: meta.defaultCareerId,
    },
    ...skillNodes,
    {
      id: 'n-knowledge',
      label: path.title,
      category: 'KNOWLEDGE',
      x: 450,
      y: 80,
      subtitle: `${path.progress}% Complete`,
      status: 'In Progress',
      details: path.modules[0]?.title ?? `${meta.shortName} learning path.`,
      linkedId: path.id,
    },
    {
      id: 'n-exp',
      label: projects[0]?.title ?? meta.sampleProjects[0].title,
      category: 'EXPERIENCE',
      x: 660,
      y: 350,
      subtitle: 'Active Project',
      status: projects[0]?.status ?? 'In Progress',
      details: projects[0]?.description ?? meta.sampleProjects[0].outcome,
      linkedId: projects[0]?.id,
    },
    {
      id: 'n-assess',
      label: assessment.title,
      category: 'ASSESSMENT',
      x: 450,
      y: 440,
      subtitle: 'Stream Diagnostic',
      status: 'Available',
      details: assessment.objective,
      linkedId: assessment.id,
    },
    {
      id: 'n-evidence',
      label: evidence[0]?.title ?? meta.sampleProjects[0].title,
      category: 'EVIDENCE',
      x: 740,
      y: 460,
      subtitle: 'Portfolio Evidence',
      status: evidence[0] ? (evidence[0].isPublic ? 'Public Portfolio' : 'Private') : 'Private',
      details: evidence[0]?.description ?? meta.sampleProjects[0].outcome,
      linkedId: evidence[0]?.id,
    },
    {
      id: 'n-outcome',
      label: `${currentMs.phase} Milestone`,
      category: 'OUTCOMES',
      x: 720,
      y: 70,
      subtitle: 'Current Milestone',
      status:
        currentMs.status === 'current'
          ? 'In Progress'
          : currentMs.status === 'completed'
            ? 'Completed'
            : 'Upcoming',
      details: currentMs.title,
      linkedId: currentMs.id,
    },
  ];

  const edges: GraphEdge[] = [
    { from: 'n-identity', to: 'n-career', strength: 'strong', label: 'Target' },
    ...skillNodes.map((n) => ({
      from: 'n-identity',
      to: n.id,
      strength: (n.id === gapNodeId ? 'gap' : 'strong') as GraphEdge['strength'],
      ...(n.id === gapNodeId ? { label: 'Priority Gap' } : {}),
    })),
    { from: 'n-knowledge', to: skillNodes[0]?.id ?? 'n-career', strength: 'strong' },
    ...skillNodes.map((n) => ({
      from: n.id,
      to: 'n-career',
      strength: (n.id === gapNodeId ? 'gap' : 'strong') as GraphEdge['strength'],
      ...(n.id === gapNodeId && biggestGap
        ? { label: `Needs +${biggestGap.targetLevel - biggestGap.currentLevel}%` }
        : {}),
    })),
    { from: 'n-exp', to: skillNodes[0]?.id ?? 'n-career', strength: 'moderate' },
    { from: 'n-exp', to: 'n-evidence', strength: 'strong' },
    { from: 'n-assess', to: skillNodes[0]?.id ?? 'n-career', strength: 'strong' },
    { from: 'n-assess', to: skillNodes[1]?.id ?? 'n-career', strength: 'moderate' },
    { from: 'n-career', to: 'n-outcome', strength: 'strong' },
    { from: 'n-exp', to: 'n-outcome', strength: 'moderate' },
  ];

  return { nodes, edges };
}

export interface StreamActivityItem {
  id: string;
  title: string;
  meta: string;
  time: string;
  route: 'portfolio' | 'assessment' | 'learn' | 'projects';
}

export function getStreamActivityFeed(stream: AcademicStream): StreamActivityItem[] {
  const meta = ACADEMIC_STREAMS.find((s) => s.id === stream) ?? ACADEMIC_STREAMS[0];
  const projects = STREAM_PROJECTS[stream];
  const evidence = STREAM_EVIDENCE[stream];
  const assessment = STREAM_ASSESSMENTS[stream];
  const path = getStreamLearningPaths(stream)[0];
  const lesson = path.modules[0]?.lessons[0];
  return [
    {
      id: `act-${stream}-1`,
      title: `Portfolio Evidence: ${evidence[0]?.title ?? projects[0].title}`,
      meta: `Evidence Portfolio · ${meta.subjects[0]}`,
      time: '2d ago',
      route: 'portfolio',
    },
    {
      id: `act-${stream}-2`,
      title: `Completed ${meta.shortName} Diagnostic`,
      meta: `Assessment · ${assessment.title}`,
      time: '4d ago',
      route: 'assessment',
    },
    {
      id: `act-${stream}-3`,
      title: `Lesson: ${lesson?.title ?? meta.recommendedTopics[0].title}`,
      meta: `Personalized Learning · ${path.title}`,
      time: '5d ago',
      route: 'learn',
    },
    {
      id: `act-${stream}-4`,
      title: `Project Studio: ${projects[0]?.title ?? meta.sampleProjects[0].title}`,
      meta: `Project Studio · ${meta.shortName} Capstone Track`,
      time: '1w ago',
      route: 'projects',
    },
  ];
}
