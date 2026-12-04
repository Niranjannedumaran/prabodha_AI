import { AssessmentItem } from './prabodhaData';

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
    name: 'Computer Science (CS)',
    shortName: 'CS',
    tagline: 'Software, Algorithms, Web & AI Systems',
    description:
      'Programming, Data Structures & Algorithms, Web & Backend Engineering, Databases, AI/ML, coding diagnostics, and technical interviews.',
    subjects: [
      'Programming & TypeScript',
      'Data Structures & Algorithms',
      'Web & Backend Architecture',
      'Database Systems',
      'AI & Machine Learning',
    ],
    careerDirections: [
      'Senior Frontend Systems Engineer',
      'AI Product Engineer',
      'Design Systems Architect',
    ],
    defaultCareerId: 'senior-frontend-systems',
    accentHex: '#8B2CF5',
    badgeTone: 'violet',
    recommendedTopics: [
      { title: 'Designing Predictable State Boundaries in React', duration: '15m', tag: 'Architecture' },
      { title: 'Indexing & Query Planning in Relational Databases', duration: '18m', tag: 'Databases' },
      { title: 'Graph-Grounded Streaming UI Patterns for AI Agents', duration: '12m', tag: 'AI & ML' },
    ],
    studyBlocks: [
      { day: 'Mon–Tue', focus: 'DSA & Coding Drills', minutes: 45 },
      { day: 'Wed–Thu', focus: 'System Design & Frontend Architecture', minutes: 45 },
      { day: 'Fri–Sat', focus: 'Project Studio & Mock Interviews', minutes: 60 },
    ],
    sampleProjects: [
      { title: 'Token-Driven Design System Core', level: 'Intermediate', outcome: 'Published UI Kit + Accessibility Audit' },
      { title: 'Distributed Telemetry Dashboard', level: 'Advanced', outcome: 'Performance & Caching Benchmark' },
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
    topic: 'React Architecture',
    front: 'When should state stay local vs. move to Context or URL params?',
    back: 'URL params for shareable/reload-safe view state; Context for distant sibling coordination; local state for ephemeral UI drafts.',
  },
  {
    id: 'fc-cs-2',
    stream: 'cs',
    topic: 'Web Performance',
    front: 'What target threshold defines a "Good" Interaction to Next Paint (INP)?',
    back: 'INP at or below 200 milliseconds at the 75th percentile of page loads.',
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
    title: 'CS Stream: Algorithms & Systems Aptitude',
    skillCoverage: ['React Component Architecture', 'TypeScript Type Systems'],
    questionCount: 2,
    illustrativeDuration: '5 mins',
    status: 'recommended',
    objective: 'Calibrate core CS data structures, complexity, and frontend state trade-offs.',
    rules: ['Immediate diagnostic feedback', 'Updates Assessment History'],
    questions: [
      {
        id: 'csq-1',
        skill: 'TypeScript Type Systems',
        topic: 'Complexity & Lookup',
        question: 'Which data structure gives O(1) average lookup and preserves insertion order in JavaScript?',
        options: ['Array.prototype.find', 'Map', 'Binary Search Tree', 'Linked List'],
        correctIndex: 1,
        explanation: 'Map provides O(1) average key lookup while preserving insertion order.',
      },
      {
        id: 'csq-2',
        skill: 'React Component Architecture',
        topic: 'Concurrency',
        question: 'Which React hook marks a state update as non-urgent so typing stays responsive?',
        options: ['useLayoutEffect', 'useTransition', 'useRef', 'useImperativeHandle'],
        correctIndex: 1,
        explanation: 'useTransition keeps urgent input updates responsive while deferring heavy list re-renders.',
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
