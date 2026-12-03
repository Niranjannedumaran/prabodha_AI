import React, { useState } from 'react';
import { Calendar, Clock, Plus, ArrowRight, Bell, MessageSquare } from 'lucide-react';
import { useWorkspace } from '../../../context/WorkspaceContext';
import { ApplicationStage } from '../../../data/careerStudioData';
import { Card, Badge } from '../../../components/ui/DisplayPrimitives';
import { Button } from '../../../components/ui/Button';

const STAGES: { id: ApplicationStage; label: string; tone: 'neutral' | 'info' | 'violet' | 'success' | 'error' }[] = [
  { id: 'applied', label: 'Applied', tone: 'neutral' },
  { id: 'assessment', label: 'Assessment', tone: 'info' },
  { id: 'interview', label: 'Interview', tone: 'violet' },
  { id: 'offer', label: 'Offer', tone: 'success' },
  { id: 'rejected', label: 'Rejected', tone: 'error' },
];

export const ApplicationsPanel: React.FC = () => {
  const {
    applications,
    addApplication,
    updateApplicationStage,
    updateApplicationNote,
    navigateTo,
    askMentorAbout,
  } = useWorkspace();

  const [stageFilter, setStageFilter] = useState<'all' | ApplicationStage>('all');
  const [adding, setAdding] = useState(false);
  const [newRole, setNewRole] = useState('');
  const [newCompany, setNewCompany] = useState('');
  const [newReminder, setNewReminder] = useState('');

  const visibleApps =
    stageFilter === 'all'
      ? applications
      : applications.filter((a) => a.stage === stageFilter);

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newRole.trim() || !newCompany.trim()) return;
    addApplication({
      roleTitle: newRole.trim(),
      company: newCompany.trim(),
      stage: 'applied',
      appliedDate: 'Today',
      followUpReminder: newReminder.trim() || 'Follow up in 7 days',
      recruiterNotes: 'Added manually to Applications Tracker.',
      linkedScreen: 'career',
    });
    setNewRole('');
    setNewCompany('');
    setNewReminder('');
    setAdding(false);
  };

  return (
    <div className="space-y-5">
      {/* Stage Summary & Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setStageFilter('all')}
            className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${
              stageFilter === 'all'
                ? 'bg-[#8B2CF5] text-white border-[#8B2CF5]'
                : 'bg-[var(--bg-elevated)] text-[var(--text-secondary)] border-[var(--border-subtle)]'
            }`}
          >
            All ({applications.length})
          </button>
          {STAGES.map((st) => {
            const count = applications.filter((a) => a.stage === st.id).length;
            return (
              <button
                key={st.id}
                type="button"
                onClick={() => setStageFilter(st.id)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                  stageFilter === st.id
                    ? 'bg-[#8B2CF5] text-white border-[#8B2CF5]'
                    : 'bg-[var(--bg-elevated)] text-[var(--text-secondary)] border-[var(--border-subtle)]'
                }`}
              >
                {st.label} ({count})
              </button>
            );
          })}
        </div>

        <Button
          size="sm"
          variant="primary"
          leftIcon={<Plus className="w-3.5 h-3.5" />}
          onClick={() => setAdding((a) => !a)}
        >
          {adding ? 'Cancel' : 'Add Application'}
        </Button>
      </div>

      {/* Add Form */}
      {adding && (
        <Card padding="md">
          <form onSubmit={handleCreate} className="grid grid-cols-1 sm:grid-cols-4 gap-3 items-end">
            <input
              type="text"
              value={newRole}
              onChange={(e) => setNewRole(e.target.value)}
              placeholder="Role Title (e.g. Frontend Intern)"
              className="h-9 px-3 rounded-[9px] bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-xs outline-none focus:border-[#8B2CF5]"
              required
            />
            <input
              type="text"
              value={newCompany}
              onChange={(e) => setNewCompany(e.target.value)}
              placeholder="Company Name"
              className="h-9 px-3 rounded-[9px] bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-xs outline-none focus:border-[#8B2CF5]"
              required
            />
            <input
              type="text"
              value={newReminder}
              onChange={(e) => setNewReminder(e.target.value)}
              placeholder="Follow-up reminder / deadline"
              className="h-9 px-3 rounded-[9px] bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-xs outline-none focus:border-[#8B2CF5]"
            />
            <Button type="submit" size="sm" variant="primary">
              Save Application
            </Button>
          </form>
        </Card>
      )}

      {/* Applications List */}
      <div className="space-y-4">
        {visibleApps.map((app) => {
          const stageMeta = STAGES.find((s) => s.id === app.stage) ?? STAGES[0];
          return (
            <Card key={app.id} padding="md" className="space-y-4">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge tone={stageMeta.tone}>{stageMeta.label}</Badge>
                    <span className="font-mono text-[11px] text-[var(--text-muted)]">
                      Applied {app.appliedDate}
                    </span>
                  </div>
                  <h3 className="type-card-title text-[var(--text-primary)] mt-1.5">
                    {app.roleTitle} · <span className="text-[#8B2CF5]">{app.company}</span>
                  </h3>
                </div>

                <div className="flex items-center gap-2">
                  <select
                    aria-label="Application stage"
                    value={app.stage}
                    onChange={(e) =>
                      updateApplicationStage(app.id, e.target.value as ApplicationStage)
                    }
                    className="h-8 px-2.5 rounded-[8px] bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-xs font-medium text-[var(--text-primary)] outline-none"
                  >
                    {STAGES.map((st) => (
                      <option key={st.id} value={st.id}>
                        Stage: {st.label}
                      </option>
                    ))}
                  </select>

                  {app.linkedScreen && (
                    <Button
                      size="sm"
                      variant="secondary"
                      rightIcon={<ArrowRight className="w-3.5 h-3.5" />}
                      onClick={() => navigateTo(app.linkedScreen!)}
                    >
                      Prep
                    </Button>
                  )}
                  <Button
                    size="sm"
                    variant="outline"
                    leftIcon={<MessageSquare className="w-3.5 h-3.5" />}
                    onClick={() =>
                      askMentorAbout({
                        title: `App: ${app.company}`,
                        relatedSkill: app.roleTitle,
                        question: `Help me prepare for my ${app.stage} stage for "${app.roleTitle}" at ${app.company}. Notes: ${app.recruiterNotes || 'None yet'}.`,
                        mode: 'Plan',
                      })
                    }
                  >
                    Ask AI
                  </Button>
                </div>
              </div>

              {/* Dates & Follow-Up Reminders */}
              <div className="flex flex-wrap gap-3 text-xs">
                {app.deadline && (
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[var(--status-warning-bg)] text-[var(--status-warning)] font-medium">
                    <Clock className="w-3.5 h-3.5" /> Deadline: {app.deadline}
                  </span>
                )}
                {app.interviewDate && (
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#E8D5FF]/60 dark:bg-[#8B2CF5]/25 text-[#5B19C9] dark:text-[#E8D5FF] font-medium">
                    <Calendar className="w-3.5 h-3.5" /> Interview: {app.interviewDate}
                  </span>
                )}
                {app.followUpReminder && (
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[var(--bg-subtle)] text-[var(--text-secondary)]">
                    <Bell className="w-3.5 h-3.5 text-[#8B2CF5]" /> {app.followUpReminder}
                  </span>
                )}
              </div>

              {/* Editable Recruiter Notes */}
              <div>
                <label className="block text-[10px] font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-1">
                  Recruiter & Interview Notes
                </label>
                <input
                  type="text"
                  value={app.recruiterNotes}
                  onChange={(e) => updateApplicationNote(app.id, e.target.value)}
                  className="w-full h-9 px-3 rounded-[9px] bg-[var(--bg-subtle)] border border-[var(--border-subtle)] focus:border-[#8B2CF5] outline-none text-xs text-[var(--text-primary)]"
                />
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
};
