import React, { useState } from 'react';
import { Eye, Lock, Globe, ShieldCheck, MessageSquare } from 'lucide-react';
import { EvidenceItem, EvidenceType } from '../../data/prabodhaData';
import { useWorkspace } from '../../context/WorkspaceContext';
import { Card, Badge, Avatar } from '../../components/ui/DisplayPrimitives';
import { Button } from '../../components/ui/Button';
import { Switch } from '../../components/ui/FormControls';
import { ProFeatureTeaser } from '../components/ProFeatureTeaser';
import { StreamModulePanel } from '../components/StreamModulePanel';

const TYPES: ('All' | EvidenceType)[] = [
  'All',
  'Project',
  'Work sample',
  'Assessment',
  'Certificate',
  'Experience',
  'Achievement',
];

export const PortfolioScreen: React.FC = () => {
  const { evidence, toggleEvidencePublic, profile, askMentorAbout, isProAccess } = useWorkspace();
  const [filter, setFilter] = useState<'All' | EvidenceType>('All');
  const [selected, setSelected] = useState<EvidenceItem>(evidence[0]);
  const [previewMode, setPreviewMode] = useState(false);

  const filtered = evidence.filter((e) => filter === 'All' || e.type === filter);
  const publicItems = evidence.filter((e) => e.isPublic);

  const statusTone = (st: EvidenceItem['verificationStatus']) => {
    if (st === 'Verified') return 'success';
    if (st === 'Evidence-supported') return 'violet';
    if (st === 'Assessment-supported') return 'info';
    return 'neutral';
  };

  if (previewMode) {
    return (
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="flex items-center justify-between gap-4 p-4 rounded-[14px] bg-[#090511] text-[#FAF8FF] border border-[#8B2CF5]/40">
          <div className="flex items-center gap-2 text-xs">
            <Globe className="w-4 h-4 text-[#D7FF00]" />
            <span>Public Portfolio Preview — Private items and personal details remain hidden by default.</span>
          </div>
          <Button size="sm" variant="lime" onClick={() => setPreviewMode(false)}>
            Exit Preview
          </Button>
        </div>

        <Card padding="lg" className="space-y-6">
          <div className="flex flex-wrap items-center gap-4 pb-6 border-b border-[var(--border-subtle)]">
            <Avatar name={profile.name} size="xl" />
            <div>
              <h2 className="type-page-title text-[var(--text-primary)]">{profile.name}</h2>
              <p className="text-sm text-[#8B2CF5] font-medium">{profile.roleTitle}</p>
              <p className="text-xs text-[var(--text-muted)] mt-1 max-w-xl">{profile.intro}</p>
            </div>
          </div>

          <div className="space-y-3">
            <div className="type-label text-[var(--text-muted)]">
              Shared Evidence ({publicItems.length} public items)
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {publicItems.map((item) => (
                <Card key={item.id} variant="subtle" padding="md" className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Badge tone="neutral">{item.type}</Badge>
                    <Badge tone={statusTone(item.verificationStatus)}>{item.verificationStatus}</Badge>
                  </div>
                  <h3 className="type-card-title text-[var(--text-primary)]">{item.title}</h3>
                  <p className="text-xs text-[var(--text-secondary)]">{item.description}</p>
                  <div className="text-[11px] text-[var(--text-muted)] pt-1">Skill: {item.relatedSkill}</div>
                </Card>
              ))}
            </div>
          </div>
        </Card>
      </div>
    );
  }

  const portfolioBody = (
    <div className="space-y-6">
      <StreamModulePanel view="projects" />
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-1.5">
          {TYPES.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setFilter(t)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                filter === t
                  ? 'bg-[#8B2CF5] text-white border-[#8B2CF5]'
                  : 'bg-[var(--bg-elevated)] text-[var(--text-secondary)] border-[var(--border-subtle)]'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
        <Button variant="secondary" leftIcon={<Eye className="w-4 h-4" />} onClick={() => setPreviewMode(true)}>
          Public Portfolio Preview
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-6 space-y-3">
          {filtered.map((item) => (
            <Card
              key={item.id}
              interactive
              onClick={() => setSelected(item)}
              className={selected.id === item.id ? 'border-[#8B2CF5] ring-1 ring-[#8B2CF5]' : ''}
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Badge tone="neutral">{item.type}</Badge>
                  <Badge tone={statusTone(item.verificationStatus)}>{item.verificationStatus}</Badge>
                </div>
                <span className="text-xs text-[var(--text-muted)] flex items-center gap-1">
                  {item.isPublic ? <Globe className="w-3.5 h-3.5 text-[#8B2CF5]" /> : <Lock className="w-3.5 h-3.5" />}
                  {item.isPublic ? 'Public' : 'Private'}
                </span>
              </div>
              <h3 className="type-card-title text-[var(--text-primary)] mt-2">{item.title}</h3>
              <p className="text-xs text-[var(--text-muted)] mt-1">
                {item.relatedSkill} · {item.date}
              </p>
            </Card>
          ))}
        </div>

        <Card padding="lg" className="lg:col-span-6 space-y-5">
          <div className="flex items-start justify-between gap-3 pb-4 border-b border-[var(--border-subtle)]">
            <div>
              <Badge tone={statusTone(selected.verificationStatus)}>{selected.verificationStatus}</Badge>
              <h2 className="type-section-title text-[var(--text-primary)] mt-2">{selected.title}</h2>
              <p className="text-xs text-[var(--text-muted)] mt-0.5">
                {selected.type} · Source: {selected.source} · {selected.date}
              </p>
            </div>
          </div>

          <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{selected.description}</p>

          <div className="p-3.5 rounded-[10px] bg-[var(--bg-subtle)] flex items-center justify-between gap-2.5 text-xs">
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="w-4 h-4 text-[#8B2CF5] shrink-0" />
              <span>Linked capability: <strong>{selected.relatedSkill}</strong></span>
            </div>
            <Button
              size="sm"
              variant="outline"
              leftIcon={<MessageSquare className="w-3.5 h-3.5" />}
              onClick={() =>
                askMentorAbout({
                  title: `Evidence: ${selected.title}`,
                  relatedSkill: selected.relatedSkill,
                  question: `Help me rewrite "${selected.title}" into a concise, recruiter-ready impact claim backed by "${selected.relatedSkill}".`,
                  mode: 'Evaluate',
                })
              }
            >
              Polish Claim with AI
            </Button>
          </div>

          <div className="pt-4 border-t border-[var(--border-subtle)]">
            <Switch
              checked={evidence.find((e) => e.id === selected.id)?.isPublic ?? selected.isPublic}
              onChange={() => toggleEvidencePublic(selected.id)}
              label="Include in Public Portfolio Preview"
              description="All items default to private until explicitly shared."
            />
          </div>
        </Card>
      </div>
    </div>
  );

  if (!isProAccess) {
    return (
      <ProFeatureTeaser
        title="Evidence Portfolio & Public Proof Governance"
        badge="Student / Pro · Evidence Portfolio"
        description="Curate verifiable deliverables, control private vs. public visibility, and share a recruiter-ready proof portfolio."
        highlights={[
          'Verified vs. Evidence-supported credential tracking',
          'Private-by-default toggles with live Public Portfolio Preview',
          'Syncs automatically into ATS-friendly Resumes',
        ]}
      >
        {portfolioBody}
      </ProFeatureTeaser>
    );
  }

  return portfolioBody;
};
