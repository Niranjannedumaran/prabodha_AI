import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  AppDataState,
  loadAppDataStore,
  subscribeAppDataStore,
} from '../../store/AppDataStore';
import { canAccessSection } from '../permissions/rbac';
import { WriteConfirmationDraft } from '../shared/AdminWriteConfirmationModal';
import { AdminResource, AdminRole, AdminSectionId, AdminUser, AuditLogEntry } from '../types/admin';

const ADMIN_DEMO_SESSION_KEY = 'prabodha_admin_demo_session_v1';
const ADMIN_SESSION_TTL_MS = 30 * 60 * 1000;

const ADMIN_SECTION_IDS: AdminSectionId[] = [
  'overview',
  'students',
  'cohorts',
  'streams',
  'curriculum',
  'assessments',
  'skills',
  'career',
  'ai-ops',
  'community',
  'notifications',
  'subscriptions',
  'coupons',
  'referrals',
  'analytics',
  'staff',
  'audit',
  'settings',
];

/** The URL is the single source of truth for the active admin section. */
function readSectionFromHash(): AdminSectionId | null {
  if (typeof window === 'undefined') return null;
  const hash = window.location.hash.replace(/^#\/?/, '');
  if (!hash.startsWith('admin/')) return null;
  const seg = hash.slice('admin/'.length).split('/')[0] as AdminSectionId;
  return ADMIN_SECTION_IDS.includes(seg) ? seg : null;
}

export interface DemoStaffAccount {
  id: string;
  name: string;
  email: string;
  role: AdminRole;
  department: string;
  mfaEnabled: boolean;
  status?: string;
}

export const DEMO_STAFF_DIRECTORY: DemoStaffAccount[] = [
  { id: 'adm-1', name: 'Dr. Kavitha Rao', email: 'kavitha.admin@prabodha.ai', role: 'super_admin', department: 'Platform Governance', mfaEnabled: true },
  { id: 'adm-2', name: 'Vikramaditya Nair', email: 'vikram.ops@prabodha.ai', role: 'platform_admin', department: 'Platform Operations', mfaEnabled: true },
  { id: 'adm-3', name: 'Meera Kulkarni', email: 'meera.academics@prabodha.ai', role: 'academic_ops', department: 'Academic Operations', mfaEnabled: true },
  { id: 'adm-4', name: 'Siddharth Verma', email: 'siddharth.content@prabodha.ai', role: 'content_manager', department: 'Curriculum & Content', mfaEnabled: true },
  { id: 'adm-5', name: 'Neha Deshpande', email: 'neha.mod@prabodha.ai', role: 'moderator', department: 'Community Trust & Safety', mfaEnabled: true },
  { id: 'adm-6', name: 'Arjun Menon', email: 'arjun.analyst@prabodha.ai', role: 'analyst', department: 'Insights & Telemetry', mfaEnabled: false },
];

function loadAdminSession(): AdminUser | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(ADMIN_DEMO_SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as AdminUser;
    if (!parsed || typeof parsed.expiresAt !== 'number' || parsed.expiresAt <= Date.now()) {
      window.localStorage.removeItem(ADMIN_DEMO_SESSION_KEY);
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

interface AdminAuthContextValue {
  adminUser: AdminUser | null;
  actor: { name: string; role: AdminRole };
  isAdminAuthenticated: boolean;
  isDemoAuth: true;
  activeSection: AdminSectionId;
  setActiveSection: (section: AdminSectionId) => void;
  signInDemoAdmin: (email: string, roleOverride?: AdminRole) => Promise<{ ok: boolean; error?: string }>;
  signOutAdmin: () => void;
  store: AppDataState;
  metrics: {
    totalStudents: number;
    activeStudents: number;
    suspendedStudents: number;
    activeSubscriptions: number;
    trialSubscriptions: number;
    cancelledSubscriptions: number;
    freeUsers: number;
    paidUsers: number;
    mrrInr: number;
    arrInr: number;
    totalReferrals: number;
    qualifiedReferrals: number;
    rewardLiabilityInr: number;
    rewardIssuedInr: number;
  };
  auditLogs: AuditLogEntry[];
  staffDirectory: DemoStaffAccount[];
  unauthorizedAttempt: string | null;
  setUnauthorizedAttempt: (msg: string | null) => void;
  confirmationDraft: WriteConfirmationDraft | null;
  requestConfirmation: (draft: WriteConfirmationDraft) => void;
  clearConfirmation: () => void;
  toastMsg: string | null;
  showAdminToast: (msg: string) => void;
}

const AdminAuthContext = createContext<AdminAuthContextValue | undefined>(undefined);

export const AdminAuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [adminUser, setAdminUser] = useState<AdminUser | null>(() => loadAdminSession());
  const [activeSection, setActiveSectionState] = useState<AdminSectionId>(
    () => readSectionFromHash() ?? 'overview'
  );
  const [store, setStore] = useState<AppDataState>(() => loadAppDataStore());
  const [unauthorizedAttempt, setUnauthorizedAttempt] = useState<string | null>(null);
  const [confirmationDraft, setConfirmationDraft] = useState<WriteConfirmationDraft | null>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  useEffect(() => subscribeAppDataStore(setStore), []);

  const isAdminAuthenticated = Boolean(adminUser && adminUser.expiresAt > Date.now());

  // Keep the admin section in sync with the hash (deep links, refresh, Back/Forward).
  useEffect(() => {
    const onHashChange = () => {
      const next = readSectionFromHash();
      if (next) setActiveSectionState(next);
    };
    window.addEventListener('hashchange', onHashChange);
    window.addEventListener('popstate', onHashChange);
    return () => {
      window.removeEventListener('hashchange', onHashChange);
      window.removeEventListener('popstate', onHashChange);
    };
  }, []);

  // Mirror the student session guard: drop the admin session once it expires.
  useEffect(() => {
    if (!adminUser) return;
    const checkExpiry = () => {
      if (adminUser.expiresAt <= Date.now()) setAdminUser(null);
    };
    const timer = window.setInterval(checkExpiry, 15000);
    window.addEventListener('focus', checkExpiry);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener('focus', checkExpiry);
    };
  }, [adminUser]);

  const showAdminToast = useCallback((msg: string) => {
    setToastMsg(msg);
    window.setTimeout(() => setToastMsg((cur) => (cur === msg ? null : cur)), 3500);
  }, []);

  const metrics = useMemo(() => {
    const activeStudents = store.students.filter((s) => s.accountStatus === 'Active').length;
    const suspendedStudents = store.students.filter((s) => s.accountStatus === 'Suspended').length;
    const avgPaidMonthlyInr = (() => {
      const paidPlans = store.plans.filter((p) => p.monthlyPriceInr > 0);
      if (!paidPlans.length) return 0;
      return Math.round(
        paidPlans.reduce((sum, p) => sum + p.monthlyPriceInr, 0) / paidPlans.length
      );
    })();
    // Same definition as paidUsers — an "active subscription" is a *paid* active plan,
    // so the two KPIs on the Overview screen can never disagree.
    const activeSubscriptions = store.students.filter((s) => {
      const plan = store.plans.find((p) => p.id === s.planId);
      return s.subscriptionStatus === 'active' && (plan?.monthlyPriceInr ?? 0) > 0;
    }).length;
    const trialSubscriptions = store.students.filter((s) => s.subscriptionStatus === 'trial').length;
    const cancelledSubscriptions = store.students.filter(
      (s) => s.subscriptionStatus === 'cancelled' || s.subscriptionStatus === 'revoked'
    ).length;
    const freeUsers = store.students.filter((s) => s.planSlug === 'free').length;
    const paidUsers = store.students.filter((s) => {
      const plan = store.plans.find((p) => p.id === s.planId);
      return s.subscriptionStatus === 'active' && (plan?.monthlyPriceInr ?? 0) > 0;
    }).length;
    const mrrInr = store.students.reduce((sum, s) => {
      if (s.subscriptionStatus !== 'active' || s.isComplimentary) return sum;
      const plan = store.plans.find((p) => p.id === s.planId);
      if (!plan) return sum;
      return sum + (s.billingCycle === 'annual' ? Math.round(plan.annualPriceInr / 12) : plan.monthlyPriceInr);
    }, 0);
    const qualifiedReferrals = store.referrals.filter((r) => r.status === 'qualified').length;
    // Rewards are stored as discount *percentages*; convert to a rupee estimate
    // against the average paid monthly plan instead of summing percentages.
    const availablePct = store.referralRewards
      .filter((rw) => rw.status === 'available')
      .reduce((sum, rw) => sum + rw.discountPercentage, 0);
    const redeemedPct = store.referralRewards
      .filter((rw) => rw.status === 'redeemed')
      .reduce((sum, rw) => sum + rw.discountPercentage, 0);
    const rewardLiabilityInr = Math.round((availablePct / 100) * avgPaidMonthlyInr);
    const rewardIssuedInr = Math.round((redeemedPct / 100) * avgPaidMonthlyInr);

    return {
      totalStudents: store.students.length,
      activeStudents,
      suspendedStudents,
      activeSubscriptions,
      trialSubscriptions,
      cancelledSubscriptions,
      freeUsers,
      paidUsers,
      mrrInr,
      arrInr: mrrInr * 12,
      totalReferrals: store.referrals.length,
      qualifiedReferrals,
      rewardLiabilityInr,
      rewardIssuedInr,
    };
  }, [store]);

  const setActiveSection = useCallback(
    (section: AdminSectionId) => {
      if (!adminUser || !canAccessSection(adminUser.role, section)) {
        const msg = `Access Denied: role "${adminUser?.role ?? 'guest'}" cannot open "${section}".`;
        setUnauthorizedAttempt(msg);
        setToastMsg(msg);
        window.setTimeout(() => setToastMsg((cur) => (cur === msg ? null : cur)), 3500);
        return;
      }
      setUnauthorizedAttempt(null);
      setActiveSectionState(section);
      const nextHash = `#/admin/${section}`;
      if (window.location.hash !== nextHash) window.location.hash = nextHash;
    },
    [adminUser]
  );

  const signInDemoAdmin = useCallback(
    async (email: string, roleOverride?: AdminRole): Promise<{ ok: boolean; error?: string }> => {
      const normalized = email.trim().toLowerCase();
      if (!normalized.endsWith('@prabodha.ai')) {
        const msg =
          'Access Denied (403): This account is not an authorized Prabodha staff identity. Student accounts cannot access the Admin Portal.';
        setUnauthorizedAttempt(msg);
        return { ok: false, error: msg };
      }

      const currentStore = loadAppDataStore();
      // Identity is resolved strictly by email. Never fall back to staff[0] —
      // that silently granted super_admin to any made-up address in the domain.
      const matched = currentStore.staff.find((s) => s.email.toLowerCase() === normalized);
      if (!matched) {
        const msg = `Access Denied (403): no staff record exists for "${normalized}". Ask a Super Admin to provision your seat first.`;
        setUnauthorizedAttempt(msg);
        return { ok: false, error: msg };
      }
      if (matched.status === 'Suspended') {
        const msg = `Access Denied (403): "${matched.name}" is suspended. Contact Platform Governance to restore access.`;
        setUnauthorizedAttempt(msg);
        return { ok: false, error: msg };
      }
      // A demo role switch must not overwrite the person's real role, otherwise
      // the audit trail attributes actions to the wrong human.
      const effectiveRole = matched.role;
      void roleOverride;
      const nextUser: AdminUser = {
        id: matched.id,
        name: matched.name,
        email: matched.email,
        role: effectiveRole,
        department: matched.department,
        mfaEnabled: matched.mfaEnabled,
        isDemoOnly: true,
        expiresAt: Date.now() + ADMIN_SESSION_TTL_MS,
      };
      try {
        window.localStorage.setItem(ADMIN_DEMO_SESSION_KEY, JSON.stringify(nextUser));
      } catch {
        // Ignore storage errors
      }
      setAdminUser(nextUser);
      setUnauthorizedAttempt(null);
      // Honour the deep link the user actually asked for, when their role allows it.
      const requested = readSectionFromHash() ?? 'overview';
      const landing = canAccessSection(effectiveRole, requested) ? requested : 'overview';
      setActiveSectionState(landing);
      window.location.hash = `#/admin/${landing}`;
      return { ok: true };
    },
    []
  );

  const signOutAdmin = useCallback(() => {
    try {
      window.localStorage.removeItem(ADMIN_DEMO_SESSION_KEY);
    } catch {
      // Ignore storage errors
    }
    setAdminUser(null);
    setUnauthorizedAttempt(null);
    window.location.hash = '#/admin/login';
  }, []);

  return (
    <AdminAuthContext.Provider
      value={{
        adminUser,
        actor: {
          name: adminUser?.name ?? 'Admin',
          role: adminUser?.role ?? 'analyst',
        },
        isAdminAuthenticated,
        isDemoAuth: true,
        activeSection,
        setActiveSection,
        signInDemoAdmin,
        signOutAdmin,
        store,
        metrics,
        auditLogs: store.auditLogs,
        staffDirectory: store.staff,
        unauthorizedAttempt,
        setUnauthorizedAttempt,
        confirmationDraft,
        requestConfirmation: (draft) => setConfirmationDraft(draft),
        clearConfirmation: () => setConfirmationDraft(null),
        toastMsg,
        showAdminToast,
      }}
    >
      {children}
    </AdminAuthContext.Provider>
  );
};

export function useAdminAuth(): AdminAuthContextValue {
  const ctx = useContext(AdminAuthContext);
  if (!ctx) throw new Error('useAdminAuth must be used inside AdminAuthProvider');
  return ctx;
}
