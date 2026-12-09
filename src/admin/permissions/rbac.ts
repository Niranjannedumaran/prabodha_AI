import { AdminAction, AdminResource, AdminRole, AdminSectionId, RoleMeta } from '../types/admin';

export const ADMIN_ROLE_META: Record<AdminRole, RoleMeta> = {
  super_admin: {
    id: 'super_admin',
    label: 'Platform Super Admin',
    shortLabel: 'Super Admin',
    description: 'Full platform governance, staff/role provisioning, feature flags, and security audit logs.',
    scopeSummary: 'All Modules + Role Provisioning',
  },
  platform_admin: {
    id: 'platform_admin',
    label: 'Platform Administrator',
    shortLabel: 'Platform Admin',
    description: 'Day-to-day operations across students, streams, curriculum, career, and community.',
    scopeSummary: 'Operational Modules (No Super Admin Promotion)',
  },
  academic_ops: {
    id: 'academic_ops',
    label: 'Academic Operations Manager',
    shortLabel: 'Academic Ops',
    description: 'Manages streams, cohorts, curriculum approvals, skills taxonomy, and assessment operations.',
    scopeSummary: 'Students (Stream), Cohorts, Streams, Curriculum, Assessments',
  },
  content_manager: {
    id: 'content_manager',
    label: 'Content Manager',
    shortLabel: 'Content Mgr',
    description: 'Drafts, reviews, and publishes Knowledge Hub articles, guides, and learning materials.',
    scopeSummary: 'Curriculum & Content, Prompt Reviews',
  },
  assessment_manager: {
    id: 'assessment_manager',
    label: 'Assessment Manager',
    shortLabel: 'Assessment Mgr',
    description: 'Configures question banks, difficulty tiers, assessment availability, and score reports.',
    scopeSummary: 'Assessments, Skills Mapping, Aggregated Student Stats',
  },
  career_manager: {
    id: 'career_manager',
    label: 'Career & Placement Manager',
    shortLabel: 'Career Mgr',
    description: 'Manages career pathways, job opportunities, project templates, and portfolio verification.',
    scopeSummary: 'Career, Jobs, Projects, Portfolio Review Queue',
  },
  moderator: {
    id: 'moderator',
    label: 'Community Moderator',
    shortLabel: 'Moderator',
    description: 'Reviews reported messages/users, manages rooms and announcements with audited actions.',
    scopeSummary: 'Community Moderation, Safety Queue, Announcements',
  },
  support_agent: {
    id: 'support_agent',
    label: 'Student Support Agent',
    shortLabel: 'Support Agent',
    description: 'Assists learners with account status, stream calibration, and subscription support.',
    scopeSummary: 'Student Support View, Escalations, Subscription View',
  },
  analyst: {
    id: 'analyst',
    label: 'Read-Only Analyst',
    shortLabel: 'Analyst',
    description: 'Monitors aggregated platform analytics, completion trends, and reports without PII exports.',
    scopeSummary: 'Read-Only Aggregated Analytics',
  },
};

type PermissionMap = Partial<Record<AdminResource, AdminAction[]>>;

const ALL_ACTIONS: AdminAction[] = ['view', 'create', 'edit', 'publish', 'moderate', 'export', 'manage_roles'];

const ROLE_PERMISSIONS: Record<AdminRole, PermissionMap> = {
  super_admin: {
    overview: ALL_ACTIONS,
    students: ALL_ACTIONS,
    cohorts: ALL_ACTIONS,
    streams: ALL_ACTIONS,
    curriculum: ALL_ACTIONS,
    assessments: ALL_ACTIONS,
    skills: ALL_ACTIONS,
    career: ALL_ACTIONS,
    ai_ops: ALL_ACTIONS,
    community: ALL_ACTIONS,
    notifications: ALL_ACTIONS,
    analytics: ALL_ACTIONS,
    subscriptions: ALL_ACTIONS,
    coupons: ALL_ACTIONS,
    referrals: ALL_ACTIONS,
    staff: ALL_ACTIONS,
    audit: ALL_ACTIONS,
    settings: ALL_ACTIONS,
  },
  platform_admin: {
    overview: ['view', 'export'],
    students: ['view', 'create', 'edit', 'export'],
    cohorts: ['view', 'create', 'edit'],
    streams: ['view', 'create', 'edit', 'publish'],
    curriculum: ['view', 'create', 'edit', 'publish'],
    assessments: ['view', 'create', 'edit', 'publish'],
    skills: ['view', 'create', 'edit'],
    career: ['view', 'create', 'edit', 'publish'],
    ai_ops: ['view', 'edit'],
    community: ['view', 'moderate'],
    notifications: ['view', 'create', 'publish'],
    analytics: ['view', 'export'],
    subscriptions: ['view', 'edit'],
    coupons: ['view', 'create', 'edit', 'publish'],
    referrals: ['view', 'create', 'edit', 'moderate'],
    staff: ['view', 'create'], // cannot manage_roles of super_admin
    audit: ['view'],
    settings: ['view', 'edit'],
  },
  academic_ops: {
    overview: ['view'],
    students: ['view', 'edit'],
    cohorts: ['view', 'create', 'edit'],
    streams: ['view', 'create', 'edit', 'publish'],
    curriculum: ['view', 'edit', 'publish'],
    assessments: ['view', 'create', 'edit', 'publish'],
    skills: ['view', 'create', 'edit'],
    career: ['view'],
    ai_ops: ['view'],
    notifications: ['view', 'create'],
    analytics: ['view', 'export'],
    audit: ['view'],
  },
  content_manager: {
    overview: ['view'],
    cohorts: ['view'],
    streams: ['view'],
    curriculum: ['view', 'create', 'edit', 'publish'],
    assessments: ['view'],
    skills: ['view'],
    ai_ops: ['view', 'edit'],
    analytics: ['view'],
  },
  assessment_manager: {
    overview: ['view'],
    cohorts: ['view'],
    streams: ['view'],
    curriculum: ['view'],
    assessments: ['view', 'create', 'edit', 'publish'],
    skills: ['view', 'edit'],
    analytics: ['view'],
  },
  career_manager: {
    overview: ['view'],
    streams: ['view'],
    skills: ['view', 'edit'],
    career: ['view', 'create', 'edit', 'publish', 'moderate'],
    notifications: ['view', 'create'],
    analytics: ['view'],
  },
  moderator: {
    overview: ['view'],
    students: ['view'],
    ai_ops: ['view'],
    community: ['view', 'moderate'],
    notifications: ['view', 'create'],
    analytics: ['view'],
    audit: ['view'],
  },
  support_agent: {
    overview: ['view'],
    students: ['view', 'edit'],
    cohorts: ['view'],
    community: ['view'],
    subscriptions: ['view'],
    audit: ['view'],
  },
  analyst: {
    overview: ['view'],
    cohorts: ['view'],
    streams: ['view'],
    curriculum: ['view'],
    assessments: ['view'],
    skills: ['view'],
    career: ['view'],
    ai_ops: ['view'],
    community: ['view'],
    notifications: ['view'],
    analytics: ['view'],
    subscriptions: ['view'],
  },
};

export function hasPermission(
  role: AdminRole | null | undefined,
  resource: AdminResource,
  action: AdminAction = 'view'
): boolean {
  if (!role) return false;
  const map = ROLE_PERMISSIONS[role];
  if (!map) return false;
  const allowed = map[resource];
  if (!allowed) return false;
  return allowed.includes(action);
}

const SECTION_RESOURCE_MAP: Record<AdminSectionId, AdminResource> = {
  overview: 'overview',
  students: 'students',
  cohorts: 'cohorts',
  streams: 'streams',
  curriculum: 'curriculum',
  assessments: 'assessments',
  skills: 'skills',
  career: 'career',
  'ai-ops': 'ai_ops',
  community: 'community',
  notifications: 'notifications',
  analytics: 'analytics',
  subscriptions: 'subscriptions',
  coupons: 'coupons',
  referrals: 'referrals',
  staff: 'staff',
  audit: 'audit',
  settings: 'settings',
};

export function canAccessSection(role: AdminRole | null | undefined, section: AdminSectionId): boolean {
  return hasPermission(role, SECTION_RESOURCE_MAP[section], 'view');
}

export function canAssignRole(actorRole: AdminRole | null | undefined, targetRole: AdminRole): boolean {
  if (!actorRole) return false;
  if (actorRole === 'super_admin') return true;
  if (actorRole === 'platform_admin') {
    return targetRole !== 'super_admin' && targetRole !== 'platform_admin';
  }
  return false;
}
