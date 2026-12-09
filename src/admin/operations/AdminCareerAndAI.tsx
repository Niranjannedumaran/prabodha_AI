import React, { useState } from 'react';
import { Bot, Plus, ShieldCheck } from 'lucide-react';
import { useAdminAuth } from '../context/AdminAuthContext';
import { hasPermission } from '../permissions/rbac';
import { mockApi } from '../../services/mockApi';
import {
  AdminDataTable,
  AdminKpiCard,
  AdminPageHeader,
  AdminPermissionGuard,
  AdminStatusBadge,
} from '../shared/AdminComponents';
import { Badge, Card, Tabs } from '../../components/ui/DisplayPrimitives';
import { Button } from '../../components/ui/Button';

export const AdminCareer: React.FC = () => {
  const { store, adminUser, actor, requestConfirmation, showAdminToast } = useAdminAuth();
  const [tab, setTab] = useState<'jobs' | 'roles' | 'portfolio'>('jobs');
  const canEdit = hasPermission(adminUser?.role, 'career', 'edit');
  const canModerate = hasPermission(adminUser?.role, 'career', 'moderate');

  const [jobTitle, setJobTitle] = useState('');
  const [company, setCompany] = useState('');
  const [comp, setComp] = useState('₹10–14 LPA');
  const [roleTitle, setRoleTitle] = useState('');
  const [roleDomain, setRoleDomain] = useState('CS & Governance');

  return (
    <AdminPermissionGuard resource="career" action="view">
      <div className="space-y-6">
        <AdminPageHeader
          badge="Career & Growth"
          title="Career Intelligence, Jobs & Portfolio Operations"
          subtitle="Publish job opportunities and verify public portfolio deliverables. Published jobs appear in Student Career Studio."
        />

        <Tabs
          activeId={tab}
          onChange={(id) => setTab(id as typeof tab)}
          items={[
            { id: 'jobs', label: `Opportunities (${store.jobs.length})` },
            { id: 'roles', label: `Career Roles (${store.careerRoles.length})` },
            { id: 'portfolio', label: `Public Portfolio Queue (${store.portfolioReviews.length})` },
          ]}
        />

        {tab === 'jobs' && (
          <div className="space-y-4">
            {canEdit && (
              <Card padding="md" className="grid grid-cols-1 sm:grid-cols-4 gap-2.5">
                <input value={jobTitle} onChange={(e) => setJobTitle(e.target.value)} placeholder="Job Title (e.g. Junior Audit Analyst)" className="h-9 px-3 rounded-[9px] bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-xs" />
                <input value={company} onChange={(e) => setCompany(e.target.value)} placeholder="Company Name" className="h-9 px-3 rounded-[9px] bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-xs" />
                <input value={comp} onChange={(e) => setComp(e.target.value)} placeholder="Compensation" className="h-9 px-3 rounded-[9px] bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-xs" />
                <Button
                  size="sm"
                  variant="primary"
                  leftIcon={<Plus className="w-3.5 h-3.5" />}
                  onClick={() => {
                    if (!jobTitle.trim() || !company.trim()) return;
                    requestConfirmation({
                      title: `Publish Opportunity "${jobTitle}"?`,
                      description: 'Adds job listing to Student Career Studio Jobs Board.',
                      currentValue: `${store.jobs.length} jobs`,
                      proposedValue: `${jobTitle} @ ${company} (${comp})`,
                      affectedScope: 'Student Career Studio',
                      reversible: true,
                      consequences: 'Students can view and track applications for this role.',
                      onConfirm: async (reason) => {
                        await mockApi.career.createJob(
                          actor,
                          { title: jobTitle.trim(), company: company.trim(), location: 'Remote / India', level: 'Entry', workType: 'Hybrid', compensation: comp },
                          reason
                        );
                        setJobTitle('');
                        setCompany('');
                        showAdminToast(`Published job "${jobTitle}" to Student Career Board.`);
                      },
                    });
                  }}
                >
                  Publish Job
                </Button>
              </Card>
            )}

            <AdminDataTable
              rows={store.jobs}
              searchPlaceholder="Search job listings..."
              searchMatch={(r, q) => r.title.toLowerCase().includes(q) || r.company.toLowerCase().includes(q)}
              columns={[
                { key: 'title', header: 'Opportunity', sortValue: (r) => r.title, render: (r) => <span className="font-semibold">{r.title}</span> },
                { key: 'company', header: 'Company', render: (r) => r.company },
                { key: 'comp', header: 'Compensation', render: (r) => r.compensation },
                { key: 'status', header: 'Status', render: (r) => <AdminStatusBadge status={r.status} /> },
                {
                  key: 'actions',
                  header: 'Control',
                  render: (r) =>
                    canEdit ? (
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() =>
                          requestConfirmation({
                            title: `${r.status === 'Published' ? 'Unpublish' : 'Publish'} "${r.title}"?`,
                            description: 'Updates job visibility in Student Career Studio.',
                            currentValue: r.status,
                            proposedValue: r.status === 'Published' ? 'Draft' : 'Published',
                            affectedScope: 'Student Jobs Board',
                            reversible: true,
                            consequences: 'Controls student visibility for this listing.',
                            onConfirm: async (reason) => {
                              await mockApi.career.toggleJobStatus(actor, r.id, r.status === 'Published' ? 'Draft' : 'Published', reason);
                              showAdminToast(`Updated job "${r.title}".`);
                            },
                          })
                        }
                      >
                        {r.status === 'Published' ? 'Unpublish' : 'Publish'}
                      </Button>
                    ) : null,
                },
              ]}
            />
          </div>
        )}

        {tab === 'roles' && (
          <div className="space-y-4">
            {canEdit && (
              <Card padding="md" className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                <input value={roleTitle} onChange={(e) => setRoleTitle(e.target.value)} placeholder="Career Role Title" className="h-9 px-3 rounded-[9px] bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-xs" />
                <input value={roleDomain} onChange={(e) => setRoleDomain(e.target.value)} placeholder="Domain" className="h-9 px-3 rounded-[9px] bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-xs" />
                <Button
                  size="sm"
                  variant="primary"
                  leftIcon={<Plus className="w-3.5 h-3.5" />}
                  onClick={() => {
                    if (!roleTitle.trim()) return;
                    requestConfirmation({
                      title: `Add Career Role "${roleTitle}"?`,
                      description: 'Adds a new career pathway role.',
                      currentValue: `${store.careerRoles.length} roles`,
                      proposedValue: `${roleTitle} (${roleDomain})`,
                      affectedScope: 'Career Pathways',
                      reversible: true,
                      consequences: 'Available in Career Studio.',
                      onConfirm: async (reason) => {
                        await mockApi.career.createRole(
                          actor,
                          { title: roleTitle.trim(), domain: roleDomain, category: 'Specialist', interestArea: roleDomain },
                          reason
                        );
                        setRoleTitle('');
                        showAdminToast(`Added career role "${roleTitle}".`);
                      },
                    });
                  }}
                >
                  Add Career Role
                </Button>
              </Card>
            )}
            <AdminDataTable
              rows={store.careerRoles}
              searchPlaceholder="Search career roles..."
              searchMatch={(r, q) => r.title.toLowerCase().includes(q) || r.domain.toLowerCase().includes(q)}
              columns={[
                { key: 'title', header: 'Role Title', sortValue: (r) => r.title, render: (r) => <span className="font-semibold">{r.title}</span> },
                { key: 'domain', header: 'Domain', sortValue: (r) => r.domain, render: (r) => <Badge tone="violet">{r.domain}</Badge> },
                { key: 'category', header: 'Category', render: (r) => r.category },
                { key: 'interest', header: 'Interest Area', render: (r) => r.interestArea },
              ]}
            />
          </div>
        )}

        {tab === 'portfolio' && (
          <AdminDataTable
            rows={store.portfolioReviews}
            searchPlaceholder="Search public deliverables..."
            searchMatch={(r, q) => r.title.toLowerCase().includes(q) || r.relatedSkill.toLowerCase().includes(q)}
            columns={[
              { key: 'title', header: 'Deliverable', render: (r) => <span className="font-semibold">{r.title}</span> },
              { key: 'student', header: 'Student', render: (r) => r.studentName },
              { key: 'skill', header: 'Skill', render: (r) => <Badge tone="violet">{r.relatedSkill}</Badge> },
              { key: 'review', header: 'Status', render: (r) => <AdminStatusBadge status={r.reviewStatus} /> },
              {
                key: 'actions',
                header: 'Verify',
                render: (r) =>
                  canModerate ? (
                    <Button
                      size="sm"
                      variant="secondary"
                      onClick={() =>
                        requestConfirmation({
                          title: `Verify Public Evidence "${r.title}"?`,
                          description: 'Marks this public portfolio deliverable as verified.',
                          currentValue: r.reviewStatus,
                          proposedValue: 'Verified',
                          affectedScope: `Student: ${r.studentName}`,
                          reversible: true,
                          consequences: 'Displays verified badge on public portfolio.',
                          onConfirm: async (reason) => {
                            await mockApi.career.verifyPortfolio(actor, r.id, 'Verified', reason);
                            showAdminToast(`Verified "${r.title}".`);
                          },
                        })
                      }
                    >
                      Verify
                    </Button>
                  ) : null,
              },
            ]}
          />
        )}
      </div>
    </AdminPermissionGuard>
  );
};

export const AdminAIOps: React.FC = () => {
  const { store } = useAdminAuth();

  return (
    <AdminPermissionGuard resource="ai_ops" action="view">
      <div className="space-y-6">
        <AdminPageHeader
          badge="AI Operations · Service Configuration"
          title="AI Tutor & Personal Agent Operations"
          subtitle="Monitor AI service availability and configure daily free-tier limits."
        />

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <AdminKpiCard label="AI Tutor Status" value={store.settings.aiTutorEnabled ? 'Enabled' : 'Disabled'} sublabel="Controlled via Platform Settings" definition="Live toggle from AppDataStore.settings" source="AppDataStore" tone="violet" />
          <AdminKpiCard label="Free Tier Limit" value={`${store.settings.maxFreeMentorTurns} turns/day`} sublabel="Active daily quota" definition="Daily turn limit for Free tier learners" source="Settings" tone="info" />
          <AdminKpiCard label="Private Chat Access" value="Blocked" sublabel="Privacy policy enforced" definition="Student AI Mentor chats are never readable by default" source="Policy" tone="success" />
        </div>

        <Card padding="md" className="flex items-center gap-3 bg-[var(--bg-subtle)]/70">
          <Bot className="w-5 h-5 text-[#8B2CF5] shrink-0" />
          <div className="text-xs text-[var(--text-secondary)]">
            <strong>Privacy Boundary:</strong> Student AI Mentor conversations are excluded from standard admin inspection by policy.
          </div>
          <ShieldCheck className="w-4 h-4 text-[#10B981] shrink-0 ml-auto" />
        </Card>
      </div>
    </AdminPermissionGuard>
  );
};
