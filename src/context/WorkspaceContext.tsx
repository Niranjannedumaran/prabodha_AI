import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  INITIAL_PROFILE,
  INITIAL_CONVERSATIONS,
  CAREER_ROLES,
  UserProfile,
  SkillItem,
  ProjectItem,
  EvidenceItem,
  RoadmapMilestone,
  MentorConversation,
  MentorMode,
  LearningPath,
} from '../data/prabodhaData';
import {
  ApplicationStage,
  INITIAL_APPLICATIONS,
  JobApplication,
} from '../data/careerStudioData';
import type { HttpErrorCode } from '../components/system/ErrorPage';
import type { ToastTone } from '../components/system/NotificationToast';
import {
  ACADEMIC_STREAMS,
  AcademicStream,
  STREAM_EVIDENCE,
  STREAM_PROFILE_DEFAULTS,
  STREAM_PROJECTS,
  STREAM_ROADMAP,
  STREAM_SKILLS,
  getStreamLearningPaths,
} from '../data/streamsData';

export type AppScreen =
  | 'overview'
  | 'growth'
  | 'career'
  | 'skills'
  | 'community'
  | 'learn'
  | 'practice'
  | 'assessment'
  | 'mentor'
  | 'projects'
  | 'portfolio'
  | 'roadmap'
  | 'analytics'
  | 'referrals'
  | 'offline-library'
  | 'profile'
  | 'settings';

export type AppMode = 'marketing' | 'auth' | 'app';
export type PlanTier = 'free' | 'student' | 'pro';

export interface GoalItem {
  id: string;
  title: string;
  horizon: 'Short-Term' | 'Long-Term';
  deadline: string;
  done: boolean;
}

export interface WorkExperienceItem {
  id: string;
  role: string;
  org: string;
  period: string;
  summary: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  year: string;
}

export interface UploadedDocItem {
  id: string;
  name: string;
  size: string;
  uploadedAt: string;
}

export interface AssessmentHistoryItem {
  id: string;
  title: string;
  score: number;
  date: string;
  stream: AcademicStream;
}

export interface InterviewHistoryItem {
  id: string;
  question: string;
  type: string;
  score: number;
  date: string;
}

export interface AuthSession {
  name: string;
  email: string;
  expiresAt: number;
}

export interface SubscriptionRecord {
  tier: PlanTier;
  method: 'Card' | 'UPI' | 'Free';
  detail: string;
  amountPaid: number;
  txId: string;
  date: string;
  cardBrand?: string;
  cardLast4?: string;
}

export interface GamificationBadge {
  id: string;
  title: string;
  hint: string;
  earned: boolean;
  xpBonus: number;
}

export interface DailyQuest {
  id: string;
  title: string;
  description: string;
  xpReward: number;
  done: boolean;
  route: AppScreen;
  ctaLabel: string;
}

interface NotificationItem {
  id: string;
  title: string;
  detail: string;
  time: string;
  read: boolean;
  route?: AppScreen;
  category?: NotificationCategory;
}

export type NotificationCategory =
  | 'dailyPriorities'
  | 'skillGapAlerts'
  | 'jobAlerts'
  | 'interviewReminders'
  | 'agentTasks'
  | 'roadmapMilestones'
  | 'weeklySummary';

export interface NotificationPrefs {
  dailyPriorities: boolean;
  skillGapAlerts: boolean;
  jobAlerts: boolean;
  interviewReminders: boolean;
  agentTasks: boolean;
  roadmapMilestones: boolean;
  weeklySummary: boolean;
}

const DEFAULT_NOTIFICATION_PREFS: NotificationPrefs = {
  dailyPriorities: true,
  skillGapAlerts: true,
  jobAlerts: true,
  interviewReminders: true,
  agentTasks: true,
  roadmapMilestones: true,
  weeklySummary: true,
};

export interface DailyFocusEntry {
  day: string;
  minutes: number;
}

interface WorkspaceContextValue {
  mode: AppMode;
  setMode: (mode: AppMode) => void;
  screen: AppScreen;
  navigateTo: (screen: AppScreen, selectedId?: string) => void;
  selectedContextId: string | null;
  setSelectedContextId: (id: string | null) => void;

  profile: UserProfile;
  updateProfile: (patch: Partial<UserProfile>) => void;
  setTargetCareer: (careerId: string) => void;

  skills: SkillItem[];
  updateSkillLevel: (skillId: string, newLevel: number, newState?: SkillItem['state']) => void;

  learningPaths: LearningPath[];
  toggleLessonComplete: (pathId: string, lessonId: string) => void;

  projects: ProjectItem[];
  toggleProjectTask: (projectId: string, milestoneId: string, taskId: string) => void;
  updateProjectNotes: (projectId: string, notes: string) => void;
  startProject: (projectId: string) => void;

  evidence: EvidenceItem[];
  toggleEvidencePublic: (evidenceId: string) => void;
  addEvidence: (item: Omit<EvidenceItem, 'id'>) => void;

  roadmap: RoadmapMilestone[];
  toggleRoadmapTask: (milestoneId: string, taskId: string) => void;

  conversations: MentorConversation[];
  sendMentorMessage: (convId: string, text: string, mode: MentorMode) => void;
  createConversation: (title?: string, relatedSkill?: string) => string;
  askMentorAbout: (opts: {
    title: string;
    relatedSkill: string;
    question: string;
    mode?: MentorMode;
  }) => void;

  notifications: NotificationItem[];
  markAllNotificationsRead: () => void;
  markNotificationRead: (id: string) => void;
  dismissNotification: (id: string) => void;
  clearNotifications: () => void;
  addNotification: (input: {
    title: string;
    detail: string;
    route?: AppScreen;
    category?: NotificationCategory;
  }) => void;
  notificationPrefs: NotificationPrefs;
  updateNotificationPrefs: (patch: Partial<NotificationPrefs>) => void;

  toastMessage: string | null;
  toastTone: ToastTone;
  toastUndo?: { label: string; onUndo: () => void };
  showToast: (msg: string, tone?: ToastTone, undo?: { label: string; onUndo: () => void }) => void;
  dismissToast: () => void;

  authTab: 'login' | 'signup';
  isAuthenticated: boolean;
  authSession: AuthSession | null;
  showSignupSplash: boolean;
  dismissSignupSplash: () => void;
  replayProductTour: () => void;
  guidedTourOpen: boolean;
  startGuidedTour: () => void;
  endGuidedTour: () => void;
  openAuth: (tab?: 'login' | 'signup') => void;
  completeAuth: (opts: { name: string; email: string; isNewSignup: boolean }) => void;
  signOut: () => void;
  errorCode: HttpErrorCode | null;
  setErrorCode: (code: HttpErrorCode | null) => void;

  weeklyFocus: DailyFocusEntry[];
  focusMinutesToday: number;
  streakDays: number;
  logFocusMinutes: (minutes: number) => void;
  resetDemoState: () => void;

  planTier: PlanTier;
  isProAccess: boolean;
  setPlanTier: (tier: PlanTier) => void;
  freePromptsRemaining: number;

  xp: number;
  level: number;
  levelTitle: string;
  xpIntoLevel: number;
  xpPerLevel: number;
  xpMultiplier: number;
  earnedBadges: GamificationBadge[];
  dailyQuests: DailyQuest[];
  dailyBonusClaimed: boolean;
  claimDailyBonus: () => void;
  awardXp: (amount: number, reason?: string) => void;

  completedPracticeIds: string[];
  completePracticeExercise: (exerciseId: string, correctBonus?: boolean) => void;

  subscription: SubscriptionRecord | null;
  checkoutOpen: boolean;
  checkoutTargetTier: 'student' | 'pro';
  openCheckout: (target?: 'student' | 'pro') => void;
  closeCheckout: () => void;
  completeCheckout: (record: SubscriptionRecord) => void;

  applications: JobApplication[];
  addApplication: (app: Omit<JobApplication, 'id'>) => void;
  updateApplicationStage: (id: string, stage: ApplicationStage) => void;
  updateApplicationNote: (id: string, notes: string) => void;
  savedJobIds: string[];
  toggleSaveJob: (jobId: string) => void;
  savedResourceIds: string[];
  toggleSaveResource: (resourceId: string) => void;
  readArticleIds: string[];
  markArticleRead: (articleId: string) => void;

  academicStream: AcademicStream;
  setAcademicStream: (stream: AcademicStream) => void;

  goals: GoalItem[];
  addGoal: (title: string, horizon: 'Short-Term' | 'Long-Term', deadline: string) => void;
  toggleGoal: (id: string) => void;
  workExperiences: WorkExperienceItem[];
  addWorkExperience: (item: Omit<WorkExperienceItem, 'id'>) => void;
  certifications: CertificationItem[];
  addCertification: (item: Omit<CertificationItem, 'id'>) => void;
  uploadedDocs: UploadedDocItem[];
  addUploadedDoc: (name: string, size: string) => void;
  assessmentHistory: AssessmentHistoryItem[];
  recordAssessmentResult: (title: string, score: number) => void;
  interviewHistory: InterviewHistoryItem[];
  recordInterviewAttempt: (question: string, type: string, score: number) => void;
  savedConvIds: string[];
  toggleSaveConversation: (convId: string) => void;
}

const WorkspaceContext = createContext<WorkspaceContextValue | undefined>(undefined);

const DEFAULT_WEEKLY_FOCUS: DailyFocusEntry[] = [
  { day: 'Mon', minutes: 15 },
  { day: 'Tue', minutes: 22 },
  { day: 'Wed', minutes: 18 },
  { day: 'Thu', minutes: 15 },
  { day: 'Fri', minutes: 25 },
  { day: 'Sat', minutes: 16 },
  { day: 'Sun', minutes: 10 },
];

const STATE_STORAGE_KEY = 'prabodha_v2_workspace_state';
const AUTH_SESSION_KEY = 'prabodha_v2_auth_session';
const AUTH_SESSION_TTL_MS = 10 * 60 * 1000;
const FREE_MENTOR_TURNS_PER_DAY = 5;

function loadValidAuthSession(): AuthSession | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(AUTH_SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as AuthSession;
    if (!parsed || typeof parsed.expiresAt !== 'number' || parsed.expiresAt <= Date.now()) {
      window.localStorage.removeItem(AUTH_SESSION_KEY);
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

function loadSavedState(): {
  skills?: SkillItem[];
  roadmap?: RoadmapMilestone[];
  weeklyFocus?: DailyFocusEntry[];
  planTier?: PlanTier;
  xp?: number;
  subscription?: SubscriptionRecord | null;
  applications?: JobApplication[];
  savedJobIds?: string[];
  savedResourceIds?: string[];
  readArticleIds?: string[];
  completedPracticeIds?: string[];
  dailyBonusClaimed?: boolean;
  academicStream?: AcademicStream;
  goals?: GoalItem[];
  workExperiences?: WorkExperienceItem[];
  certifications?: CertificationItem[];
  uploadedDocs?: UploadedDocItem[];
  assessmentHistory?: AssessmentHistoryItem[];
  interviewHistory?: InterviewHistoryItem[];
  savedConvIds?: string[];
  notificationPrefs?: NotificationPrefs;
} | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(STATE_STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    window.localStorage.removeItem(STATE_STORAGE_KEY);
    return null;
  }
}

function parseHashRoute(): {
  mode: AppMode;
  screen: AppScreen;
  authTab: 'login' | 'signup';
  errorCode: HttpErrorCode | null;
  pendingScreen: AppScreen | null;
} {
  if (typeof window === 'undefined') {
    return {
      mode: 'marketing',
      screen: 'overview',
      authTab: 'login',
      errorCode: null,
      pendingScreen: null,
    };
  }
  const hasSession = Boolean(loadValidAuthSession());
  const path = window.location.pathname.replace(/\/+$/, '');
  if (path === '/dashboard' || path === '/app') {
    return hasSession
      ? { mode: 'app', screen: 'overview', authTab: 'login', errorCode: null, pendingScreen: null }
      : { mode: 'auth', screen: 'overview', authTab: 'login', errorCode: null, pendingScreen: 'overview' };
  }
  if (path === '/login') {
    return { mode: 'auth', screen: 'overview', authTab: 'login', errorCode: null, pendingScreen: null };
  }
  if (path === '/signup') {
    return { mode: 'auth', screen: 'overview', authTab: 'signup', errorCode: null, pendingScreen: null };
  }
  const hash = window.location.hash.replace(/^#\/?/, '');
  if (hash === 'auth/signup' || hash === 'signup') {
    return { mode: 'auth', screen: 'overview', authTab: 'signup', errorCode: null, pendingScreen: null };
  }
  if (hash === 'auth/login' || hash === 'auth' || hash === 'login') {
    return { mode: 'auth', screen: 'overview', authTab: 'login', errorCode: null, pendingScreen: null };
  }
  if (hash.startsWith('error/')) {
    const rawCode = Number(hash.slice(6));
    const validCodes: HttpErrorCode[] = [
      400, 401, 403, 404, 408, 409, 410, 413, 422, 429, 500, 501, 502, 503, 504,
    ];
    const code = Number.isFinite(rawCode) && validCodes.includes(rawCode as HttpErrorCode)
      ? (rawCode as HttpErrorCode)
      : 404;
    return {
      mode: 'app',
      screen: 'overview',
      authTab: 'login',
      errorCode: code,
      pendingScreen: null,
    };
  }
  if (hash.startsWith('app/')) {
    const seg = hash.slice(4) as AppScreen;
    const valid: AppScreen[] = [
      'overview',
      'growth',
      'career',
      'skills',
      'community',
      'learn',
      'practice',
      'assessment',
      'mentor',
      'projects',
      'portfolio',
      'roadmap',
      'analytics',
      'referrals',
      'offline-library',
      'profile',
      'settings',
    ];
    const targetScreen = valid.includes(seg) ? seg : 'overview';
    return hasSession
      ? { mode: 'app', screen: targetScreen, authTab: 'login', errorCode: null, pendingScreen: null }
      : { mode: 'auth', screen: targetScreen, authTab: 'login', errorCode: null, pendingScreen: targetScreen };
  }
  if (hash === 'app') {
    return hasSession
      ? { mode: 'app', screen: 'overview', authTab: 'login', errorCode: null, pendingScreen: null }
      : { mode: 'auth', screen: 'overview', authTab: 'login', errorCode: null, pendingScreen: 'overview' };
  }
  return { mode: 'marketing', screen: 'overview', authTab: 'login', errorCode: null, pendingScreen: null };
}

export const WorkspaceProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const initial = parseHashRoute();
  const saved = loadSavedState();
  const [authSession, setAuthSession] = useState<AuthSession | null>(() => loadValidAuthSession());
  const [showSignupSplash, setShowSignupSplash] = useState(false);
  const [guidedTourOpen, setGuidedTourOpen] = useState(false);
  const [pendingScreen, setPendingScreen] = useState<AppScreen | null>(initial.pendingScreen);
  const [mode, setModeState] = useState<AppMode>(initial.mode);
  const [screen, setScreenState] = useState<AppScreen>(initial.screen);
  const [authTab, setAuthTab] = useState<'login' | 'signup'>(initial.authTab);
  const [errorCode, setErrorCodeState] = useState<HttpErrorCode | null>(initial.errorCode);
  const isAuthenticated = Boolean(authSession && authSession.expiresAt > Date.now());
  const [selectedContextId, setSelectedContextId] = useState<string | null>(null);
  const initialStream = saved?.academicStream ?? 'cs';
  const initialStreamMeta = ACADEMIC_STREAMS.find((s) => s.id === initialStream) ?? ACADEMIC_STREAMS[0];

  const [profile, setProfile] = useState<UserProfile>({
    ...INITIAL_PROFILE,
    ...STREAM_PROFILE_DEFAULTS[initialStream],
  });
  const [skills, setSkills] = useState<SkillItem[]>(saved?.skills ?? STREAM_SKILLS[initialStream]);
  const [learningPaths, setLearningPaths] = useState<LearningPath[]>(() =>
    getStreamLearningPaths(initialStream)
  );
  const [projects, setProjects] = useState<ProjectItem[]>(STREAM_PROJECTS[initialStream]);
  const [evidence, setEvidence] = useState<EvidenceItem[]>(STREAM_EVIDENCE[initialStream]);
  const [roadmap, setRoadmap] = useState<RoadmapMilestone[]>(
    saved?.roadmap ?? STREAM_ROADMAP[initialStream]
  );
  const [weeklyFocus, setWeeklyFocus] = useState<DailyFocusEntry[]>(
    saved?.weeklyFocus ?? DEFAULT_WEEKLY_FOCUS
  );
  const [planTier, setPlanTierState] = useState<PlanTier>(saved?.planTier ?? 'free');
  const [freePromptsRemaining, setFreePromptsRemaining] = useState<number>(5);
  const [xp, setXp] = useState<number>(saved?.xp ?? 1240);
  const [subscription, setSubscription] = useState<SubscriptionRecord | null>(
    saved?.subscription ?? null
  );
  const [checkoutOpen, setCheckoutOpen] = useState<boolean>(false);
  const [checkoutTargetTier, setCheckoutTargetTier] = useState<'student' | 'pro'>('student');
  const [applications, setApplications] = useState<JobApplication[]>(
    saved?.applications ?? INITIAL_APPLICATIONS
  );
  const [savedJobIds, setSavedJobIds] = useState<string[]>(saved?.savedJobIds ?? ['job-1']);
  const [savedResourceIds, setSavedResourceIds] = useState<string[]>(
    saved?.savedResourceIds ?? ['art-1', 'les-1']
  );
  const [readArticleIds, setReadArticleIds] = useState<string[]>(
    saved?.readArticleIds ?? ['art-3']
  );
  const [completedPracticeIds, setCompletedPracticeIds] = useState<string[]>(
    saved?.completedPracticeIds ?? []
  );
  const [dailyBonusClaimed, setDailyBonusClaimed] = useState<boolean>(
    saved?.dailyBonusClaimed ?? false
  );
  const [academicStream, setAcademicStreamState] = useState<AcademicStream>(initialStream);
  const [goals, setGoals] = useState<GoalItem[]>(
    saved?.goals ?? [
      {
        id: 'g-1',
        title: 'Raise weakest capability above 75% via verified diagnostic',
        horizon: 'Short-Term',
        deadline: 'This Month',
        done: false,
      },
      {
        id: 'g-2',
        title: 'Publish 3 evidence-backed deliverables in Portfolio & Resume',
        horizon: 'Long-Term',
        deadline: 'Q3 2027',
        done: false,
      },
    ]
  );
  const [workExperiences, setWorkExperiences] = useState<WorkExperienceItem[]>(
    saved?.workExperiences ?? [
      {
        id: 'wx-1',
        role: 'Company Secretary (CS Executive)',
        org: 'ICSI Aspirant',
        period: '2024 – Present',
        summary: 'Corporate laws, secretarial standards and ROC compliance preparation.',
      },
      {
        id: 'wx-2',
        role: 'Corporate Secretarial Intern',
        org: 'Meridian Corporate Services',
        period: '2023 (6 mos)',
        summary: 'Drafted board minutes and maintained statutory filing trackers.',
      },
    ]
  );
  const [certifications, setCertifications] = useState<CertificationItem[]>(
    saved?.certifications ?? [
      {
        id: 'cert-1',
        title: 'ICSI CS Executive — Corporate & Economic Laws',
        issuer: 'ICSI',
        year: '2026',
      },
    ]
  );
  const [uploadedDocs, setUploadedDocs] = useState<UploadedDocItem[]>(
    saved?.uploadedDocs ?? [
      { id: 'doc-up-1', name: 'Alex_Rivera_CS_Profile.pdf', size: '412 KB', uploadedAt: '2d ago' },
    ]
  );
  const [assessmentHistory, setAssessmentHistory] = useState<AssessmentHistoryItem[]>(
    saved?.assessmentHistory ?? [
      {
        id: 'ah-1',
        title: `${initialStreamMeta.shortName} Stream Diagnostic`,
        score: 68,
        date: 'Nov 18',
        stream: initialStream,
      },
    ]
  );
  const [interviewHistory, setInterviewHistory] = useState<InterviewHistoryItem[]>(
    saved?.interviewHistory ?? []
  );
  const [savedConvIds, setSavedConvIds] = useState<string[]>(saved?.savedConvIds ?? []);
  const [conversations, setConversations] = useState<MentorConversation[]>(INITIAL_CONVERSATIONS);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [toastTone, setToastTone] = useState<ToastTone>('success');
  const [toastUndo, setToastUndo] = useState<{ label: string; onUndo: () => void } | undefined>(undefined);

  const [notifications, setNotifications] = useState<NotificationItem[]>([
    {
      id: 'not-1',
      title: 'Today’s Priority Ready',
      detail: `Complete a ${initialStreamMeta.shortName} lesson to advance your roadmap phase.`,
      time: 'Just now',
      read: false,
      route: 'learn',
      category: 'dailyPriorities',
    },
    {
      id: 'not-2',
      title: 'Skill Gap Highlighted',
      detail: `${initialStreamMeta.subjects[0]} needs verification — run the ${initialStreamMeta.shortName} stream diagnostic.`,
      time: '2h ago',
      read: false,
      route: 'assessment',
      category: 'skillGapAlerts',
    },
  ]);
  const [notificationPrefs, setNotificationPrefs] = useState<NotificationPrefs>(
    saved?.notificationPrefs ?? DEFAULT_NOTIFICATION_PREFS
  );

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STATE_STORAGE_KEY,
        JSON.stringify({
          skills,
          roadmap,
          weeklyFocus,
          planTier,
          xp,
          subscription,
          applications,
          savedJobIds,
          savedResourceIds,
          readArticleIds,
          completedPracticeIds,
          dailyBonusClaimed,
          academicStream,
          goals,
          workExperiences,
          certifications,
          uploadedDocs,
          assessmentHistory,
          interviewHistory,
          savedConvIds,
          notificationPrefs,
        })
      );
    } catch {
      // Ignore quota/storage errors
    }
  }, [
    skills,
    roadmap,
    weeklyFocus,
    planTier,
    xp,
    subscription,
    applications,
    savedJobIds,
    savedResourceIds,
    readArticleIds,
    completedPracticeIds,
    dailyBonusClaimed,
    academicStream,
    goals,
    workExperiences,
    certifications,
    uploadedDocs,
    assessmentHistory,
    interviewHistory,
    savedConvIds,
    notificationPrefs,
  ]);

  const isProAccess = planTier === 'pro' || planTier === 'student';
  const xpPerLevel = 500;
  const level = Math.floor(xp / xpPerLevel) + 1;
  const xpIntoLevel = xp % xpPerLevel;
  const LEVEL_TITLES = [
    'Apprentice',
    'Explorer',
    'Craftsperson',
    'Systems Builder',
    'Architect',
    'Principal',
  ];
  const levelTitle = LEVEL_TITLES[Math.min(level - 1, LEVEL_TITLES.length - 1)];

  const focusMinutesToday = weeklyFocus[weeklyFocus.length - 1]?.minutes ?? 0;
  const streakDays = weeklyFocus.filter((d) => d.minutes >= 15).length;
  const xpMultiplier = streakDays >= 5 ? 1.25 : 1.0;

  const showToast = useCallback(
    (msg: string, tone: ToastTone = 'success', undo?: { label: string; onUndo: () => void }) => {
      setToastTone(tone);
      setToastUndo(undo);
      setToastMessage(msg);
    },
    []
  );

  const dismissToast = useCallback(() => {
    setToastMessage(null);
    setToastUndo(undefined);
  }, []);

  const addNotification = useCallback(
    (input: {
      title: string;
      detail: string;
      route?: AppScreen;
      category?: NotificationCategory;
    }) => {
      if (input.category && notificationPrefs[input.category] === false) return;
      setNotifications((prev) =>
        [
          {
            id: `not-${Date.now()}`,
            title: input.title,
            detail: input.detail,
            time: 'Just now',
            read: false,
            route: input.route,
            category: input.category,
          },
          ...prev,
        ].slice(0, 30)
      );
    },
    [notificationPrefs]
  );

  const updateNotificationPrefs = useCallback((patch: Partial<NotificationPrefs>) => {
    setNotificationPrefs((prev) => ({ ...prev, ...patch }));
  }, []);

  // Single XP pipeline. The toast/level-up side effects happen OUTSIDE the
  // state updater so React StrictMode's double-invoke cannot award twice.
  const awardXp = useCallback(
    (amount: number, reason?: string) => {
      const earned = Math.round(amount * xpMultiplier);
      const next = xp + earned;
      const prevLv = Math.floor(xp / xpPerLevel) + 1;
      const nextLv = Math.floor(next / xpPerLevel) + 1;
      setXp(next);
      if (nextLv > prevLv) {
        const nextTitle = LEVEL_TITLES[Math.min(nextLv - 1, LEVEL_TITLES.length - 1)];
        showToast(`LEVEL UP! Reached Lv ${nextLv} · ${nextTitle} (+${earned} XP)`);
      } else if (reason) {
        showToast(`+${earned} XP · ${reason}`);
      }
    },
    [xp, xpMultiplier, xpPerLevel, showToast]
  );

  const openCheckout = useCallback((target: 'student' | 'pro' = 'student') => {
    setCheckoutTargetTier(target);
    setCheckoutOpen(true);
  }, []);

  const closeCheckout = useCallback(() => setCheckoutOpen(false), []);

  const completeCheckout = useCallback(
    (record: SubscriptionRecord) => {
      setSubscription(record);
      setPlanTierState(record.tier);
      setFreePromptsRemaining(FREE_MENTOR_TURNS_PER_DAY);
      awardXp(200, 'Subscription activated');
      addNotification({
        title: 'Subscription Activated',
        detail: `${record.tier === 'student' ? 'Student (30% Off)' : 'Pro Edition'} is now active (${record.txId}).`,
        route: 'settings',
        category: 'agentTasks',
      });
    },
    [awardXp, addNotification]
  );

  const addApplication = useCallback(
    (app: Omit<JobApplication, 'id'>) => {
      const id = `app-${Date.now()}`;
      setApplications((prev) => [{ ...app, id }, ...prev]);
      awardXp(30, `Tracked ${app.roleTitle}`);
      addNotification({
        title: 'Application Tracked',
        detail: `${app.roleTitle} at ${app.company} added to your pipeline.`,
        route: 'career',
        category: 'jobAlerts',
      });
    },
    [awardXp, addNotification]
  );

  const updateApplicationStage = useCallback(
    (id: string, stage: ApplicationStage) => {
      const target = applications.find((a) => a.id === id);
      setApplications((prev) => prev.map((a) => (a.id === id ? { ...a, stage } : a)));
      showToast(`Application moved to ${stage}.`);
      if (target) {
        addNotification({
          title: 'Application Stage Updated',
          detail: `${target.roleTitle} at ${target.company} is now ${stage}.`,
          route: 'career',
          category: 'jobAlerts',
        });
      }
    },
    [showToast, addNotification, applications]
  );

  const updateApplicationNote = useCallback((id: string, recruiterNotes: string) => {
    setApplications((prev) =>
      prev.map((a) => (a.id === id ? { ...a, recruiterNotes } : a))
    );
  }, []);

  const toggleSaveJob = useCallback(
    (jobId: string) => {
      setSavedJobIds((prev) =>
        prev.includes(jobId) ? prev.filter((id) => id !== jobId) : [...prev, jobId]
      );
      showToast('Saved opportunities updated.');
    },
    [showToast]
  );

  const toggleSaveResource = useCallback(
    (resourceId: string) => {
      setSavedResourceIds((prev) =>
        prev.includes(resourceId)
          ? prev.filter((id) => id !== resourceId)
          : [...prev, resourceId]
      );
      showToast('Saved Knowledge Hub resources updated.');
    },
    [showToast]
  );

  const markArticleRead = useCallback(
    (articleId: string) => {
      if (readArticleIds.includes(articleId)) {
        showToast('Article already counted toward reading mastery.');
        return;
      }
      setReadArticleIds((prev) => (prev.includes(articleId) ? prev : [...prev, articleId]));
      awardXp(20, 'Article read');
    },
    [readArticleIds, awardXp, showToast]
  );

  const completePracticeExercise = useCallback(
    (exerciseId: string, correctBonus = false) => {
      if (completedPracticeIds.includes(exerciseId)) {
        showToast('Practice challenge re-verified.');
        return;
      }
      setCompletedPracticeIds((prev) =>
        prev.includes(exerciseId) ? prev : [...prev, exerciseId]
      );
      const total = correctBonus ? 50 : 35;
      awardXp(total, correctBonus ? 'Practice perfected' : 'Practice completed');
    },
    [completedPracticeIds, awardXp, showToast]
  );

  // Plan changes are a demo preview switcher only: it never creates a receipt.
  // Real activation flows through completeCheckout() so planTier and
  // subscription can never disagree.
  const setPlanTier = useCallback(
    (tier: PlanTier) => {
      setPlanTierState(tier);
      setFreePromptsRemaining(tier === 'free' ? 3 : FREE_MENTOR_TURNS_PER_DAY);
      showToast(
        tier === 'pro'
          ? 'Demo preview: Pro Edition UI previewed. Activate from Settings to create a real subscription.'
          : tier === 'student'
            ? 'Demo preview: Student (30% off) UI previewed. Activate from Settings to create a real subscription.'
            : 'Demo preview: Freemium UI restored.'
      );
    },
    [showToast]
  );

  const completedLessonsCount = learningPaths.reduce(
    (sum, p) => sum + p.modules.reduce((ms, m) => ms + m.lessons.filter((l) => l.completed).length, 0),
    0
  );
  const verifiedSkillsCount = skills.filter(
    (s) => s.state === 'Independently verified' || s.state === 'Evidence supported'
  ).length;

  const activeStreamShortName =
    ACADEMIC_STREAMS.find((s) => s.id === academicStream)?.shortName ?? 'CS';

  const dailyQuests: DailyQuest[] = [
    {
      id: 'q-article',
      title: 'Read 1 New Knowledge Article',
      description: `Open any curated ${activeStreamShortName} article in Learn Hub and mark it read.`,
      xpReward: 25,
      done: readArticleIds.length >= 2,
      route: 'learn',
      ctaLabel: 'Open Learn',
    },
    {
      id: 'q-practice',
      title: 'Complete 1 Practice Challenge',
      description: `Submit a ${activeStreamShortName} drill or scenario challenge in Practice.`,
      xpReward: 35,
      done: completedPracticeIds.length >= 1,
      route: 'practice',
      ctaLabel: 'Run Practice',
    },
    {
      id: 'q-focus',
      title: 'Hit 15m Daily Focus Sprint',
      description: 'Log at least 15 focused minutes today to lock your learning streak.',
      xpReward: 30,
      done: focusMinutesToday >= 15,
      route: 'overview',
      ctaLabel: 'Log +15m',
    },
  ];

  const claimDailyBonus = useCallback(() => {
    const allDone = dailyQuests.every((q) => q.done);
    if (!allDone) {
      showToast('Complete all 3 daily quests to unlock the +75 XP bonus chest.');
      return;
    }
    if (dailyBonusClaimed) {
      showToast('Today’s Daily Learning Chest is already claimed.');
      return;
    }
    setDailyBonusClaimed(true);
    awardXp(75, 'Daily Learning Chest claimed');
  }, [dailyQuests, dailyBonusClaimed, awardXp, showToast]);

  const earnedBadges: GamificationBadge[] = [
    {
      id: 'b-streak',
      title: 'Focus Cadence',
      hint: 'Hit 15m focus on 5+ days',
      earned: streakDays >= 5,
      xpBonus: 100,
    },
    {
      id: 'b-reader',
      title: 'Deep Reader',
      hint: 'Complete 2+ articles in Learn',
      earned: readArticleIds.length >= 2,
      xpBonus: 75,
    },
    {
      id: 'b-practice',
      title: 'Practice Striker',
      hint: 'Complete 1+ Practice Lab challenge',
      earned: completedPracticeIds.length >= 1,
      xpBonus: 90,
    },
    {
      id: 'b-courses',
      title: 'Course Builder',
      hint: 'Finish 2+ structured course lessons',
      earned: completedLessonsCount >= 2,
      xpBonus: 100,
    },
    {
      id: 'b-verified',
      title: 'Skill Verifier',
      hint: 'Verify 4+ core capabilities',
      earned: verifiedSkillsCount >= 4,
      xpBonus: 120,
    },
    {
      id: 'b-evidence',
      title: 'Proof Builder',
      hint: 'Publish 3+ portfolio artifacts',
      earned: evidence.length >= 3,
      xpBonus: 150,
    },
    {
      id: 'b-quest',
      title: 'Quest Finisher',
      hint: 'Claim the Daily Learning Chest',
      earned: dailyBonusClaimed,
      xpBonus: 125,
    },
    {
      id: 'b-pro',
      title: 'Pro Pioneer',
      hint: 'Activate Student or Pro edition',
      earned: isProAccess,
      xpBonus: 200,
    },
  ];

  const logFocusMinutes = useCallback(
    (minutes: number) => {
      const previousToday = weeklyFocus[weeklyFocus.length - 1]?.minutes ?? 0;
      setWeeklyFocus((prev) =>
        prev.map((entry, idx) =>
          idx === prev.length - 1 ? { ...entry, minutes: entry.minutes + minutes } : entry
        )
      );
      setXp((prev) => prev + minutes * 2);
      showToast(`Logged +${minutes}m focus (+${minutes * 2} XP).`);
      if (previousToday < 15 && previousToday + minutes >= 15) {
        addNotification({
          title: 'Daily Priority Complete',
          detail: 'You hit today’s 15-minute growth SLA. Keep the streak alive tomorrow.',
          route: 'overview',
          category: 'dailyPriorities',
        });
      }
    },
    [showToast, addNotification, weeklyFocus]
  );

  const resetDemoState = useCallback(() => {
    setSkills(STREAM_SKILLS[academicStream]);
    setRoadmap(STREAM_ROADMAP[academicStream]);
    setWeeklyFocus(DEFAULT_WEEKLY_FOCUS);
    setProfile({ ...INITIAL_PROFILE, ...STREAM_PROFILE_DEFAULTS[academicStream] });
    setLearningPaths(getStreamLearningPaths(academicStream));
    setCompletedPracticeIds([]);
    setDailyBonusClaimed(false);
    try {
      window.localStorage.removeItem(STATE_STORAGE_KEY);
    } catch {
      // Ignore
    }
    showToast('Workspace reset to baseline demo state.');
  }, [showToast, academicStream]);

  useEffect(() => {
    if (!toastMessage) return;
    const t = setTimeout(() => setToastMessage(null), 3200);
    return () => clearTimeout(t);
  }, [toastMessage]);

  useEffect(() => {
    const onHashChange = () => {
      const parsed = parseHashRoute();
      setModeState(parsed.mode);
      setScreenState(parsed.screen);
      setAuthTab(parsed.authTab);
      setErrorCodeState(parsed.errorCode);
      if (parsed.pendingScreen) setPendingScreen(parsed.pendingScreen);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Re-check 10-minute session validity periodically and on tab focus
  useEffect(() => {
    const checkExpiry = () => {
      const valid = loadValidAuthSession();
      if (!valid && authSession) {
        setAuthSession(null);
      }
    };
    const timer = window.setInterval(checkExpiry, 15000);
    window.addEventListener('focus', checkExpiry);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener('focus', checkExpiry);
    };
  }, [authSession]);

  const setErrorCode = useCallback((code: HttpErrorCode | null) => {
    setErrorCodeState(code);
    if (code !== null) {
      window.location.hash = `#/error/${code}`;
      window.scrollTo({ top: 0 });
    }
  }, []);

  const openAuth = useCallback((tab: 'login' | 'signup' = 'login') => {
    setErrorCodeState(null);
    setAuthTab(tab);
    setModeState('auth');
    window.location.hash = `#/auth/${tab}`;
    window.scrollTo({ top: 0 });
  }, []);

  const dismissSignupSplash = useCallback(() => {
    setShowSignupSplash(false);
  }, []);

  const startGuidedTour = useCallback(() => setGuidedTourOpen(true), []);
  const endGuidedTour = useCallback(() => setGuidedTourOpen(false), []);

  const replayProductTour = useCallback(() => {
    setShowSignupSplash(false);
    setGuidedTourOpen(true);
  }, []);

  const completeAuth = useCallback(
    ({ name, email, isNewSignup }: { name: string; email: string; isNewSignup: boolean }) => {
      const session: AuthSession = {
        name,
        email,
        expiresAt: Date.now() + AUTH_SESSION_TTL_MS,
      };
      try {
        window.localStorage.setItem(AUTH_SESSION_KEY, JSON.stringify(session));
      } catch {
        // Ignore storage errors
      }
      setAuthSession(session);
      setProfile((prev) => ({ ...prev, name }));
      if (isNewSignup) {
        setShowSignupSplash(true);
      }
      const destination = pendingScreen ?? 'overview';
      setPendingScreen(null);
      setErrorCodeState(null);
      setModeState('app');
      setScreenState(destination);
      window.location.hash = `#/app/${destination}`;
      window.scrollTo({ top: 0 });
      showToast(
        isNewSignup
          ? `Account created! Welcome to Prabodha AI, ${name}.`
          : `Welcome back, ${name}! Session active for 10 minutes.`,
        'success'
      );
    },
    [pendingScreen, showToast]
  );

  const signOut = useCallback(() => {
    try {
      window.localStorage.removeItem(AUTH_SESSION_KEY);
    } catch {
      // Ignore storage errors
    }
    setAuthSession(null);
    setShowSignupSplash(false);
    setPendingScreen(null);
    setErrorCodeState(null);
    setAuthTab('login');
    setModeState('auth');
    window.location.hash = '#/auth/login';
    window.scrollTo({ top: 0 });
    showToast('Signed out. Sign in anytime to reopen your workspace.', 'info');
  }, [showToast]);

  const setMode = useCallback((nextMode: AppMode) => {
    setErrorCodeState(null);
    if (nextMode === 'app') {
      const valid = loadValidAuthSession();
      if (!valid) {
        setAuthSession(null);
        setPendingScreen(screen);
        setAuthTab('login');
        setModeState('auth');
        window.location.hash = '#/auth/login';
        window.scrollTo({ top: 0 });
        return;
      }
    }
    setModeState(nextMode);
    if (nextMode === 'marketing') {
      if (
        window.location.pathname === '/dashboard' ||
        window.location.pathname === '/app' ||
        window.location.pathname === '/login' ||
        window.location.pathname === '/signup'
      ) {
        window.history.pushState({}, '', '/');
      }
      window.location.hash = '';
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (nextMode === 'auth') {
      window.location.hash = `#/auth/${authTab}`;
      window.scrollTo({ top: 0 });
    } else {
      window.location.hash = `#/app/${screen}`;
      window.scrollTo({ top: 0 });
    }
  }, [screen, authTab]);

  const navigateTo = useCallback((nextScreen: AppScreen, selectedId?: string) => {
    setErrorCodeState(null);
    const valid = loadValidAuthSession();
    if (!valid) {
      setAuthSession(null);
      setPendingScreen(nextScreen);
      setSelectedContextId(selectedId ?? null);
      setAuthTab('login');
      setModeState('auth');
      window.location.hash = '#/auth/login';
      window.scrollTo({ top: 0 });
      return;
    }
    setModeState('app');
    setScreenState(nextScreen);
    setSelectedContextId(selectedId ?? null);
    window.location.hash = `#/app/${nextScreen}`;
    window.scrollTo({ top: 0 });
  }, []);

  const updateProfile = useCallback(
    (patch: Partial<UserProfile>) => {
      setProfile((prev) => ({ ...prev, ...patch }));
      showToast('Profile preferences updated locally.');
    },
    [showToast]
  );

  const setTargetCareer = useCallback(
    (careerId: string) => {
      const role = CAREER_ROLES.find((r) => r.id === careerId);
      setProfile((prev) => ({ ...prev, targetCareerId: careerId }));
      if (role) {
        showToast(`Target direction updated to ${role.title}.`);
      }
    },
    [showToast]
  );

  const updateSkillLevel = useCallback(
    (skillId: string, newLevel: number, newState?: SkillItem['state']) => {
      setSkills((prev) =>
        prev.map((s) =>
          s.id === skillId
            ? {
              ...s,
              currentLevel: Math.min(100, Math.max(0, newLevel)),
              state: newState ?? s.state,
              lastAssessed: 'Today',
            }
            : s
        )
      );
    },
    []
  );

  const toggleLessonComplete = useCallback(
    (pathId: string, lessonId: string) => {
      let becameCompleted = false;
      setLearningPaths((prev) =>
        prev.map((path) => {
          if (path.id !== pathId) return path;
          const updatedModules = path.modules.map((mod) => ({
            ...mod,
            lessons: mod.lessons.map((les) => {
              if (les.id !== lessonId) return les;
              if (!les.completed) becameCompleted = true;
              return { ...les, completed: !les.completed };
            }),
          }));
          const allLessons = updatedModules.flatMap((m) => m.lessons);
          const doneCount = allLessons.filter((l) => l.completed).length;
          const progress = allLessons.length ? Math.round((doneCount / allLessons.length) * 100) : 0;
          return { ...path, modules: updatedModules, progress };
        })
      );
      if (becameCompleted) {
        awardXp(40, 'Lesson completed');
      } else {
        showToast('Learning progress updated.');
      }
    },
    [awardXp, showToast]
  );

  const toggleProjectTask = useCallback((projectId: string, milestoneId: string, taskId: string) => {
    setProjects((prev) =>
      prev.map((proj) => {
        if (proj.id !== projectId) return proj;
        const milestones = proj.milestones.map((m) =>
          m.id !== milestoneId
            ? m
            : {
              ...m,
              tasks: m.tasks.map((t) => (t.id === taskId ? { ...t, done: !t.done } : t)),
            }
        );
        const allTasks = milestones.flatMap((m) => m.tasks);
        const allDone = allTasks.length > 0 && allTasks.every((t) => t.done);
        return {
          ...proj,
          milestones,
          status: allDone ? 'completed' : 'in-progress',
        };
      })
    );
  }, []);

  const updateProjectNotes = useCallback((projectId: string, notes: string) => {
    setProjects((prev) => prev.map((p) => (p.id === projectId ? { ...p, notes } : p)));
  }, []);

  const startProject = useCallback(
    (projectId: string) => {
      setProjects((prev) =>
        prev.map((p) => (p.id === projectId && p.status === 'not-started' ? { ...p, status: 'in-progress' } : p))
      );
      showToast('Project opened in Project Studio.');
    },
    [showToast]
  );

  const toggleEvidencePublic = useCallback((evidenceId: string) => {
    setEvidence((prev) =>
      prev.map((e) => (e.id === evidenceId ? { ...e, isPublic: !e.isPublic } : e))
    );
  }, []);

  const addEvidence = useCallback(
    (item: Omit<EvidenceItem, 'id'>) => {
      const id = `ev-${Date.now()}`;
      setEvidence((prev) => [{ ...item, id }, ...prev]);
      showToast('Evidence added to your portfolio.');
    },
    [showToast]
  );

  const toggleRoadmapTask = useCallback((milestoneId: string, taskId: string) => {
    setRoadmap((prev) =>
      prev.map((ms) => {
        if (ms.id !== milestoneId) return ms;
        const target = ms.tasks.find((t) => t.id === taskId);
        const wasDone = target?.done ?? false;
        const tasks = ms.tasks.map((t) => (t.id === taskId ? { ...t, done: !t.done } : t));
        if (!wasDone) {
          setXp((x) => x + 25);
        }
        const allDone = tasks.every((t) => t.done);
        return {
          ...ms,
          tasks,
          status: allDone ? 'completed' : ms.status === 'completed' ? 'current' : ms.status,
        };
      })
    );
  }, []);

  const sendMentorMessage = useCallback(
    (convId: string, text: string, mentorMode: MentorMode) => {
      const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      const userMsg = {
        id: `u-${Date.now()}`,
        sender: 'user' as const,
        text,
        timestamp: now,
      };

      const targetRole =
        CAREER_ROLES.find((r) => r.id === profile.targetCareerId) ?? CAREER_ROLES[0];
      const avgReadiness = Math.round(
        skills.reduce((acc, s) => acc + s.currentLevel, 0) / Math.max(1, skills.length)
      );
      const strongest = [...skills].sort((a, b) => b.currentLevel - a.currentLevel)[0];
      const biggestGap = [...skills].sort(
        (a, b) => b.targetLevel - b.currentLevel - (a.targetLevel - a.currentLevel)
      )[0];
      const activeMs = roadmap.find((m) => m.status === 'current') ?? roadmap[0];
      const remainingTasks = activeMs.tasks.filter((t) => !t.done);
      const firstTask = remainingTasks[0]?.title ?? activeMs.evidenceRequirement;
      const secondTask = remainingTasks[1]?.title ?? activeMs.completionCriteria;

      const cleanedTopic = text.replace(/\s+/g, ' ').trim();
      const shortTopic = cleanedTopic.length > 90 ? `${cleanedTopic.slice(0, 90)}…` : cleanedTopic;

      const replyMap: Record<MentorMode, string> = {
        Learn: `Let’s break down **"${shortTopic}"** from first principles:\n\n1. **Core mechanism:** Isolate state transitions and layout structure so responsibilities stay predictable and testable.\n2. **Connection to your gap (${biggestGap.name} · ${biggestGap.currentLevel}%/${biggestGap.targetLevel}%):** Apply this directly inside ${activeMs.title} to strengthen your weakest signal.\n3. **Quick check:** Ask yourself what happens on slow networks or keyboard-only flows before finalizing the implementation.`,
        Practice: `Targeted 10-minute drill for **"${shortTopic}"**:\n\n1. Take one active unit from **${strongest.name}** (${strongest.currentLevel}%) and refactor it around clear contracts and explicit error states.\n2. Add one boundary test or benchmark check so the improvement is measurable.\n3. Mark the drill done in Practice Lab or log a +15m sprint to boost your ${streakDays}d cadence.`,
        Evaluate: `Readiness Calibration on **"${shortTopic}"** for **${targetRole.title}** (${avgReadiness}% overall):\n\n1. **Strongest proof:** ${strongest.name} at ${strongest.currentLevel}% (${strongest.state}).\n2. **Primary leverage gap:** ${biggestGap.name} at ${biggestGap.currentLevel}% vs ${biggestGap.targetLevel}% target.\n3. **Next verification step:** Pair this topic with a 6-minute diagnostic or measurable portfolio artifact.`,
        Plan: `Action Plan for **"${shortTopic}"** (${activeMs.phase}: ${activeMs.title}):\n\n1. **Immediate step:** ${firstTask}\n2. **Evidence target:** ${secondTask}\n3. **Skill impact:** Closing ${biggestGap.name} (${biggestGap.currentLevel}% → ${biggestGap.targetLevel}%) moves you directly toward ${targetRole.title}.`,
        Reflect: `Learning Reflection on **"${shortTopic}"** (${avgReadiness}% readiness · ${streakDays}d streak):\n\n1. You have reliable foundation strength in **${strongest.name}** (${strongest.currentLevel}%).\n2. Connecting this concept to **${biggestGap.name}** turns passive reading into verified skill growth.\n3. Capture a 2-sentence takeaway in Notes or Portfolio to lock in retention.`,
      };

      const mentorMsg = {
        id: `m-${Date.now() + 1}`,
        sender: 'mentor' as const,
        mode: mentorMode,
        text: replyMap[mentorMode],
        timestamp: now,
      };

      setConversations((prev) =>
        prev.map((c) =>
          c.id === convId
            ? { ...c, updatedAt: 'Just now', messages: [...c.messages, userMsg, mentorMsg] }
            : c
        )
      );
      if (planTier === 'free') {
        setFreePromptsRemaining((r) => Math.max(0, r - 1));
      }
    },
    [profile, skills, roadmap, focusMinutesToday, streakDays, planTier]
  );

  const createConversation = useCallback((title = 'New Growth Thread', relatedSkill = 'React Component Architecture') => {
    const id = `conv-${Date.now()}`;
    const newConv: MentorConversation = {
      id,
      title,
      updatedAt: 'Just now',
      relatedSkill,
      messages: [
        {
          id: `init-${Date.now()}`,
          sender: 'mentor',
          mode: 'Plan',
          text: `Started a new contextual thread linked to ${relatedSkill}. Choose a mode (Learn, Practice, Evaluate, Plan, Reflect) and ask anything.`,
          timestamp: 'Now',
        },
      ],
    };
    setConversations((prev) => [newConv, ...prev]);
    return id;
  }, []);

  const askMentorAbout = useCallback(
    (opts: { title: string; relatedSkill: string; question: string; mode?: MentorMode }) => {
      if (!isProAccess && freePromptsRemaining <= 0) {
        showToast('Free AI prompt limit reached. Upgrade to Student / Pro for unlimited Mentor access.');
        openCheckout('student');
        return;
      }
      const convId = createConversation(opts.title.slice(0, 42), opts.relatedSkill);
      sendMentorMessage(convId, opts.question, opts.mode ?? 'Learn');
      awardXp(10, 'AI Mentor inquiry');
      navigateTo('mentor', convId);
    },
    [
      isProAccess,
      freePromptsRemaining,
      showToast,
      openCheckout,
      createConversation,
      sendMentorMessage,
      awardXp,
      navigateTo,
    ]
  );

  const setAcademicStream = useCallback(
    (stream: AcademicStream) => {
      setAcademicStreamState(stream);
      const meta = ACADEMIC_STREAMS.find((s) => s.id === stream);
      if (meta) {
        setProfile((prev) => ({
          ...prev,
          targetCareerId: meta.defaultCareerId,
          ...STREAM_PROFILE_DEFAULTS[stream],
        }));
        setSkills(STREAM_SKILLS[stream]);
        setProjects(STREAM_PROJECTS[stream]);
        setEvidence(STREAM_EVIDENCE[stream]);
        setRoadmap(STREAM_ROADMAP[stream]);
        setLearningPaths(getStreamLearningPaths(stream));
        showToast(
          `Switched academic stream to ${meta.name}. Dashboard content refreshed for your stream.`,
          'success'
        );
      }
    },
    [showToast]
  );

  const addGoal = useCallback(
    (title: string, horizon: 'Short-Term' | 'Long-Term', deadline: string) => {
      setGoals((prev) => [{ id: `g-${Date.now()}`, title, horizon, deadline, done: false }, ...prev]);
      showToast('Goal added to your growth plan (+15 XP).', 'success');
      setXp((x) => x + 15);
    },
    [showToast]
  );

  const toggleGoal = useCallback((id: string) => {
    setGoals((prev) => prev.map((g) => (g.id === id ? { ...g, done: !g.done } : g)));
  }, []);

  const addWorkExperience = useCallback(
    (item: Omit<WorkExperienceItem, 'id'>) => {
      setWorkExperiences((prev) => [{ ...item, id: `wx-${Date.now()}` }, ...prev]);
      showToast('Experience entry added to timeline.', 'success');
    },
    [showToast]
  );

  const addCertification = useCallback(
    (item: Omit<CertificationItem, 'id'>) => {
      setCertifications((prev) => [{ ...item, id: `cert-${Date.now()}` }, ...prev]);
      showToast('Certification saved to profile (+25 XP).', 'success');
      setXp((x) => x + 25);
    },
    [showToast]
  );

  const addUploadedDoc = useCallback(
    (name: string, size: string) => {
      setUploadedDocs((prev) => [
        { id: `doc-up-${Date.now()}`, name, size, uploadedAt: 'Just now' },
        ...prev,
      ]);
      showToast(`Uploaded ${name} locally.`, 'success');
    },
    [showToast]
  );

  const recordAssessmentResult = useCallback(
    (title: string, score: number) => {
      setAssessmentHistory((prev) => [
        { id: `ah-${Date.now()}`, title, score, date: 'Today', stream: academicStream },
        ...prev,
      ]);
      addNotification({
        title: 'Assessment Logged',
        detail: `${title} scored ${score}%. ${score < 75 ? 'Review the linked skill gap before your next sprint.' : 'Strong signal — keep the verified evidence chain growing.'}`,
        route: 'analytics',
        category: 'skillGapAlerts',
      });
    },
    [academicStream, addNotification]
  );

  const recordInterviewAttempt = useCallback(
    (question: string, type: string, score: number) => {
      setInterviewHistory((prev) => [
        { id: `ih-${Date.now()}`, question, type, score, date: 'Today' },
        ...prev,
      ]);
      addNotification({
        title: 'Interview Attempt Saved',
        detail: `${type} response scored ${score}%. ${score < 75 ? 'Schedule a follow-up rehearsal before applications move forward.' : 'Ready to convert this into interview-ready evidence.'}`,
        route: 'career',
        category: 'interviewReminders',
      });
    },
    [addNotification]
  );

  const toggleSaveConversation = useCallback((convId: string) => {
    setSavedConvIds((prev) =>
      prev.includes(convId) ? prev.filter((id) => id !== convId) : [...prev, convId]
    );
  }, []);

  const markAllNotificationsRead = useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  }, []);

  const markNotificationRead = useCallback((id: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  }, []);

  const dismissNotification = useCallback((id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  }, []);

  const clearNotifications = useCallback(() => {
    setNotifications([]);
  }, []);

  return (
    <WorkspaceContext.Provider
      value={{
        mode,
        setMode,
        screen,
        navigateTo,
        selectedContextId,
        setSelectedContextId,
        profile,
        updateProfile,
        setTargetCareer,
        skills,
        updateSkillLevel,
        learningPaths,
        toggleLessonComplete,
        projects,
        toggleProjectTask,
        updateProjectNotes,
        startProject,
        evidence,
        toggleEvidencePublic,
        addEvidence,
        roadmap,
        toggleRoadmapTask,
        conversations,
        sendMentorMessage,
        createConversation,
        askMentorAbout,
        notifications,
        markAllNotificationsRead,
        markNotificationRead,
        dismissNotification,
        clearNotifications,
        addNotification,
        notificationPrefs,
        updateNotificationPrefs,
        toastMessage,
        toastTone,
        toastUndo,
        showToast,
        dismissToast,
        authTab,
        isAuthenticated,
        authSession,
        showSignupSplash,
        dismissSignupSplash,
        replayProductTour,
        guidedTourOpen,
        startGuidedTour,
        endGuidedTour,
        openAuth,
        completeAuth,
        signOut,
        errorCode,
        setErrorCode,
        weeklyFocus,
        focusMinutesToday,
        streakDays,
        logFocusMinutes,
        resetDemoState,
        planTier,
        isProAccess,
        setPlanTier,
        freePromptsRemaining,
        xp,
        level,
        levelTitle,
        xpIntoLevel,
        xpPerLevel,
        xpMultiplier,
        earnedBadges,
        dailyQuests,
        dailyBonusClaimed,
        claimDailyBonus,
        awardXp,
        completedPracticeIds,
        completePracticeExercise,
        subscription,
        checkoutOpen,
        checkoutTargetTier,
        openCheckout,
        closeCheckout,
        completeCheckout,
        applications,
        addApplication,
        updateApplicationStage,
        updateApplicationNote,
        savedJobIds,
        toggleSaveJob,
        savedResourceIds,
        toggleSaveResource,
        readArticleIds,
        markArticleRead,
        academicStream,
        setAcademicStream,
        goals,
        addGoal,
        toggleGoal,
        workExperiences,
        addWorkExperience,
        certifications,
        addCertification,
        uploadedDocs,
        addUploadedDoc,
        assessmentHistory,
        recordAssessmentResult,
        interviewHistory,
        recordInterviewAttempt,
        savedConvIds,
        toggleSaveConversation,
      }}
    >
      {children}
    </WorkspaceContext.Provider>
  );
};

export const useWorkspace = () => {
  const ctx = useContext(WorkspaceContext);
  if (!ctx) throw new Error('useWorkspace must be used within WorkspaceProvider');
  return ctx;
};
