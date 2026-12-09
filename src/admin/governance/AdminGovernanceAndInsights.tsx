import React, { useState } from 'react';
import { Download, MapPin, ShieldCheck } from 'lucide-react';
import { ADMIN_ROLE_META, canAssignRole, hasPermission } from '../permissions/rbac';
import { useAdminAuth } from '../context/AdminAuthContext';
import { mockApi } from '../../services/mockApi';
import { AdminRole } from '../types/admin';
import {
  AdminDataTable,
  AdminKpiCard,
  AdminPageHeader,
  AdminPermissionGuard,
  AdminStatusBadge,
} from '../shared/AdminComponents';
import { Badge, Card, ProgressBar } from '../../components/ui/DisplayPrimitives';
import { Button } from '../../components/ui/Button';
import { Switch } from '../../components/ui/FormControls';

export const AdminAnalytics: React.FC = () => {
  const { store, metrics, adminUser } = useAdminAuth();
  const [streamFilter, setStreamFilter] = useState('all');
  const [planFilter, setPlanFilter] = useState('all');
  const canExport = hasPermission(adminUser?.role, 'analytics', 'export');

  const filteredStudents = store.students.filter(
    (s) =>
      (streamFilter === 'all' || s.streamId === streamFilter) &&
      (planFilter === 'all' || s.planSlug === planFilter)
  );

  const regionCounts = filteredStudents.reduce<Record<string, number>>((acc, s) => {
    acc[s.region] = (acc[s.region] || 0) + 1;
    return acc;
  }, {});

  return (
    <AdminPermissionGuard resource="analytics" action="view">
      <div className="space-y-6">
        <AdminPageHeader
          badge="Insights · Platform Analytics & Reports"
          title="Growth & Platform Analytics"
          subtitle="Calculated metrics across learners, subscriptions, coupons, and referrals."
          actions={
            <div className="flex flex-wrap items-center gap-2">
              <select value={streamFilter} onChange={(e) => setStreamFilter(e.target.value)} aria-label="Filter analytics by stream" className="h-9 px-3 rounded-[9px] bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-xs">
                <option value="all">All Streams</option>
                {store.streams.map((s) => <option key={s.id} value={s.id}>{s.shortName}</option>)}
              </select>
              <select value={planFilter} onChange={(e) => setPlanFilter(e.target.value)} aria-label="Filter analytics by plan" className="h-9 px-3 rounded-[9px] bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-xs">
                <option value="all">All Plans</option>
                {store.plans.map((p) => <option key={p.id} value={p.slug}>{p.name}</option>)}
              </select>
              {canExport && (
                <Button
                  size="sm"
                  variant="outline"
                  leftIcon={<Download className="w-3.5 h-3.5" />}
                  onClick={() => {
                    const blob = new Blob(
                      [JSON.stringify({ generatedAt: new Date().toISOString(), metrics, filteredCount: filteredStudents.length }, null, 2)],
                      { type: 'application/json' }
                    );
                    const url = URL.createObjectURL(blob);
                    const a = document.createElement('a');
                    a.href = url;
                    a.download = 'prabodha-simulated-analytics.json';
                    a.click();
                    URL.revokeObjectURL(url);
                  }}
                >
                  Export Report
                </Button>
              )}
            </div>
          }
        />

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <AdminKpiCard label="Filtered Students" value={filteredStudents.length} sublabel={`${metrics.activeStudents} active total`} definition="Students matching active filters" source="Students" tone="violet" />
          <AdminKpiCard label="Monthly Recurring" value={`₹${metrics.mrrInr.toLocaleString()}`} sublabel={`ARR: ₹${metrics.arrInr.toLocaleString()}`} definition="Active subscription recurring revenue" source="Revenue" tone="info" />
          <AdminKpiCard label="Coupon Redemptions" value={store.coupons.reduce((s, c) => s + c.redemptionCount, 0)} sublabel={`${store.coupons.length} active/archived codes`} definition="Total coupon redemptions" source="Coupons" tone="success" />
          <AdminKpiCard label="Referral Conversions" value={metrics.qualifiedReferrals} sublabel={`${store.referralRewards.filter((r) => r.status === 'redeemed').length} redeemed`} definition="Qualified referrals" source="Referrals" tone="warning" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card padding="lg" className="space-y-4">
            <h2 className="type-section-title text-[var(--text-primary)]">Stream Distribution (Filtered)</h2>
            <div className="space-y-3">
              {store.streams.map((s) => {
                const count = filteredStudents.filter((st) => st.streamId === s.id).length;
                const pct = Math.round((count / Math.max(1, filteredStudents.length)) * 100);
                return (
                  <div key={s.id} className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <span className="font-semibold">{s.name}</span>
                      <span className="font-mono text-[var(--text-muted)]">{count} learners ({pct}%)</span>
                    </div>
                    <ProgressBar value={pct} size="sm" />
                  </div>
                );
              })}
            </div>
          </Card>

          <Card padding="lg" className="space-y-4">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#8B2CF5]" />
              <h2 className="type-section-title text-[var(--text-primary)]">Aggregate Geographic Distribution</h2>
            </div>
            <div className="space-y-3">
              {Object.entries(regionCounts).map(([region, count]) => (
                <div key={region} className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="font-semibold">{region}</span>
                    <span className="font-mono text-[var(--text-muted)]">{count} learners</span>
                  </div>
                  <ProgressBar value={Math.min(100, count * 35)} size="sm" />
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </AdminPermissionGuard>
  );
};

export const AdminStaff: React.FC = () => {
  const { adminUser, actor, staffDirectory, requestConfirmation, showAdminToast } = useAdminAuth();

  return (
    <AdminPermissionGuard resource="staff" action="view">
      <div className="space-y-6">
        <AdminPageHeader
          badge="Governance · Least-Privilege RBAC"
          title="Administrator & Staff Management"
          subtitle="Manage staff roles and review MFA posture. The last active Super Admin is protected against accidental demotion."
          actions={
            <img
              src="/assets/admin/admin-badge.png"
              alt="Prabodha Admin Governance Mascot"
              className="w-16 h-16 object-contain shrink-0"
            />
          }
        />

        <AdminDataTable
          rows={staffDirectory}
          searchPlaceholder="Search staff by name, email, or role..."
          searchMatch={(r, q) =>
            r.name.toLowerCase().includes(q) ||
            r.email.toLowerCase().includes(q) ||
            r.role.toLowerCase().includes(q)
          }
          columns={[
            {
              key: 'name',
              header: 'Staff Member',
              sortValue: (r) => r.name,
              render: (r) => (
                <div>
                  <div className="font-semibold">{r.name}</div>
                  <div className="text-[11px] text-[var(--text-muted)]">{r.email}</div>
                </div>
              ),
            },
            { key: 'dept', header: 'Department', render: (r) => r.department },
            { key: 'mfa', header: 'MFA', render: (r) => <AdminStatusBadge status={r.mfaEnabled ? 'Verified' : 'Warning'} /> },
            {
              key: 'role',
              header: 'Assigned Role',
              render: (r) => {
                const editable =
                  hasPermission(adminUser?.role, 'staff', 'manage_roles') &&
                  canAssignRole(adminUser?.role, r.role);
                return editable ? (
                  <select
                    value={r.role}
                    aria-label={`Role for ${r.name}`}
                    onChange={(e) => {
                      const next = e.target.value as AdminRole;
                      if (!canAssignRole(adminUser?.role, next)) return;
                      requestConfirmation({
                        title: `Change Role for ${r.name}?`,
                        description: 'Updates staff RBAC permissions across the Admin Portal.',
                        currentValue: r.role,
                        proposedValue: next,
                        affectedScope: r.email,
                        reversible: true,
                        highRisk: true,
                        consequences: 'Staff member permissions update immediately.',
                        onConfirm: async (reason) => {
                          await mockApi.governance.updateStaffRole(actor, r.id, next, reason);
                          showAdminToast(`Updated ${r.name} role to ${next}.`);
                        },
                      });
                    }}
                    className="h-8 px-2 rounded-lg bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-xs"
                  >
                    {(Object.keys(ADMIN_ROLE_META) as AdminRole[]).map((rk) => (
                      <option key={rk} value={rk} disabled={!canAssignRole(adminUser?.role, rk)}>
                        {ADMIN_ROLE_META[rk].shortLabel}
                      </option>
                    ))}
                  </select>
                ) : (
                  <Badge tone="violet">{ADMIN_ROLE_META[r.role].shortLabel}</Badge>
                );
              },
            },
          ]}
        />
      </div>
    </AdminPermissionGuard>
  );
};

export const AdminAuditLogs: React.FC = () => {
  const { adminUser, auditLogs } = useAdminAuth();
  const canExport = hasPermission(adminUser?.role, 'audit', 'export');

  return (
    <AdminPermissionGuard resource="audit" action="view">
      <div className="space-y-6">
        <AdminPageHeader
          badge="Governance · Security & Audit"
          title="Audit Logs"
          subtitle="Every confirmed administrative write action across the shared store is recorded here."
          actions={
            canExport ? (
              <Button
                size="sm"
                variant="outline"
                leftIcon={<Download className="w-3.5 h-3.5" />}
                onClick={() => {
                  const blob = new Blob([JSON.stringify(auditLogs, null, 2)], { type: 'application/json' });
                  const url = URL.createObjectURL(blob);
                  const a = document.createElement('a');
                  a.href = url;
                  a.download = 'prabodha-admin-audit-logs.json';
                  a.click();
                  URL.revokeObjectURL(url);
                }}
              >
                Export Audit JSON
              </Button>
            ) : undefined
          }
        />

        <AdminDataTable
          rows={auditLogs}
          searchPlaceholder="Search audit logs..."
          searchMatch={(r, q) =>
            r.actorName.toLowerCase().includes(q) ||
            r.action.toLowerCase().includes(q) ||
            r.target.toLowerCase().includes(q)
          }
          columns={[
            { key: 'action', header: 'Action', render: (r) => <span className="font-semibold">{r.action}</span> },
            { key: 'actor', header: 'Actor', render: (r) => `${r.actorName} (${r.actorRole})` },
            { key: 'target', header: 'Target', render: (r) => r.target },
            { key: 'reason', header: 'Reason', render: (r) => <span className="text-[var(--text-muted)]">{r.reason || '—'}</span> },
            { key: 'severity', header: 'Severity', render: (r) => <AdminStatusBadge status={r.severity} /> },
            { key: 'time', header: 'Time', render: (r) => <span className="font-mono text-[var(--text-muted)]">{r.timestamp}</span> },
          ]}
        />
      </div>
    </AdminPermissionGuard>
  );
};

export const AdminSettings: React.FC = () => {
  const { store, adminUser, actor, requestConfirmation, showAdminToast } = useAdminAuth();
  const canEdit = hasPermission(adminUser?.role, 'settings', 'edit');

  const toggleFlag = (key: 'strictPortalIsolation' | 'signupSplashEnabled' | 'maintenanceBanner' | 'aiTutorEnabled', label: string) => {
    if (!canEdit) return;
    const nextVal = !store.settings[key];
    requestConfirmation({
      title: `Toggle "${label}"?`,
      description: 'Updates platform-wide feature flag in the shared AppDataStore.',
      currentValue: store.settings[key] ? 'ON' : 'OFF',
      proposedValue: nextVal ? 'ON' : 'OFF',
      affectedScope: 'All Student & Admin Sessions',
      reversible: true,
      consequences: 'Flag behavior updates immediately across portals.',
      onConfirm: async (reason) => {
        await mockApi.governance.updateSettings(actor, { [key]: nextVal }, reason);
        showAdminToast(`${label} set to ${nextVal ? 'ON' : 'OFF'}.`);
      },
    });
  };

  return (
    <AdminPermissionGuard resource="settings" action="view">
      <div className="space-y-6">
        <AdminPageHeader
          badge="Platform · Configuration"
          title="Platform Settings & Feature Flags"
          subtitle="Control feature availability and limits across the simulated Prabodha platform."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card padding="lg" className="space-y-4">
            <h2 className="type-section-title text-[var(--text-primary)]">Feature Availability</h2>
            <Switch
              label="Strict Student / Admin Portal Isolation"
              description="Keep student #/app/* and admin #/admin/* namespaces separated."
              checked={store.settings.strictPortalIsolation}
              disabled={!canEdit}
              onChange={() => toggleFlag('strictPortalIsolation', 'Strict Portal Isolation')}
            />
            <Switch
              label="New Signup Onboarding Splash"
              description="Show stream personalization splash modal for newly registered learners."
              checked={store.settings.signupSplashEnabled}
              disabled={!canEdit}
              onChange={() => toggleFlag('signupSplashEnabled', 'New Signup Splash')}
            />
            <Switch
              label="AI Tutor Enabled"
              description="Enable or pause AI Mentor access across the student workspace."
              checked={store.settings.aiTutorEnabled}
              disabled={!canEdit}
              onChange={() => toggleFlag('aiTutorEnabled', 'AI Tutor Enabled')}
            />
            <Switch
              label="Maintenance Mode Banner"
              description="Display scheduled maintenance notice across student workspace headers."
              checked={store.settings.maintenanceBanner}
              disabled={!canEdit}
              onChange={() => toggleFlag('maintenanceBanner', 'Maintenance Banner')}
            />
            {canEdit && (
              <div className="pt-3 border-t border-[var(--border-subtle)] flex items-center justify-between gap-2">
                <span className="text-xs text-[var(--text-muted)]">Restore initial catalog, plans, and referral campaign defaults</span>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() =>
                    requestConfirmation({
                      title: 'Restore Default Platform Catalog?',
                      description: 'Resets plans, referrals, streams, and sample learners to initial state.',
                      currentValue: 'Modified local state',
                      proposedValue: 'Initial seed state',
                      affectedScope: 'All Portal Screens',
                      reversible: false,
                      highRisk: true,
                      consequences: 'Custom edits in the current browser will be reset.',
                      onConfirm: async (reason) => {
                        await mockApi.governance.resetSeedData(actor, reason);
                        showAdminToast('Restored default platform data.');
                      },
                    })
                  }
                >
                  Restore Defaults
                </Button>
              </div>
            )}
          </Card>

          <Card padding="lg" className="space-y-3">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-[#10B981]" />
              <h2 className="type-section-title text-[var(--text-primary)]">Platform Health</h2>
            </div>
            <div className="space-y-2 text-xs">
              <div className="p-3 rounded-[10px] bg-[var(--bg-subtle)] flex justify-between">
                <span>Shared Data Store</span>
                <AdminStatusBadge status="Healthy" />
              </div>
              <div className="p-3 rounded-[10px] bg-[var(--bg-subtle)] flex justify-between">
                <span>Portal Isolation</span>
                <AdminStatusBadge status={store.settings.strictPortalIsolation ? 'Active' : 'Warning'} />
              </div>
              <div className="p-3 rounded-[10px] bg-[var(--bg-subtle)] flex justify-between">
                <span>Browser Secret Exposure</span>
                <Badge tone="success">0 Secrets</Badge>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </AdminPermissionGuard>
  );
};
