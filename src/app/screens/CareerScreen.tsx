import React, { useEffect, useState } from 'react';
import {
  Search,
  CheckCircle2,
  ArrowRight,
  GitCompare,
  Compass,
  FileText,
  Briefcase,
  Kanban,
  MessageSquare,
} from 'lucide-react';
import { CAREER_ROLES, CareerDomain, CareerRole } from '../../data/prabodhaData';
import { AppScreen, useWorkspace } from '../../context/WorkspaceContext';
import { Card, Badge, ProgressBar, Tabs } from '../../components/ui/DisplayPrimitives';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/FormControls';
import { ResumeBuilderPanel } from './career/ResumeBuilderPanel';
import { JobsBoardPanel } from './career/JobsBoardPanel';
import { ApplicationsPanel } from './career/ApplicationsPanel';
import { InterviewPrepPanel } from './career/InterviewPrepPanel';
import { ProFeatureTeaser } from '../components/ProFeatureTeaser';
import { StreamModulePanel } from '../components/StreamModulePanel';

type CareerTab = 'discovery' | 'resume' | 'jobs' | 'applications' | 'interview';

const STREAM_DOMAIN: Record<string, CareerDomain> = {
  cs: 'CS & Governance',
  ca: 'CA & Finance',
  medical: 'Medical',
  engineering: 'Govt & Exams',
};

const OUTCOME_LOOP: { label: string; route?: AppScreen; studioTab?: CareerTab }[] = [
  { label: '1. Career Goal', studioTab: 'discovery' },
  { label: '2. Skill Gaps', route: 'skills' },
  { label: '3. Learn & Practice', route: 'learn' },
  { label: '4. Build Evidence', route: 'portfolio' },
  { label: '5. Resume & Prep', studioTab: 'resume' },
  { label: '6. Jobs & Outcomes', studioTab: 'jobs' },
];

export const CareerScreen: React.FC = () => {
  const { profile, setTargetCareer, skills, applications, navigateTo, isProAccess, academicStream } = useWorkspace();
  const [studioTab, setStudioTab] = useState<CareerTab>('discovery');
  const [domainFilter, setDomainFilter] = useState<'All' | CareerDomain>('All');
  const [query, setQuery] = useState('');
  const [selectedRole, setSelectedRole] = useState<CareerRole>(
    CAREER_ROLES.find((r) => r.id === profile.targetCareerId) ?? CAREER_ROLES[0]
  );
  const [compareIds, setCompareIds] = useState<string[]>([CAREER_ROLES[0].id, CAREER_ROLES[1].id]);
  const [showCompare, setShowCompare] = useState(false);

  useEffect(() => {
    const domain = STREAM_DOMAIN[academicStream] ?? 'All';
    setDomainFilter(domain);
    const domainRoles = CAREER_ROLES.filter((r) => r.domain === domain);
    const target =
      CAREER_ROLES.find((r) => r.id === profile.targetCareerId && r.domain === domain) ??
      domainRoles[0] ??
      CAREER_ROLES[0];
    setSelectedRole(target);
    setCompareIds(domainRoles.slice(0, 2).map((r) => r.id));
  }, [academicStream, profile.targetCareerId]);

  const filteredRoles = CAREER_ROLES.filter(
    (r) =>
      (domainFilter === 'All' || r.domain === domainFilter) &&
      (r.title.toLowerCase().includes(query.toLowerCase()) ||
        r.category.toLowerCase().includes(query.toLowerCase()) ||
        r.domain.toLowerCase().includes(query.toLowerCase()) ||
        r.interestArea.toLowerCase().includes(query.toLowerCase()))
  );

  const toggleCompare = (id: string) => {
    setCompareIds((prev) =>
      prev.includes(id) ? (prev.length > 1 ? prev.filter((x) => x !== id) : prev) : [...prev.slice(-1), id]
    );
  };

  const comparedRoles = CAREER_ROLES.filter((r) => compareIds.includes(r.id));

  return (
    <div className="space-y-6">
      <StreamModulePanel view="careers" />

      {/* Connected Career Outcome Loop Bar */}
      <Card padding="sm" className="bg-[var(--bg-subtle)]/70">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#8B2CF5] font-semibold px-1">
            Career Outcome Loop
          </span>
          <div className="flex flex-wrap items-center gap-1.5">
            {OUTCOME_LOOP.map((step) => (
              <button
                key={step.label}
                type="button"
                onClick={() => {
                  if (step.route) navigateTo(step.route);
                  else if (step.studioTab) setStudioTab(step.studioTab);
                }}
                className="px-2.5 py-1 rounded-full bg-[var(--bg-elevated)] hover:border-[#8B2CF5]/50 border border-[var(--border-subtle)] text-[11px] font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
              >
                {step.label}
              </button>
            ))}
          </div>
        </div>
      </Card>

      {/* Career Studio Tabs */}
      <Tabs
        activeId={studioTab}
        onChange={(id) => setStudioTab(id as CareerTab)}
        items={[
          { id: 'discovery', label: 'Role Discovery', icon: <Compass className="w-3.5 h-3.5" /> },
          { id: 'resume', label: 'Resume Builder', icon: <FileText className="w-3.5 h-3.5" /> },
          { id: 'jobs', label: 'Jobs & Internships', icon: <Briefcase className="w-3.5 h-3.5" /> },
          {
            id: 'applications',
            label: `Applications (${applications.length})`,
            icon: <Kanban className="w-3.5 h-3.5" />,
          },
          { id: 'interview', label: 'Interview Prep', icon: <MessageSquare className="w-3.5 h-3.5" /> },
        ]}
      />

      {studioTab === 'resume' &&
        (isProAccess ? (
          <ResumeBuilderPanel />
        ) : (
          <ProFeatureTeaser
            title="Evidence-Backed Resume Builder & ATS PDF"
            badge="Student / Pro · Resume Studio"
            description="Generate ATS-ready resumes strictly from your verified skills, projects, and portfolio proof—with job-specific tailoring and 1-click PDF export."
            highlights={[
              'Multiple resume versions & 3 ATS-safe templates',
              'Job-specific alignment scoring without fabricating skills',
              'Instant print-ready PDF export',
            ]}
          >
            <ResumeBuilderPanel />
          </ProFeatureTeaser>
        ))}

      {studioTab === 'jobs' && (
        <JobsBoardPanel onSwitchToApplications={() => setStudioTab('applications')} />
      )}

      {studioTab === 'applications' &&
        (isProAccess ? (
          <ApplicationsPanel />
        ) : (
          <ProFeatureTeaser
            title="Applications Pipeline & Follow-Up Reminders"
            badge="Student / Pro · Applications Tracker"
            description="Track Applied, Assessment, Interview, Offer, and Rejected stages with recruiter notes, deadlines, and interview prep links."
            highlights={[
              'Stage pipeline across Applied -> Assessment -> Interview -> Offer',
              'Recruiter notes, deadline badges & follow-up reminders',
              'Direct links to Portfolio evidence & Interview Prep',
            ]}
          >
            <ApplicationsPanel />
          </ProFeatureTeaser>
        ))}

      {studioTab === 'interview' &&
        (isProAccess ? (
          <InterviewPrepPanel />
        ) : (
          <ProFeatureTeaser
            title="AI Mock Interview Simulator & Rubric Coaching"
            badge="Student / Pro · Interview Prep"
            description="Practice role-specific, coding, and communication questions with instant AI rubric evaluation and improvement plans."
            highlights={[
              'Role-specific, Coding & Communication question bank',
              'Structured AI rubric scoring & model outlines',
              'Earn +20 XP per evaluated mock session',
            ]}
          >
            <InterviewPrepPanel />
          </ProFeatureTeaser>
        ))}

      {studioTab === 'discovery' && (
        <div className="space-y-6">
          {/* Domain Switcher (CS -> CA -> Medical -> Govt & Competitive Exams) */}
          <div className="flex flex-wrap items-center gap-2">
            {(['All', 'CS & Governance', 'CA & Finance', 'Medical', 'Govt & Exams'] as const).map((dom) => (
              <button
                key={dom}
                type="button"
                onClick={() => setDomainFilter(dom)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                  domainFilter === dom
                    ? 'bg-[#8B2CF5] text-white border-[#8B2CF5]'
                    : 'bg-[var(--bg-elevated)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:border-[#8B2CF5]/40'
                }`}
              >
                {dom === 'Govt & Exams' ? 'Govt & Competitive (Bank, GATE, JEE, UPSC)' : dom}
              </button>
            ))}
          </div>

          {/* Search & Mode Toggle */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="w-full sm:max-w-md">
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search career roles, categories, or interest areas..."
                leftSlot={<Search className="w-4 h-4" />}
              />
            </div>
            <Button
              variant={showCompare ? 'primary' : 'secondary'}
              leftIcon={<GitCompare className="w-4 h-4" />}
              onClick={() => setShowCompare((s) => !s)}
            >
              {showCompare ? 'Back to Discovery' : `Compare Roles (${comparedRoles.length})`}
            </Button>
          </div>

          {showCompare ? (
            /* Role Comparison View */
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {comparedRoles.map((role) => {
                const isTarget = profile.targetCareerId === role.id;
                return (
                  <Card key={role.id} padding="lg" className="space-y-4">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <Badge tone="violet">{role.category}</Badge>
                        <h2 className="type-section-title text-[var(--text-primary)] mt-2">{role.title}</h2>
                      </div>
                      {isTarget && <Badge tone="lime">Current Target</Badge>}
                    </div>
                    <p className="text-sm text-[var(--text-secondary)]">{role.summary}</p>
                    <div className="space-y-2 pt-2 border-t border-[var(--border-subtle)]">
                      <div className="type-label text-[var(--text-muted)]">Required Technical Benchmarks</div>
                      {role.technicalSkills.map((ts) => {
                        const userSkill = skills.find((s) => s.name === ts.name);
                        const current = userSkill?.currentLevel ?? 50;
                        return (
                          <div key={ts.name} className="space-y-1">
                            <div className="flex justify-between text-xs">
                              <span className="text-[var(--text-primary)]">{ts.name}</span>
                              <span className="type-data text-[var(--text-muted)]">
                                You: {current}% / Req: {ts.target}%
                              </span>
                            </div>
                            <ProgressBar value={current} max={ts.target} size="sm" />
                          </div>
                        );
                      })}
                    </div>
                    <div className="space-y-1.5 pt-2 border-t border-[var(--border-subtle)]">
                      <div className="type-label text-[var(--text-muted)]">Typical Responsibilities</div>
                      <ul className="text-xs text-[var(--text-secondary)] space-y-1 list-disc pl-4">
                        {role.responsibilities.map((resp) => (
                          <li key={resp}>{resp}</li>
                        ))}
                      </ul>
                    </div>
                    <Button
                      variant={isTarget ? 'secondary' : 'primary'}
                      className="w-full"
                      disabled={isTarget}
                      onClick={() => setTargetCareer(role.id)}
                    >
                      {isTarget ? 'Selected as Target Role' : 'Set as Target Direction'}
                    </Button>
                  </Card>
                );
              })}
            </div>
          ) : (
            /* Discovery + Role Detail */
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-5 space-y-3">
                {filteredRoles.map((role) => {
                  const active = selectedRole.id === role.id;
                  const isTarget = profile.targetCareerId === role.id;
                  return (
                    <Card
                      key={role.id}
                      interactive
                      onClick={() => setSelectedRole(role)}
                      className={active ? 'border-[#8B2CF5] ring-1 ring-[#8B2CF5]' : ''}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="flex items-center gap-2">
                            <Badge tone="neutral">{role.category}</Badge>
                            {isTarget && <Badge tone="lime">Target</Badge>}
                          </div>
                          <h3 className="type-card-title text-[var(--text-primary)] mt-2">{role.title}</h3>
                          <p className="text-xs text-[var(--text-muted)] mt-1 line-clamp-2">{role.summary}</p>
                        </div>
                      </div>
                      <div className="mt-3 pt-3 border-t border-[var(--border-subtle)] flex items-center justify-between text-xs">
                        <span className="text-[var(--text-muted)]">Interest: {role.interestArea}</span>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleCompare(role.id);
                          }}
                          className={`font-medium ${
                            compareIds.includes(role.id)
                              ? 'text-[#8B2CF5]'
                              : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                          }`}
                        >
                          {compareIds.includes(role.id) ? '✓ In Compare' : '+ Compare'}
                        </button>
                      </div>
                    </Card>
                  );
                })}
              </div>

              <Card padding="lg" className="lg:col-span-7 space-y-6">
                <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-[var(--border-subtle)]">
                  <div>
                    <div className="flex items-center gap-2">
                      <Badge tone="violet">{selectedRole.category}</Badge>
                      <Badge tone="neutral">{selectedRole.interestArea}</Badge>
                    </div>
                    <h2 className="type-page-title text-[var(--text-primary)] mt-2">{selectedRole.title}</h2>
                    <p className="text-sm text-[var(--text-secondary)] mt-1">{selectedRole.summary}</p>
                  </div>

                  <Button
                    variant={profile.targetCareerId === selectedRole.id ? 'secondary' : 'primary'}
                    leftIcon={<CheckCircle2 className="w-4 h-4" />}
                    onClick={() => setTargetCareer(selectedRole.id)}
                  >
                    {profile.targetCareerId === selectedRole.id ? 'Active Target Role' : 'Set Target Role'}
                  </Button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="type-label text-[var(--text-muted)] mb-2">Responsibilities</h3>
                    <ul className="space-y-1.5 text-sm text-[var(--text-secondary)] list-disc pl-4">
                      {selectedRole.responsibilities.map((r) => (
                        <li key={r}>{r}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="type-label text-[var(--text-muted)] mb-2">Required Capabilities</h3>
                    <ul className="space-y-1.5 text-sm text-[var(--text-secondary)] list-disc pl-4">
                      {selectedRole.requiredCapabilities.map((c) => (
                        <li key={c}>{c}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-[var(--border-subtle)]">
                  <div>
                    <h3 className="type-label text-[var(--text-muted)] mb-2">Example Projects</h3>
                    <div className="flex flex-wrap gap-2">
                      {selectedRole.exampleProjects.map((p) => (
                        <Badge key={p} tone="violet">{p}</Badge>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h3 className="type-label text-[var(--text-muted)] mb-2">Development Roadmap Focus</h3>
                    <div className="flex flex-wrap gap-2">
                      {selectedRole.roadmapFocus.map((f) => (
                        <Badge key={f} tone="neutral">{f}</Badge>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="p-4 rounded-[12px] bg-[var(--bg-subtle)] flex flex-wrap items-center justify-between gap-3">
                  <p className="text-xs text-[var(--text-muted)] max-w-md">
                    Ready to apply? Build an evidence-backed resume or check matched internships and full-time roles.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <Button size="sm" variant="outline" onClick={() => setStudioTab('resume')}>
                      Build Resume
                    </Button>
                    <Button
                      size="sm"
                      variant="secondary"
                      rightIcon={<ArrowRight className="w-3.5 h-3.5" />}
                      onClick={() => navigateTo('skills')}
                    >
                      Inspect Skill Gaps
                    </Button>
                  </div>
                </div>
              </Card>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
