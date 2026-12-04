import React, { useState } from 'react';
import { Bot, CheckCircle2, Clock, Play, ShieldAlert } from 'lucide-react';
import { useWorkspace } from '../../context/WorkspaceContext';
import { Badge, Card, ProgressBar } from '../../components/ui/DisplayPrimitives';
import { Button } from '../../components/ui/Button';
import { ConfirmationDialog } from '../../components/system/ConfirmationDialog';

interface AgentStep {
  id: string;
  agent: string;
  action: string;
  status: 'pending' | 'running' | 'done';
}

const PRESET_WORKFLOWS = [
  {
    id: 'wf-gap',
    title: 'Close Top Skill Gap & Update Roadmap',
    requiresApproval: false,
    steps: [
      { id: 's1', agent: 'Skill Analyst', action: 'Inspect weakest capability and missing subskills' },
      { id: 's2', agent: 'Curriculum Agent', action: 'Match 15-minute article & practice drill' },
      { id: 's3', agent: 'Roadmap Planner', action: 'Reprioritize active phase tasks' },
    ],
  },
  {
    id: 'wf-career',
    title: 'Tailor Resume & Prepare Application Package',
    requiresApproval: true,
    steps: [
      { id: 's1', agent: 'Evidence Auditor', action: 'Verify public portfolio artifacts & skills' },
      { id: 's2', agent: 'Resume Strategist', action: 'Align bullet points to target role keywords' },
      { id: 's3', agent: 'Submission Guard', action: 'Await human approval before marking ready' },
    ],
  },
];

export const AgentTaskRunner: React.FC = () => {
  const { showToast, awardXp } = useWorkspace();
  const [selectedWf, setSelectedWf] = useState(PRESET_WORKFLOWS[0]);
  const [steps, setSteps] = useState<AgentStep[]>(
    PRESET_WORKFLOWS[0].steps.map((s) => ({ ...s, status: 'pending' }))
  );
  const [running, setRunning] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [history, setHistory] = useState<{ title: string; time: string; status: string }[]>([
    { title: 'Calibrated Weekly Sprint Priorities', time: 'Today', status: 'Verified' },
  ]);

  const executeWorkflow = () => {
    setRunning(true);
    const base = selectedWf.steps.map((s) => ({ ...s, status: 'pending' as const }));
    setSteps(base);

    base.forEach((_, idx) => {
      window.setTimeout(() => {
        setSteps((prev) =>
          prev.map((st, i) => ({
            ...st,
            status: i < idx ? 'done' : i === idx ? 'running' : 'pending',
          }))
        );
      }, idx * 450);
    });

    window.setTimeout(() => {
      setSteps((prev) => prev.map((st) => ({ ...st, status: 'done' })));
      setRunning(false);
      setHistory((h) => [
        { title: selectedWf.title, time: 'Just now', status: 'Verified' },
        ...h,
      ]);
      awardXp(25, 'Agent workflow executed');
    }, base.length * 450 + 250);
  };

  const handleRunClick = () => {
    if (selectedWf.requiresApproval) {
      setConfirmOpen(true);
    } else {
      executeWorkflow();
    }
  };

  const doneCount = steps.filter((s) => s.status === 'done').length;

  return (
    <div className="space-y-4 p-4">
      <Card padding="md" className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Bot className="w-4 h-4 text-[#8B2CF5]" />
            <h3 className="type-card-title text-[var(--text-primary)]">
              Personal AI Agent Task Planner
            </h3>
          </div>
          <Badge tone="violet">Module 10 · Multi-Step</Badge>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
          {PRESET_WORKFLOWS.map((wf) => (
            <button
              key={wf.id}
              type="button"
              onClick={() => {
                setSelectedWf(wf);
                setSteps(wf.steps.map((s) => ({ ...s, status: 'pending' })));
              }}
              className={`p-3 rounded-[12px] border text-left transition-colors ${
                selectedWf.id === wf.id
                  ? 'border-[#8B2CF5] bg-[#E8D5FF]/35 dark:bg-[#8B2CF5]/20'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-subtle)]/50'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-[var(--text-primary)]">{wf.title}</span>
                {wf.requiresApproval && <Badge tone="warning">Approval Required</Badge>}
              </div>
            </button>
          ))}
        </div>

        <ProgressBar value={Math.round((doneCount / steps.length) * 100)} showLabel size="sm" />

        <div className="space-y-2">
          {steps.map((st, idx) => (
            <div
              key={st.id}
              className="p-2.5 rounded-[10px] border border-[var(--border-subtle)] flex items-center justify-between gap-3 text-xs"
            >
              <div className="flex items-center gap-2.5">
                {st.status === 'done' ? (
                  <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0" />
                ) : st.status === 'running' ? (
                  <Clock className="w-4 h-4 text-[#8B2CF5] animate-spin shrink-0" />
                ) : (
                  <span className="w-4 h-4 rounded-full border border-[var(--border-strong)] inline-flex items-center justify-center text-[10px] text-[var(--text-muted)]">
                    {idx + 1}
                  </span>
                )}
                <div>
                  <span className="font-semibold text-[var(--text-primary)]">{st.agent}: </span>
                  <span className="text-[var(--text-secondary)]">{st.action}</span>
                </div>
              </div>
              <Badge tone={st.status === 'done' ? 'success' : st.status === 'running' ? 'lime' : 'neutral'}>
                {st.status}
              </Badge>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between pt-2 border-t border-[var(--border-subtle)]">
          <span className="text-[11px] text-[var(--text-muted)] inline-flex items-center gap-1">
            <ShieldAlert className="w-3.5 h-3.5 text-[#8B2CF5]" />
            Sensitive workflows require explicit confirmation.
          </span>
          <Button
            size="sm"
            variant="primary"
            loading={running}
            leftIcon={<Play className="w-3.5 h-3.5" />}
            onClick={handleRunClick}
          >
            Run Agent Workflow
          </Button>
        </div>
      </Card>

      <Card padding="md" className="space-y-2">
        <div className="type-label text-[var(--text-muted)]">Recent Agent Task History</div>
        {history.map((h, i) => (
          <div key={i} className="flex items-center justify-between text-xs py-1.5 border-b border-[var(--border-subtle)] last:border-0">
            <span className="text-[var(--text-primary)] font-medium">{h.title}</span>
            <div className="flex items-center gap-2">
              <Badge tone="success">{h.status}</Badge>
              <span className="font-mono text-[10px] text-[var(--text-muted)]">{h.time}</span>
            </div>
          </div>
        ))}
      </Card>

      <ConfirmationDialog
        open={confirmOpen}
        title="Approve Agent Workflow Execution?"
        description="This workflow reviews your verified portfolio items and drafts tailored resume alignment suggestions locally."
        confirmLabel="Approve & Execute"
        onConfirm={() => {
          setConfirmOpen(false);
          showToast('Agent workflow approved.', 'info');
          executeWorkflow();
        }}
        onCancel={() => setConfirmOpen(false)}
      />
    </div>
  );
};
