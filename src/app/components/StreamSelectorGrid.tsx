import React from 'react';
import { Calculator, CheckCircle2, Code2, Cpu, Stethoscope } from 'lucide-react';
import { ACADEMIC_STREAMS, AcademicStream } from '../../data/streamsData';
import { useWorkspace } from '../../context/WorkspaceContext';
import { Badge } from '../../components/ui/DisplayPrimitives';

const STREAM_ICONS: Record<AcademicStream, React.ReactNode> = {
  cs: <Code2 className="w-5 h-5" />,
  ca: <Calculator className="w-5 h-5" />,
  engineering: <Cpu className="w-5 h-5" />,
  medical: <Stethoscope className="w-5 h-5" />,
};

export const StreamSelectorGrid: React.FC<{ compact?: boolean }> = ({ compact = false }) => {
  const { academicStream, setAcademicStream } = useWorkspace();

  return (
    <div className={`grid grid-cols-1 ${compact ? 'sm:grid-cols-2' : 'sm:grid-cols-2 xl:grid-cols-4'} gap-3`}>
      {ACADEMIC_STREAMS.map((stream) => {
        const selected = academicStream === stream.id;
        return (
          <button
            key={stream.id}
            type="button"
            aria-pressed={selected}
            onClick={() => setAcademicStream(stream.id)}
            className={`text-left p-4 rounded-[16px] border transition-all flex flex-col justify-between gap-3 ${
              selected
                ? 'border-[#8B2CF5] bg-[#E8D5FF]/35 dark:bg-[#8B2CF5]/20 ring-2 ring-[#8B2CF5]/35 shadow-sm'
                : 'border-[var(--border-subtle)] bg-[var(--bg-subtle)]/55 hover:border-[#8B2CF5]/45'
            }`}
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span
                  className="w-9 h-9 rounded-xl flex items-center justify-center text-white shrink-0"
                  style={{ backgroundColor: stream.accentHex }}
                >
                  {STREAM_ICONS[stream.id]}
                </span>
                {selected ? (
                  <Badge tone="lime">
                    <CheckCircle2 className="w-3 h-3 mr-1 inline" /> Selected
                  </Badge>
                ) : (
                  <Badge tone="neutral">{stream.shortName}</Badge>
                )}
              </div>
              <div>
                <div className="font-display font-bold text-sm text-[var(--text-primary)]">
                  {stream.name}
                </div>
                <div className="text-[11px] font-medium text-[#8B2CF5] dark:text-[#C98AFF]">
                  {stream.tagline}
                </div>
              </div>
              {!compact && (
                <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                  {stream.description}
                </p>
              )}
            </div>

            <div className="flex flex-wrap gap-1 pt-2 border-t border-[var(--border-subtle)]">
              {stream.subjects.slice(0, compact ? 2 : 3).map((sub) => (
                <span
                  key={sub}
                  className="px-2 py-0.5 rounded bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-[10px] font-medium text-[var(--text-muted)]"
                >
                  {sub}
                </span>
              ))}
            </div>
          </button>
        );
      })}
    </div>
  );
};

export const StreamContextBar: React.FC<{ onSwitchClick?: () => void }> = ({ onSwitchClick }) => {
  const { academicStream, setAcademicStream, navigateTo } = useWorkspace();
  const current = ACADEMIC_STREAMS.find((s) => s.id === academicStream) ?? ACADEMIC_STREAMS[0];

  return (
    <div className="rounded-[14px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-2.5 flex flex-wrap items-center justify-between gap-3">
      <div className="flex items-center gap-2.5 min-w-0">
        <span
          className="w-7 h-7 rounded-lg flex items-center justify-center text-white shrink-0"
          style={{ backgroundColor: current.accentHex }}
        >
          {STREAM_ICONS[current.id]}
        </span>
        <div className="min-w-0">
          <div className="text-xs font-semibold text-[var(--text-primary)] truncate">
            Stream: {current.name}
          </div>
          <div className="text-[11px] text-[var(--text-muted)] truncate">{current.tagline}</div>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-1.5">
        {ACADEMIC_STREAMS.map((s) => (
          <button
            key={s.id}
            type="button"
            aria-pressed={academicStream === s.id}
            onClick={() => setAcademicStream(s.id)}
            className={`px-2.5 py-1 rounded-full text-[11px] font-semibold transition-colors ${
              academicStream === s.id
                ? 'bg-[#8B2CF5] text-white'
                : 'bg-[var(--bg-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            {s.shortName}
          </button>
        ))}
        <button
          type="button"
          onClick={() => (onSwitchClick ? onSwitchClick() : navigateTo('profile'))}
          className="text-[11px] font-medium text-[#8B2CF5] hover:underline ml-1"
        >
          Profile
        </button>
      </div>
    </div>
  );
};
