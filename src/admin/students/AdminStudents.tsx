import React, { useState } from 'react';
import { Lock, Plus, UserCheck, UserX } from 'lucide-react';
import { useAdminAuth } from '../context/AdminAuthContext';
import { hasPermission } from '../permissions/rbac';
import { mockApi } from '../../services/mockApi';
import { StudentRecord } from '../../store/AppDataStore';
import {
  AdminColumn,
  AdminDataTable,
  AdminDetailPanel,
  AdminPageHeader,
  AdminPermissionGuard,
  AdminStatusBadge,
} from '../shared/AdminComponents';
import { Badge, Card, ProgressBar, Tabs } from '../../components/ui/DisplayPrimitives';
import { Button } from '../../components/ui/Button';

export const AdminStudents: React.FC = () => {
  const { store, adminUser, actor, requestConfirmation, showAdminToast } = useAdminAuth();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [detailTab, setDetailTab] = useState<'overview' | 'subscription' | 'learning' | 'support'>('overview');

  const [newName, setNewName] = useState('');
  const [newEmail, setNewEmail] = useState('');
  const [newStream, setNewStream] = useState('cs');
  const [newCohort, setNewCohort] = useState('CS-Exec-2026');

  const canEdit = hasPermission(adminUser?.role, 'students', 'edit');
  const selected = store.students.find((s) => s.id === selectedId) ?? null;

  const columns: AdminColumn<StudentRecord>[] = [
    {
      key: 'name',
      header: 'Learner',
      sortValue: (r) => r.name,
      render: (r) => (
        <div>
          <div className="font-semibold text-[var(--text-primary)]">{r.name}</div>
          <div className="text-[11px] text-[var(--text-muted)]">{r.email}</div>
        </div>
      ),
    },
    { key: 'stream', header: 'Stream', sortValue: (r) => r.streamId, render: (r) => <Badge tone="neutral">{r.streamId.toUpperCase()}</Badge> },
    { key: 'cohort', header: 'Cohort', sortValue: (r) => r.cohort, render: (r) => r.cohort },
    { key: 'plan', header: 'Plan', render: (r) => <Badge tone="violet">{r.planSlug}</Badge> },
    { key: 'readiness', header: 'Readiness', sortValue: (r) => r.readiness, render: (r) => <span className="font-mono font-semibold">{r.readiness}%</span> },
    { key: 'status', header: 'Status', sortValue: (r) => r.accountStatus, render: (r) => <AdminStatusBadge status={r.accountStatus} /> },
  ];

  return (
    <AdminPermissionGuard resource="students" action="view">
      <div className="space-y-6">
        <AdminPageHeader
          badge="People · Student Directory"
          title="Student & Account Management"
          subtitle="Create learners, assign streams/cohorts, and suspend/restore accounts. Changes propagate immediately to the Student Portal."
          actions={
            <img
              src="/assets/admin/support.png"
              alt="Prabodha Support Mascot"
              className="w-16 h-16 object-contain shrink-0"
            />
          }
        />

        {canEdit && (
          <Card padding="md" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
            <input value={newName} onChange={(e) => setNewName(e.target.value)} placeholder="Student Full Name" className="h-9 px-3 rounded-[9px] bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-xs" />
            <input value={newEmail} onChange={(e) => setNewEmail(e.target.value)} placeholder="student@example.com" className="h-9 px-3 rounded-[9px] bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-xs" />
            <select value={newStream} onChange={(e) => setNewStream(e.target.value)} className="h-9 px-3 rounded-[9px] bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-xs">
              {store.streams.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
            </select>
            <select value={newCohort} onChange={(e) => setNewCohort(e.target.value)} className="h-9 px-3 rounded-[9px] bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-xs">
              {store.cohorts.map((c) => <option key={c.id} value={c.name}>{c.name}</option>)}
            </select>
            <Button
              size="sm"
              variant="primary"
              leftIcon={<Plus className="w-3.5 h-3.5" />}
              onClick={() => {
                if (!newName.trim() || !newEmail.trim()) return;
                requestConfirmation({
                  title: `Create Student Account for "${newName}"?`,
                  description: 'Adds learner to shared directory with Free tier starter access.',
                  currentValue: `${store.students.length} students`,
                  proposedValue: `${newName} (${newEmail}) · ${newStream.toUpperCase()}`,
                  affectedScope: 'Shared Student Directory',
                  reversible: true,
                  consequences: 'Student can sign in using this email in the Student Portal.',
                  onConfirm: async (reason) => {
                    await mockApi.students.createStudent(
                      actor,
                      { name: newName, email: newEmail, streamId: newStream, cohort: newCohort, region: 'Maharashtra' },
                      reason
                    );
                    setNewName('');
                    setNewEmail('');
                    showAdminToast(`Created student account for ${newName}.`);
                  },
                });
              }}
            >
              Add Student
            </Button>
          </Card>
        )}

        <AdminDataTable
          rows={store.students}
          columns={columns}
          selectable={canEdit}
          searchPlaceholder="Search by name, email, stream, or cohort..."
          searchMatch={(r, q) =>
            r.name.toLowerCase().includes(q) ||
            r.email.toLowerCase().includes(q) ||
            r.streamId.toLowerCase().includes(q) ||
            r.cohort.toLowerCase().includes(q)
          }
          onRowClick={(r) => {
            setSelectedId(r.id);
            setDetailTab('overview');
          }}
          bulkActions={(ids, clear) => (
            <div className="flex gap-2">
              <Button
                size="sm"
                variant="secondary"
                onClick={() =>
                  requestConfirmation({
                    title: `Bulk Assign Cohort to ${ids.length} Students?`,
                    description: 'Assigns CS-Exec-2026 to all selected learners.',
                    currentValue: `${ids.length} selected`,
                    proposedValue: 'Cohort: CS-Exec-2026',
                    affectedScope: `${ids.length} student accounts`,
                    reversible: true,
                    consequences: 'Selected students move to CS-Exec-2026.',
                    onConfirm: async (reason) => {
                      await mockApi.students.bulkUpdate(actor, ids, { cohort: 'CS-Exec-2026' }, reason);
                      clear();
                      showAdminToast(`Bulk updated ${ids.length} students.`);
                    },
                  })
                }
              >
                Assign Cohort ({ids.length})
              </Button>
              <Button
                size="sm"
                variant="danger"
                onClick={() =>
                  requestConfirmation({
                    title: `Bulk Suspend ${ids.length} Student Accounts?`,
                    description: 'Restricts workspace access for all selected learners.',
                    currentValue: 'Active',
                    proposedValue: 'Suspended',
                    affectedScope: `${ids.length} student accounts`,
                    reversible: true,
                    highRisk: true,
                    consequences: 'Selected learners will see an Account Suspended policy lock.',
                    onConfirm: async (reason) => {
                      await mockApi.students.bulkUpdate(actor, ids, { accountStatus: 'Suspended' }, reason);
                      clear();
                      showAdminToast(`Bulk suspended ${ids.length} students.`);
                    },
                  })
                }
              >
                Suspend ({ids.length})
              </Button>
            </div>
          )}
        />

        <AdminDetailPanel
          open={Boolean(selected)}
          title={selected?.name ?? ''}
          subtitle={selected ? `${selected.email} · ${selected.streamId.toUpperCase()}` : ''}
          onClose={() => setSelectedId(null)}
        >
          {selected && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <AdminStatusBadge status={selected.accountStatus} />
                  <Badge tone="violet">{selected.cohort}</Badge>
                </div>
                {canEdit && (
                  <Button
                    size="sm"
                    variant={selected.accountStatus === 'Active' ? 'danger' : 'primary'}
                    leftIcon={selected.accountStatus === 'Active' ? <UserX className="w-3.5 h-3.5" /> : <UserCheck className="w-3.5 h-3.5" />}
                    onClick={() => {
                      const nextStatus = selected.accountStatus === 'Active' ? 'Suspended' : 'Active';
                      requestConfirmation({
                        title: `${nextStatus === 'Suspended' ? 'Suspend' : 'Restore'} ${selected.name}?`,
                        description: 'Updates account access policy in the shared Student Portal.',
                        currentValue: selected.accountStatus,
                        proposedValue: nextStatus,
                        affectedScope: selected.email,
                        reversible: true,
                        highRisk: nextStatus === 'Suspended',
                        consequences:
                          nextStatus === 'Suspended'
                            ? 'Student will be blocked from workspace access until restored.'
                            : 'Student regains workspace access immediately.',
                        onConfirm: async (reason) => {
                          await mockApi.students.updateStudent(actor, selected.id, { accountStatus: nextStatus }, reason);
                          showAdminToast(`${selected.name} is now ${nextStatus}.`);
                        },
                      });
                    }}
                  >
                    {selected.accountStatus === 'Active' ? 'Suspend Account' : 'Restore Account'}
                  </Button>
                )}
              </div>

              <Tabs
                activeId={detailTab}
                onChange={(id) => setDetailTab(id as typeof detailTab)}
                items={[
                  { id: 'overview', label: 'Overview' },
                  { id: 'subscription', label: 'Subscription' },
                  { id: 'learning', label: 'Stream & Learning' },
                  { id: 'support', label: 'Privacy Policy' },
                ]}
              />

              {detailTab === 'overview' && (
                <div className="space-y-3 text-xs">
                  <Card padding="md" className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-[var(--text-muted)]">Overall Readiness</span>
                      <span className="font-mono font-bold">{selected.readiness}%</span>
                    </div>
                    <ProgressBar value={selected.readiness} size="sm" />
                  </Card>
                  <div className="p-3 rounded-[10px] bg-[var(--bg-subtle)] space-y-1">
                    <div className="font-semibold">Total XP: {selected.xp.toLocaleString()}</div>
                    <div className="text-[var(--text-muted)]">Region: {selected.region}</div>
                  </div>
                </div>
              )}

              {detailTab === 'subscription' && (
                <div className="p-3.5 rounded-[12px] bg-[var(--bg-subtle)] text-xs space-y-2">
                  <div className="font-semibold">Plan: {selected.planSlug.toUpperCase()} ({selected.subscriptionStatus})</div>
                  <div className="text-[var(--text-muted)]">Billing: {selected.billingCycle} · Renewal: {selected.renewalDate}</div>
                </div>
              )}

              {detailTab === 'learning' && (
                <div className="p-3.5 rounded-[12px] bg-[var(--bg-subtle)] text-xs space-y-2.5">
                  <div className="font-semibold">Assigned Stream: {selected.streamId.toUpperCase()}</div>
                  {canEdit && (
                    <select
                      aria-label="Reassign stream"
                      value={selected.streamId}
                      onChange={(e) => {
                        const nextStream = e.target.value;
                        requestConfirmation({
                          title: `Reassign Stream for ${selected.name}?`,
                          description: 'Updates student academic stream in the shared store.',
                          currentValue: selected.streamId,
                          proposedValue: nextStream,
                          affectedScope: selected.email,
                          reversible: true,
                          consequences: 'Student dashboard & learning tracks adapt to the assigned stream.',
                          onConfirm: async (reason) => {
                            await mockApi.students.updateStudent(actor, selected.id, { streamId: nextStream }, reason);
                            showAdminToast(`Assigned ${nextStream.toUpperCase()} to ${selected.name}.`);
                          },
                        });
                      }}
                      className="w-full h-9 px-3 rounded-[9px] bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-xs"
                    >
                      {store.streams.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
                    </select>
                  )}
                </div>
              )}

              {detailTab === 'support' && (
                <div className="p-4 rounded-[12px] border border-[var(--border-strong)] bg-[var(--bg-subtle)]/60 space-y-2 text-xs">
                  <div className="flex items-center gap-2 font-semibold text-[var(--text-primary)]">
                    <Lock className="w-4 h-4 text-[#8B2CF5]" />
                    Privacy Protection Active
                  </div>
                  <p className="text-[var(--text-muted)] leading-relaxed">
                    Private AI Mentor conversations and personal uploaded documents are excluded from standard admin inspection by policy.
                  </p>
                </div>
              )}
            </div>
          )}
        </AdminDetailPanel>
      </div>
    </AdminPermissionGuard>
  );
};

export const AdminCohorts: React.FC = () => {
  const { store, adminUser, actor, requestConfirmation, showAdminToast } = useAdminAuth();
  const [newName, setNewName] = useState('');
  const [streamId, setStreamId] = useState('cs');
  const canCreate = hasPermission(adminUser?.role, 'cohorts', 'create');

  return (
    <AdminPermissionGuard resource="cohorts" action="view">
      <div className="space-y-6">
        <AdminPageHeader
          badge="People · Cohorts"
          title="Cohort Management"
          subtitle="Organize student batches across Prabodha academic streams."
        />

        {canCreate && (
          <Card padding="md" className="flex flex-wrap items-center gap-2">
            <input
              type="text"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              placeholder="New cohort name (e.g. CS-Prof-2027)..."
              className="flex-1 min-w-[200px] h-9 px-3 rounded-[9px] bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-xs"
            />
            <select value={streamId} onChange={(e) => setStreamId(e.target.value)} className="h-9 px-3 rounded-[9px] bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-xs">
              {store.streams.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
            </select>
            <Button
              size="sm"
              variant="primary"
              onClick={() => {
                if (!newName.trim()) return;
                requestConfirmation({
                  title: `Create Cohort "${newName}"?`,
                  description: 'Makes the cohort available for student assignment.',
                  currentValue: `${store.cohorts.length} cohorts`,
                  proposedValue: `${newName} (${streamId.toUpperCase()})`,
                  affectedScope: 'Cohort Directory',
                  reversible: true,
                  consequences: 'Admins can assign students to this cohort.',
                  onConfirm: async (reason) => {
                    await mockApi.academics.createCohort(actor, newName, streamId, reason);
                    setNewName('');
                    showAdminToast(`Created cohort "${newName}".`);
                  },
                });
              }}
            >
              Create Cohort
            </Button>
          </Card>
        )}

        <AdminDataTable
          rows={store.cohorts}
          searchPlaceholder="Search cohorts..."
          searchMatch={(r, q) => r.name.toLowerCase().includes(q) || r.streamId.toLowerCase().includes(q)}
          columns={[
            { key: 'name', header: 'Cohort', sortValue: (r) => r.name, render: (r) => <span className="font-semibold">{r.name}</span> },
            { key: 'stream', header: 'Stream', render: (r) => <Badge tone="violet">{r.streamId.toUpperCase()}</Badge> },
            { key: 'learners', header: 'Enrolled', sortValue: (r) => r.learnerCount, render: (r) => <span className="font-mono">{r.learnerCount}</span> },
            { key: 'status', header: 'Status', render: (r) => <AdminStatusBadge status={r.status} /> },
          ]}
        />
      </div>
    </AdminPermissionGuard>
  );
};
