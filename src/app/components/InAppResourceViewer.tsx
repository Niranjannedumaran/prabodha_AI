import React, { useEffect, useState } from 'react';
import {
  Bookmark,
  CheckCircle2,
  Crown,
  HardDriveDownload,
  Lock,
  Maximize2,
  Minimize2,
  Trash2,
  WifiOff,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { LearningResourceRecord } from '../../store/AppDataStore';
import { useSharedStore } from '../../store/useSharedStore';
import { resourceService } from '../../services/resourceService';
import { useWorkspace } from '../../context/WorkspaceContext';
import { Badge } from '../../components/ui/DisplayPrimitives';
import { Button } from '../../components/ui/Button';

export const InAppResourceViewer: React.FC<{
  resource: LearningResourceRecord;
  isAdminPreview?: boolean;
  openedFromOffline?: boolean;
  onClose: () => void;
  onSelectResource?: (next: LearningResourceRecord) => void;
}> = ({
  resource,
  isAdminPreview = false,
  openedFromOffline = false,
  onClose,
  onSelectResource,
}) => {
  const store = useSharedStore();
  // Safe optional workspace access (when rendered inside Admin preview, WorkspaceProvider is still mounted above AppRouter)
  const workspace = useWorkspace();
  const student =
    store.students.find(
      (s) => s.email.toLowerCase() === (workspace.authSession?.email || 'alex.rivera@example.com').toLowerCase()
    ) ?? store.students[0];
  const entitlements = resourceService.getStudentEntitlements(store, student.planSlug);

  const [isOnline, setIsOnline] = useState<boolean>(
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [zoom, setZoom] = useState(100);
  const [fullscreen, setFullscreen] = useState(false);
  const [isSavedOffline, setIsSavedOffline] = useState(false);
  const [offlineMsg, setOfflineMsg] = useState<string | null>(null);
  const [savingOffline, setSavingOffline] = useState(false);

  const isBookmarked = store.bookmarkedResourceIds.includes(resource.id);
  const related = resourceService.getRelatedResources(store, resource);
  const hasPremiumAccess =
    isAdminPreview ||
    resource.accessType === 'free' ||
    entitlements.canAccessPremiumResources;

  useEffect(() => {
    const onOnline = () => setIsOnline(true);
    const onOffline = () => setIsOnline(false);
    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);
    return () => {
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
    };
  }, []);

  useEffect(() => {
    let activeUrl: string | null = null;
    let cancelled = false;

    const load = async () => {
      try {
        const synced = await resourceService.syncOfflineEntitlements(student.id, student.planSlug);
        if (!cancelled) {
          setIsSavedOffline(synced.some((e) => e.resourceId === resource.id && e.status === 'available'));
        }
        const url = await resourceService.getPreviewUrl(resource, student.id);
        if (!cancelled && url) {
          activeUrl = url;
          setPreviewUrl(url);
        } else if (!cancelled) {
          setPreviewUrl(null);
        }
      } catch {
        // Ignore storage read errors
      }
    };
    load();

    return () => {
      cancelled = true;
      if (activeUrl) URL.revokeObjectURL(activeUrl);
    };
  }, [resource, student.id, student.planSlug]);

  const handleSaveOffline = async () => {
    setOfflineMsg(null);
    setSavingOffline(true);
    try {
      await resourceService.saveForOffline(student.id, student.planSlug, resource);
      setIsSavedOffline(true);
      setOfflineMsg('Available Offline in My Offline Library.');
    } catch (err) {
      setOfflineMsg(err instanceof Error ? err.message : 'Unable to save for offline reading.');
    } finally {
      setSavingOffline(false);
    }
  };

  const handleRemoveOffline = async () => {
    await resourceService.removeFromOffline(student.id, resource.id);
    setIsSavedOffline(false);
    setOfflineMsg('Removed from Offline Library.');
  };

  const blockedByOffline = !isAdminPreview && !isOnline && !isSavedOffline && !openedFromOffline;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-2 sm:p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={resource.title}
        onClick={(e) => e.stopPropagation()}
        onContextMenu={(e) => e.preventDefault()}
        className={`bg-[var(--bg-elevated)] border border-[var(--border-strong)] rounded-[20px] shadow-2xl flex flex-col overflow-hidden transition-all ${
          fullscreen ? 'w-full h-full' : 'w-full max-w-5xl max-h-[92vh]'
        }`}
      >
        {/* Reader Top Toolbar (Zero external download actions!) */}
        <header className="px-4 sm:px-6 py-3.5 border-b border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-3 bg-[var(--bg-subtle)]/50">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-1.5">
              <Badge tone="violet">{resource.resourceType.toUpperCase()}</Badge>
              <Badge tone="neutral">{resource.exam}</Badge>
              {resource.year && <Badge tone="neutral">{resource.year}</Badge>}
              {isSavedOffline && <Badge tone="lime">Available Offline</Badge>}
            </div>
            <h2 className="font-display font-bold text-base sm:text-lg text-[var(--text-primary)] truncate mt-1">
              {resource.title}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <Button size="sm" variant="ghost" onClick={() => setZoom((z) => Math.max(75, z - 15))} aria-label="Zoom out">
              <ZoomOut className="w-4 h-4" />
            </Button>
            <span className="font-mono text-xs px-1.5">{zoom}%</span>
            <Button size="sm" variant="ghost" onClick={() => setZoom((z) => Math.min(150, z + 15))} aria-label="Zoom in">
              <ZoomIn className="w-4 h-4" />
            </Button>
            <Button size="sm" variant="ghost" onClick={() => setZoom(100)}>
              Fit
            </Button>
            <Button size="sm" variant="ghost" onClick={() => setFullscreen((f) => !f)} aria-label="Toggle fullscreen">
              {fullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </Button>

            {!isAdminPreview && (
              <>
                <Button
                  size="sm"
                  variant={isBookmarked ? 'secondary' : 'outline'}
                  leftIcon={<Bookmark className="w-3.5 h-3.5" />}
                  onClick={() => resourceService.toggleBookmark(resource.id)}
                >
                  {isBookmarked ? 'Saved' : 'Bookmark'}
                </Button>

                {isSavedOffline ? (
                  <Button
                    size="sm"
                    variant="outline"
                    leftIcon={<Trash2 className="w-3.5 h-3.5" />}
                    onClick={handleRemoveOffline}
                  >
                    Remove Offline
                  </Button>
                ) : (
                  <Button
                    size="sm"
                    variant="primary"
                    disabled={savingOffline}
                    leftIcon={<HardDriveDownload className="w-3.5 h-3.5" />}
                    onClick={handleSaveOffline}
                  >
                    {savingOffline ? 'Saving...' : 'Save for Offline'}
                  </Button>
                )}
              </>
            )}

            <button
              type="button"
              onClick={onClose}
              aria-label="Close reader"
              className="w-8 h-8 rounded-lg bg-[var(--bg-subtle)] flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </header>

        {offlineMsg && (
          <div className="px-6 py-2 bg-[#8B2CF5]/12 border-b border-[#8B2CF5]/25 text-xs font-medium text-[#8B2CF5] dark:text-[#C98AFF] flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5" />
              {offlineMsg}
            </span>
            {!entitlements.canSaveOffline && (
              <Button size="sm" variant="primary" onClick={() => workspace.openCheckout('student')}>
                Upgrade Plan
              </Button>
            )}
          </div>
        )}

        {/* Main Reader Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5">
          {blockedByOffline ? (
            <div className="max-w-md mx-auto my-12 p-6 rounded-[18px] border border-[var(--border-strong)] bg-[var(--bg-subtle)] text-center space-y-3">
              <WifiOff className="w-8 h-8 mx-auto text-[var(--status-warning)]" />
              <h3 className="font-display font-bold text-lg">You&apos;re offline</h3>
              <p className="text-xs text-[var(--text-muted)]">
                Connect to the internet to access your learning resources. Paid subscribers can open previously saved items from My Offline Library.
              </p>
            </div>
          ) : !hasPremiumAccess ? (
            <div className="max-w-md mx-auto my-12 p-6 rounded-[18px] border border-[#8B2CF5]/40 bg-[#8B2CF5]/10 text-center space-y-3">
              <Lock className="w-8 h-8 mx-auto text-[#8B2CF5]" />
              <h3 className="font-display font-bold text-lg">Subscription Required</h3>
              <p className="text-xs text-[var(--text-secondary)]">
                This resource requires an eligible Student Pro or Prabodha Pro subscription.
              </p>
              <Button
                size="sm"
                variant="primary"
                leftIcon={<Crown className="w-3.5 h-3.5" />}
                onClick={() => {
                  onClose();
                  workspace.openCheckout('student');
                }}
              >
                Unlock Access
              </Button>
            </div>
          ) : (
            <div
              className="mx-auto transition-transform origin-top"
              style={{ width: `${zoom}%`, maxWidth: '100%' }}
            >
              {previewUrl && resource.mimeType?.includes('pdf') ? (
                <iframe
                  src={`${previewUrl}#toolbar=0&navpanes=0`}
                  title={resource.title}
                  className="w-full h-[65vh] rounded-[12px] border border-[var(--border-subtle)] bg-white"
                />
              ) : previewUrl && resource.mimeType?.startsWith('image/') ? (
                <img
                  src={previewUrl}
                  alt={resource.title}
                  className="max-w-full mx-auto rounded-[12px] border border-[var(--border-subtle)] select-none"
                />
              ) : null}

              {resource.textContent && (
                <div
                  className="mt-4 p-5 sm:p-6 rounded-[14px] bg-[var(--bg-subtle)]/55 border border-[var(--border-subtle)] prose prose-sm dark:prose-invert max-w-none text-sm leading-relaxed"
                  dangerouslySetInnerHTML={{ __html: resource.textContent }}
                />
              )}

              {!previewUrl && !resource.textContent && (
                <div className="p-6 rounded-[14px] bg-[var(--bg-subtle)] text-xs text-[var(--text-muted)]">
                  {resource.description}
                  {resource.externalUrl && (
                    <div className="mt-2 font-mono text-[#8B2CF5]">{resource.externalUrl}</div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* Related Resources (Answer Keys / Solutions) */}
          {related.length > 0 && onSelectResource && (
            <div className="pt-4 border-t border-[var(--border-subtle)] space-y-2">
              <div className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--text-muted)]">
                Related Resources &amp; Answer Keys
              </div>
              <div className="flex flex-wrap gap-2">
                {related.map((rel) => (
                  <button
                    key={rel.id}
                    type="button"
                    onClick={() => onSelectResource(rel)}
                    className="px-3 py-1.5 rounded-[10px] bg-[var(--bg-subtle)] hover:border-[#8B2CF5] border border-[var(--border-subtle)] text-xs font-medium text-left"
                  >
                    <span className="text-[#8B2CF5] font-semibold mr-1.5">[{rel.resourceType.toUpperCase()}]</span>
                    {rel.title}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
