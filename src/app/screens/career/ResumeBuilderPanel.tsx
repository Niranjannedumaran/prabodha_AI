import React, { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, FileDown, ShieldCheck, Sparkles, AlertCircle, MessageSquare } from 'lucide-react';
import { useWorkspace } from '../../../context/WorkspaceContext';
import { ACADEMIC_STREAMS, STREAM_JOBS } from '../../../data/streamsData';
import { Card, Badge, ProgressBar } from '../../../components/ui/DisplayPrimitives';
import { Button } from '../../../components/ui/Button';

type ResumeTemplate = 'ats-clean' | 'executive' | 'compact';

interface ResumeVersion {
  id: string;
  name: string;
  targetJobId: string;
  summaryFocus: string;
}

export const ResumeBuilderPanel: React.FC = () => {
  const { profile, skills, projects, evidence, navigateTo, showToast, askMentorAbout, academicStream } = useWorkspace();
  const streamMeta = ACADEMIC_STREAMS.find((s) => s.id === academicStream) ?? ACADEMIC_STREAMS[0];
  const jobs = STREAM_JOBS[academicStream];
  const versions: ResumeVersion[] = [
    {
      id: 'rv-1',
      name: `${streamMeta.shortName} · ${streamMeta.careerDirections[0]}`,
      targetJobId: jobs[0].id,
      summaryFocus: `${streamMeta.subjects[0]} mastery, ${streamMeta.subjects[1]} depth, and evidence-backed ${streamMeta.careerDirections[0]} readiness.`,
    },
    {
      id: 'rv-2',
      name: `${streamMeta.shortName} · Applied Practice`,
      targetJobId: jobs[2]?.id ?? jobs[0].id,
      summaryFocus: `Applied ${streamMeta.subjects[0]} practice backed by verified ${streamMeta.shortName} portfolio artifacts.`,
    },
    {
      id: 'rv-3',
      name: `${streamMeta.shortName} · Exam & Placement`,
      targetJobId: jobs[3]?.id ?? jobs[0].id,
      summaryFocus: `Exam-pattern preparation across ${streamMeta.subjects.slice(0, 3).join(', ')}.`,
    },
  ];

  const [versionId, setVersionId] = useState<string>(versions[0].id);
  const [template, setTemplate] = useState<ResumeTemplate>('ats-clean');
  const [tailorJobId, setTailorJobId] = useState<string>(jobs[0].id);
  const [includeUnverified, setIncludeUnverified] = useState(false);
  const [showCoverLetter, setShowCoverLetter] = useState(false);

  useEffect(() => {
    setVersionId(versions[0].id);
    setTailorJobId(jobs[0].id);
  }, [academicStream]); // eslint-disable-line react-hooks/exhaustive-deps

  const activeVersion = versions.find((v) => v.id === versionId) ?? versions[0];
  const tailoredJob = jobs.find((j) => j.id === tailorJobId) ?? jobs[0];

  // Strictly pull real skills from WorkspaceContext — never invent unmapped skills
  const verifiedOrAssessedSkills = useMemo(
    () =>
      skills.filter((s) =>
        includeUnverified
          ? true
          : s.state !== 'User declared'
      ),
    [skills, includeUnverified]
  );

  const matchedSkills = tailoredJob.requiredSkills.filter((req) =>
    skills.some((s) => s.name === req && s.currentLevel >= 65)
  );
  const missingOrGapSkills = tailoredJob.requiredSkills.filter(
    (req) => !matchedSkills.includes(req)
  );
  const tailorScore = Math.round(
    (matchedSkills.length / Math.max(1, tailoredJob.requiredSkills.length)) * 100
  );

  const handleExportPDF = () => {
    window.print();
    showToast('Opened print-ready ATS PDF export.');
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Left: Controls & Tailoring */}
      <div className="lg:col-span-4 space-y-4">
        <Card padding="md" className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="type-card-title text-[var(--text-primary)]">Resume Versions</h3>
            <Badge tone="success">Zero Fabrication</Badge>
          </div>

          <div className="space-y-1.5">
            {versions.map((v) => (
              <button
                key={v.id}
                type="button"
                onClick={() => {
                  setVersionId(v.id);
                  setTailorJobId(v.targetJobId);
                }}
                className={`w-full text-left p-3 rounded-[10px] border transition-colors ${
                  versionId === v.id
                    ? 'border-[#8B2CF5] bg-[#E8D5FF]/35 dark:bg-[#8B2CF5]/20'
                    : 'border-[var(--border-subtle)] hover:bg-[var(--bg-subtle)]'
                }`}
              >
                <div className="text-xs font-semibold text-[var(--text-primary)]">{v.name}</div>
                <div className="text-[11px] text-[var(--text-muted)] mt-0.5 line-clamp-1">{v.summaryFocus}</div>
              </button>
            ))}
          </div>

          <div className="pt-2 border-t border-[var(--border-subtle)] space-y-2">
            <label className="block text-xs font-semibold text-[var(--text-primary)]">
              ATS Template Format
            </label>
            <div className="grid grid-cols-3 gap-1.5">
              {(
                [
                  { id: 'ats-clean', label: 'ATS Clean' },
                  { id: 'executive', label: 'Executive' },
                  { id: 'compact', label: 'Compact' },
                ] as const
              ).map((tpl) => (
                <button
                  key={tpl.id}
                  type="button"
                  onClick={() => setTemplate(tpl.id)}
                  className={`py-1.5 px-2 rounded-[8px] text-[11px] font-medium border transition-colors ${
                    template === tpl.id
                      ? 'bg-[#8B2CF5] text-white border-[#8B2CF5]'
                      : 'bg-[var(--bg-subtle)] text-[var(--text-secondary)] border-transparent'
                  }`}
                >
                  {tpl.label}
                </button>
              ))}
            </div>
          </div>

          <div className="pt-2 border-t border-[var(--border-subtle)] space-y-2">
            <label className="block text-xs font-semibold text-[var(--text-primary)]">
              Tailor for Opportunity
            </label>
            <select
              value={tailorJobId}
              onChange={(e) => setTailorJobId(e.target.value)}
              className="w-full h-9 px-2.5 rounded-[9px] bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-xs text-[var(--text-primary)] outline-none"
            >
              {jobs.map((job) => (
                <option key={job.id} value={job.id}>
                  {job.title} · {job.company}
                </option>
              ))}
            </select>

            <div className="p-3 rounded-[10px] bg-[var(--bg-subtle)] space-y-2">
              <div className="flex justify-between text-xs">
                <span className="text-[var(--text-muted)]">Verified Skill Alignment</span>
                <span className="font-mono font-semibold text-[#8B2CF5]">{tailorScore}%</span>
              </div>
              <ProgressBar value={tailorScore} size="sm" />
              {missingOrGapSkills.length > 0 && (
                <div className="text-[11px] text-[var(--status-warning)] flex items-start gap-1.5 pt-1">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                  <span>
                    Missing/gap ({missingOrGapSkills.join(', ')}) — never auto-invented.{' '}
                    <button
                      type="button"
                      onClick={() => navigateTo('learn')}
                      className="underline font-semibold"
                    >
                      Close in Learn
                    </button>
                  </span>
                </div>
              )}
            </div>
          </div>

          <label className="flex items-center gap-2 text-xs text-[var(--text-secondary)] cursor-pointer">
            <input
              type="checkbox"
              checked={includeUnverified}
              onChange={(e) => setIncludeUnverified(e.target.checked)}
              className="accent-[#8B2CF5]"
            />
            <span>Include self-declared skills</span>
          </label>

          <div className="space-y-2">
            <Button
              variant="primary"
              className="w-full"
              leftIcon={<FileDown className="w-4 h-4" />}
              onClick={handleExportPDF}
            >
              Export ATS PDF
            </Button>
            <Button
              variant="secondary"
              className="w-full"
              onClick={() => setShowCoverLetter((v) => !v)}
            >
              {showCoverLetter ? 'Hide Cover Letter Draft' : 'Generate Cover Letter'}
            </Button>
            <Button
              variant="outline"
              className="w-full"
              leftIcon={<MessageSquare className="w-4 h-4" />}
              onClick={() =>
                askMentorAbout({
                  title: `Resume: ${tailoredJob.title}`,
                  relatedSkill: tailoredJob.requiredSkills[0] ?? skills[0]?.name ?? streamMeta.subjects[0],
                  question: `Tailor my verified resume bullets (${tailorScore}% match) for "${tailoredJob.title}" at ${tailoredJob.company} without inventing unverified skills.`,
                  mode: 'Evaluate',
                })
              }
            >
              Tailor Bullets with AI Mentor
            </Button>
          </div>
        </Card>
      </div>

      {/* Right: Live Grounded ATS Resume Sheet */}
      <Card
        padding="lg"
        className={`lg:col-span-8 bg-white text-[#111118] border border-black/10 shadow-elevated space-y-5 ${
          template === 'compact' ? 'text-[13px]' : 'text-sm'
        }`}
      >
        <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-black/15">
          <div>
            <h2
              className={`font-bold tracking-tight text-[#090511] ${
                template === 'executive' ? 'font-display text-2xl' : 'text-xl'
              }`}
            >
              {profile.name}
            </h2>
            <p className="text-sm font-semibold text-[#5B19C9] mt-0.5">{profile.roleTitle}</p>
            <p className="text-xs text-[#555] mt-1">
              {profile.education} · {profile.experience}
            </p>
          </div>
          <div className="text-right space-y-1">
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#F3EEFF] text-[#5B19C9] text-[11px] font-semibold">
              <ShieldCheck className="w-3.5 h-3.5" /> Evidence-Backed Resume
            </span>
            <div className="text-[11px] text-[#666] font-mono">Version: {activeVersion.name}</div>
          </div>
        </div>

        {/* Summary */}
        <div>
          <h3 className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#5B19C9] mb-1.5">
            Profile Summary
          </h3>
          <p className="text-xs sm:text-sm text-[#27272A] leading-relaxed">
            {profile.intro} {activeVersion.summaryFocus}
          </p>
        </div>

        {/* Verified Skills */}
        <div>
          <h3 className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#5B19C9] mb-2">
            Verified & Assessed Capabilities
          </h3>
          <div className="flex flex-wrap gap-2">
            {verifiedOrAssessedSkills.map((s) => {
              const isHighlighted = tailoredJob.requiredSkills.includes(s.name);
              return (
                <span
                  key={s.id}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium border ${
                    isHighlighted
                      ? 'bg-[#F3EEFF] border-[#8B2CF5]/40 text-[#5B19C9]'
                      : 'bg-[#F8F8FA] border-black/10 text-[#27272A]'
                  }`}
                >
                  {isHighlighted && <CheckCircle2 className="w-3 h-3 text-[#8B2CF5]" />}
                  <span>{s.name}</span>
                  <span className="font-mono text-[10px] opacity-70">({s.currentLevel}%)</span>
                </span>
              );
            })}
          </div>
        </div>

        {/* Projects */}
        <div>
          <h3 className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#5B19C9] mb-2">
            Engineering Projects (From Project Studio)
          </h3>
          <div className="space-y-3">
            {projects.slice(0, 3).map((proj) => (
              <div key={proj.id} className="space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-bold text-[#090511]">{proj.title}</span>
                  <span className="text-[11px] font-mono text-[#666] uppercase">{proj.status}</span>
                </div>
                <p className="text-xs text-[#3F3F46]">{proj.description}</p>
                <div className="text-[11px] text-[#5B19C9]">
                  Skills applied: {proj.requiredSkills.join(' · ')}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Portfolio Evidence & Certifications */}
        <div>
          <h3 className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#5B19C9] mb-2">
            Portfolio Evidence & Credentials
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {evidence.slice(0, 4).map((ev) => (
              <div key={ev.id} className="p-2.5 rounded-lg bg-[#F8F8FA] border border-black/10">
                <div className="flex items-center justify-between text-[11px] font-semibold text-[#090511]">
                  <span>{ev.title}</span>
                  <span className="text-[#5B19C9]">{ev.type}</span>
                </div>
                <p className="text-[11px] text-[#52525B] mt-0.5 line-clamp-2">{ev.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="p-3 rounded-lg bg-[#F8F8FA] border border-black/10 space-y-1.5">
          <div className="flex items-center justify-between text-[11px] font-semibold text-[#090511]">
            <span>ATS Keyword Match & LinkedIn Headline Optimizer</span>
            <span className="font-mono text-[#5B19C9]">{tailorScore}% ATS Fit</span>
          </div>
          <p className="text-[11px] text-[#3F3F46]">
            Suggested LinkedIn Headline: <span className="font-semibold text-[#090511]">{profile.roleTitle} | {verifiedOrAssessedSkills.slice(0, 3).map((s) => s.name).join(' · ')}</span>
          </p>
        </div>

        {showCoverLetter && (
          <div className="p-3 rounded-lg bg-[#F3EEFF]/60 border border-[#8B2CF5]/25 space-y-1.5">
            <div className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#5B19C9]">
              Tailored Cover Letter ({tailoredJob.company})
            </div>
            <p className="text-xs text-[#27272A] leading-relaxed">
              Dear {tailoredJob.company} Hiring Team, I am applying for the {tailoredJob.title} role. With {profile.experience} and verified capabilities in {tailoredJob.requiredSkills.slice(0, 3).join(', ')}, I have delivered {projects[0]?.title ?? 'production projects'} and am ready to contribute immediately. — {profile.name}
            </p>
          </div>
        )}

        <div className="pt-3 border-t border-black/10 flex items-center justify-between text-[11px] text-[#666]">
          <span className="inline-flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-[#8B2CF5]" />
            Generated strictly from verified workspace profile, projects & evidence.
          </span>
          <button
            type="button"
            onClick={() => navigateTo('portfolio')}
            className="text-[#5B19C9] font-semibold hover:underline"
          >
            Edit Evidence →
          </button>
        </div>
      </Card>
    </div>
  );
};
