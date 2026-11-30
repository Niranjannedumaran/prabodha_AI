import React, { useState, useEffect } from 'react';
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
  CheckCircle2,
} from 'lucide-react';
import { AppScreen, useWorkspace } from '../context/WorkspaceContext';
import { useTheme } from '../context/ThemeContext';
import { AnimatedPrabodhaEmblem } from '../components/svg/PrabodhaMotionSVGs';
import { Avatar, Badge } from '../components/ui/DisplayPrimitives';
import { Button, IconButton } from '../components/ui/Button';
import { CommandPalette, CommandItem } from '../components/ui/Overlays';

interface NavItem {
  id: AppScreen;
  label: string;
  icon: React.ReactNode;
  group: 'core' | 'build' | 'track';
}

const NAV_ITEMS: NavItem[] = [
  { id: 'overview', label: 'Overview', icon: <LayoutDashboard className="w-4 h-4" />, group: 'core' },
  { id: 'growth', label: 'My Growth', icon: <Network className="w-4 h-4" />, group: 'core' },
  { id: 'career', label: 'Career', icon: <Compass className="w-4 h-4" />, group: 'core' },
  { id: 'skills', label: 'Skills', icon: <Layers className="w-4 h-4" />, group: 'core' },
  { id: 'learn', label: 'Learn', icon: <BookOpen className="w-4 h-4" />, group: 'build' },
  { id: 'practice', label: 'Practice', icon: <Dumbbell className="w-4 h-4" />, group: 'build' },
  { id: 'assessment', label: 'Assessment', icon: <ClipboardCheck className="w-4 h-4" />, group: 'build' },
  { id: 'mentor', label: 'AI Mentor', icon: <Sparkles className="w-4 h-4" />, group: 'build' },
  { id: 'projects', label: 'Projects', icon: <FolderKanban className="w-4 h-4" />, group: 'track' },
  { id: 'portfolio', label: 'Portfolio', icon: <Award className="w-4 h-4" />, group: 'track' },
  { id: 'roadmap', label: 'Roadmap', icon: <Map className="w-4 h-4" />, group: 'track' },
  { id: 'analytics', label: 'Analytics', icon: <BarChart3 className="w-4 h-4" />, group: 'track' },
];

const SCREEN_TITLES: Record<AppScreen, { title: string; subtitle: string }> = {
  overview: { title: 'Overview', subtitle: 'Your personal growth workspace at a glance' },
  growth: { title: 'Personal Growth Graph', subtitle: 'Interactive capability, experience, and evidence network' },
  career: { title: 'Career Intelligence', subtitle: 'Explore, compare, and align with target directions' },
  skills: { title: 'Skill Intelligence', subtitle: 'Current capability, verification states, and priority gaps' },
  learn: { title: 'Personalized Learning', subtitle: 'Structured paths, focused lessons, and document study' },
  practice: { title: 'Practice Engine', subtitle: 'Applied scenarios, code exercises, and reflections' },
  assessment: { title: 'Assessment', subtitle: 'Illustrative diagnostics to measure capability growth' },
  mentor: { title: 'AI Mentor', subtitle: 'Contextual guidance anchored to your roadmap and skills' },
  projects: { title: 'Project Studio', subtitle: 'Build practical, reviewable evidence of capability' },
  portfolio: { title: 'Evidence Portfolio', subtitle: 'Verified proof and configurable public presentation' },
  roadmap: { title: 'Growth Roadmap', subtitle: 'Sequenced milestones, tasks, and dependencies' },
  analytics: { title: 'Growth Analytics', subtitle: 'Meaningful progression trends over time' },
  settings: { title: 'Profile & Settings', subtitle: 'Identity, learning preferences, and accessibility' },
};

export const AppShell: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const {
    screen,
    navigateTo,
    setMode,
    profile,
    notifications,
    markAllNotificationsRead,
    toastMessage,
    skills,
  } = useWorkspace();
  const { isDark, toggleTheme } = useTheme();

  const [collapsed, setCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);

  const unreadCount = notifications.filter((n) => !n.read).length;

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((o) => !o);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const commandItems: CommandItem[] = [
    ...NAV_ITEMS.map((item) => ({
      id: `nav-${item.id}`,
      label: item.label,
      category: 'Screen',
      icon: item.icon,
      onSelect: () => navigateTo(item.id),
    })),
    {
      id: 'nav-settings',
      label: 'Profile & Settings',
      category: 'Account',
      icon: <Settings className="w-4 h-4" />,
      onSelect: () => navigateTo('settings'),
    },
    ...skills.map((s) => ({
      id: `skill-${s.id}`,
      label: s.name,
      category: `Skill · ${s.currentLevel}%`,
      icon: <Layers className="w-4 h-4" />,
      onSelect: () => navigateTo('skills', s.id),
    })),
  ];

  const meta = SCREEN_TITLES[screen];

  return (
    <div className="min-h-screen flex bg-[var(--bg-base)] text-[var(--text-primary)]">
      {/* Desktop Left Sidebar */}
      <aside
        aria-label="Workspace navigation"
        className={`hidden lg:flex flex-col shrink-0 border-r border-[var(--border-subtle)] bg-[var(--bg-elevated)] transition-all duration-200 sticky top-0 h-screen ${
          collapsed ? 'w-[76px]' : 'w-[256px]'
        }`}
      >
        {/* Brand Header */}
        <div className="h-16 px-4 flex items-center justify-between border-b border-[var(--border-subtle)]">
          <button
            type="button"
            onClick={() => navigateTo('overview')}
            className="flex items-center gap-2.5 text-left min-w-0"
          >
            <AnimatedPrabodhaEmblem size={32} className="shrink-0" />
            {!collapsed && (
              <div className="min-w-0">
                <div className="font-display font-bold text-sm tracking-tight text-[var(--text-primary)] truncate">
                  Prabodha AI
                </div>
                <div className="text-[10px] font-medium text-[var(--text-muted)] truncate">
                  Personal Growth OS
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
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
          {NAV_ITEMS.map((item) => {
            const active = screen === item.id;
            return (
              <button
                key={item.id}
                type="button"
                title={collapsed ? item.label : undefined}
                onClick={() => navigateTo(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-[8px] text-sm font-medium transition-all relative ${
                  active
                    ? 'bg-[#E8D5FF]/70 text-[#5B19C9] dark:bg-[#8B2CF5]/25 dark:text-[#FAF8FF]'
                    : 'text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]'
                } ${collapsed ? 'justify-center px-0' : ''}`}
              >
                {active && (
                  <span className="absolute left-0 top-1.5 bottom-1.5 w-1 rounded-r-full bg-[#8B2CF5]" />
                )}
                <span className={active ? 'text-[#8B2CF5] dark:text-[#C98AFF]' : 'text-[var(--text-muted)]'}>
                  {item.icon}
                </span>
                {!collapsed && <span className="truncate">{item.label}</span>}
              </button>
            );
          })}
        </nav>

        {/* Bottom Account & Website Link */}
        <div className="p-3 border-t border-[var(--border-subtle)] space-y-1.5">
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

          <button
            type="button"
            onClick={() => navigateTo('settings')}
            title={collapsed ? `${profile.name} — Settings` : undefined}
            className={`w-full flex items-center gap-2.5 p-2 rounded-[10px] transition-colors ${
              screen === 'settings'
                ? 'bg-[#E8D5FF]/60 dark:bg-[#8B2CF5]/20'
                : 'hover:bg-[var(--bg-subtle)]'
            } ${collapsed ? 'justify-center' : ''}`}
          >
            <Avatar name={profile.name} size="sm" />
            {!collapsed && (
              <div className="min-w-0 text-left flex-1">
                <div className="text-xs font-semibold text-[var(--text-primary)] truncate">{profile.name}</div>
                <div className="text-[11px] text-[var(--text-muted)] truncate">Profile & Settings</div>
              </div>
            )}
          </button>
        </div>
      </aside>

      {/* Main Column */}
      <div className="flex-1 flex flex-col min-w-0 overflow-x-hidden">
        {/* Topbar */}
        <header className="sticky top-0 z-30 h-16 px-4 sm:px-6 border-b border-[var(--border-subtle)] bg-[var(--bg-glass)] backdrop-blur-md flex items-center justify-between gap-3">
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
                Workspace
              </button>
              <ChevronRight className="w-3.5 h-3.5 hidden sm:inline shrink-0" />
              <span className="font-display font-semibold text-sm text-[var(--text-primary)] truncate">
                {meta.title}
              </span>
            </div>
          </div>

          {/* Right Controls */}
          <div className="flex items-center gap-1.5 sm:gap-2 relative">
            <button
              type="button"
              onClick={() => setCommandOpen(true)}
              className="hidden sm:flex items-center gap-2 h-9 px-3 rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-xs text-[var(--text-muted)] hover:border-[var(--border-strong)] transition-colors"
            >
              <Search className="w-3.5 h-3.5" />
              <span>Search workspace...</span>
              <kbd className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-[var(--bg-subtle)]">Ctrl K</kbd>
            </button>
            <IconButton label="Search" className="sm:hidden" onClick={() => setCommandOpen(true)}>
              <Search className="w-4 h-4" />
            </IconButton>

            {/* Notifications */}
            <div className="relative">
              <IconButton
                label="Notifications"
                onClick={() => {
                  setNotifOpen((o) => !o);
                  setHelpOpen(false);
                }}
              >
                <Bell className="w-4 h-4" />
                {unreadCount > 0 && (
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#8B2CF5]" />
                )}
              </IconButton>
              {notifOpen && (
                <div className="absolute right-0 mt-2 w-80 rounded-[14px] bg-[var(--bg-floating)] border border-[var(--border-strong)] shadow-floating p-4 z-50">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-semibold text-[var(--text-primary)]">Notifications</span>
                    <button
                      type="button"
                      onClick={markAllNotificationsRead}
                      className="text-[11px] text-[#8B2CF5] hover:underline"
                    >
                      Mark all read
                    </button>
                  </div>
                  <div className="space-y-2.5">
                    {notifications.map((n) => (
                      <div
                        key={n.id}
                        className={`p-2.5 rounded-[10px] border text-xs ${
                          n.read
                            ? 'border-[var(--border-subtle)] bg-transparent'
                            : 'border-[#8B2CF5]/25 bg-[#E8D5FF]/30 dark:bg-[#8B2CF5]/10'
                        }`}
                      >
                        <div className="font-semibold text-[var(--text-primary)]">{n.title}</div>
                        <div className="text-[var(--text-muted)] mt-0.5">{n.detail}</div>
                        <div className="type-data text-[10px] text-[var(--text-muted)] mt-1">{n.time}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Help */}
            <div className="relative">
              <IconButton
                label="Help & Demo Info"
                onClick={() => {
                  setHelpOpen((o) => !o);
                  setNotifOpen(false);
                }}
              >
                <HelpCircle className="w-4 h-4" />
              </IconButton>
              {helpOpen && (
                <div className="absolute right-0 mt-2 w-72 rounded-[14px] bg-[var(--bg-floating)] border border-[var(--border-strong)] shadow-floating p-4 z-50 text-xs space-y-2">
                  <div className="font-semibold text-[var(--text-primary)]">Prabodha AI V2 Prototype</div>
                  <p className="text-[var(--text-muted)] leading-relaxed">
                    All screens run on interconnected local mock data. Checking roadmap tasks, updating skills, or changing target roles updates the entire workspace.
                  </p>
                  <Button size="sm" variant="secondary" className="w-full" onClick={() => { setHelpOpen(false); setMode('marketing'); }}>
                    View Marketing Site
                  </Button>
                </div>
              )}
            </div>

            {/* Theme Toggle */}
            <IconButton label={isDark ? 'Switch to light mode' : 'Switch to dark mode'} onClick={toggleTheme}>
              {isDark ? <Sun className="w-4 h-4 text-[#D7FF00]" /> : <Moon className="w-4 h-4" />}
            </IconButton>

            {/* User Avatar */}
            <button
              type="button"
              onClick={() => navigateTo('settings')}
              className="hidden sm:flex items-center gap-2 pl-1"
              aria-label="Open profile and settings"
            >
              <Avatar name={profile.name} size="sm" />
            </button>
          </div>
        </header>

        {/* Main Content Area */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-[1360px] w-full mx-auto pb-24 lg:pb-10">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h1 className="type-page-title text-[var(--text-primary)]">{meta.title}</h1>
              <p className="text-sm text-[var(--text-muted)] mt-1">{meta.subtitle}</p>
            </div>
            <Badge tone="violet" dot>
              Frontend Prototype · Local State
            </Badge>
          </div>
          {children}
        </main>

        {/* Mobile Bottom Quick Nav */}
        <nav
          aria-label="Mobile quick navigation"
          className="lg:hidden fixed bottom-0 inset-x-0 z-30 h-16 bg-[var(--bg-glass)] backdrop-blur-md border-t border-[var(--border-subtle)] flex items-center justify-around px-2"
        >
          {[
            { id: 'overview' as AppScreen, label: 'Overview', icon: <LayoutDashboard className="w-4 h-4" /> },
            { id: 'growth' as AppScreen, label: 'Graph', icon: <Network className="w-4 h-4" /> },
            { id: 'learn' as AppScreen, label: 'Learn', icon: <BookOpen className="w-4 h-4" /> },
            { id: 'mentor' as AppScreen, label: 'Mentor', icon: <Sparkles className="w-4 h-4" /> },
            { id: 'roadmap' as AppScreen, label: 'Roadmap', icon: <Map className="w-4 h-4" /> },
          ].map((item) => {
            const active = screen === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => navigateTo(item.id)}
                className={`flex flex-col items-center justify-center gap-1 px-3 py-1 rounded-[8px] text-[11px] font-medium ${
                  active ? 'text-[#8B2CF5] dark:text-[#C98AFF]' : 'text-[var(--text-muted)]'
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Mobile Full Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="fixed inset-0 bg-[#090511]/60 backdrop-blur-sm" onClick={() => setMobileMenuOpen(false)} />
          <div className="relative z-10 w-72 max-w-[85vw] bg-[var(--bg-elevated)] h-full flex flex-col border-r border-[var(--border-strong)] p-4">
            <div className="flex items-center justify-between pb-4 border-b border-[var(--border-subtle)]">
              <div className="flex items-center gap-2.5">
                <AnimatedPrabodhaEmblem size={28} />
                <span className="font-display font-bold text-sm">Prabodha AI</span>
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
                  navigateTo('settings');
                  setMobileMenuOpen(false);
                }}
                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-[8px] text-sm font-medium text-[var(--text-secondary)]"
              >
                <Settings className="w-4 h-4" />
                <span>Profile & Settings</span>
              </button>
            </div>
            <Button
              variant="outline"
              size="sm"
              leftIcon={<ArrowLeft className="w-3.5 h-3.5" />}
              onClick={() => {
                setMobileMenuOpen(false);
                setMode('marketing');
              }}
            >
              Back to Website
            </Button>
          </div>
        </div>
      )}

      {/* Command Palette */}
      <CommandPalette open={commandOpen} onClose={() => setCommandOpen(false)} items={commandItems} />

      {/* Toast Feedback */}
      {toastMessage && (
        <div
          role="status"
          className="fixed bottom-20 lg:bottom-6 right-6 z-50 flex items-center gap-2.5 px-4 py-3 rounded-[12px] bg-[#090511] text-[#FAF8FF] border border-[#8B2CF5]/40 shadow-floating text-xs font-medium"
        >
          <CheckCircle2 className="w-4 h-4 text-[#D7FF00] shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
};
