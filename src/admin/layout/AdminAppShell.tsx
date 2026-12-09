import React, { useMemo, useState } from 'react';
import {
  Activity,
  Award,
  BarChart3,
  Bell,
  BookOpen,
  Bot,
  Briefcase,
  ClipboardCheck,
  CreditCard,
  FileSearch,
  Gift,
  GraduationCap,
  Layers,
  LogOut,
  Menu,
  Moon,
  Search,
  Settings,
  Shield,
  ShieldAlert,
  Sun,
  Tag,
  Users,
  X,
} from 'lucide-react';
import { AdminSectionId } from '../types/admin';
import { ADMIN_ROLE_META, canAccessSection } from '../permissions/rbac';
import { useAdminAuth } from '../context/AdminAuthContext';
import { AdminWriteConfirmationModal } from '../shared/AdminWriteConfirmationModal';
import { useTheme } from '../../context/ThemeContext';
import { Badge } from '../../components/ui/DisplayPrimitives';

interface AdminNavItem {
  id: AdminSectionId;
  label: string;
  group: string;
  icon: React.ReactNode;
}

const ADMIN_NAV_ITEMS: AdminNavItem[] = [
  { id: 'overview', label: 'Overview', group: 'Command Center', icon: <Activity className="w-4 h-4" /> },
  { id: 'students', label: 'Students', group: 'People', icon: <Users className="w-4 h-4" /> },
  { id: 'cohorts', label: 'Cohorts', group: 'People', icon: <GraduationCap className="w-4 h-4" /> },
  { id: 'streams', label: 'Streams', group: 'Academics', icon: <Layers className="w-4 h-4" /> },
  { id: 'curriculum', label: 'Curriculum & Content', group: 'Academics', icon: <BookOpen className="w-4 h-4" /> },
  { id: 'assessments', label: 'Assessments', group: 'Academics', icon: <ClipboardCheck className="w-4 h-4" /> },
  { id: 'skills', label: 'Skills Taxonomy', group: 'Academics', icon: <Award className="w-4 h-4" /> },
  { id: 'career', label: 'Career & Portfolio', group: 'Career & Growth', icon: <Briefcase className="w-4 h-4" /> },
  { id: 'ai-ops', label: 'AI Operations', group: 'AI & Community', icon: <Bot className="w-4 h-4" /> },
  { id: 'community', label: 'Community Mod', group: 'AI & Community', icon: <ShieldAlert className="w-4 h-4" /> },
  { id: 'notifications', label: 'Notifications', group: 'Engagement', icon: <Bell className="w-4 h-4" /> },
  { id: 'subscriptions', label: 'Subscriptions & Plans', group: 'Monetization', icon: <CreditCard className="w-4 h-4" /> },
  { id: 'coupons', label: 'Coupons & Promos', group: 'Monetization', icon: <Tag className="w-4 h-4" /> },
  { id: 'referrals', label: 'Referrals & Rewards', group: 'Monetization', icon: <Gift className="w-4 h-4" /> },
  { id: 'analytics', label: 'Platform Analytics', group: 'Insights', icon: <BarChart3 className="w-4 h-4" /> },
  { id: 'staff', label: 'Staff & Roles', group: 'Governance & Platform', icon: <Shield className="w-4 h-4" /> },
  { id: 'audit', label: 'Audit Logs', group: 'Governance & Platform', icon: <FileSearch className="w-4 h-4" /> },
  { id: 'settings', label: 'Platform Settings', group: 'Governance & Platform', icon: <Settings className="w-4 h-4" /> },
];

export const AdminAppShell: React.FC<{
  children: React.ReactNode;
}> = ({ children }) => {
  const { adminUser, activeSection, setActiveSection, signOutAdmin, confirmationDraft, clearConfirmation, toastMsg } = useAdminAuth();
  const { theme, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [navSearch, setNavSearch] = useState('');

  const visibleItems = useMemo(() => {
    const q = navSearch.trim().toLowerCase();
    return ADMIN_NAV_ITEMS.filter(
      (item) =>
        canAccessSection(adminUser?.role, item.id) &&
        (!q || item.label.toLowerCase().includes(q) || item.group.toLowerCase().includes(q))
    );
  }, [adminUser?.role, navSearch]);

  const groups = useMemo(
    () => Array.from(new Set(visibleItems.map((i) => i.group))),
    [visibleItems]
  );

  const activeItem = ADMIN_NAV_ITEMS.find((i) => i.id === activeSection) ?? ADMIN_NAV_ITEMS[0];
  const roleMeta = adminUser ? ADMIN_ROLE_META[adminUser.role] : null;

  const sidebarBody = (
    <div className="flex flex-col h-full">
      <div className="p-4 border-b border-[var(--border-subtle)] flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5 min-w-0">
          <img
            src="/assets/brand/prabodha-logo.png"
            alt="Prabodha Admin"
            className="w-8 h-8 rounded-lg object-cover shrink-0"
          />
          <div className="min-w-0">
            <div className="font-display font-bold text-sm text-[var(--text-primary)] truncate">
              Prabodha Admin
            </div>
            <div className="font-mono text-[10px] text-[#8B2CF5] dark:text-[#C98AFF] truncate">
              Operations Console
            </div>
          </div>
        </div>
        <button
          type="button"
          className="lg:hidden p-1.5 rounded-lg text-[var(--text-muted)]"
          onClick={() => setMobileOpen(false)}
          aria-label="Close navigation"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="p-3">
        <div className="relative">
          <Search className="w-3.5 h-3.5 text-[var(--text-muted)] absolute left-2.5 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={navSearch}
            onChange={(e) => setNavSearch(e.target.value)}
            placeholder="Filter admin sections..."
            className="w-full h-8 pl-8 pr-2.5 rounded-[8px] bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-xs text-[var(--text-primary)] outline-none focus:border-[#8B2CF5]"
          />
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 pb-4 space-y-4" aria-label="Admin Navigation">
        {groups.map((grp) => (
          <div key={grp} className="space-y-1">
            <div className="px-2 text-[10px] font-semibold uppercase tracking-[0.12em] text-[var(--text-muted)]">
              {grp}
            </div>
            {visibleItems
              .filter((i) => i.group === grp)
              .map((item) => {
                const active = item.id === activeSection;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setActiveSection(item.id);
                      setMobileOpen(false);
                    }}
                    className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-[9px] text-xs font-medium transition-colors ${active
                        ? 'bg-[#8B2CF5] text-white shadow-sm'
                        : 'text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]'
                      }`}
                  >
                    {item.icon}
                    <span className="truncate">{item.label}</span>
                  </button>
                );
              })}
          </div>
        ))}
      </nav>

      <div className="p-3 border-t border-[var(--border-subtle)] space-y-2.5 bg-[var(--bg-subtle)]/40">
        {adminUser && roleMeta && (
          <div className="space-y-1">
            <div className="text-xs font-semibold text-[var(--text-primary)] truncate">
              {adminUser.name}
            </div>
            <div className="flex items-center gap-1.5 flex-wrap">
              <Badge tone="violet">{roleMeta.shortLabel}</Badge>
              <Badge tone="success">Active</Badge>
            </div>
          </div>
        )}
        <button
          type="button"
          onClick={signOutAdmin}
          className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-[9px] bg-[var(--status-error-bg)] text-[var(--status-error)] text-xs font-semibold hover:opacity-90 transition-opacity"
        >
          <LogOut className="w-3.5 h-3.5" />
          <span>Sign Out Admin</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[var(--bg-base)] text-[var(--text-primary)] flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 border-r border-[var(--border-subtle)] bg-[var(--bg-elevated)] sticky top-0 h-screen">
        {sidebarBody}
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden bg-black/60 backdrop-blur-sm flex"
          onClick={() => setMobileOpen(false)}
        >
          <aside
            className="w-72 h-full bg-[var(--bg-elevated)] border-r border-[var(--border-strong)]"
            onClick={(e) => e.stopPropagation()}
          >
            {sidebarBody}
          </aside>
        </div>
      )}

      {/* Main Admin Workspace */}
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="h-14 border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)]/90 backdrop-blur-md px-4 sm:px-6 flex items-center justify-between gap-3 sticky top-0 z-30">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              className="lg:hidden p-2 rounded-lg bg-[var(--bg-subtle)] text-[var(--text-primary)]"
              onClick={() => setMobileOpen(true)}
              aria-label="Open admin menu"
            >
              <Menu className="w-4 h-4" />
            </button>
            <div className="flex items-center gap-2 text-xs text-[var(--text-muted)] truncate">
              <span className="font-mono text-[11px] text-[#8B2CF5] dark:text-[#C98AFF]">
                Prabodha Admin
              </span>
              <span>/</span>
              <span>{activeItem.group}</span>
              <span>/</span>
              <span className="font-semibold text-[var(--text-primary)] truncate">
                {activeItem.label}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="hidden sm:inline-flex items-center px-2.5 py-1 rounded-full bg-[#8B2CF5]/15 text-[#8B2CF5] dark:text-[#C98AFF] text-[10px] font-semibold">
              Operations Console
            </span>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="w-8 h-8 rounded-lg bg-[var(--bg-subtle)] border border-[var(--border-subtle)] flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto space-y-6">
          {toastMsg && (
            <div
              role="status"
              aria-live="polite"
              className="p-3 rounded-[12px] bg-[var(--bg-subtle)] border border-[var(--border-strong)] text-xs font-semibold text-[var(--text-primary)] flex items-center gap-3"
            >
              <img
                src="/assets/admin/thumbsup.png"
                alt=""
                className="w-8 h-8 object-contain shrink-0"
              />
              <span>{toastMsg}</span>
            </div>
          )}
          {children}
        </main>
        <AdminWriteConfirmationModal draft={confirmationDraft} onClose={clearConfirmation} />
      </div>
    </div>
  );
};
