import React, { useState } from 'react';
import { useAdminAuth } from '../context/AdminAuthContext';
import { hasPermission } from '../permissions/rbac';
import { mockApi } from '../../services/mockApi';
import {
  AdminDataTable,
  AdminPageHeader,
  AdminPermissionGuard,
  AdminStatusBadge,
} from '../shared/AdminComponents';
import { Badge, Card } from '../../components/ui/DisplayPrimitives';
import { Button } from '../../components/ui/Button';

export const AdminCommunity: React.FC = () => {
  const { store, adminUser, actor, requestConfirmation, showAdminToast } = useAdminAuth();
  const canModerate = hasPermission(adminUser?.role, 'community', 'moderate');

  return (
    <AdminPermissionGuard resource="community" action="view">
      <div className="space-y-6">
        <AdminPageHeader
          badge="Community · Trust & Safety"
          title="Community Moderation Queue"
          subtitle="Review flagged messages and execute audited mute/suspend actions with mandatory confirmation."
        />

        <AdminDataTable
          rows={store.communityReports}
          searchPlaceholder="Search reported users or rooms..."
          searchMatch={(r, q) =>
            r.targetUser.toLowerCase().includes(q) ||
            r.room.toLowerCase().includes(q) ||
            r.reason.toLowerCase().includes(q)
          }
          columns={[
            { key: 'user', header: 'Reported Account', render: (r) => <span className="font-mono font-semibold">{r.targetUser}</span> },
            { key: 'room', header: 'Community Room', render: (r) => r.room },
            { key: 'reason', header: 'Reason', render: (r) => r.reason },
            { key: 'status', header: 'Status', render: (r) => <AdminStatusBadge status={r.status} /> },
            {
              key: 'actions',
              header: 'Moderation',
              render: (r) =>
                canModerate && r.status === 'Pending' ? (
                  <div className="flex items-center gap-1.5">
                    <Button
                      size="sm"
                      variant="secondary"
                      onClick={() =>
                        requestConfirmation({
                          title: `Resolve Report for ${r.targetUser}?`,
                          description: 'Marks report as resolved with no suspension.',
                          currentValue: r.status,
                          proposedValue: 'Resolved',
                          affectedScope: r.room,
                          reversible: true,
                          consequences: 'Closes moderation ticket.',
                          onConfirm: async (reason) => {
                            await mockApi.community.decideReport(actor, r.id, 'Resolved', reason);
                            showAdminToast(`Resolved report for ${r.targetUser}.`);
                          },
                        })
                      }
                    >
                      Resolve
                    </Button>
                    <Button
                      size="sm"
                      variant="danger"
                      onClick={() =>
                        requestConfirmation({
                          title: `Suspend ${r.targetUser} from Community?`,
                          description: 'Revokes community posting privileges and records an audit event.',
                          currentValue: r.status,
                          proposedValue: 'Suspended',
                          affectedScope: `${r.targetUser} in ${r.room}`,
                          reversible: false,
                          highRisk: true,
                          consequences: 'User is restricted from community posting.',
                          onConfirm: async (reason) => {
                            await mockApi.community.decideReport(actor, r.id, 'Suspended', reason);
                            showAdminToast(`Suspended ${r.targetUser}.`);
                          },
                        })
                      }
                    >
                      Suspend
                    </Button>
                  </div>
                ) : null,
            },
          ]}
        />
      </div>
    </AdminPermissionGuard>
  );
};

export const AdminNotifications: React.FC = () => {
  const { store, adminUser, actor, requestConfirmation, showAdminToast } = useAdminAuth();
  const [title, setTitle] = useState('');
  const [audience, setAudience] = useState('All Streams');
  const [cohortTarget, setCohortTarget] = useState('All Cohorts');
  const canCreate = hasPermission(adminUser?.role, 'notifications', 'create');

  return (
    <AdminPermissionGuard resource="notifications" action="view">
      <div className="space-y-6">
        <AdminPageHeader
          badge="Engagement · Announcements"
          title="Notifications & Announcements"
          subtitle="Create, target by stream or cohort, and publish in-app announcements to learners."
        />

        {canCreate && (
          <Card padding="md" className="flex flex-wrap items-center gap-2">
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Announcement title..."
              className="flex-1 min-w-[220px] h-9 px-3 rounded-[9px] bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-xs"
            />
            <select
              value={audience}
              onChange={(e) => setAudience(e.target.value)}
              className="h-9 px-3 rounded-[9px] bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-xs"
            >
              <option value="All Streams">All Streams</option>
              {store.streams.map((s) => (
                <option key={s.id} value={s.name}>{s.name}</option>
              ))}
            </select>
            <Button
              size="sm"
              variant="primary"
              onClick={() => {
                if (!title.trim()) return;
                requestConfirmation({
                  title: `Publish Announcement "${title}"?`,
                  description: 'Delivers in-app announcement to targeted learners.',
                  currentValue: `${store.notifications.length} announcements`,
                  proposedValue: `${title} (${audience})`,
                  affectedScope: audience,
                  notificationSent: true,
                  reversible: true,
                  consequences: 'Students in the target audience see this in-app announcement.',
                  onConfirm: async (reason) => {
                    await mockApi.notifications.publishAnnouncement(
                      actor,
                      { title, audience, cohortTarget, status: 'Published' },
                      reason
                    );
                    setTitle('');
                    showAdminToast(`Published announcement to ${audience}.`);
                  },
                });
              }}
            >
              Publish Announcement
            </Button>
          </Card>
        )}

        <AdminDataTable
          rows={store.notifications}
          searchPlaceholder="Search announcements..."
          searchMatch={(r, q) => r.title.toLowerCase().includes(q) || r.audience.toLowerCase().includes(q)}
          columns={[
            { key: 'title', header: 'Campaign / Announcement', render: (r) => <span className="font-semibold">{r.title}</span> },
            { key: 'audience', header: 'Stream', render: (r) => <Badge tone="violet">{r.audience}</Badge> },
            { key: 'cohort', header: 'Cohort', render: (r) => r.cohortTarget },
            { key: 'status', header: 'Status', render: (r) => <AdminStatusBadge status={r.status} /> },
            {
              key: 'actions',
              header: 'Action',
              render: (r) =>
                canCreate ? (
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() =>
                      requestConfirmation({
                        title: `Delete Announcement?`,
                        description: 'Removes this announcement from the notification feed.',
                        currentValue: r.title,
                        proposedValue: 'Deleted',
                        affectedScope: r.audience,
                        reversible: false,
                        consequences: 'Announcement will no longer appear.',
                        onConfirm: async (reason) => {
                          await mockApi.notifications.deleteNotification(actor, r.id, reason);
                          showAdminToast('Deleted announcement.');
                        },
                      })
                    }
                  >
                    Delete
                  </Button>
                ) : null,
            },
          ]}
        />
      </div>
    </AdminPermissionGuard>
  );
};
