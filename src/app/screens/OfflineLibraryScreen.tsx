import React, { useCallback, useEffect, useState } from 'react';
import { Crown, HardDrive, Lock, RefreshCw, Search, Trash2, WifiOff } from 'lucide-react';
import { useWorkspace } from '../../context/WorkspaceContext';
import { useSharedStore } from '../../store/useSharedStore';
import { LearningResourceRecord } from '../../store/AppDataStore';
import { resourceService } from '../../services/resourceService';
import { OfflineVaultEntry } from '../../services/storage/resourceBlobDb';
import { Badge, Card, ProgressBar } from '../../components/ui/DisplayPrimitives';
import { Button } from '../../components/ui/Button';
import { InAppResourceViewer } from '../components/InAppResourceViewer';

export const OfflineLibraryScreen: React.FC = () => {
  const { authSession, openCheckout, showToast } = useWorkspace();
  const store = useSharedStore();

  const student =
    store.students.find(
      (s) => s.email.toLowerCase() === (authSession?.email || 'alex.rivera@example.com').toLowerCase()
    ) ?? store.students[0];
  const entitlements = resourceService.getStudentEntitlements(store, student.planSlug);

  const [entries, setEntries] = useState<OfflineVaultEntry[]>([]);
  const [query, setQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [activeViewerRes, setActiveViewerRes] = useState<LearningResourceRecord | null>(null);
  const [isOnline, setIsOnline] = useState(
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );

  const loadLibrary = useCallback(async () => {
    const list = await resourceService.syncOfflineEntitlements(student.id, student.planSlug);
    setEntries(list);
  }, [student.id, student.planSlug]);

  useEffect(() => {
    loadLibrary();
    const onOnline = () => {
      setIsOnline(true);
      loadLibrary();
    };
    const onOffline = () => setIsOnline(false);
    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);
    return () => {
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
    };
  }, [loadLibrary]);

  if (!entitlements.canSaveOffline) {
    return (
      <Card padding="lg" className="max-w-xl mx-auto my-8 text-center space-y-4 border-[#8B2CF5]/35">
        <div className="w-12 h-12 rounded-2xl bg-[#8B2CF5]/15 text-[#8B2CF5] flex items-center justify-center mx-auto">
          <Lock className="w-6 h-6" />
        </div>
        <Badge tone="violet">Offline Library</Badge>
        <h2 className="font-display font-bold text-xl">Subscription Required for Offline Reading</h2>
        <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
          Free accounts can browse and read eligible resources while connected to the internet. Upgrade to Student Pro or Prabodha Pro to save PYQs, notes, and study materials inside My Offline Library.
        </p>
        <Button size="sm" variant="primary" leftIcon={<Crown className="w-4 h-4" />} onClick={() => openCheckout('student')}>
          Upgrade Plan
        </Button>
      </Card>
    );
  }

  const totalBytes = entries.reduce((s, e) => s + e.sizeBytes, 0);
  const filtered = entries.filter(
    (e) =>
      (typeFilter === 'all' || e.resourceType === typeFilter) &&
      (!query.trim() ||
        e.title.toLowerCase().includes(query.toLowerCase()) ||
        e.subject.toLowerCase().includes(query.toLowerCase()))
  );

  const openEntry = (entry: OfflineVaultEntry) => {
    if (entry.status === 'expired' || entry.status === 'revoked') {
      showToast(entry.statusReason || 'Offline access expired.', 'error');
      return;
    }
    const live = store.resources.find((r) => r.id === entry.resourceId);
    const fallback: LearningResourceRecord = live ?? {
      id: entry.resourceId,
      title: entry.title,
      description: 'Saved offline resource',
      resourceType: entry.resourceType as LearningResourceRecord['resourceType'],
      streamId: entry.streamId,
      exam: 'Saved Offline',
      subject: entry.subject,
      language: 'English',
      tags: [],
      author: 'Prabodha',
      textContent: entry.textContent,
      mimeType: entry.mimeType,
      accessType: 'subscription',
      allowedPlans: [entry.planSlug],
      allowOffline: true,
      allowExternalDownload: false,
      stage: 'Published',
      version: entry.version,
      versions: [],
      uploadedAt: entry.savedAt,
    };
    setActiveViewerRes(fallback);
  };

  return (
    <div className="space-y-6">
      <Card padding="md" className="flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Badge tone="violet">My Offline Library</Badge>
            {!isOnline && (
              <Badge tone="warning">
                <WifiOff className="w-3 h-3 mr-1 inline" /> Offline Mode
              </Badge>
            )}
          </div>
          <h2 className="font-display font-bold text-xl">Saved In-App Study Materials</h2>
          <p className="text-xs text-[var(--text-muted)]">
            Read saved PYQs, notes, and answer keys inside Prabodha without an internet connection.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="text-right text-xs">
            <div className="font-mono font-semibold">
              {entries.length} / {entitlements.maxOfflineResources} Saved
            </div>
            <div className="text-[11px] text-[var(--text-muted)] flex items-center justify-end gap-1">
              <HardDrive className="w-3 h-3" />
              {Math.max(1, Math.round(totalBytes / 1024))} KB in app storage
            </div>
          </div>
          <Button size="sm" variant="outline" leftIcon={<RefreshCw className="w-3.5 h-3.5" />} onClick={loadLibrary}>
            Sync Status
          </Button>
        </div>
      </Card>

      <ProgressBar
        value={Math.min(100, Math.round((entries.length / Math.max(1, entitlements.maxOfflineResources)) * 100))}
        size="sm"
      />

      <div className="flex flex-wrap items-center gap-2">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="w-4 h-4 text-[var(--text-muted)] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search saved offline resources..."
            className="w-full h-9 pl-9 pr-3 rounded-[9px] bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-xs"
          />
        </div>
        <select
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value)}
          className="h-9 px-3 rounded-[9px] bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-xs"
        >
          <option value="all">All Resource Types</option>
          <option value="pyq">Previous Year Papers</option>
          <option value="notes">Notes</option>
          <option value="study_material">Study Materials</option>
          <option value="answer_key">Answer Keys</option>
        </select>
      </div>

      {filtered.length === 0 ? (
        <Card padding="lg" className="text-center space-y-2">
          <div className="font-semibold text-sm">Your Offline Library is empty</div>
          <p className="text-xs text-[var(--text-muted)]">
            Open any eligible PYQ or study note in Learn and tap &ldquo;Save for Offline&rdquo; to read it here anytime.
          </p>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((entry) => (
            <Card key={entry.key} padding="md" className="space-y-3 flex flex-col justify-between">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <Badge tone="violet">{entry.resourceType.toUpperCase()}</Badge>
                  <Badge
                    tone={
                      entry.status === 'available'
                        ? 'lime'
                        : entry.status === 'update_available'
                        ? 'warning'
                        : 'error'
                    }
                  >
                    {entry.status === 'available'
                      ? 'Available Offline'
                      : entry.status === 'update_available'
                      ? 'Update Saved Resource'
                      : 'Offline Access Expired'}
                  </Badge>
                </div>
                <h3 className="font-semibold text-sm text-[var(--text-primary)]">{entry.title}</h3>
                <div className="text-[11px] text-[var(--text-muted)]">
                  {entry.streamId.toUpperCase()} · {entry.subject} · v{entry.version} · Saved {entry.savedAt}
                </div>
                {entry.statusReason && (
                  <div className="text-[11px] text-[var(--status-warning)]">{entry.statusReason}</div>
                )}
              </div>

              <div className="flex items-center justify-between gap-2 pt-2 border-t border-[var(--border-subtle)]">
                <Button size="sm" variant="primary" onClick={() => openEntry(entry)}>
                  Open in Reader
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  leftIcon={<Trash2 className="w-3.5 h-3.5" />}
                  onClick={async () => {
                    await resourceService.removeFromOffline(student.id, entry.resourceId);
                    await loadLibrary();
                    showToast('Removed from Offline Library.');
                  }}
                >
                  Remove
                </Button>
              </div>
            </Card>
          ))}
        </div>
      )}

      {activeViewerRes && (
        <InAppResourceViewer
          resource={activeViewerRes}
          openedFromOffline
          onClose={() => {
            setActiveViewerRes(null);
            loadLibrary();
          }}
        />
      )}
    </div>
  );
};
