import React, { useState } from 'react';
import {
  Activity,
  Bot,
  CreditCard,
  Database,
  FileText,
  Lock,
  MessageSquareWarning,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { useWorkspace } from '../../context/WorkspaceContext';
import { ACADEMIC_STREAMS } from '../../data/streamsData';
import { ASSESSMENTS, CAREER_ROLES } from '../../data/prabodhaData';
import { KNOWLEDGE_ARTICLES, JOB_OPPORTUNITIES } from '../../data/careerStudioData';
import { Badge, Card, ProgressBar, Tabs } from '../../components/ui/DisplayPrimitives';
import { Button } from '../../components/ui/Button';

type AdminTab = 'overview' | 'users' | 'ai-cost' | 'catalog' | 'security';

const MOCK_USERS = [
  { id: 'u-1', name: 'Alex Rivera', stream: 'CS', tier: 'Student (-30%)', active: '2m ago', xp: 1240 },
  { id: 'u-2', name: 'Ananya Sharma', stream: 'CA', tier: 'Pro', active: '14m ago', xp: 1620 },
  { id: 'u-3', name: 'Rohan Deshmukh', stream: 'Engineering', tier: 'Free', active: '1h ago', xp: 1430 },
  { id: 'u-4', name: 'Priya Menon', stream: 'Medical', tier: 'Pro', active: '3h ago', xp: 2340 },
];

const AUDIT_LOGS = [
  { id: 'log-1', actor: 'Alex Rivera', event: 'Academic Stream calibrated', scope: 'Profile / Stream', time: 'Just now' },
  { id: 'log-2', actor: 'System Policy', event: 'Client session TTL enforced (10 min)', scope: 'Auth Gate', time: '5m ago' },
  { id: 'log-3', actor: 'AI Mentor Router', event: 'Graph-grounded prompt routed (0 secrets exposed)', scope: 'Agent Telemetry', time: '18m ago' },
];

export const AdminScreen: React.FC = () => {
  const { planTier, subscription, showToast } = useWorkspace();
  const [tab, setTab] = useState<AdminTab>('overview');

  return (
    <div className="space-y-6">
      <Card variant="dark" padding="md" className="flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Badge tone="lime">Module 15 · Admin Console</Badge>
            <span className="font-mono text-[11px] text-[#C98AFF]">Frontend Governance Preview</span>
          </div>
          <h2 className="font-display font-bold text-lg text-[#FAF8FF]">
            Platform Administration, Telemetry & Catalog Governance
          </h2>
        </div>
        <Button
          size="sm"
          variant="secondary"
          onClick={() => showToast('Exported platform audit snapshot (mock).', 'info')}
        >
          Export Audit Snapshot
        </Button>
      </Card>

      <Tabs
        activeId={tab}
        onChange={(id) => setTab(id as AdminTab)}
        items={[
          { id: 'overview', label: 'Overview', icon: <Activity className="w-3.5 h-3.5" /> },
          { id: 'users', label: 'Users & Subscriptions', icon: <Users className="w-3.5 h-3.5" /> },
          { id: 'ai-cost', label: 'AI & Agent Cost', icon: <Bot className="w-3.5 h-3.5" /> },
          { id: 'catalog', label: 'Content & Career DB', icon: <Database className="w-3.5 h-3.5" /> },
          { id: 'security', label: 'Security & Audit Logs', icon: <Lock className="w-3.5 h-3.5" /> },
        ]}
      />

      {tab === 'overview' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card padding="md" className="space-y-1">
            <div className="type-label text-[var(--text-muted)]">Active Streams</div>
            <div className="font-display font-bold text-2xl">{ACADEMIC_STREAMS.length}</div>
            <div className="text-xs text-[var(--text-muted)]">CS · CA · Engineering · Medical</div>
          </Card>
          <Card padding="md" className="space-y-1">
            <div className="type-label text-[var(--text-muted)]">Career Roles Indexed</div>
            <div className="font-display font-bold text-2xl">{CAREER_ROLES.length}</div>
            <div className="text-xs text-[var(--text-muted)]">{JOB_OPPORTUNITIES.length} active job listings</div>
          </Card>
          <Card padding="md" className="space-y-1">
            <div className="type-label text-[var(--text-muted)]">Current Session Tier</div>
            <div className="font-display font-bold text-2xl capitalize">{planTier}</div>
            <div className="text-xs text-[var(--text-muted)]">
              {subscription ? `${subscription.method} active` : 'Free quota active'}
            </div>
          </Card>
          <Card padding="md" className="space-y-1">
            <div className="type-label text-[var(--text-muted)]">Agent Execution Health</div>
            <div className="font-display font-bold text-2xl text-[#10B981]">99.4%</div>
            <div className="text-xs text-[var(--text-muted)]">Simulated client telemetry</div>
          </Card>
        </div>
      )}

      {tab === 'users' && (
        <Card padding="md" className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="type-card-title text-[var(--text-primary)]">User Activity & Subscription Monitoring</h3>
            <Badge tone="violet">{MOCK_USERS.length} Sample Accounts</Badge>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-[var(--border-subtle)] text-[var(--text-muted)]">
                  <th className="py-2 pr-4">Learner</th>
                  <th className="py-2 pr-4">Stream</th>
                  <th className="py-2 pr-4">Plan</th>
                  <th className="py-2 pr-4">XP</th>
                  <th className="py-2">Last Active</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-subtle)]">
                {MOCK_USERS.map((u) => (
                  <tr key={u.id}>
                    <td className="py-2.5 pr-4 font-semibold text-[var(--text-primary)]">{u.name}</td>
                    <td className="py-2.5 pr-4">{u.stream}</td>
                    <td className="py-2.5 pr-4"><Badge tone="violet">{u.tier}</Badge></td>
                    <td className="py-2.5 pr-4 font-mono">{u.xp}</td>
                    <td className="py-2.5 text-[var(--text-muted)]">{u.active}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      {tab === 'ai-cost' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <Card padding="md" className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="type-card-title text-[var(--text-primary)]">AI Usage & Model Cost Analytics</span>
              <CreditCard className="w-4 h-4 text-[#8B2CF5]" />
            </div>
            <div className="space-y-2 text-xs">
              <div className="flex justify-between"><span>Graph-Grounded Mentor (Flash)</span><span className="font-mono">68%</span></div>
              <ProgressBar value={68} size="sm" />
              <div className="flex justify-between pt-1"><span>Diagnostic & Rubric Eval (Pro)</span><span className="font-mono">24%</span></div>
              <ProgressBar value={24} size="sm" tone="lime" />
              <div className="flex justify-between pt-1"><span>Document & Resume Synthesis</span><span className="font-mono">8%</span></div>
              <ProgressBar value={8} size="sm" />
            </div>
          </Card>
          <Card padding="md" className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="type-card-title text-[var(--text-primary)]">Feedback Queue</span>
              <MessageSquareWarning className="w-4 h-4 text-[#8B2CF5]" />
            </div>
            <p className="text-xs text-[var(--text-secondary)]">
              Monitor learner feedback, assessment flags, and agent approval logs before backend persistence.
            </p>
            <div className="p-3 rounded-[10px] bg-[var(--bg-subtle)] text-xs">
              0 unresolved critical flags · All streams operational.
            </div>
          </Card>
        </div>
      )}

      {tab === 'catalog' && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Card padding="md" className="space-y-2">
            <FileText className="w-4 h-4 text-[#8B2CF5]" />
            <div className="font-semibold text-sm">Knowledge Base</div>
            <div className="text-xs text-[var(--text-muted)]">{KNOWLEDGE_ARTICLES.length} curated articles indexed</div>
          </Card>
          <Card padding="md" className="space-y-2">
            <ShieldCheck className="w-4 h-4 text-[#10B981]" />
            <div className="font-semibold text-sm">Assessments</div>
            <div className="text-xs text-[var(--text-muted)]">{ASSESSMENTS.length + 4} baseline & stream diagnostics</div>
          </Card>
          <Card padding="md" className="space-y-2">
            <Database className="w-4 h-4 text-[#8B2CF5]" />
            <div className="font-semibold text-sm">Job Sources</div>
            <div className="text-xs text-[var(--text-muted)]">{JOB_OPPORTUNITIES.length} active opportunity feeds</div>
          </Card>
        </div>
      )}

      {tab === 'security' && (
        <Card padding="md" className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="type-card-title text-[var(--text-primary)]">Security & Audit Logs</h3>
            <Badge tone="success">No Secrets Exposed</Badge>
          </div>
          <div className="space-y-2">
            {AUDIT_LOGS.map((log) => (
              <div
                key={log.id}
                className="p-3 rounded-[10px] border border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-2 text-xs"
              >
                <div>
                  <span className="font-semibold text-[var(--text-primary)]">{log.event}</span>
                  <span className="text-[var(--text-muted)] ml-2">by {log.actor}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Badge tone="neutral">{log.scope}</Badge>
                  <span className="font-mono text-[11px] text-[var(--text-muted)]">{log.time}</span>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
};
