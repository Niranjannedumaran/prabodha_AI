import React, { useState } from 'react';
import { Calendar, MessageSquare, Trophy, Users } from 'lucide-react';
import { useWorkspace } from '../../context/WorkspaceContext';
import { ACADEMIC_STREAMS } from '../../data/streamsData';
import { Badge, Card } from '../../components/ui/DisplayPrimitives';
import { Button } from '../../components/ui/Button';

export const CommunityPreviewPanel: React.FC = () => {
  const { academicStream, showToast } = useWorkspace();
  const streamMeta = ACADEMIC_STREAMS.find((s) => s.id === academicStream) ?? ACADEMIC_STREAMS[0];
  const [joinedIds, setJoinedIds] = useState<string[]>(['cg-1']);

  const groups = [
    {
      id: 'cg-1',
      name: `${streamMeta.shortName} Daily 15m Accountability Circle`,
      members: 142,
      focus: streamMeta.subjects[0],
    },
    {
      id: 'cg-2',
      name: `${streamMeta.name} Peer Review & Mock Guild`,
      members: 89,
      focus: streamMeta.subjects[1] ?? streamMeta.subjects[0],
    },
  ];

  return (
    <div className="space-y-5">
      <Card variant="dark" padding="md" className="flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Badge tone="lime">Module 12 · Expansion Preview</Badge>
            <span className="font-mono text-[11px] text-[#C98AFF]">{streamMeta.name}</span>
          </div>
          <h3 className="font-display font-bold text-lg text-[#FAF8FF]">
            Learning Communities, Study Groups & Mentor Sessions
          </h3>
          <p className="text-xs text-[#C8BEDE]">
            Future expansion preview — connect with peers in your academic stream for group challenges and reviews.
          </p>
        </div>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {groups.map((g) => {
          const joined = joinedIds.includes(g.id);
          return (
            <Card key={g.id} padding="md" className="space-y-3">
              <div className="flex items-center justify-between">
                <Badge tone="violet">Study Group</Badge>
                <span className="font-mono text-xs text-[var(--text-muted)] inline-flex items-center gap-1">
                  <Users className="w-3.5 h-3.5" /> {g.members} members
                </span>
              </div>
              <h4 className="type-card-title text-[var(--text-primary)]">{g.name}</h4>
              <p className="text-xs text-[var(--text-muted)]">Focus: {g.focus}</p>
              <Button
                size="sm"
                variant={joined ? 'secondary' : 'primary'}
                onClick={() => {
                  setJoinedIds((prev) =>
                    prev.includes(g.id) ? prev.filter((x) => x !== g.id) : [...prev, g.id]
                  );
                  showToast(joined ? `Left ${g.name}.` : `Joined ${g.name} (preview)!`, 'info');
                }}
              >
                {joined ? 'Joined ✓' : 'Join Study Group'}
              </Button>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card padding="md" className="space-y-2">
          <Calendar className="w-4 h-4 text-[#8B2CF5]" />
          <div className="text-xs font-semibold">1-on-1 Mentor Sessions</div>
          <p className="text-[11px] text-[var(--text-muted)]">
            Book verified practitioner office hours (scheduled in Phase 2 rollout).
          </p>
        </Card>
        <Card padding="md" className="space-y-2">
          <MessageSquare className="w-4 h-4 text-[#8B2CF5]" />
          <div className="text-xs font-semibold">Peer Project Reviews</div>
          <p className="text-[11px] text-[var(--text-muted)]">
            Exchange structured rubric feedback on portfolio deliverables.
          </p>
        </Card>
        <Card padding="md" className="space-y-2">
          <Trophy className="w-4 h-4 text-[#8B2CF5]" />
          <div className="text-xs font-semibold">Group Learning Challenges</div>
          <p className="text-[11px] text-[var(--text-muted)]">
            Weekly cohort sprints synced with your Local & Global Scoreboard.
          </p>
        </Card>
      </div>
    </div>
  );
};
