export type AdminRole =
  | 'super_admin'
  | 'platform_admin'
  | 'academic_ops'
  | 'content_manager'
  | 'assessment_manager'
  | 'career_manager'
  | 'moderator'
  | 'support_agent'
  | 'analyst';

export type AdminSectionId =
  | 'overview'
  | 'students'
  | 'cohorts'
  | 'streams'
  | 'curriculum'
  | 'assessments'
  | 'skills'
  | 'career'
  | 'ai-ops'
  | 'community'
  | 'notifications'
  | 'analytics'
  | 'subscriptions'
  | 'coupons'
  | 'referrals'
  | 'staff'
  | 'audit'
  | 'settings';

export type AdminResource =
  | 'overview'
  | 'students'
  | 'cohorts'
  | 'streams'
  | 'curriculum'
  | 'assessments'
  | 'skills'
  | 'career'
  | 'ai_ops'
  | 'community'
  | 'notifications'
  | 'analytics'
  | 'subscriptions'
  | 'coupons'
  | 'referrals'
  | 'staff'
  | 'audit'
  | 'settings';

export type AdminAction = 'view' | 'create' | 'edit' | 'publish' | 'moderate' | 'export' | 'manage_roles';

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: AdminRole;
  department: string;
  mfaEnabled: boolean;
  isDemoOnly: true;
  expiresAt: number;
}

export interface AuditLogEntry {
  id: string;
  actorName: string;
  actorRole: AdminRole;
  action: string;
  resource: AdminResource;
  target: string;
  reason?: string;
  severity: 'info' | 'warning' | 'critical';
  timestamp: string;
}

export interface RoleMeta {
  id: AdminRole;
  label: string;
  shortLabel: string;
  description: string;
  scopeSummary: string;
}
