import React, { useEffect, useMemo, useState } from 'react';
import {
  Bookmark,
  Briefcase,
  CheckCircle2,
  ExternalLink,
  MapPin,
  Search,
  Sparkles,
  AlertTriangle,
  MessageSquare,
} from 'lucide-react';
import { useWorkspace } from '../../../context/WorkspaceContext';
import { useSharedStore } from '../../../store/useSharedStore';
import { JobOpportunity } from '../../../data/careerStudioData';
import { STREAM_JOBS } from '../../../data/streamsData';
import { Card, Badge, ProgressBar } from '../../../components/ui/DisplayPrimitives';
import { Button } from '../../../components/ui/Button';

export const JobsBoardPanel: React.FC<{
  onSwitchToApplications: () => void;
}> = ({ onSwitchToApplications }) => {
  const {
    skills,
    savedJobIds,
    toggleSaveJob,
    applications,
    addApplication,
    navigateTo,
    askMentorAbout,
    academicStream,
  } = useWorkspace();

  const sharedStore = useSharedStore();
  const jobs = useMemo(() => {
    const base = STREAM_JOBS[academicStream];
    const adminJobs: JobOpportunity[] = sharedStore.jobs
      .filter((j) => j.status === 'Published' && !base.some((b) => b.id === j.id))
      .map((j) => ({
        id: j.id,
        title: j.title,
        company: j.company,
        location: j.location,
        level: (j.level as JobOpportunity['level']) || 'Entry',
        workType: (j.workType as JobOpportunity['workType']) || 'Hybrid',
        compensation: j.compensation,
        requiredSkills: j.requiredSkills,
        roleAlignment: 'Admin Published Role',
        applyUrl: '#apply',
        highlights: ['Published via Prabodha Admin Portal'],
        posted: 'Admin Published',
        applicantsLabel: 'Open',
      }));
    return [...adminJobs, ...base];
  }, [academicStream, sharedStore.jobs]);

  const [query, setQuery] = useState('');
  const [levelFilter, setLevelFilter] = useState<'All' | JobOpportunity['level'] | 'Saved'>('All');
  const [workFilter, setWorkFilter] = useState<'All' | 'Remote' | 'Hybrid'>('All');
  const [alertsEnabled, setAlertsEnabled] = useState(true);
  const [detailJobId, setDetailJobId] = useState<string | null>(null);
  const detailJob = jobs.find((j) => j.id === detailJobId) ?? null;

  useEffect(() => {
    setDetailJobId(null);
  }, [academicStream]);

  const computeMatch = (job: JobOpportunity) => {
    const matched: { name: string; score: number }[] = [];
    const gaps: { name: string; current: number }[] = [];

    job.requiredSkills.forEach((req) => {
      const found = skills.find((s) => s.name === req);
      const score = found?.currentLevel ?? 45;
      if (score >= 70) matched.push({ name: req, score });
      else gaps.push({ name: req, current: score });
    });

    const pct = Math.round(
      job.requiredSkills.reduce((sum, req) => {
        const found = skills.find((s) => s.name === req);
        return sum + (found?.currentLevel ?? 45);
      }, 0) / Math.max(1, job.requiredSkills.length)
    );

    return { pct, matched, gaps };
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return jobs.filter((job) => {
      if (
        q &&
        !job.title.toLowerCase().includes(q) &&
        !job.company.toLowerCase().includes(q) &&
        !job.location.toLowerCase().includes(q)
      ) {
        return false;
      }
      if (levelFilter === 'Saved' && !savedJobIds.includes(job.id)) return false;
      if (levelFilter !== 'All' && levelFilter !== 'Saved' && job.level !== levelFilter) return false;
      if (workFilter !== 'All' && job.workType !== workFilter) return false;
      return true;
    });
  }, [query, levelFilter, workFilter, savedJobIds, jobs]);

  return (
    <div className="space-y-5">
      {/* Filters */}
      <Card padding="sm" className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="w-3.5 h-3.5 text-[var(--text-muted)] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search role, company, or location..."
            className="w-full h-9 pl-8 pr-3 rounded-[10px] bg-[var(--bg-subtle)] border border-[var(--border-subtle)] focus:border-[#8B2CF5] outline-none text-xs text-[var(--text-primary)]"
          />
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {(['All', 'Internship', 'Entry-Level', 'Mid-Senior', 'Saved'] as const).map((lvl) => (
            <button
              key={lvl}
              type="button"
              onClick={() => setLevelFilter(lvl)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                levelFilter === lvl
                  ? 'bg-[#8B2CF5] text-white border-[#8B2CF5]'
                  : 'bg-[var(--bg-subtle)] text-[var(--text-secondary)] border-transparent'
              }`}
            >
              {lvl === 'Saved' ? `Saved (${savedJobIds.length})` : lvl}
            </button>
          ))}
          <span className="text-[var(--border-strong)] mx-1">|</span>
          {(['All', 'Remote', 'Hybrid'] as const).map((wf) => (
            <button
              key={wf}
              type="button"
              onClick={() => setWorkFilter(wf)}
              className={`px-2.5 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                workFilter === wf
                  ? 'bg-[#D7FF00] text-[#090511] border-[#D7FF00] font-semibold'
                  : 'bg-[var(--bg-subtle)] text-[var(--text-secondary)] border-transparent'
              }`}
            >
              {wf}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setAlertsEnabled((v) => !v)}
            className={`px-2.5 py-1.5 rounded-full text-xs font-medium border transition-colors ${
              alertsEnabled
                ? 'bg-[#8B2CF5]/15 text-[#8B2CF5] border-[#8B2CF5]/30'
                : 'bg-[var(--bg-subtle)] text-[var(--text-muted)] border-transparent'
            }`}
          >
            {alertsEnabled ? 'Alerts: On' : 'Alerts: Off'}
          </button>
        </div>
      </Card>

      {/* Opportunities Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {filtered.map((job) => {
          const { pct, matched, gaps } = computeMatch(job);
          const isSaved = savedJobIds.includes(job.id);
          const alreadyTracked = applications.some((a) => a.jobId === job.id);

          return (
            <Card key={job.id} padding="lg" className="flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge tone={job.level === 'Internship' ? 'lime' : 'violet'}>
                        {job.level}
                      </Badge>
                      <Badge tone="neutral">{job.workType}</Badge>
                      <span className="font-mono text-[11px] text-[var(--text-muted)]">{job.posted}</span>
                    </div>
                    <h3 className="type-section-title text-[var(--text-primary)] mt-2">{job.title}</h3>
                    <div className="flex flex-wrap items-center gap-3 text-xs text-[var(--text-secondary)] mt-1">
                      <span className="font-semibold flex items-center gap-1">
                        <Briefcase className="w-3.5 h-3.5 text-[#8B2CF5]" /> {job.company}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-[var(--text-muted)]" /> {job.location}
                      </span>
                      <span className="font-mono text-[var(--text-muted)]">{job.compensation}</span>
                    </div>
                  </div>

                  <button
                    type="button"
                    aria-label="Save opportunity"
                    onClick={() => toggleSaveJob(job.id)}
                    className={`p-2 rounded-full border border-[var(--border-subtle)] transition-colors ${
                      isSaved ? 'text-[#8B2CF5] bg-[#E8D5FF]/40' : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    <Bookmark className="w-4 h-4" fill={isSaved ? 'currentColor' : 'none'} />
                  </button>
                </div>

                {/* Live Skill Match Score */}
                <div className="p-3.5 rounded-[12px] bg-[var(--bg-subtle)] space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-[var(--text-primary)] inline-flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-[#8B2CF5]" />
                      Profile Skill Match
                    </span>
                    <span className="font-mono font-bold text-[#8B2CF5]">{pct}% Match</span>
                  </div>
                  <ProgressBar value={pct} tone="violet" size="sm" />

                  <div className="space-y-1 pt-1 text-[11px]">
                    {matched.length > 0 && (
                      <div className="text-[var(--status-success)] flex items-start gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                        <span>
                          Strong match: {matched.map((m) => `${m.name} (${m.score}%)`).join(', ')}
                        </span>
                      </div>
                    )}
                    {gaps.length > 0 && (
                      <div className="text-[var(--status-warning)] flex items-start gap-1.5">
                        <AlertTriangle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                        <span>
                          Skill gap: {gaps.map((g) => `${g.name} (${g.current}%)`).join(', ')}{' '}
                          <button
                            type="button"
                            onClick={() => navigateTo('learn')}
                            className="underline font-semibold ml-1"
                          >
                            Learn now →
                          </button>
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                <ul className="space-y-1 text-xs text-[var(--text-secondary)] list-disc pl-4">
                  {job.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[var(--border-subtle)]">
                <a
                  href={job.applyUrl}
                  onClick={(e) => {
                    e.preventDefault();
                    if (!alreadyTracked) {
                      addApplication({
                        jobId: job.id,
                        roleTitle: job.title,
                        company: job.company,
                        stage: 'applied',
                        appliedDate: 'Today',
                        followUpReminder: 'Follow up in 5 days with Portfolio evidence',
                        recruiterNotes: `Matched ${pct}% on required capabilities.`,
                        linkedScreen: 'portfolio',
                      });
                    }
                    onSwitchToApplications();
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#8B2CF5] hover:underline"
                >
                  <span>External Application Link</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>

                <div className="flex items-center gap-2">
                  <Button
                    size="sm"
                    variant="ghost"
                    leftIcon={<ExternalLink className="w-3.5 h-3.5" />}
                    onClick={() => setDetailJobId(job.id)}
                  >
                    Details
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    leftIcon={<MessageSquare className="w-3.5 h-3.5" />}
                    onClick={() =>
                      askMentorAbout({
                        title: `Role: ${job.title} @ ${job.company}`,
                        relatedSkill: gaps[0]?.name ?? job.requiredSkills[0] ?? 'Career Readiness',
                        question: `I am a ${pct}% match for "${job.title}" at ${job.company}. ${
                          gaps.length > 0
                            ? `How do I close gaps in ${gaps.map((g) => g.name).join(', ')}?`
                            : 'How should I position my verified proof to stand out?'
                        }`,
                        mode: 'Plan',
                      })
                    }
                  >
                    Ask AI
                  </Button>
                  {alreadyTracked ? (
                    <Button size="sm" variant="secondary" onClick={onSwitchToApplications}>
                      Tracked ✓
                    </Button>
                  ) : (
                    <Button
                      size="sm"
                      variant="primary"
                      onClick={() => {
                        addApplication({
                          jobId: job.id,
                          roleTitle: job.title,
                          company: job.company,
                          stage: 'applied',
                          appliedDate: 'Today',
                          followUpReminder: 'Follow up with tailored resume link',
                          recruiterNotes: `Applied via Career Studio (${pct}% skill match).`,
                          linkedScreen: 'portfolio',
                        });
                        onSwitchToApplications();
                      }}
                    >
                      Apply & Track
                    </Button>
                  )}
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {detailJob && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setDetailJobId(null)}
        >
          <div
            className="w-full max-w-lg rounded-[20px] bg-[var(--bg-elevated)] border border-[var(--border-strong)] p-6 space-y-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <Badge tone="violet">Prabodha Curated · Verified</Badge>
                <h3 className="type-section-title text-[var(--text-primary)] mt-2">{detailJob.title}</h3>
                <p className="text-xs text-[var(--text-muted)]">{detailJob.company} · {detailJob.location} · {detailJob.workType}</p>
              </div>
              <Button size="sm" variant="ghost" onClick={() => setDetailJobId(null)}>Close</Button>
            </div>
            <div className="p-3 rounded-[12px] bg-[var(--bg-subtle)] text-xs space-y-1.5">
              <div className="font-semibold text-[var(--text-primary)]">Eligibility & Compensation Snapshot</div>
              <div className="text-[var(--text-secondary)]">Level: {detailJob.level} · Compensation: {detailJob.compensation}</div>
              <div className="text-[var(--text-secondary)]">Required Skills: {detailJob.requiredSkills.join(', ')}</div>
            </div>
            <div className="flex justify-end gap-2">
              <Button size="sm" variant="primary" onClick={() => {
                addApplication({
                  jobId: detailJob.id,
                  roleTitle: detailJob.title,
                  company: detailJob.company,
                  stage: 'applied',
                  appliedDate: 'Today',
                  followUpReminder: 'Follow up with tailored resume link',
                  recruiterNotes: 'Applied from Job Detail Modal.',
                  linkedScreen: 'portfolio',
                });
                setDetailJobId(null);
                onSwitchToApplications();
              }}>
                Apply & Track
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
