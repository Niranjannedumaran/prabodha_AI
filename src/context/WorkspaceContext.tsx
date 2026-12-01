import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  INITIAL_PROFILE,
  INITIAL_SKILLS,
  INITIAL_PROJECTS,
  INITIAL_EVIDENCE,
  INITIAL_ROADMAP,
  INITIAL_CONVERSATIONS,
  LEARNING_PATHS,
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

export type AppScreen =
  | 'overview'
  | 'growth'
  | 'career'
  | 'skills'
  | 'learn'
  | 'practice'
  | 'assessment'
  | 'mentor'
  | 'projects'
  | 'portfolio'
  | 'roadmap'
  | 'analytics'
  | 'settings';

export type AppMode = 'marketing' | 'app';
export type PlanTier = 'free' | 'pro';

interface NotificationItem {
  id: string;
  title: string;
  detail: string;
  time: string;
  read: boolean;
  route?: AppScreen;
}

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

  notifications: NotificationItem[];
  markAllNotificationsRead: () => void;

  toastMessage: string | null;
  showToast: (msg: string) => void;

  weeklyFocus: DailyFocusEntry[];
  focusMinutesToday: number;
  streakDays: number;
  logFocusMinutes: (minutes: number) => void;
  resetDemoState: () => void;

  planTier: PlanTier;
  setPlanTier: (tier: PlanTier) => void;
  freePromptsRemaining: number;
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

function loadSavedState(): {
  skills?: SkillItem[];
  roadmap?: RoadmapMilestone[];
  weeklyFocus?: DailyFocusEntry[];
  planTier?: PlanTier;
} | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(STATE_STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function parseHashRoute(): { mode: AppMode; screen: AppScreen } {
  if (typeof window === 'undefined') return { mode: 'marketing', screen: 'overview' };
  const path = window.location.pathname.replace(/\/+$/, '');
  if (path === '/dashboard' || path === '/app') {
    return { mode: 'app', screen: 'overview' };
  }
  const hash = window.location.hash.replace(/^#\/?/, '');
  if (hash.startsWith('app/')) {
    const seg = hash.slice(4) as AppScreen;
    const valid: AppScreen[] = [
      'overview',
      'growth',
      'career',
      'skills',
      'learn',
      'practice',
      'assessment',
      'mentor',
      'projects',
      'portfolio',
      'roadmap',
      'analytics',
      'settings',
    ];
    if (valid.includes(seg)) return { mode: 'app', screen: seg };
    return { mode: 'app', screen: 'overview' };
  }
  if (hash === 'app') return { mode: 'app', screen: 'overview' };
  return { mode: 'marketing', screen: 'overview' };
}

export const WorkspaceProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const initial = parseHashRoute();
  const saved = loadSavedState();
  const [mode, setModeState] = useState<AppMode>(initial.mode);
  const [screen, setScreenState] = useState<AppScreen>(initial.screen);
  const [selectedContextId, setSelectedContextId] = useState<string | null>(null);

  const [profile, setProfile] = useState<UserProfile>(INITIAL_PROFILE);
  const [skills, setSkills] = useState<SkillItem[]>(saved?.skills ?? INITIAL_SKILLS);
  const [learningPaths, setLearningPaths] = useState<LearningPath[]>(LEARNING_PATHS);
  const [projects, setProjects] = useState<ProjectItem[]>(INITIAL_PROJECTS);
  const [evidence, setEvidence] = useState<EvidenceItem[]>(INITIAL_EVIDENCE);
  const [roadmap, setRoadmap] = useState<RoadmapMilestone[]>(saved?.roadmap ?? INITIAL_ROADMAP);
  const [weeklyFocus, setWeeklyFocus] = useState<DailyFocusEntry[]>(
    saved?.weeklyFocus ?? DEFAULT_WEEKLY_FOCUS
  );
  const [planTier, setPlanTierState] = useState<PlanTier>(saved?.planTier ?? 'pro');
  const [freePromptsRemaining, setFreePromptsRemaining] = useState<number>(3);
  const [conversations, setConversations] = useState<MentorConversation[]>(INITIAL_CONVERSATIONS);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const [notifications, setNotifications] = useState<NotificationItem[]>([
    {
      id: 'not-1',
      title: 'Today’s Priority Ready',
      detail: 'Complete Lesson 2 in React Component Architecture to advance Phase 02.',
      time: 'Just now',
      read: false,
      route: 'learn',
    },
    {
      id: 'not-2',
      title: 'Skill Gap Highlighted',
      detail: 'Web Performance & Core Vitals is AI-inferred at 54%. Run the baseline diagnostic.',
      time: '2h ago',
      read: false,
      route: 'assessment',
    },
  ]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STATE_STORAGE_KEY,
        JSON.stringify({ skills, roadmap, weeklyFocus, planTier })
      );
    } catch {
      // Ignore quota/storage errors
    }
  }, [skills, roadmap, weeklyFocus, planTier]);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
  }, []);

  const setPlanTier = useCallback(
    (tier: PlanTier) => {
      setPlanTierState(tier);
      showToast(
        tier === 'pro'
          ? 'Switched to Student / Pro UI — all intelligence & analytics unlocked.'
          : 'Switched to Free Tier UI — core starter workspace active.'
      );
    },
    [showToast]
  );

  const focusMinutesToday = weeklyFocus[weeklyFocus.length - 1]?.minutes ?? 0;
  const streakDays = weeklyFocus.filter((d) => d.minutes >= 15).length;

  const logFocusMinutes = useCallback(
    (minutes: number) => {
      setWeeklyFocus((prev) =>
        prev.map((entry, idx) =>
          idx === prev.length - 1 ? { ...entry, minutes: entry.minutes + minutes } : entry
        )
      );
      showToast(`Logged +${minutes} min focus session to today’s goal.`);
    },
    [showToast]
  );

  const resetDemoState = useCallback(() => {
    setSkills(INITIAL_SKILLS);
    setRoadmap(INITIAL_ROADMAP);
    setWeeklyFocus(DEFAULT_WEEKLY_FOCUS);
    setProfile(INITIAL_PROFILE);
    try {
      window.localStorage.removeItem(STATE_STORAGE_KEY);
    } catch {
      // Ignore
    }
    showToast('Workspace reset to baseline demo state.');
  }, [showToast]);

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
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const setMode = useCallback((nextMode: AppMode) => {
    setModeState(nextMode);
    if (nextMode === 'marketing') {
      if (window.location.pathname === '/dashboard' || window.location.pathname === '/app') {
        window.history.pushState({}, '', '/');
      }
      window.location.hash = '';
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      window.location.hash = `#/app/${screen}`;
      window.scrollTo({ top: 0 });
    }
  }, [screen]);

  const navigateTo = useCallback((nextScreen: AppScreen, selectedId?: string) => {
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
      setLearningPaths((prev) =>
        prev.map((path) => {
          if (path.id !== pathId) return path;
          const updatedModules = path.modules.map((mod) => ({
            ...mod,
            lessons: mod.lessons.map((les) =>
              les.id === lessonId ? { ...les, completed: !les.completed } : les
            ),
          }));
          const allLessons = updatedModules.flatMap((m) => m.lessons);
          const doneCount = allLessons.filter((l) => l.completed).length;
          const progress = allLessons.length ? Math.round((doneCount / allLessons.length) * 100) : 0;
          return { ...path, modules: updatedModules, progress };
        })
      );
      showToast('Learning progress updated.');
    },
    [showToast]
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
        const tasks = ms.tasks.map((t) => (t.id === taskId ? { ...t, done: !t.done } : t));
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

      const replyMap: Record<MentorMode, string> = {
        Learn: `Let’s break "${text.slice(0, 60)}" down from first principles:\n\n1. **Separate layout from state ownership** — keep structural wrappers stateless so callers compose freely.\n2. **Verify against ${biggestGap.name}** (${biggestGap.currentLevel}% / ${biggestGap.targetLevel}%) before scaling.\n3. **Test edge cases early** with deterministic unit contracts.`,
        Practice: `Here is a focused 10-minute drill for **${strongest.name}**:\n\n1. Take a component with 4+ boolean flags and refactor it into a clean compound slot API.\n2. Verify keyboard navigation and focus-trap behavior.\n3. Log your completed drill (+15m sprint) to raise your ${focusMinutesToday}m daily cadence.`,
        Evaluate: `Live Readiness Calibration for **${targetRole.title}** — **${avgReadiness}% overall**:\n\n1. **Strongest signal:** ${strongest.name} at ${strongest.currentLevel}% (${strongest.state}).\n2. **Primary gap:** ${biggestGap.name} at ${biggestGap.currentLevel}% vs ${biggestGap.targetLevel}% target (${biggestGap.state}).\n3. **Recommendation:** Convert AI-inferred capabilities into verified proof via a 6-minute diagnostic.`,
        Plan: `Action Plan for **${activeMs.phase}: ${activeMs.title}** (${avgReadiness}% overall readiness):\n\n1. **Next task:** ${firstTask}\n2. **Follow-up deliverable:** ${secondTask}\n3. **Close top gap:** Raise ${biggestGap.name} from ${biggestGap.currentLevel}% toward ${biggestGap.targetLevel}% via diagnostic + evidence.`,
        Reflect: `Progress Summary (${avgReadiness}% readiness · ${streakDays}d cadence streak):\n\n1. You have built strong verified momentum in **${strongest.name}** (${strongest.currentLevel}%).\n2. Your biggest leverage point is **${biggestGap.name}** (${biggestGap.currentLevel}% · ${biggestGap.state}).\n3. Focus today’s 15-minute block on finishing **${firstTask}**.`,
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
    [profile.targetCareerId, skills, roadmap, focusMinutesToday, streakDays, planTier]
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

  const markAllNotificationsRead = useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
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
        notifications,
        markAllNotificationsRead,
        toastMessage,
        showToast,
        weeklyFocus,
        focusMinutesToday,
        streakDays,
        logFocusMinutes,
        resetDemoState,
        planTier,
        setPlanTier,
        freePromptsRemaining,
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
