import React, { useEffect, useState } from 'react';
import { Calculator, CheckCircle2, Code2, Cpu, Stethoscope, AlertTriangle } from 'lucide-react';
import { ACADEMIC_STREAMS, AcademicStream } from '../../data/streamsData';
import { useWorkspace } from '../../context/WorkspaceContext';
import { Badge } from '../../components/ui/DisplayPrimitives';
import { Button } from '../../components/ui/Button';
import { useSharedStore } from '../../store/useSharedStore';

const STREAM_ICONS: Record<AcademicStream, React.ReactNode> = {
  cs: <Code2 className="w-5 h-5" />,
  ca: <Calculator className="w-5 h-5" />,
  engineering: <Cpu className="w-5 h-5" />,
  medical: <Stethoscope className="w-5 h-5" />,
};

export const StreamSelectorGrid: React.FC<{
  compact?: boolean;
  confirmOnSwitch?: boolean;
}> = ({ compact = false, confirmOnSwitch = true }) => {
  const { academicStream, setAcademicStream } = useWorkspace();
  const sharedStore = useSharedStore();
  const [pendingStream, setPendingStream] = useState<AcademicStream | null>(null);

  const mergedStreams = ACADEMIC_STREAMS.filter((s) => {
    const adminRec = sharedStore.streams.find((x) => x.id === s.id);
    return !adminRec || adminRec.status === 'Published';
  }).map((s) => {
    const adminRec = sharedStore.streams.find((x) => x.id === s.id);
    return adminRec ? { ...s, name: adminRec.name, tagline: adminRec.tagline } : s;
  });

  const currentObj = ACADEMIC_STREAMS.find((s) => s.id === academicStream) ?? ACADEMIC_STREAMS[0];
  const pendingObj = pendingStream
    ? ACADEMIC_STREAMS.find((s) => s.id === pendingStream) ?? null
    : null;

  const handleSelect = (id: AcademicStream) => {
    if (id === academicStream) return;
    if (confirmOnSwitch) {
      setPendingStream(id);
    } else {
      setAcademicStream(id);
    }
  };

  return (
    <>
      <div className={`grid grid-cols-1 ${compact ? 'sm:grid-cols-2' : 'sm:grid-cols-2 xl:grid-cols-4'} gap-3`}>
        {mergedStreams.map((stream) => {
          const selected = academicStream === stream.id;
          return (
            <button
              key={stream.id}
              type="button"
              aria-pressed={selected}
              onClick={() => handleSelect(stream.id)}
              className={`min-w-0 text-left p-4 rounded-[16px] border transition-all flex flex-col justify-between gap-3 ${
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

      {pendingObj && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setPendingStream(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="confirm-stream-title"
            className="w-full max-w-md rounded-[20px] bg-[var(--bg-elevated)] border border-[var(--border-strong)] p-6 space-y-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#8B2CF5]/15 text-[#8B2CF5] flex items-center justify-center shrink-0">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <div>
                <h4 id="confirm-stream-title" className="type-section-title text-[var(--text-primary)]">
                  Confirm Academic Stream Change?
                </h4>
                <p className="text-xs text-[var(--text-secondary)] mt-1 leading-relaxed">
                  You are switching from <strong>{currentObj.name}</strong> to{' '}
                  <strong>{pendingObj.name}</strong>. Your dashboard, skills, projects, roadmap,
                  assessments and content will refresh for the new stream, while XP, streaks, level
                  and achievements remain preserved.
                </p>
              </div>
            </div>
            <div className="flex items-center justify-end gap-2 pt-2 border-t border-[var(--border-subtle)]">
              <Button size="sm" variant="ghost" onClick={() => setPendingStream(null)}>
                Cancel
              </Button>
              <Button
                size="sm"
                variant="primary"
                onClick={() => {
                  setAcademicStream(pendingObj.id);
                  setPendingStream(null);
                }}
              >
                Confirm Switch
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export const StreamFocusStrip: React.FC = () => {
  const { academicStream } = useWorkspace();
  const [pickerOpen, setPickerOpen] = useState(false);
  const current = ACADEMIC_STREAMS.find((s) => s.id === academicStream) ?? ACADEMIC_STREAMS[0];

  useEffect(() => {
    setPickerOpen(false);
  }, [academicStream]);

  return (
    <div className="mb-3 sm:mb-4 rounded-[14px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2 sm:px-4 sm:py-2.5 shadow-card flex flex-wrap items-center justify-between gap-2 sm:gap-3">
      <div className="flex items-center gap-2 min-w-0">
        <span
          className="w-7 h-7 rounded-lg flex items-center justify-center text-white shrink-0"
          style={{ backgroundColor: current.accentHex }}
        >
          {STREAM_ICONS[current.id]}
        </span>
        <span className="font-display font-bold text-xs sm:text-sm text-[var(--text-primary)] whitespace-nowrap">
          {current.shortName} Stream
        </span>
        <Badge tone={current.badgeTone}>{current.tagline}</Badge>
      </div>

      <div className="flex flex-wrap items-center gap-1.5">
        {current.subjects.slice(0, 2).map((s) => (
          <span
            key={s}
            className="hidden sm:inline-block px-2 py-0.5 rounded-full bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-[10px] font-medium text-[var(--text-secondary)] whitespace-nowrap"
          >
            {s}
          </span>
        ))}
        <button
          type="button"
          onClick={() => setPickerOpen(true)}
          className="px-2.5 py-1 rounded-full bg-[#8B2CF5] hover:bg-[#9D4BFF] text-white text-[11px] font-semibold transition-colors whitespace-nowrap"
        >
          Change Stream
        </button>
      </div>

      {pickerOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setPickerOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="stream-picker-title"
            className="w-full max-w-2xl rounded-[20px] bg-[var(--bg-elevated)] border border-[var(--border-strong)] p-5 sm:p-6 shadow-2xl max-h-[85vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3 mb-4">
              <div>
                <h4 id="stream-picker-title" className="type-section-title text-[var(--text-primary)]">
                  Choose Academic Stream
                </h4>
                <p className="text-xs text-[var(--text-secondary)] mt-1">
                  Your dashboard, assessments and content will update to match.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPickerOpen(false)}
                className="px-2.5 py-1 rounded-full bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-[11px] font-medium text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)] transition-colors shrink-0"
              >
                Close
              </button>
            </div>
            <StreamSelectorGrid compact />
          </div>
        </div>
      )}
    </div>
  );
};

export const StreamContextBar: React.FC<{ onSwitchClick?: () => void }> = ({ onSwitchClick }) => {
  const { academicStream, navigateTo } = useWorkspace();
  const current = ACADEMIC_STREAMS.find((s) => s.id === academicStream) ?? ACADEMIC_STREAMS[0];

  return (
    <div className="rounded-[14px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2 sm:px-4 sm:py-2.5 flex flex-wrap items-center justify-between gap-2 sm:gap-3">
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

      <div className="flex items-center gap-2">
        <Badge tone="violet">{current.shortName}</Badge>
        <button
          type="button"
          onClick={() => (onSwitchClick ? onSwitchClick() : navigateTo('profile'))}
          className="px-2.5 py-1 rounded-full bg-[var(--bg-subtle)] hover:bg-[#8B2CF5]/15 border border-[var(--border-subtle)] text-[11px] font-medium text-[#8B2CF5] dark:text-[#C98AFF] transition-colors"
        >
          Change in Profile
        </button>
        <button
          type="button"
          onClick={() => navigateTo('settings')}
          className="px-2.5 py-1 rounded-full bg-[var(--bg-subtle)] hover:bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-[11px] font-medium text-[var(--text-secondary)] transition-colors"
        >
          Settings
        </button>
      </div>
    </div>
  );
};
