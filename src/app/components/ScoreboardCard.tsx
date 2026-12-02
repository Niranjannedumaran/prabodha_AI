import React, { useMemo, useState } from 'react';
import { Building2, Crown, Flame, Globe, Medal, ShieldCheck, Sparkles, Trophy, ArrowUpRight } from 'lucide-react';
import { useWorkspace } from '../../context/WorkspaceContext';
import { CAREER_ROLES } from '../../data/prabodhaData';
import {
  GLOBAL_SCOREBOARD_LEADERS,
  LOCAL_SCOREBOARD_PEERS,
  ScoreboardEntry,
} from '../../data/careerStudioData';
import { Avatar, Badge, Card } from '../../components/ui/DisplayPrimitives';
import { Button } from '../../components/ui/Button';

interface RankedRow extends ScoreboardEntry {
  isSelf: boolean;
  rank: number;
  level: number;
}

export const ScoreboardCard: React.FC = () => {
  const { profile, xp, xpPerLevel, streakDays, skills, navigateTo } = useWorkspace();
  const [scope, setScope] = useState<'local' | 'global'>('local');

  const targetRole = CAREER_ROLES.find((r) => r.id === profile.targetCareerId) ?? CAREER_ROLES[0];
  const verifiedSkillsCount = skills.filter(
    (s) => s.state === 'Independently verified' || s.state === 'Evidence supported'
  ).length;

  const { rows, selfRow, aboveRow } = useMemo(() => {
    const basePeers = scope === 'local' ? LOCAL_SCOREBOARD_PEERS : GLOBAL_SCOREBOARD_LEADERS;
    const selfEntry: ScoreboardEntry & { isSelf?: boolean } = {
      id: 'self-user',
      name: profile.name,
      roleTrack: targetRole.title,
      cohortOrRegion: scope === 'local' ? 'Engineering Org · Q4' : 'Your Live Rank',
      xp,
      streakDays,
      verifiedSkills: verifiedSkillsCount,
      isSelf: true,
    };

    const sorted: RankedRow[] = [...basePeers.map((p) => ({ ...p, isSelf: false })), { ...selfEntry, isSelf: true }]
      .sort((a, b) => b.xp - a.xp || b.streakDays - a.streakDays)
      .map((entry, idx) => ({
        ...entry,
        rank: idx + 1,
        level: Math.floor(entry.xp / xpPerLevel) + 1,
      }));

    const selfIdx = sorted.findIndex((r) => r.isSelf);
    return {
      rows: sorted,
      selfRow: sorted[selfIdx],
      aboveRow: selfIdx > 0 ? sorted[selfIdx - 1] : null,
    };
  }, [scope, profile.name, targetRole.title, xp, streakDays, verifiedSkillsCount, xpPerLevel]);

  const xpToNextRank = aboveRow ? Math.max(1, aboveRow.xp - selfRow.xp + 1) : 0;

  return (
    <Card padding="lg" className="rounded-[20px] border-[var(--border-subtle)] bg-[var(--bg-elevated)] space-y-5">
      {/* Header + Local / Global Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[var(--border-subtle)]">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#8B2CF5]/15 text-[#8B2CF5] dark:text-[#E8D5FF] text-[11px] font-semibold">
              {scope === 'local' ? <Building2 className="w-3.5 h-3.5" /> : <Globe className="w-3.5 h-3.5" />}
              {scope === 'local' ? 'Local Cohort Board' : 'Global Learners Board'}
            </span>
            <Badge tone="lime">Your Rank #{selfRow.rank}</Badge>
          </div>
          <h3 className="type-card-title text-[var(--text-primary)]">
            {scope === 'local' ? 'Engineering Org · Q4 Leaderboard' : 'Global Prabodha Leaderboard'}
          </h3>
          <p className="text-xs text-[var(--text-muted)]">
            {aboveRow ? (
              <>
                Earn <strong className="text-[#8B2CF5] dark:text-[#D7FF00]">+{xpToNextRank} XP</strong> to pass{' '}
                <strong className="text-[var(--text-primary)]">{aboveRow.name}</strong> for #{aboveRow.rank}.
              </>
            ) : (
              'You hold #1! Keep logging focus & challenges to defend the top spot.'
            )}
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Scoreboard scope"
          className="inline-flex items-center p-1 rounded-full bg-[var(--bg-subtle)] border border-[var(--border-subtle)] self-start sm:self-auto"
        >
          <button
            type="button"
            role="tab"
            aria-selected={scope === 'local'}
            onClick={() => setScope('local')}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold inline-flex items-center gap-1.5 transition-colors ${
              scope === 'local'
                ? 'bg-[#8B2CF5] text-white shadow-sm'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            <Building2 className="w-3.5 h-3.5" />
            <span>Local</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={scope === 'global'}
            onClick={() => setScope('global')}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold inline-flex items-center gap-1.5 transition-colors ${
              scope === 'global'
                ? 'bg-[#8B2CF5] text-white shadow-sm'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            <Globe className="w-3.5 h-3.5" />
            <span>Global</span>
          </button>
        </div>
      </div>

      {/* Ranked Leaderboard Rows */}
      <div className="space-y-2">
        {rows.map((row) => {
          const topBadge =
            row.rank === 1 ? (
              <span className="w-7 h-7 rounded-full bg-[#D7FF00] text-[#090511] flex items-center justify-center font-mono text-xs font-bold shrink-0">
                <Crown className="w-3.5 h-3.5" />
              </span>
            ) : row.rank === 2 ? (
              <span className="w-7 h-7 rounded-full bg-[#E8D5FF] text-[#5B19C9] flex items-center justify-center font-mono text-xs font-bold shrink-0">
                2
              </span>
            ) : row.rank === 3 ? (
              <span className="w-7 h-7 rounded-full bg-[#F59E0B]/20 text-[#D97706] dark:text-[#FBBF24] flex items-center justify-center font-mono text-xs font-bold shrink-0">
                3
              </span>
            ) : (
              <span className="w-7 h-7 rounded-full bg-[var(--bg-subtle)] text-[var(--text-muted)] flex items-center justify-center font-mono text-xs font-semibold shrink-0">
                {row.rank}
              </span>
            );

          return (
            <div
              key={row.id}
              className={`p-3 rounded-[14px] border flex flex-wrap sm:flex-nowrap items-center justify-between gap-3 transition-colors ${
                row.isSelf
                  ? 'bg-[#8B2CF5]/[0.08] border-[#8B2CF5]/45 ring-1 ring-[#8B2CF5]/25'
                  : 'bg-[var(--bg-subtle)]/50 border-[var(--border-subtle)]'
              }`}
            >
              <div className="flex items-center gap-3 min-w-0 flex-1">
                {topBadge}
                <Avatar name={row.name} size="sm" />
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs sm:text-sm font-semibold text-[var(--text-primary)] truncate">
                      {row.name}
                    </span>
                    {row.isSelf && <Badge tone="lime">You</Badge>}
                    {row.rank === 1 && !row.isSelf && (
                      <Medal className="w-3.5 h-3.5 text-[#8B2CF5] shrink-0" />
                    )}
                  </div>
                  <div className="text-[11px] text-[var(--text-muted)] truncate">
                    {row.roleTrack} · {row.cohortOrRegion}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3 sm:gap-4 text-xs tabular-nums shrink-0 ml-auto">
                <span
                  title="Verified skills"
                  className="hidden md:inline-flex items-center gap-1 text-[11px] text-[var(--text-muted)]"
                >
                  <ShieldCheck className="w-3.5 h-3.5 text-[#10B981]" />
                  {row.verifiedSkills}
                </span>
                <span className="inline-flex items-center gap-1 text-[11px] font-mono text-[var(--text-secondary)]">
                  <Flame className="w-3.5 h-3.5 text-[#8B2CF5]" />
                  {row.streakDays}d
                </span>
                <span className="px-2 py-0.5 rounded-md bg-[var(--bg-elevated)] border border-[var(--border-subtle)] font-mono text-[11px] text-[var(--text-secondary)]">
                  Lv {row.level}
                </span>
                <span
                  className={`font-mono text-xs font-bold min-w-[68px] text-right ${
                    row.isSelf ? 'text-[#8B2CF5] dark:text-[#D7FF00]' : 'text-[var(--text-primary)]'
                  }`}
                >
                  {row.xp.toLocaleString()} XP
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Footer Quick Climb Actions */}
      <div className="pt-3 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs text-[var(--text-muted)]">
          <Trophy className="w-4 h-4 text-[#8B2CF5]" />
          <span>Your XP updates live across Local & Global boards as you complete quests.</span>
        </div>
        <div className="flex items-center gap-2">
          <Button
            size="sm"
            variant="secondary"
            leftIcon={<Sparkles className="w-3.5 h-3.5" />}
            onClick={() => navigateTo('learn')}
          >
            Earn in Learn
          </Button>
          <Button
            size="sm"
            variant="primary"
            rightIcon={<ArrowUpRight className="w-3.5 h-3.5" />}
            onClick={() => navigateTo('practice')}
          >
            Climb in Practice
          </Button>
        </div>
      </div>
    </Card>
  );
};
