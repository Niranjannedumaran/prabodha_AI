import React, { useState } from 'react';
import { useAdminAuth } from '../context/AdminAuthContext';
import { ADMIN_ROLE_META } from '../permissions/rbac';
import {
  AdminKpiCard,
  AdminPageHeader,
  AdminStatusBadge,
} from '../shared/AdminComponents';
import { Badge, Card, ProgressBar } from '../../components/ui/DisplayPrimitives';
import { Button } from '../../components/ui/Button';

export const AdminOverview: React.FC = () => {
  const { adminUser, store, metrics, auditLogs, setActiveSection } = useAdminAuth();
  const [streamFilter, setStreamFilter] = useState<string>('all');
  const roleMeta = adminUser ? ADMIN_ROLE_META[adminUser.role] : null;

  return (
    <div className="space-y-6">
      <AdminPageHeader
        badge={`Command Center · ${roleMeta?.shortLabel ?? 'Staff'}`}
        title="Platform Operations Overview"
        subtitle="Real-time operational metrics, active queues, and recent governance activity across Prabodha."
        actions={
          <select
            value={streamFilter}
            onChange={(e) => setStreamFilter(e.target.value)}
            aria-label="Filter overview by academic stream"
            className="h-9 px-3 rounded-[10px] bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-xs text-[var(--text-primary)]"
          >
            <option value="all">All Academic Streams ({store.streams.length})</option>
            {store.streams.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </select>
        }
      />

      {/* Confident Mascot Welcome Strip */}
      <Card
        padding="md"
        className="border-[#8B2CF5]/30 bg-gradient-to-r from-[#8B2CF5]/10 via-[var(--bg-elevated)] to-[#D7FF00]/10 flex flex-wrap items-center justify-between gap-4"
      >
        <div className="space-y-1 max-w-xl">
          <Badge tone="violet">Platform Control Center</Badge>
          <h2 className="font-display font-bold text-lg text-[var(--text-primary)]">
            Welcome back, {adminUser?.name ?? 'Administrator'}
          </h2>
          <p className="text-xs text-[var(--text-secondary)]">
            Every confirmed update in Subscriptions, Referrals, Streams, Curriculum, Assessments, and
            Career Ops immediately updates the Student Portal.
          </p>
        </div>
        <img
          src="/assets/admin/confident.png"
          alt="Prabodha Admin Overview Mascot"
          className="w-24 h-24 sm:w-28 sm:h-28 object-contain shrink-0 transition-transform duration-300 hover:scale-[1.04]"
        />
      </Card>

      {/* Live Calculated KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <AdminKpiCard
          label="Active Learners"
          value={`${metrics.activeStudents} / ${metrics.totalStudents}`}
          sublabel={`${metrics.suspendedStudents} suspended`}
          definition="Active vs total learner accounts"
          source="Students"
          tone="violet"
        />
        <AdminKpiCard
          label="Monthly Recurring"
          value={`₹${metrics.mrrInr.toLocaleString()}`}
          sublabel={`${metrics.paidUsers} paid · ${metrics.trialSubscriptions} trial`}
          definition="Calculated from active non-complimentary plans"
          source="Subscriptions"
          tone="info"
        />
        <AdminKpiCard
          label="Qualified Referrals"
          value={metrics.qualifiedReferrals}
          sublabel={`${store.referralRewards.filter((r) => r.status === 'available').length} rewards unlocked`}
          definition="Unique qualified referrals across active campaigns"
          source="Referrals"
          tone="success"
        />
        <AdminKpiCard
          label="Audit Events"
          value={auditLogs.length}
          sublabel="Confirmed governance actions"
          definition="Immutable audit log entries"
          source="Governance"
          tone="warning"
        />
      </div>

      {/* Stream Distribution + Operational Queues */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <Card padding="lg" className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="type-section-title text-[var(--text-primary)]">
                Academic Stream Coverage
              </h2>
              <p className="text-xs text-[var(--text-muted)]">
                Published tracks &amp; enrolled learners per stream
              </p>
            </div>
            <Button size="sm" variant="outline" onClick={() => setActiveSection('streams')}>
              Manage Streams
            </Button>
          </div>
          <div className="space-y-3">
            {store.streams
              .filter((s) => streamFilter === 'all' || s.id === streamFilter)
              .map((stream) => (
                <div
                  key={stream.id}
                  className="p-3 rounded-[12px] bg-[var(--bg-subtle)]/60 border border-[var(--border-subtle)] space-y-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="font-semibold text-xs text-[var(--text-primary)]">
                      {stream.name}
                    </div>
                    <Badge tone="violet">{stream.subjects.length} Core Subjects</Badge>
                  </div>
                  <ProgressBar value={Math.min(100, stream.subjects.length * 16)} size="sm" />
                </div>
              ))}
          </div>
        </Card>

        <Card padding="lg" className="lg:col-span-5 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="type-section-title text-[var(--text-primary)]">Action-Required Queues</h2>
            <Badge tone="warning">Live Queues</Badge>
          </div>
          <div className="space-y-2.5 text-xs">
            <div className="p-3 rounded-[12px] bg-[var(--bg-subtle)] flex items-center justify-between gap-2">
              <div>
                <div className="font-semibold text-[var(--text-primary)]">Community Reports</div>
                <div className="text-[var(--text-muted)]">
                  {store.communityReports.filter((r) => r.status === 'Pending').length} awaiting review
                </div>
              </div>
              <Button size="sm" variant="secondary" onClick={() => setActiveSection('community')}>
                Review
              </Button>
            </div>
            <div className="p-3 rounded-[12px] bg-[var(--bg-subtle)] flex items-center justify-between gap-2">
              <div>
                <div className="font-semibold text-[var(--text-primary)]">Portfolio Verifications</div>
                <div className="text-[var(--text-muted)]">
                  {store.portfolioReviews.filter((p) => p.reviewStatus === 'Pending').length} pending check
                </div>
              </div>
              <Button size="sm" variant="secondary" onClick={() => setActiveSection('career')}>
                Inspect
              </Button>
            </div>
            <div className="p-3 rounded-[12px] bg-[var(--bg-subtle)] flex items-center justify-between gap-2">
              <div>
                <div className="font-semibold text-[var(--text-primary)]">Curriculum Drafts</div>
                <div className="text-[var(--text-muted)]">
                  {store.curriculum.filter((c) => c.published !== 'Published' && c.published !== 'Archived').length} awaiting publish
                </div>
              </div>
              <Button size="sm" variant="secondary" onClick={() => setActiveSection('curriculum')}>
                Open
              </Button>
            </div>
          </div>
        </Card>
      </div>

      {/* Recent Audit Activity */}
      <Card padding="lg" className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="type-section-title text-[var(--text-primary)]">Recent Administrative Activity</h2>
          <Button size="sm" variant="ghost" onClick={() => setActiveSection('audit')}>
            Full Audit Log →
          </Button>
        </div>
        <div className="divide-y divide-[var(--border-subtle)] text-xs">
          {auditLogs.slice(0, 5).map((log) => (
            <div key={log.id} className="py-2.5 flex flex-wrap items-center justify-between gap-2">
              <div className="space-y-0.5">
                <div className="font-semibold text-[var(--text-primary)]">{log.action}</div>
                <div className="text-[var(--text-muted)]">
                  {log.actorName} ({log.actorRole}) · Target: {log.target}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <AdminStatusBadge status={log.severity} />
                <span className="font-mono text-[11px] text-[var(--text-muted)]">{log.timestamp}</span>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};
