import { ACADEMIC_STREAMS } from '../data/streamsData';
import { ASSESSMENTS, CAREER_ROLES, INITIAL_EVIDENCE, INITIAL_SKILLS } from '../data/prabodhaData';
import { JOB_OPPORTUNITIES, KNOWLEDGE_ARTICLES } from '../data/careerStudioData';
import { AdminRole, AuditLogEntry } from '../admin/types/admin';

export const SHARED_STORE_KEY = 'prabodha_shared_platform_store_v2';
export const STORE_UPDATE_EVENT = 'prabodha-store-updated';

export interface PlanEntitlements {
  mentorTurnsPerDay: number;
  assessmentsPerMonth: number;
  canViewOnline: boolean;
  canSaveOffline: boolean;
  canAccessPremiumResources: boolean;
  maxOfflineResources: number;
  offlineExpiryPolicy: 'none' | '30-days' | 'subscription-end';
}

export interface SubscriptionPlanRecord {
  id: string;
  slug: string;
  name: string;
  description: string;
  monthlyPriceInr: number;
  annualPriceInr: number;
  trialDays: number;
  discountPercent: number;
  features: string[];
  quotas: PlanEntitlements;
  status: 'active' | 'disabled' | 'archived';
  version: number;
  updatedAt: string;
}

export type LearningResourceType =
  | 'pyq'
  | 'notes'
  | 'study_material'
  | 'answer_key'
  | 'solution'
  | 'syllabus'
  | 'question_bank'
  | 'practice_set'
  | 'mock_test'
  | 'reference'
  | 'video';

export interface ResourceVersionSnapshot {
  version: number;
  updatedAt: string;
  fileName?: string;
  fileSizeBytes?: number;
  note: string;
}

export interface LearningResourceRecord {
  id: string;
  title: string;
  description: string;
  resourceType: LearningResourceType;
  streamId: string;
  exam: string;
  subject: string;
  chapter?: string;
  topic?: string;
  paperCode?: string;
  year?: number;
  session?: string;
  paperType?: string;
  language: string;
  tags: string[];
  author: string;
  fileName?: string;
  mimeType?: string;
  fileSizeBytes?: number;
  hasBlob?: boolean;
  textContent?: string;
  externalUrl?: string;
  linkedPaperId?: string;
  accessType: 'free' | 'subscription';
  allowedPlans: string[];
  allowOffline: boolean;
  allowExternalDownload: false;
  stage: 'Draft' | 'Review' | 'Published' | 'Archived';
  version: number;
  versions: ResourceVersionSnapshot[];
  uploadedAt: string;
  publishedAt?: string;
  expiresAt?: string;
}

export interface ResourceCollectionRecord {
  id: string;
  title: string;
  description: string;
  streamId: string;
  exam: string;
  resourceIds: string[];
  stage: 'Draft' | 'Published' | 'Archived';
  createdAt: string;
}

export interface StudentRecord {
  id: string;
  name: string;
  email: string;
  streamId: string;
  cohort: string;
  planId: string;
  planSlug: string;
  subscriptionStatus: 'active' | 'trial' | 'paused' | 'cancelled' | 'expired' | 'revoked';
  billingCycle: 'monthly' | 'annual';
  renewalDate: string;
  isComplimentary: boolean;
  accountStatus: 'Active' | 'Suspended' | 'Archived';
  readiness: number;
  xp: number;
  region: string;
  referralCode: string;
  createdAt: string;
}

export interface InvoiceRecord {
  id: string;
  studentId: string;
  studentName: string;
  planId: string;
  planName: string;
  amountInr: number;
  couponCode: string | null;
  referralRewardId?: string | null;
  discountInr: number;
  status: 'paid' | 'pending' | 'failed' | 'refunded';
  createdAt: string;
}

export interface CouponRecord {
  id: string;
  code: string;
  discountType: 'fixed' | 'percent';
  discountValue: number;
  maxDiscountInr: number;
  minPurchaseInr: number;
  startsAt: string;
  expiresAt: string;
  maxRedemptions: number;
  redemptionCount: number;
  allowedPlans: string[];
  allowedStreams: string[];
  status: 'active' | 'disabled' | 'archived';
}

export interface ReferralCampaignRecord {
  id: string;
  name: string;
  codePrefix: string;
  requiredQualifiedReferrals: number;
  rewardType: 'subscription_discount';
  rewardValue: number; // percentage, e.g., 15
  minEligibility: string;
  repeatRewards: boolean;
  allowStacking: boolean;
  rewardExpiryDays: number;
  expiresAt: string;
  enabled: boolean;
}

export interface ReferralEntryRecord {
  id: string;
  campaignId: string;
  referrerUserId: string;
  referrerEmail: string;
  referredUserId: string;
  referredName: string;
  referredEmail: string;
  referralCode: string;
  region: string;
  status: 'invited' | 'joined' | 'pending' | 'qualified' | 'ineligible';
  createdAt: string;
  qualifiedAt?: string;
}

export interface ReferralRewardRecord {
  id: string;
  userId: string;
  campaignId: string;
  campaignName: string;
  referralCountRequired: number;
  discountPercentage: number;
  status: 'locked' | 'available' | 'redeemed' | 'expired';
  redeemedSubscriptionId?: string;
  createdAt: string;
  redeemedAt?: string;
  expiresAt: string;
}

export interface StreamRecord {
  id: string;
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  subjects: string[];
  careerDirections: string[];
  status: 'Published' | 'Draft' | 'Archived';
}

export interface CohortRecord {
  id: string;
  name: string;
  streamId: string;
  learnerCount: number;
  status: 'Active' | 'Archived';
}

export interface CurriculumRecord {
  id: string;
  title: string;
  streamId: string;
  category: string;
  readMinutes: number;
  stage: 'Draft' | 'Review' | 'Approved' | 'Published' | 'Archived';
  version: number;
  summary: string;
  objectives: string[];
  order: number;
}

export interface AssessmentQuestionRecord {
  id: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  marks: number;
}

export interface AssessmentRecord {
  id: string;
  title: string;
  streamId: string;
  skillName: string;
  questionCount: number;
  durationMin: number;
  passingPercent: number;
  attemptLimit: number;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  status: 'Published' | 'Draft' | 'Archived';
  version: number;
  questions: AssessmentQuestionRecord[];
}

export interface SkillTaxonomyRecord {
  id: string;
  name: string;
  category: string;
  targetLevel: number;
  state: string;
  verificationMethod: string;
  retired: boolean;
}

export interface CareerRoleRecord {
  id: string;
  title: string;
  domain: string;
  category: string;
  interestArea: string;
  status: 'Published' | 'Draft';
}

export interface JobRecord {
  id: string;
  title: string;
  company: string;
  location: string;
  level: string;
  workType: string;
  compensation: string;
  requiredSkills: string[];
  eligibility: string;
  expiresAt: string;
  status: 'Published' | 'Draft' | 'Archived';
}

export interface PortfolioReviewRecord {
  id: string;
  studentName: string;
  title: string;
  relatedSkill: string;
  reviewStatus: 'Pending' | 'Verified' | 'Changes Requested' | 'Rejected';
}

export interface CommunityReportRecord {
  id: string;
  targetUser: string;
  room: string;
  reason: string;
  status: 'Pending' | 'Resolved' | 'Suspended';
  reportedAt: string;
}

export interface NotificationRecord {
  id: string;
  title: string;
  audience: string;
  cohortTarget: string;
  channel: 'In-App';
  status: 'Published' | 'Scheduled' | 'Draft';
  createdAt: string;
}

export interface StaffMemberRecord {
  id: string;
  name: string;
  email: string;
  role: AdminRole;
  department: string;
  mfaEnabled: boolean;
  status: 'Active' | 'Suspended';
}

export interface AppDataState {
  plans: SubscriptionPlanRecord[];
  students: StudentRecord[];
  invoices: InvoiceRecord[];
  coupons: CouponRecord[];
  referralCampaigns: ReferralCampaignRecord[];
  referrals: ReferralEntryRecord[];
  referralRewards: ReferralRewardRecord[];
  streams: StreamRecord[];
  cohorts: CohortRecord[];
  curriculum: CurriculumRecord[];
  resources: LearningResourceRecord[];
  resourceCollections: ResourceCollectionRecord[];
  bookmarkedResourceIds: string[];
  assessments: AssessmentRecord[];
  skills: SkillTaxonomyRecord[];
  careerRoles: CareerRoleRecord[];
  jobs: JobRecord[];
  portfolioReviews: PortfolioReviewRecord[];
  communityReports: CommunityReportRecord[];
  notifications: NotificationRecord[];
  staff: StaffMemberRecord[];
  settings: {
    strictPortalIsolation: boolean;
    signupSplashEnabled: boolean;
    maintenanceBanner: boolean;
    aiTutorEnabled: boolean;
    maxFreeMentorTurns: number;
  };
  auditLogs: AuditLogEntry[];
}

export function createSeedData(): AppDataState {
  const now = new Date().toISOString();
  return {
    plans: [
      {
        id: 'plan-free',
        slug: 'free',
        name: 'Starter Free',
        description: 'Core personal growth graph, daily 15m focus cadence, and limited AI Mentor turns.',
        monthlyPriceInr: 0,
        annualPriceInr: 0,
        trialDays: 0,
        discountPercent: 0,
        features: ['Overview & Growth Graph', 'Daily 15m Learn & Practice', '10 AI Mentor turns/day'],
        quotas: {
          mentorTurnsPerDay: 10,
          assessmentsPerMonth: 2,
          canViewOnline: true,
          canSaveOffline: false,
          canAccessPremiumResources: false,
          maxOfflineResources: 0,
          offlineExpiryPolicy: 'none',
        },
        status: 'active',
        version: 1,
        updatedAt: now,
      },
      {
        id: 'plan-student',
        slug: 'student',
        name: 'Student Pro (-30%)',
        description: 'Diagnostics, Project Studio, Evidence Portfolio, and Career Studio for learners.',
        monthlyPriceInr: 349,
        annualPriceInr: 3490,
        trialDays: 7,
        discountPercent: 30,
        features: ['Unlimited Diagnostics', 'Project Studio & Portfolio', 'Career & ATS Resume Builder'],
        quotas: {
          mentorTurnsPerDay: 100,
          assessmentsPerMonth: 50,
          canViewOnline: true,
          canSaveOffline: true,
          canAccessPremiumResources: true,
          maxOfflineResources: 25,
          offlineExpiryPolicy: 'subscription-end',
        },
        status: 'active',
        version: 1,
        updatedAt: now,
      },
      {
        id: 'plan-pro',
        slug: 'pro',
        name: 'Prabodha Pro',
        description: 'Complete Personal Intelligence & Career OS with priority AI Mentor and analytics.',
        monthlyPriceInr: 499,
        annualPriceInr: 4990,
        trialDays: 14,
        discountPercent: 0,
        features: ['All Student Pro features', 'Priority AI Agent Workflows', 'Advanced Growth Analytics & Exports'],
        quotas: {
          mentorTurnsPerDay: 500,
          assessmentsPerMonth: 999,
          canViewOnline: true,
          canSaveOffline: true,
          canAccessPremiumResources: true,
          maxOfflineResources: 250,
          offlineExpiryPolicy: 'subscription-end',
        },
        status: 'active',
        version: 1,
        updatedAt: now,
      },
    ],
    students: [
      {
        id: 'stu-1',
        name: 'Alex Rivera',
        email: 'alex.rivera@example.com',
        streamId: 'cs',
        cohort: 'CS-Exec-2026',
        planId: 'plan-free',
        planSlug: 'free',
        subscriptionStatus: 'active',
        billingCycle: 'monthly',
        renewalDate: '2027-01-06',
        isComplimentary: false,
        accountStatus: 'Active',
        readiness: 78,
        xp: 4723,
        region: 'Maharashtra',
        referralCode: 'PRAB-ALEX',
        createdAt: now,
      },
      {
        id: 'stu-2',
        name: 'Ananya Sharma',
        email: 'ananya.s@example.com',
        streamId: 'ca',
        cohort: 'CA-Inter-Q4',
        planId: 'plan-pro',
        planSlug: 'pro',
        subscriptionStatus: 'active',
        billingCycle: 'annual',
        renewalDate: '2027-12-06',
        isComplimentary: false,
        accountStatus: 'Active',
        readiness: 84,
        xp: 5190,
        region: 'Karnataka',
        referralCode: 'PRAB-ANAN',
        createdAt: now,
      },
      {
        id: 'stu-3',
        name: 'Rohan Deshmukh',
        email: 'rohan.d@example.com',
        streamId: 'engineering',
        cohort: 'GATE-2026-A',
        planId: 'plan-free',
        planSlug: 'free',
        subscriptionStatus: 'active',
        billingCycle: 'monthly',
        renewalDate: '2027-01-06',
        isComplimentary: false,
        accountStatus: 'Active',
        readiness: 69,
        xp: 3120,
        region: 'Delhi NCR',
        referralCode: 'PRAB-ROHA',
        createdAt: now,
      },
      {
        id: 'stu-4',
        name: 'Priya Menon',
        email: 'priya.m@example.com',
        streamId: 'medical',
        cohort: 'NEET-PG-26',
        planId: 'plan-pro',
        planSlug: 'pro',
        subscriptionStatus: 'trial',
        billingCycle: 'monthly',
        renewalDate: '2026-12-20',
        isComplimentary: false,
        accountStatus: 'Active',
        readiness: 91,
        xp: 6410,
        region: 'Tamil Nadu',
        referralCode: 'PRAB-PRIY',
        createdAt: now,
      },
    ],
    invoices: [
      { id: 'inv-1001', studentId: 'stu-2', studentName: 'Ananya Sharma', planId: 'plan-pro', planName: 'Prabodha Pro', amountInr: 4490, couponCode: 'FLAT100', referralRewardId: null, discountInr: 500, status: 'paid', createdAt: '2026-12-03' },
    ],
    coupons: [
      { id: 'cpn-1', code: 'PRABODHA20', discountType: 'percent', discountValue: 20, maxDiscountInr: 200, minPurchaseInr: 199, startsAt: '2026-01-01', expiresAt: '2027-12-31', maxRedemptions: 500, redemptionCount: 12, allowedPlans: ['student', 'pro'], allowedStreams: [], status: 'active' },
      { id: 'cpn-2', code: 'FLAT100', discountType: 'fixed', discountValue: 100, maxDiscountInr: 100, minPurchaseInr: 349, startsAt: '2026-01-01', expiresAt: '2027-12-31', maxRedemptions: 250, redemptionCount: 4, allowedPlans: ['student', 'pro'], allowedStreams: [], status: 'active' },
    ],
    referralCampaigns: [
      {
        id: 'refc-default',
        name: 'Refer 5 Friends · Unlock 15% Off',
        codePrefix: 'PRAB',
        requiredQualifiedReferrals: 5,
        rewardType: 'subscription_discount',
        rewardValue: 15,
        minEligibility: 'New unique learner completes signup and onboarding verification',
        repeatRewards: true,
        allowStacking: false,
        rewardExpiryDays: 90,
        expiresAt: '2027-12-31',
        enabled: true,
      },
    ],
    referrals: [
      {
        id: 'ref-1',
        campaignId: 'refc-default',
        referrerUserId: 'stu-1',
        referrerEmail: 'alex.rivera@example.com',
        referredUserId: 'usr-ref-1',
        referredName: 'Neha K.',
        referredEmail: 'neha.k@example.com',
        referralCode: 'PRAB-ALEX',
        region: 'Maharashtra',
        status: 'qualified',
        createdAt: '2026-12-01',
        qualifiedAt: '2026-12-02',
      },
      {
        id: 'ref-2',
        campaignId: 'refc-default',
        referrerUserId: 'stu-1',
        referrerEmail: 'alex.rivera@example.com',
        referredUserId: 'usr-ref-2',
        referredName: 'Siddharth M.',
        referredEmail: 'sid.m@example.com',
        referralCode: 'PRAB-ALEX',
        region: 'Karnataka',
        status: 'qualified',
        createdAt: '2026-12-03',
        qualifiedAt: '2026-12-04',
      },
      {
        id: 'ref-3',
        campaignId: 'refc-default',
        referrerUserId: 'stu-1',
        referrerEmail: 'alex.rivera@example.com',
        referredUserId: 'usr-ref-3',
        referredName: 'Tanvi R.',
        referredEmail: 'tanvi.r@example.com',
        referralCode: 'PRAB-ALEX',
        region: 'Delhi NCR',
        status: 'pending',
        createdAt: '2026-12-05',
      },
    ],
    referralRewards: [],
    streams: ACADEMIC_STREAMS.map((s) => ({
      id: s.id,
      name: s.name,
      shortName: s.shortName,
      tagline: s.tagline,
      description: s.description,
      subjects: [...s.subjects],
      careerDirections: [...s.careerDirections],
      status: 'Published',
    })),
    cohorts: [
      { id: 'coh-1', name: 'CS-Exec-2026', streamId: 'cs', learnerCount: 142, status: 'Active' },
      { id: 'coh-2', name: 'CA-Inter-Q4', streamId: 'ca', learnerCount: 215, status: 'Active' },
      { id: 'coh-3', name: 'GATE-2026-A', streamId: 'engineering', learnerCount: 318, status: 'Active' },
      { id: 'coh-4', name: 'NEET-PG-26', streamId: 'medical', learnerCount: 189, status: 'Active' },
    ],
    curriculum: KNOWLEDGE_ARTICLES.map((a, i) => ({
      id: a.id,
      title: a.title,
      streamId: i % 4 === 0 ? 'cs' : i % 4 === 1 ? 'ca' : i % 4 === 2 ? 'engineering' : 'medical',
      category: a.category,
      readMinutes: a.readMinutes,
      progress: i === 0 ? 0 : 100,
      relatedSkill: a.relatedSkill || a.category,
      author: a.author,
      published: i === 0 ? 'Review' : 'Published',
      excerpt: a.excerpt,
      aiSummary: a.aiSummary ?? [`Study framework for ${a.category.toLowerCase()} preparation.`],
      body: a.body ?? [`${a.excerpt} A structured study framework for mastering core concepts.`],
    })),
    resources: [
      {
        id: 'res-pyq-cs-2025',
        title: 'CS Executive — Corporate & Management Accounting (June 2025)',
        description: 'Official June 2025 examination question paper with structured section breakdown.',
        resourceType: 'pyq',
        streamId: 'cs',
        exam: 'CS Executive',
        subject: 'Corporate & Economic Laws',
        paperCode: 'CS-EXEC-422',
        year: 2025,
        session: 'June Session',
        paperType: 'Previous Year Question Paper',
        language: 'English',
        tags: ['PYQ', '2025', 'CS Executive'],
        author: 'Prabodha Academic Board',
        textContent:
          '<h3>CS Executive — June 2025 Question Paper</h3><p><strong>Time Allowed:</strong> 3 Hours · <strong>Max Marks:</strong> 100</p><ul><li><strong>Q1.</strong> Explain Secretarial Standard SS-1 quorum &amp; notice requirements for Board Meetings.</li><li><strong>Q2.</strong> Compute share capital buy-back limits under Section 68 of the Companies Act, 2013.</li><li><strong>Q3.</strong> Draft a compliance checklist for annual ROC filing (AOC-4 &amp; MGT-7).</li></ul>',
        accessType: 'free',
        allowedPlans: ['free', 'student', 'pro'],
        allowOffline: true,
        allowExternalDownload: false,
        stage: 'Published',
        version: 1,
        versions: [{ version: 1, updatedAt: '2026-12-01', note: 'Initial published paper' }],
        uploadedAt: '2026-12-01',
        publishedAt: '2026-12-01',
      },
      {
        id: 'res-key-cs-2025',
        title: 'CS Executive — June 2025 Answer Key & Marking Scheme',
        description: 'Step-by-step marking scheme and statutory section references for June 2025 paper.',
        resourceType: 'answer_key',
        streamId: 'cs',
        exam: 'CS Executive',
        subject: 'Corporate & Economic Laws',
        year: 2025,
        session: 'June Session',
        language: 'English',
        tags: ['Answer Key', '2025'],
        author: 'Prabodha Academic Board',
        linkedPaperId: 'res-pyq-cs-2025',
        textContent:
          '<h3>Answer Key — June 2025</h3><ul><li><strong>Q1:</strong> Cite SS-1 Para 1.3.7 (minimum 7 days notice) and Section 174 (quorum 1/3rd or 2 directors).</li><li><strong>Q2:</strong> Maximum 25% of aggregate paid-up capital and free reserves in a financial year.</li></ul>',
        accessType: 'subscription',
        allowedPlans: ['student', 'pro'],
        allowOffline: true,
        allowExternalDownload: false,
        stage: 'Published',
        version: 1,
        versions: [{ version: 1, updatedAt: '2026-12-02', note: 'Verified answer key' }],
        uploadedAt: '2026-12-02',
        publishedAt: '2026-12-02',
      },
      {
        id: 'res-notes-ca-indas',
        title: 'CA Final — Ind AS 115 Revenue Recognition Revision Notes',
        description: 'High-yield 5-step model summary sheet with journal entry illustrations.',
        resourceType: 'notes',
        streamId: 'ca',
        exam: 'CA Final',
        subject: 'Financial Reporting (Ind AS)',
        chapter: 'Chapter 4 · Ind AS 115',
        topic: 'Five-Step Revenue Model',
        language: 'English',
        tags: ['Notes', 'Ind AS', 'Revision'],
        author: 'CA Faculty Team',
        textContent:
          '<h3>Ind AS 115 — Five-Step Model</h3><ol><li>Identify the contract(s) with a customer.</li><li>Identify the performance obligations.</li><li>Determine the transaction price.</li><li>Allocate the transaction price to performance obligations.</li><li>Recognise revenue when (or as) the entity satisfies a performance obligation.</li></ol>',
        accessType: 'free',
        allowedPlans: ['free', 'student', 'pro'],
        allowOffline: true,
        allowExternalDownload: false,
        stage: 'Published',
        version: 1,
        versions: [{ version: 1, updatedAt: '2026-12-03', note: 'Published revision notes' }],
        uploadedAt: '2026-12-03',
        publishedAt: '2026-12-03',
      },
      {
        id: 'res-pyq-eng-gate',
        title: 'GATE Engineering Mathematics — 2024 Solved Paper',
        description: 'Linear Algebra, Calculus & Probability PYQs with complete worked solutions.',
        resourceType: 'pyq',
        streamId: 'engineering',
        exam: 'GATE',
        subject: 'Engineering Mathematics',
        paperCode: 'GATE-EM-24',
        year: 2024,
        session: 'Feb Session',
        paperType: 'Previous Year Question Paper',
        language: 'English',
        tags: ['GATE', '2024', 'Math'],
        author: 'Engineering Faculty',
        textContent:
          '<h3>GATE 2024 — Engineering Mathematics</h3><p>Includes 15 solved eigenvalue, Laplace transform, and Bayes theorem questions.</p>',
        accessType: 'subscription',
        allowedPlans: ['student', 'pro'],
        allowOffline: true,
        allowExternalDownload: false,
        stage: 'Published',
        version: 1,
        versions: [{ version: 1, updatedAt: '2026-12-03', note: 'Initial publish' }],
        uploadedAt: '2026-12-03',
        publishedAt: '2026-12-03',
      },
      {
        id: 'res-notes-med-pharm',
        title: 'NEET PG — Autonomic Pharmacology Formula & Drug Chart',
        description: 'Concise high-yield drug classification table and clinical vignette cues.',
        resourceType: 'study_material',
        streamId: 'medical',
        exam: 'NEET PG',
        subject: 'Pharmacology & Therapeutics',
        chapter: 'Autonomic Nervous System',
        language: 'English',
        tags: ['NEET PG', 'Pharmacology', 'Chart'],
        author: 'Medical Editorial Team',
        textContent:
          '<h3>ANS Pharmacology Quick Chart</h3><p><strong>Cholinergics:</strong> Pilocarpine (glaucoma), Neostigmine (myasthenia gravis). <strong>Anticholinergics:</strong> Atropine (organophosphate antidote).</p>',
        accessType: 'free',
        allowedPlans: ['free', 'student', 'pro'],
        allowOffline: true,
        allowExternalDownload: false,
        stage: 'Published',
        version: 1,
        versions: [{ version: 1, updatedAt: '2026-12-04', note: 'Published study chart' }],
        uploadedAt: '2026-12-04',
        publishedAt: '2026-12-04',
      },
    ],
    resourceCollections: [
      {
        id: 'col-cs-pyq',
        title: 'CS Executive Complete PYQ & Key Pack',
        description: 'Bundled June 2025 question paper and verified answer key.',
        streamId: 'cs',
        exam: 'CS Executive',
        resourceIds: ['res-pyq-cs-2025', 'res-key-cs-2025'],
        stage: 'Published',
        createdAt: '2026-12-02',
      },
    ],
    bookmarkedResourceIds: ['res-pyq-cs-2025'],
    assessments: ASSESSMENTS.map((a) => ({
      id: a.id,
      title: a.title,
      streamId: 'cs',
      skillName: a.skillCoverage[0] ?? 'Core',
      questionCount: a.questions.length,
      durationMin: 15,
      passingPercent: 70,
      attemptLimit: 3,
      difficulty: 'Intermediate',
      status: 'Published',
      version: 1,
      questions: a.questions.map((q) => ({
        id: q.id,
        prompt: q.question,
        options: q.options,
        correctIndex: q.correctIndex,
        explanation: q.explanation,
        marks: 10,
      })),
    })),
    skills: INITIAL_SKILLS.map((s) => ({
      id: s.id,
      name: s.name,
      category: s.category,
      targetLevel: s.targetLevel,
      state: s.state,
      verificationMethod: 'Diagnostic + Project Evidence',
      retired: false,
    })),
    careerRoles: CAREER_ROLES.map((r) => ({
      id: r.id,
      title: r.title,
      domain: r.domain,
      category: r.category,
      interestArea: r.interestArea,
      status: 'Published',
    })),
    jobs: JOB_OPPORTUNITIES.map((j) => ({
      id: j.id,
      title: j.title,
      company: j.company,
      location: j.location,
      level: j.level,
      workType: j.workType,
      compensation: j.compensation,
      requiredSkills: [...j.requiredSkills],
      eligibility: 'Verified stream learners & graduates',
      expiresAt: '2027-06-30',
      status: 'Published',
    })),
    portfolioReviews: INITIAL_EVIDENCE.filter((e) => e.isPublic).map((e) => ({
      id: e.id,
      studentName: 'Alex Rivera',
      title: e.title,
      relatedSkill: e.relatedSkill,
      reviewStatus: 'Pending',
    })),
    communityReports: [
      { id: 'rep-01', targetUser: 'user_914', room: 'CS Executive Study Room', reason: 'Off-topic spam links', status: 'Pending', reportedAt: '18m ago' },
      { id: 'rep-02', targetUser: 'user_302', room: 'GATE Mechanical Prep', reason: 'Harassment flag in thread', status: 'Pending', reportedAt: '1h ago' },
    ],
    notifications: [
      { id: 'not-1', title: 'Invite 5 friends & unlock 15% off your next subscription!', audience: 'All Streams', cohortTarget: 'All Cohorts', channel: 'In-App', status: 'Published', createdAt: 'Today' },
    ],
    staff: [
      { id: 'adm-1', name: 'Dr. Kavitha Rao', email: 'kavitha.admin@prabodha.ai', role: 'super_admin', department: 'Platform Governance', mfaEnabled: true, status: 'Active' },
      { id: 'adm-2', name: 'Vikramaditya Nair', email: 'vikram.ops@prabodha.ai', role: 'platform_admin', department: 'Platform Operations', mfaEnabled: true, status: 'Active' },
      { id: 'adm-3', name: 'Meera Kulkarni', email: 'meera.academics@prabodha.ai', role: 'academic_ops', department: 'Academic Operations', mfaEnabled: true, status: 'Active' },
      { id: 'adm-4', name: 'Siddharth Verma', email: 'siddharth.content@prabodha.ai', role: 'content_manager', department: 'Curriculum & Content', mfaEnabled: true, status: 'Active' },
      { id: 'adm-5', name: 'Neha Deshpande', email: 'neha.mod@prabodha.ai', role: 'moderator', department: 'Community Trust & Safety', mfaEnabled: true, status: 'Active' },
      { id: 'adm-6', name: 'Arjun Menon', email: 'arjun.analyst@prabodha.ai', role: 'analyst', department: 'Insights & Telemetry', mfaEnabled: false, status: 'Active' },
    ],
    settings: {
      strictPortalIsolation: true,
      signupSplashEnabled: true,
      maintenanceBanner: false,
      aiTutorEnabled: true,
      maxFreeMentorTurns: 10,
    },
    auditLogs: [
      {
        id: 'aud-1',
        actorName: 'Dr. Kavitha Rao',
        actorRole: 'super_admin',
        action: 'Platform Governance Policy Initialized',
        resource: 'settings',
        target: 'Platform Configuration',
        severity: 'info',
        timestamp: 'Just now',
      },
    ],
  };
}

export function loadAppDataStore(): AppDataState {
  if (typeof window === 'undefined') return createSeedData();
  try {
    const raw = window.localStorage.getItem(SHARED_STORE_KEY);
    if (!raw) {
      const seed = createSeedData();
      window.localStorage.setItem(SHARED_STORE_KEY, JSON.stringify(seed));
      return seed;
    }
    return JSON.parse(raw) as AppDataState;
  } catch {
    return createSeedData();
  }
}

export function saveAppDataStore(next: AppDataState): AppDataState {
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(SHARED_STORE_KEY, JSON.stringify(next));
      window.dispatchEvent(new CustomEvent(STORE_UPDATE_EVENT));
    } catch {
      // Ignore quota/storage errors
    }
  }
  return next;
}

export function resetAppDataStore(): AppDataState {
  const seed = createSeedData();
  return saveAppDataStore(seed);
}

export function subscribeAppDataStore(callback: (state: AppDataState) => void): () => void {
  if (typeof window === 'undefined') return () => {};
  const onLocal = () => callback(loadAppDataStore());
  const onStorage = (e: StorageEvent) => {
    if (e.key === SHARED_STORE_KEY) callback(loadAppDataStore());
  };
  window.addEventListener(STORE_UPDATE_EVENT, onLocal);
  window.addEventListener('storage', onStorage);
  return () => {
    window.removeEventListener(STORE_UPDATE_EVENT, onLocal);
    window.removeEventListener('storage', onStorage);
  };
}
