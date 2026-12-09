import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  LayoutDashboard,
  Network,
  Compass,
  Layers,
  BookOpen,
  Dumbbell,
  ClipboardCheck,
  Sparkles,
  FolderKanban,
  Award,
  Map,
  BarChart3,
  Gift,
  HardDriveDownload,
  Settings,
  Search,
  Bell,
  HelpCircle,
  Sun,
  Moon,
  PanelLeftClose,
  PanelLeftOpen,
  Menu,
  X,
  ArrowLeft,
  ChevronRight,
  ChevronDown,
  Flame,
  RotateCcw,
  Download,
  Building2,
  ShieldCheck,
  Crown,
  GraduationCap,
  Trophy,
  LogOut,
  MessageCircle,
} from 'lucide-react';
import { AppScreen, useWorkspace } from '../context/WorkspaceContext';
import { useTheme } from '../context/ThemeContext';
import { CAREER_ROLES } from '../data/prabodhaData';
import { exportReadinessCSV } from '../utils/exportReport';
import { AnimatedPrabodhaEmblem } from '../components/svg/PrabodhaMotionSVGs';
import { Avatar, Badge } from '../components/ui/DisplayPrimitives';
import { Button, IconButton } from '../components/ui/Button';
import { CommandPalette, CommandItem } from '../components/ui/Overlays';
import { UpgradeCheckoutModal } from './components/UpgradeCheckoutModal';
import { GuidedTour } from './components/GuidedTour';
import { StreamFocusStrip } from './components/StreamSelectorGrid';
import { NotificationToast } from '../components/system/NotificationToast';
import { ConfirmationDialog } from '../components/system/ConfirmationDialog';
import { EmptyState } from '../components/system/EmptyState';
import { SignupSplashModal } from './components/SignupSplashModal';
import { useSharedStore } from '../store/useSharedStore';

interface NavItem {
  id: AppScreen;
  label: string;
  icon: React.ReactNode;
  group: 'core' | 'build' | 'track';
  shortcut?: string;
  proFeature?: boolean;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'overview', label: 'Overview', icon: <LayoutDashboard className="w-4 h-4" />, group: 'core', shortcut: 'G O' },
  { id: 'growth', label: 'My Growth', icon: <Network className="w-4 h-4" />, group: 'core', shortcut: 'G G' },
  { id: 'career', label: 'Career', icon: <Compass className="w-4 h-4" />, group: 'core' },
  { id: 'skills', label: 'Skills', icon: <Layers className="w-4 h-4" />, group: 'core' },
  { id: 'community', label: 'Community', icon: <MessageCircle className="w-4 h-4" />, group: 'core' },
  { id: 'learn', label: 'Learn', icon: <BookOpen className="w-4 h-4" />, group: 'build' },
  { id: 'offline-library', label: 'Offline Library', icon: <HardDriveDownload className="w-4 h-4" />, group: 'build' },
  { id: 'practice', label: 'Practice', icon: <Dumbbell className="w-4 h-4" />, group: 'build' },
  { id: 'assessment', label: 'Assessment', icon: <ClipboardCheck className="w-4 h-4" />, group: 'build', proFeature: true },
  { id: 'mentor', label: 'AI Mentor', icon: <Sparkles className="w-4 h-4" />, group: 'build' },
  { id: 'projects', label: 'Projects', icon: <FolderKanban className="w-4 h-4" />, group: 'track', proFeature: true },
  { id: 'portfolio', label: 'Portfolio', icon: <Award className="w-4 h-4" />, group: 'track', proFeature: true },
  { id: 'roadmap', label: 'Roadmap', icon: <Map className="w-4 h-4" />, group: 'track' },
  { id: 'analytics', label: 'Analytics', icon: <BarChart3 className="w-4 h-4" />, group: 'track', proFeature: true },
  { id: 'referrals', label: 'Refer & Earn', icon: <Gift className="w-4 h-4" />, group: 'track' },
  { id: 'settings', label: 'Settings', icon: <Settings className="w-4 h-4" />, group: 'track' },
];

const NAV_GROUPS: { id: NavItem['group']; label: string }[] = [
  { id: 'core', label: 'Intelligence' },
  { id: 'build', label: 'Daily Studio' },
  { id: 'track', label: 'Proof & Governance' },
];

const WORKSPACE_TRACKS = [
  { id: 'eng-q4', name: 'Engineering Org · Q4', tier: 'Enterprise Workspace' },
  { id: 'personal', name: 'Personal Growth OS', tier: 'Private Sandbox' },
];

const SCREEN_TITLES: Record<AppScreen, { title: string; subtitle: string }> = {
  overview: { title: 'Executive Overview', subtitle: 'Real-time capability readiness, SLA gaps, and execution velocity' },
  growth: { title: 'Personal Growth Graph', subtitle: 'Interactive capability, experience, and evidence network' },
  career: {
    title: 'Career Studio',
    subtitle: 'Role discovery, evidence-backed resumes, jobs & internships, applications, and interview prep',
  },
  skills: { title: 'Skill Intelligence', subtitle: 'Verification confidence, subskill telemetry, and priority gaps' },
  community: {
    title: 'Community',
    subtitle: 'Private chats, study groups and academic communities for your stream',
  },
  learn: {
    title: 'Knowledge Hub',
    subtitle: 'Courses, previous year papers, notes, study materials, and saved resources',
  },
  'offline-library': {
    title: 'My Offline Library',
    subtitle: 'Saved in-app PYQs, notes, and study materials for offline reading',
  },
  practice: { title: 'Practice Engine', subtitle: 'Applied scenarios, code exercises, and rubric feedback' },
  assessment: { title: 'Diagnostic Assessment', subtitle: 'Calibrated evaluations to upgrade AI-inferred skills' },
  mentor: { title: 'AI Mentor Copilot', subtitle: 'Contextual guidance anchored to your live skill graph' },
  projects: { title: 'Project Studio', subtitle: 'Build practical, reviewable deliverables of capability' },
  portfolio: { title: 'Evidence Portfolio', subtitle: 'Auditable proof and configurable public presentation' },
  roadmap: { title: 'Growth Roadmap', subtitle: 'Sequenced milestones, compliance criteria, and dependencies' },
  analytics: { title: 'Growth Analytics', subtitle: 'Progression benchmarks, verification confidence, and focus cadence' },
  referrals: { title: 'Refer & Earn', subtitle: 'Grow together — invite 5 friends to unlock 15% off your next subscription' },
  profile: { title: 'Professional Profile', subtitle: 'Executive bio, credentials, and multi-domain career & exam track switcher' },
  settings: { title: 'Workspace & Identity', subtitle: 'Profile governance, preferences, and accessibility controls' },
};

export const AppShell: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const {
    screen,
    navigateTo,
    setMode,
    profile,
    notifications,
    markAllNotificationsRead,
    markNotificationRead,
    dismissNotification,
    clearNotifications,
    toastMessage,
    toastTone,
    toastUndo,
    dismissToast,
    showToast,
    skills,
    roadmap,
    streakDays,
    focusMinutesToday,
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
    openCheckout,
    authSession,
    signOut,
  } = useWorkspace();
  const sharedStore = useSharedStore();
  const currentStudent = sharedStore.students.find(
    (s) => s.email.toLowerCase() === (authSession?.email || 'alex.rivera@example.com').toLowerCase()
  );
  const isSuspended = currentStudent?.accountStatus === 'Suspended';
  const isPro = isProAccess;
  const { isDark, toggleTheme, reducedMotion: themeReducedMotion } = useTheme();
  const framerReduced = useReducedMotion();
  const shouldReduce = themeReducedMotion || Boolean(framerReduced);

  const [collapsed, setCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);
  const [orgMenuOpen, setOrgMenuOpen] = useState(false);
  const [confirmResetOpen, setConfirmResetOpen] = useState(false);
  const [activeTrack, setActiveTrack] = useState(WORKSPACE_TRACKS[0]);
  const [prevScreen, setPrevScreen] = useState<string | null>(null);
  const [navDirection, setNavDirection] = useState<'forward' | 'backward' | null>(null);

  const notifRef = useRef<HTMLDivElement>(null);
  const helpRef = useRef<HTMLDivElement>(null);
  const orgRef = useRef<HTMLDivElement>(null);
  const mainRef = useRef<HTMLElement>(null);

  useEffect(() => {
    document.title = `${SCREEN_TITLES[screen].title} · Prabodha AI`;
    mainRef.current?.scrollTo({ top: 0 });
    window.scrollTo({ top: 0 });
  }, [screen]);

  // Track navigation direction for Principle 09 — Slide Direction
  useEffect(() => {
    if (prevScreen === null || prevScreen === screen) {
      setPrevScreen(screen);
      return;
    }
    const SCREEN_ORDER: AppScreen[] = [
      'overview', 'growth', 'career', 'skills', 'community',
      'learn', 'offline-library', 'practice', 'assessment', 'mentor',
      'projects', 'portfolio', 'roadmap', 'analytics', 'referrals',
      'profile', 'settings',
    ];
    const prevIdx = SCREEN_ORDER.indexOf(prevScreen as AppScreen);
    const currIdx = SCREEN_ORDER.indexOf(screen);
    if (prevIdx >= 0 && currIdx >= 0) {
      setNavDirection(currIdx > prevIdx ? 'forward' : 'backward');
    } else {
      setNavDirection('forward');
    }
    setPrevScreen(screen);
  }, [screen, prevScreen]);

  const unreadCount = notifications.filter((n) => !n.read).length;
  const avgReadiness = Math.round(
    skills.reduce((sum, s) => sum + s.currentLevel, 0) / Math.max(1, skills.length)
  );
  const targetRole = CAREER_ROLES.find((r) => r.id === profile.targetCareerId) ?? CAREER_ROLES[0];

  const handleExportReport = () => {
    exportReadinessCSV(profile.name, targetRole.title, skills, roadmap);
    showToast('Exported readiness report (.csv).');
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((o) => !o);
      } else if (e.key === 'Escape') {
        setNotifOpen(false);
        setHelpOpen(false);
        setOrgMenuOpen(false);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    const onPointerDown = (e: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) setNotifOpen(false);
      if (helpRef.current && !helpRef.current.contains(e.target as Node)) setHelpOpen(false);
      if (orgRef.current && !orgRef.current.contains(e.target as Node)) setOrgMenuOpen(false);
    };
    document.addEventListener('mousedown', onPointerDown);
    return () => document.removeEventListener('mousedown', onPointerDown);
  }, []);

  const commandItems: CommandItem[] = [
    {
      id: 'action-export',
      label: 'Export Readiness Report (CSV)',
      category: 'Action',
      icon: <Download className="w-4 h-4" />,
      onSelect: handleExportReport,
    },
    {
      id: 'action-theme',
      label: isDark ? 'Switch to Light Theme' : 'Switch to Dark Theme',
      category: 'Preferences',
      icon: isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />,
      onSelect: toggleTheme,
    },
    ...NAV_ITEMS.map((item) => ({
      id: `nav-${item.id}`,
      label: item.label,
      category: 'Module',
      icon: item.icon,
      onSelect: () => navigateTo(item.id),
    })),
    {
      id: 'nav-profile',
      label: 'Professional Profile & Career Switch',
      category: 'Identity',
      icon: <ShieldCheck className="w-4 h-4" />,
      onSelect: () => navigateTo('profile'),
    },
    {
      id: 'nav-settings',
      label: 'Workspace & Identity Settings',
      category: 'Governance',
      icon: <Settings className="w-4 h-4" />,
      onSelect: () => navigateTo('settings'),
    },
    ...skills.map((s) => ({
      id: `skill-${s.id}`,
      label: s.name,
      category: `Capability · ${s.currentLevel}% (${s.state})`,
      icon: <Layers className="w-4 h-4" />,
      onSelect: () => navigateTo('skills', s.id),
    })),
  ];

  const meta = SCREEN_TITLES[screen];

  return (
    <div className="min-h-screen lg:h-screen lg:overflow-hidden flex bg-[var(--bg-base)] text-[var(--text-primary)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[#8B2CF5] focus:text-white focus:text-xs focus:font-semibold"
      >
        Skip to main content
      </a>

      {/* Desktop Left Sidebar */}
      <aside
        aria-label="Workspace navigation"
        className={`hidden lg:flex flex-col shrink-0 border-r border-[var(--border-subtle)] bg-[var(--bg-elevated)] transition-all duration-200 h-screen ${
          collapsed ? 'w-[76px]' : 'w-[264px]'
        }`}
      >
        {/* Brand & Org Switcher Header */}
        <div className="h-16 px-3.5 flex items-center justify-between border-b border-[var(--border-subtle)] relative" ref={orgRef}>
          <button
            type="button"
            onClick={() =>
              collapsed || !isPro ? navigateTo('overview') : setOrgMenuOpen((o) => !o)
            }
            className="flex items-center gap-2.5 text-left min-w-0 flex-1 rounded-[10px] p-1 hover:bg-[var(--bg-subtle)] transition-colors"
          >
            <AnimatedPrabodhaEmblem size={30} className="shrink-0" />
            {!collapsed && (
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1">
                  <span className="font-display font-bold text-[13px] tracking-tight text-[var(--text-primary)] truncate">
                    Prabodha AI
                  </span>
                  {isPro && <ChevronDown className="w-3 h-3 text-[var(--text-muted)] shrink-0" />}
                </div>
                <div className="text-[10px] font-medium text-[var(--text-muted)] truncate">
                  {planTier === 'pro'
                    ? activeTrack.name
                    : planTier === 'student'
                    ? 'Student Pro · 30% Off'
                    : 'Starter · Freemium'}
                </div>
              </div>
            )}
          </button>

          <IconButton
            label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            size="sm"
            onClick={() => setCollapsed((c) => !c)}
          >
            {collapsed ? <PanelLeftOpen className="w-4 h-4" /> : <PanelLeftClose className="w-4 h-4" />}
          </IconButton>

          <AnimatePresence>
            {orgMenuOpen && !collapsed && (
              <motion.div
                initial={shouldReduce ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 4 }}
                className="absolute left-3 right-3 top-14 z-50 rounded-[12px] bg-[var(--bg-floating)] border border-[var(--border-strong)] shadow-floating p-2 space-y-1"
              >
                <div className="px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                  Switch Workspace
                </div>
                {WORKSPACE_TRACKS.map((tr) => (
                  <button
                    key={tr.id}
                    type="button"
                    onClick={() => {
                      setActiveTrack(tr);
                      setOrgMenuOpen(false);
                      showToast(`Active workspace: ${tr.name}`);
                    }}
                    className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-[8px] text-left text-xs transition-colors ${
                      activeTrack.id === tr.id
                        ? 'bg-[#E8D5FF]/60 dark:bg-[#8B2CF5]/25 text-[#5B19C9] dark:text-white'
                        : 'hover:bg-[var(--bg-subtle)] text-[var(--text-secondary)]'
                    }`}
                  >
                    <Building2 className="w-3.5 h-3.5 shrink-0" />
                    <div className="min-w-0 flex-1">
                      <div className="font-semibold truncate">{tr.name}</div>
                      <div className="text-[10px] opacity-75 truncate">{tr.tier}</div>
                    </div>
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Grouped Navigation Links */}
        <nav data-tour="sidebar-nav" className="flex-1 overflow-y-auto px-3 py-2.5 space-y-2.5">
          {NAV_GROUPS.map((group) => {
            const items = NAV_ITEMS.filter((i) => i.group === group.id);
            return (
              <div key={group.id} className="space-y-0.5">
                {!collapsed && (
                  <div className="px-3 pb-0.5 text-[10px] font-semibold uppercase tracking-[0.13em] text-[var(--text-muted)]">
                    {group.label}
                  </div>
                )}
                {items.map((item) => {
                  const active = screen === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      aria-current={active ? 'page' : undefined}
                      data-tour={`nav-${item.id}`}
                      title={collapsed ? item.label : undefined}
                      onClick={() => navigateTo(item.id)}
                      className={`w-full flex items-center gap-3 px-3 py-1.5 rounded-[9px] text-[13px] font-medium transition-colors relative ${
                        active
                          ? 'text-[#5B19C9] dark:text-[#FAF8FF]'
                          : 'text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]'
                      } ${collapsed ? 'justify-center px-0' : ''}`}
                    >
                      {active && (
                        <motion.span
                          layoutId="sidebar-active-pill"
                          transition={
                            shouldReduce
                              ? { duration: 0 }
                              : { type: 'spring', stiffness: 380, damping: 30 }
                          }
                          className="absolute inset-0 rounded-[9px] bg-[#E8D5FF]/75 dark:bg-[#8B2CF5]/25 border border-[#8B2CF5]/20 -z-10"
                        />
                      )}
                      {active && (
                        <span className="absolute left-0 top-2 bottom-2 w-1 rounded-r-full bg-[#8B2CF5]" />
                      )}
                      <span
                        className={
                          active
                            ? 'text-[#8B2CF5] dark:text-[#D7FF00]'
                            : 'text-[var(--text-muted)]'
                        }
                      >
                        {item.icon}
                      </span>
                      {!collapsed && (
                        <>
                          <span className="truncate flex-1 text-left">{item.label}</span>
                          {!isPro && item.proFeature && (
                            <span className="px-1.5 py-0.5 rounded-full bg-[#8B2CF5]/10 text-[#8B2CF5]/85 dark:text-[#C98AFF]/85 font-mono text-[9px] font-semibold tracking-wider">
                              PRO
                            </span>
                          )}
                        </>
                      )}
                    </button>
                  );
                })}
              </div>
            );
          })}
        </nav>

        {/* Live Gamification XP & Tier Footer */}
        <div className="p-3 border-t border-[var(--border-subtle)] space-y-2">
          {!collapsed && (
            <div className="w-full p-2.5 rounded-[12px] bg-[var(--bg-subtle)] border border-[var(--border-subtle)] space-y-1.5">
              <div className="flex items-center justify-between text-[11px] tabular-nums">
                <span className="font-semibold text-[var(--text-primary)] flex items-center gap-1.5">
                  <Trophy className="w-3.5 h-3.5 text-[#8B2CF5] dark:text-[#D7FF00]" />
                  Lv {level} · {levelTitle}
                </span>
                <span className="font-mono text-[10px] text-[#8B2CF5] dark:text-[#C98AFF] font-semibold">
                  {xp} XP
                </span>
              </div>
              <div className="h-1.5 rounded-full bg-black/5 dark:bg-white/10 overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#8B2CF5] to-[#D7FF00] transition-all duration-500"
                  style={{ width: `${Math.round((xpIntoLevel / xpPerLevel) * 100)}%` }}
                />
              </div>
              <div className="flex items-center justify-between text-[10px] text-[var(--text-muted)] tabular-nums">
                <span>{xpPerLevel - xpIntoLevel} XP to Lv {level + 1}</span>
                <span className="flex items-center gap-1">
                  <Flame className="w-3 h-3 text-[#8B2CF5]" /> {streakDays}d
                </span>
              </div>
            </div>
          )}

          {!collapsed && !isPro && (
            <div className="w-full p-2.5 rounded-[12px] bg-[var(--bg-subtle)] border border-[var(--border-subtle)] space-y-2">
              <div className="flex items-center justify-between text-[11px]">
                <span className="font-semibold text-[var(--text-primary)]">Freemium</span>
                <span className="font-mono text-[10px] text-[#8B2CF5] font-semibold">
                  {freePromptsRemaining}/5 AI left
                </span>
              </div>
              <button
                type="button"
                onClick={() => openCheckout('student')}
                className="w-full h-7 rounded-[8px] bg-[#8B2CF5] hover:bg-[#9D4BFF] text-white text-[11px] font-semibold inline-flex items-center justify-center gap-1.5 transition-colors"
              >
                <Crown className="w-3 h-3 text-[#D7FF00]" />
                <span>Upgrade (-30% Student)</span>
              </button>
            </div>
          )}

          <button
            type="button"
            onClick={() => setMode('marketing')}
            title={collapsed ? 'Back to Website' : undefined}
            className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-[8px] text-xs font-medium text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-subtle)] transition-colors ${
              collapsed ? 'justify-center px-0' : ''
            }`}
          >
            <ArrowLeft className="w-3.5 h-3.5 shrink-0" />
            {!collapsed && <span>Back to Website</span>}
          </button>

          <div className={`flex items-center gap-1.5 ${collapsed ? 'flex-col' : ''}`}>
            <button
              type="button"
              onClick={() => navigateTo('profile')}
              title={collapsed ? `${profile.name} — Profile` : undefined}
              className={`flex-1 min-w-0 flex items-center gap-2.5 p-2 rounded-[10px] transition-colors ${
                screen === 'profile'
                  ? 'bg-[#E8D5FF]/60 dark:bg-[#8B2CF5]/20'
                  : 'hover:bg-[var(--bg-subtle)]'
              } ${collapsed ? 'justify-center w-full' : ''}`}
            >
              <Avatar name={profile.name} size="sm" />
              {!collapsed && (
                <div className="min-w-0 text-left flex-1">
                  <div className="text-xs font-semibold text-[var(--text-primary)] truncate">{profile.name}</div>
                  <div className="text-[10px] text-[var(--text-muted)] truncate flex items-center gap-1">
                    <ShieldCheck className="w-3 h-3 text-[var(--status-success)]" />
                    <span>{activeTrack.tier}</span>
                  </div>
                </div>
              )}
            </button>
            <button
              type="button"
              onClick={signOut}
              title="Sign Out"
              aria-label="Sign out"
              className="p-2 rounded-[10px] text-[var(--text-muted)] hover:text-[var(--status-error)] hover:bg-[var(--status-error-bg)] transition-colors shrink-0"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Column */}
      <div className="flex-1 flex flex-col min-w-0 lg:h-screen lg:overflow-hidden overflow-x-clip">
        {/* Enterprise Topbar */}
        <header className="sticky top-0 lg:static shrink-0 z-30 h-16 px-4 sm:px-6 border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)]/95 backdrop-blur-xl flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <IconButton
              label="Open navigation menu"
              className="lg:hidden"
              onClick={() => setMobileMenuOpen(true)}
            >
              <Menu className="w-5 h-5" />
            </IconButton>

            <div className="flex items-center gap-2 text-xs text-[var(--text-muted)] min-w-0">
              <button
                type="button"
                onClick={() => navigateTo('overview')}
                className="hidden sm:inline hover:text-[var(--text-primary)] transition-colors"
              >
                {activeTrack.name}
              </button>
              <ChevronRight className="w-3.5 h-3.5 hidden sm:inline shrink-0" />
              <span className="font-display font-semibold text-sm text-[var(--text-primary)] truncate">
                {meta.title}
              </span>
            </div>
          </div>

          {/* Right Enterprise Controls */}
          <div data-tour="topbar-controls" className="flex items-center gap-1.5 sm:gap-2 relative">
            <button
              type="button"
              onClick={() => setCommandOpen(true)}
              className="hidden md:flex items-center gap-2 h-9 px-3 rounded-[10px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-xs text-[var(--text-muted)] hover:border-[#8B2CF5]/50 hover:text-[var(--text-primary)] transition-colors"
            >
              <Search className="w-3.5 h-3.5" />
              <span>Command or search...</span>
              <kbd className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-[var(--bg-subtle)]">Ctrl K</kbd>
            </button>
            <IconButton label="Search" className="md:hidden" onClick={() => setCommandOpen(true)}>
              <Search className="w-4 h-4" />
            </IconButton>

            {/* 3-Tier UI Switcher: Freemium | Student (-30%) | Pro */}
            <div
              role="group"
              aria-label="Switch App UI Edition"
              className="inline-flex items-center rounded-full bg-[var(--bg-subtle)] p-0.5 border border-[var(--border-subtle)]"
            >
              {(
                [
                  { id: 'free', label: 'Free' },
                  { id: 'student', label: 'Student -30%' },
                  { id: 'pro', label: 'Pro' },
                ] as const
              ).map((tierOption) => {
                const active = planTier === tierOption.id;
                return (
                  <button
                    key={tierOption.id}
                    type="button"
                    onClick={() => setPlanTier(tierOption.id)}
                    className={`relative px-2 sm:px-2.5 py-1 rounded-full text-[11px] font-semibold inline-flex items-center gap-1 transition-colors ${
                      active
                        ? tierOption.id === 'free'
                          ? 'text-[var(--text-primary)]'
                          : 'text-white'
                        : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="plan-tier-pill"
                        transition={{ type: 'spring', stiffness: 380, damping: 28 }}
                        className={`absolute inset-0 rounded-full -z-10 ${
                          tierOption.id === 'free'
                            ? 'bg-[var(--bg-elevated)] border border-[var(--border-strong)] shadow-subtle'
                            : tierOption.id === 'student'
                            ? 'bg-gradient-to-r from-[#5B19C9] to-[#00A8E8] shadow-sm'
                            : 'bg-[#8B2CF5] shadow-sm'
                        }`}
                      />
                    )}
                    {tierOption.id === 'student' && (
                      <GraduationCap className={`w-3 h-3 ${active ? 'text-[#D7FF00]' : ''}`} />
                    )}
                    {tierOption.id === 'pro' && (
                      <Crown className={`w-3 h-3 ${active ? 'text-[#D7FF00]' : ''}`} />
                    )}
                    <span>{tierOption.label}</span>
                  </button>
                );
              })}
            </div>

            {!isPro && (
              <Button
                size="sm"
                variant="primary"
                className="hidden sm:inline-flex"
                leftIcon={<Crown className="w-3.5 h-3.5 text-[#D7FF00]" />}
                onClick={() => openCheckout('student')}
              >
                Pay / Upgrade
              </Button>
            )}

            {/* Quick CSV Report Export (Pro) */}
            {isPro && (
              <Button
                size="sm"
                variant="secondary"
                className="hidden sm:inline-flex"
                leftIcon={<Download className="w-3.5 h-3.5" />}
                onClick={handleExportReport}
              >
                Export CSV
              </Button>
            )}

            {/* Notifications */}
            <div className="relative" ref={notifRef}>
              <IconButton
                label="Notifications"
                onClick={() => {
                  setNotifOpen((o) => !o);
                  setHelpOpen(false);
                }}
              >
                <Bell className="w-4 h-4" />
                {unreadCount > 0 && (
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#8B2CF5] ring-2 ring-[var(--bg-elevated)]" />
                )}
              </IconButton>
              <AnimatePresence>
                {notifOpen && (
                  <motion.div
                    initial={shouldReduce ? false : { opacity: 0, y: 8, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.97 }}
                    transition={{ duration: 0.16 }}
                    className="absolute right-0 mt-2 w-80 max-w-[calc(100vw-2rem)] rounded-[14px] bg-[var(--bg-floating)] border border-[var(--border-strong)] shadow-floating p-4 z-50"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-semibold text-[var(--text-primary)]">Telemetry Alerts</span>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={markAllNotificationsRead}
                          className="text-[11px] text-[#8B2CF5] hover:underline"
                        >
                          Mark all read
                        </button>
                        <button
                          type="button"
                          onClick={clearNotifications}
                          className="text-[11px] text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:underline"
                        >
                          Clear
                        </button>
                      </div>
                    </div>
                    <div className="space-y-2 max-h-80 overflow-y-auto pr-1">
                      {notifications.length === 0 ? (
                        <EmptyState type="no-notifications" compact />
                      ) : (
                        notifications.map((n) => (
                          <div
                            key={n.id}
                            className={`relative w-full text-left p-2.5 rounded-[10px] border text-xs transition-colors hover:border-[#8B2CF5]/50 ${
                              n.read
                                ? 'border-[var(--border-subtle)] bg-transparent'
                                : 'border-[#8B2CF5]/25 bg-[#E8D5FF]/30 dark:bg-[#8B2CF5]/10'
                            }`}
                          >
                            <button
                              type="button"
                              onClick={() => {
                                markNotificationRead(n.id);
                                setNotifOpen(false);
                                if (n.route) navigateTo(n.route);
                              }}
                              className="w-full text-left pr-6"
                            >
                              <div className="font-semibold text-[var(--text-primary)]">{n.title}</div>
                              <div className="text-[var(--text-muted)] mt-0.5">{n.detail}</div>
                              <div className="type-data text-[10px] text-[var(--text-muted)] mt-1">{n.time}</div>
                            </button>
                            <button
                              type="button"
                              aria-label={`Dismiss ${n.title}`}
                              onClick={() => dismissNotification(n.id)}
                              className="absolute top-2 right-2 p-1 rounded text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]"
                            >
                              <X className="w-3 h-3" />
                            </button>
                          </div>
                        ))
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Governance / Help */}
            <div className="relative" ref={helpRef}>
              <IconButton
                label="Help & Demo Info"
                onClick={() => {
                  setHelpOpen((o) => !o);
                  setNotifOpen(false);
                }}
              >
                <HelpCircle className="w-4 h-4" />
              </IconButton>
              <AnimatePresence>
                {helpOpen && (
                  <motion.div
                    initial={shouldReduce ? false : { opacity: 0, y: 8, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.97 }}
                    transition={{ duration: 0.16 }}
                    className="absolute right-0 mt-2 w-72 rounded-[14px] bg-[var(--bg-floating)] border border-[var(--border-strong)] shadow-floating p-4 z-50 text-xs space-y-2.5"
                  >
                    <div className="font-semibold text-[var(--text-primary)]">Prabodha Enterprise Engine</div>
                    <p className="text-[var(--text-muted)] leading-relaxed">
                      All capability deltas, SLA priorities, focus telemetry, and roadmap ticks persist locally across all 13 modules.
                    </p>
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        variant="secondary"
                        className="flex-1"
                        onClick={() => {
                          setHelpOpen(false);
                          setMode('marketing');
                        }}
                      >
                        Website
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        leftIcon={<RotateCcw className="w-3 h-3" />}
                        onClick={() => {
                          setHelpOpen(false);
                          setConfirmResetOpen(true);
                        }}
                      >
                        Reset
                      </Button>
                    </div>
                    <Button
                      size="sm"
                      variant="ghost"
                      className="w-full text-[var(--status-error)] hover:bg-[var(--status-error-bg)]"
                      leftIcon={<LogOut className="w-3.5 h-3.5" />}
                      onClick={() => {
                        setHelpOpen(false);
                        signOut();
                      }}
                    >
                      Sign Out
                    </Button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Theme Toggle */}
            <IconButton label={isDark ? 'Switch to light mode' : 'Switch to dark mode'} onClick={toggleTheme}>
              {isDark ? <Sun className="w-4 h-4 text-[#D7FF00]" /> : <Moon className="w-4 h-4" />}
            </IconButton>

            {/* User Avatar */}
            <button
              type="button"
              onClick={() => navigateTo('profile')}
              data-tour="profile-avatar"
              className="hidden sm:flex items-center gap-2 pl-1"
              aria-label="Open professional profile"
            >
              <Avatar name={profile.name} size="sm" />
            </button>
          </div>
        </header>

        {/* Sticky Horizontal Module Nav Tabs (Mobile / Tablet) */}
        <div
          aria-label="Workspace module tabs"
          className="lg:hidden sticky top-16 z-20 border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)]/95 backdrop-blur-xl px-3 py-2 flex items-center gap-1.5 overflow-x-auto"
        >
          {NAV_ITEMS.map((item) => {
            const active = screen === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-current={active ? 'page' : undefined}
                data-tour={`nav-${item.id}`}
                onClick={() => navigateTo(item.id)}
                className={`shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                  active
                    ? 'bg-[#8B2CF5] text-white shadow-sm'
                    : 'bg-[var(--bg-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

        {/* Main Content Area */}
        <main
          id="main-content"
          data-tour="main-content"
          ref={mainRef}
          tabIndex={-1}
          className={
            screen === 'mentor' || screen === 'community'
              ? 'flex-1 flex flex-col min-h-0 w-full pb-16 lg:pb-0 overflow-hidden'
              : 'flex-1 lg:overflow-y-auto p-4 sm:p-6 lg:p-8 max-w-[1400px] w-full mx-auto pb-24 lg:pb-10'
          }
        >
          {sharedStore.settings.maintenanceBanner && (
            <div className="mb-4 p-3 rounded-[12px] bg-amber-500/15 border border-amber-500/30 text-xs font-medium text-amber-700 dark:text-amber-300">
              Platform Notice: Scheduled maintenance window active (configured by Admin Settings).
            </div>
          )}
          {isSuspended ? (
            <div className="max-w-lg mx-auto my-12 p-6 rounded-[20px] border border-[var(--status-error)]/40 bg-[var(--status-error-bg)] space-y-3 text-center">
              <div className="font-display font-bold text-lg text-[var(--status-error)]">
                Account Suspended by Administrator
              </div>
              <p className="text-xs text-[var(--text-secondary)]">
                Your simulated student account ({currentStudent?.email}) is currently suspended. Restore it from the Admin Portal to resume access.
              </p>
              <Button size="sm" variant="outline" onClick={signOut}>
                Sign Out
              </Button>
            </div>
          ) : (
            <>
              {screen !== 'mentor' && screen !== 'community' && (
            <div className="mb-6 flex flex-wrap items-end justify-between gap-4 pb-4 border-b border-[var(--border-subtle)]">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#8B2CF5] dark:text-[#C98AFF]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-pulse" />
                    Live Telemetry
                  </span>
                  <span className="text-[var(--border-strong)]">·</span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
                    Target: {targetRole.title}
                  </span>
                </div>
                <h1 className="type-page-title text-[var(--text-primary)]">{meta.title}</h1>
                <p className="text-sm text-[var(--text-muted)] mt-0.5">{meta.subtitle}</p>
              </div>

              <div className="flex flex-wrap items-center gap-2 tabular-nums">
                <Badge tone="violet">
                  Lv {level} · {xp} XP
                </Badge>
                {isPro ? (
                  <>
                    <Badge tone="lime" dot>
                      {planTier === 'student' ? 'Student (-30%)' : 'Pro Edition'} · {avgReadiness}% Ready
                    </Badge>
                    <Badge tone="neutral">{streakDays}d Streak</Badge>
                  </>
                ) : (
                  <>
                    <Badge tone="neutral" dot>
                      Freemium · Starter UI
                    </Badge>
                    <button
                      type="button"
                      onClick={() => openCheckout('student')}
                      className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#8B2CF5] text-white text-[11px] font-semibold hover:bg-[#9D4BFF] transition-colors"
                    >
                      <Crown className="w-3 h-3 text-[#D7FF00]" />
                      <span>Unlock Student (-30%) / Pro</span>
                    </button>
                  </>
                )}
              </div>
            </div>
          )}

          {(screen === 'profile' || screen === 'settings') && <StreamFocusStrip />}

          <AnimatePresence mode="wait">
            <motion.div
              key={screen}
              initial={shouldReduce ? false : { opacity: 0, x: navDirection === 'backward' ? -20 : 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={shouldReduce ? undefined : { opacity: 0, x: navDirection === 'backward' ? 20 : -20 }}
              transition={{ duration: 0.16, ease: 'easeOut' }}
              className={screen === 'mentor' || screen === 'community' ? 'flex-1 flex flex-col min-h-0' : undefined}
            >
              {children}
            </motion.div>
          </AnimatePresence>
            </>
          )}
        </main>

        {/* Mobile Bottom Quick Nav */}
        <nav
          aria-label="Mobile quick navigation"
          className="lg:hidden fixed bottom-0 inset-x-0 z-30 h-16 bg-[var(--bg-glass)] backdrop-blur-xl border-t border-[var(--border-subtle)] flex items-center justify-around px-1"
        >
          {[
            { id: 'overview' as AppScreen, label: 'Overview', icon: <LayoutDashboard className="w-4 h-4" /> },
            { id: 'growth' as AppScreen, label: 'Graph', icon: <Network className="w-4 h-4" /> },
            { id: 'learn' as AppScreen, label: 'Learn', icon: <BookOpen className="w-4 h-4" /> },
            { id: 'mentor' as AppScreen, label: 'Mentor', icon: <Sparkles className="w-4 h-4" /> },
            { id: 'analytics' as AppScreen, label: 'Analytics', icon: <BarChart3 className="w-4 h-4" /> },
          ].map((item) => {
            const active = screen === item.id;
            return (
              <motion.button
                key={item.id}
                type="button"
                whileTap={shouldReduce ? undefined : { scale: 0.92 }}
                onClick={() => navigateTo(item.id)}
                className={`relative flex flex-col items-center justify-center gap-1 px-3 py-1.5 rounded-[10px] text-[11px] font-medium transition-colors ${
                  active ? 'text-[#8B2CF5] dark:text-[#D7FF00]' : 'text-[var(--text-muted)]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="mobile-nav-pill"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                    className="absolute inset-0 rounded-[10px] bg-[#8B2CF5]/10 dark:bg-[#8B2CF5]/25 -z-10"
                  />
                )}
                {item.icon}
                <span>{item.label}</span>
              </motion.button>
            );
          })}
        </nav>
      </div>

      {/* Mobile Full Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-50 lg:hidden flex">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-[#090511]/60 backdrop-blur-sm"
              onClick={() => setMobileMenuOpen(false)}
            />
            <motion.div
              initial={shouldReduce ? false : { x: '-100%' }}
              animate={{ x: 0 }}
              exit={shouldReduce ? undefined : { x: '-100%' }}
              transition={{ type: 'spring', stiffness: 340, damping: 32 }}
              className="relative z-10 w-72 max-w-[85vw] bg-[var(--bg-elevated)] h-full flex flex-col border-r border-[var(--border-strong)] p-4"
            >
              <div className="flex items-center justify-between pb-4 border-b border-[var(--border-subtle)]">
                <div className="flex items-center gap-2.5">
                  <AnimatedPrabodhaEmblem size={28} />
                  <div>
                    <div className="font-display font-bold text-sm">Prabodha AI</div>
                    <div className="text-[10px] text-[var(--text-muted)]">{activeTrack.name}</div>
                  </div>
                </div>
                <IconButton label="Close menu" size="sm" onClick={() => setMobileMenuOpen(false)}>
                  <X className="w-4 h-4" />
                </IconButton>
              </div>
              <div className="flex-1 overflow-y-auto py-3 space-y-1">
                {NAV_ITEMS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    aria-current={screen === item.id ? 'page' : undefined}
                    onClick={() => {
                      navigateTo(item.id);
                      setMobileMenuOpen(false);
                    }}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-[8px] text-sm font-medium ${
                      screen === item.id
                        ? 'bg-[#E8D5FF]/70 text-[#5B19C9] dark:bg-[#8B2CF5]/25 dark:text-white'
                        : 'text-[var(--text-secondary)]'
                    }`}
                  >
                    {item.icon}
                    <span>{item.label}</span>
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => {
                    navigateTo('profile');
                    setMobileMenuOpen(false);
                  }}
                  className="w-full flex items-center gap-3 px-3 py-2.5 rounded-[8px] text-sm font-medium text-[var(--text-secondary)]"
                >
                  <ShieldCheck className="w-4 h-4" />
                  <span>Professional Profile</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    navigateTo('settings');
                    setMobileMenuOpen(false);
                  }}
                  className="w-full flex items-center gap-3 px-3 py-2.5 rounded-[8px] text-sm font-medium text-[var(--text-secondary)]"
                >
                  <Settings className="w-4 h-4" />
                  <span>Workspace & Identity</span>
                </button>
              </div>
              <div className="space-y-2 pt-2 border-t border-[var(--border-subtle)]">
                <Button
                  variant="secondary"
                  size="sm"
                  className="w-full"
                  leftIcon={<Download className="w-3.5 h-3.5" />}
                  onClick={() => {
                    handleExportReport();
                    setMobileMenuOpen(false);
                  }}
                >
                  Export CSV Report
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full"
                  leftIcon={<ArrowLeft className="w-3.5 h-3.5" />}
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setMode('marketing');
                  }}
                >
                  Back to Website
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className="w-full text-[var(--status-error)] hover:bg-[var(--status-error-bg)]"
                  leftIcon={<LogOut className="w-3.5 h-3.5" />}
                  onClick={() => {
                    setMobileMenuOpen(false);
                    signOut();
                  }}
                >
                  Sign Out
                </Button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Guided Dashboard Tour */}
      <GuidedTour />

      {/* Command Palette */}
      <CommandPalette open={commandOpen} onClose={() => setCommandOpen(false)} items={commandItems} />

      {/* Upgrade & Real Payment Checkout Modal */}
      <UpgradeCheckoutModal />

      {/* New User Onboarding Splash Screen */}
      <SignupSplashModal />

      {/* Confirmation Dialog for Destructive Reset */}
      <ConfirmationDialog
        open={confirmResetOpen}
        title="Reset workspace demo data?"
        description="This restores your skills, roadmap progress, daily quests, and XP to their initial baseline state."
        confirmLabel="Reset Workspace"
        destructive
        onConfirm={() => {
          resetDemoState();
          setConfirmResetOpen(false);
        }}
        onCancel={() => setConfirmResetOpen(false)}
      />

      {/* Toast Feedback */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={shouldReduce ? false : { opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
          >
            <NotificationToast
              message={toastMessage}
              tone={toastTone}
              undoLabel={toastUndo?.label}
              onUndo={toastUndo?.onUndo}
              onDismiss={dismissToast}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
