import {
  AppDataState,
  LearningResourceRecord,
  LearningResourceType,
  loadAppDataStore,
  PlanEntitlements,
  ResourceCollectionRecord,
  saveAppDataStore,
} from '../store/AppDataStore';
import { ActorContext } from './mockApi';
import { OfflineVaultEntry, resourceBlobDb } from './storage/resourceBlobDb';

const delay = (ms = 100) => new Promise((r) => setTimeout(r, ms));
const MAX_UPLOAD_BYTES = 15 * 1024 * 1024; // 15 MB browser-safe limit
const ALLOWED_EXTS = ['pdf', 'docx', 'pptx', 'png', 'jpg', 'jpeg', 'webp', 'txt', 'md'];

function withResourceAudit(
  state: AppDataState,
  actor: ActorContext,
  action: string,
  target: string,
  reason: string,
  severity: 'info' | 'warning' | 'critical' = 'info'
): AppDataState {
  return {
    ...state,
    auditLogs: [
      {
        id: `aud-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
        actorName: actor.name,
        actorRole: actor.role,
        action,
        resource: 'curriculum',
        target,
        reason,
        severity,
        timestamp: new Date().toLocaleTimeString(),
      },
      ...state.auditLogs,
    ],
  };
}

function validateFile(file?: File | null) {
  if (!file) return;
  if (file.size > MAX_UPLOAD_BYTES) {
    throw new Error('File exceeds 15 MB maximum upload size.');
  }
  const ext = file.name.split('.').pop()?.toLowerCase() || '';
  if (!ALLOWED_EXTS.includes(ext)) {
    throw new Error(`Unsupported file format ".${ext}". Allowed: ${ALLOWED_EXTS.join(', ')}`);
  }
}

export const resourceService = {
  getStudentEntitlements(state: AppDataState, planSlug: string): PlanEntitlements {
    const plan =
      state.plans.find((p) => p.slug === planSlug) ??
      state.plans.find((p) => p.slug === 'free') ??
      state.plans[0];
    return (
      plan?.quotas ?? {
        mentorTurnsPerDay: 10,
        assessmentsPerMonth: 2,
        canViewOnline: true,
        canSaveOffline: false,
        canAccessPremiumResources: false,
        maxOfflineResources: 0,
        offlineExpiryPolicy: 'none',
      }
    );
  },

  async createResource(
    actor: ActorContext,
    input: Omit<
      LearningResourceRecord,
      'id' | 'version' | 'versions' | 'uploadedAt' | 'allowExternalDownload' | 'hasBlob'
    >,
    file: File | null,
    reason: string
  ) {
    await delay();
    if (!input.title.trim()) throw new Error('Resource title is required.');
    validateFile(file);

    const id = `res-${Date.now()}`;
    const today = new Date().toISOString().slice(0, 10);
    if (file) {
      await resourceBlobDb.saveFileBlob(id, 1, file);
    }

    const state = loadAppDataStore();
    const record: LearningResourceRecord = {
      ...input,
      id,
      fileName: file?.name ?? input.fileName,
      mimeType: file?.type ?? input.mimeType,
      fileSizeBytes: file?.size ?? input.fileSizeBytes,
      hasBlob: Boolean(file),
      allowExternalDownload: false,
      version: 1,
      versions: [
        {
          version: 1,
          updatedAt: today,
          fileName: file?.name,
          fileSizeBytes: file?.size,
          note: 'Initial upload',
        },
      ],
      uploadedAt: today,
      publishedAt: input.stage === 'Published' ? today : undefined,
    };

    const next = withResourceAudit(
      { ...state, resources: [record, ...state.resources] },
      actor,
      `Created ${record.resourceType.toUpperCase()} resource "${record.title}" (${record.stage})`,
      record.title,
      reason
    );
    return saveAppDataStore(next);
  },

  async updateResource(
    actor: ActorContext,
    id: string,
    patch: Partial<LearningResourceRecord>,
    reason: string
  ) {
    await delay();
    const state = loadAppDataStore();
    const target = state.resources.find((r) => r.id === id);
    if (!target) throw new Error('Resource not found.');
    const resources = state.resources.map((r) =>
      r.id === id ? { ...r, ...patch, allowExternalDownload: false as const } : r
    );
    const next = withResourceAudit(
      { ...state, resources },
      actor,
      `Updated resource "${target.title}"`,
      target.title,
      reason,
      'warning'
    );
    return saveAppDataStore(next);
  },

  async replaceFile(
    actor: ActorContext,
    id: string,
    file: File,
    note: string,
    reason: string
  ) {
    await delay();
    validateFile(file);
    const state = loadAppDataStore();
    const target = state.resources.find((r) => r.id === id);
    if (!target) throw new Error('Resource not found.');
    const nextVersion = target.version + 1;
    const today = new Date().toISOString().slice(0, 10);

    await resourceBlobDb.saveFileBlob(id, nextVersion, file);

    const resources = state.resources.map((r) =>
      r.id === id
        ? {
            ...r,
            version: nextVersion,
            fileName: file.name,
            mimeType: file.type,
            fileSizeBytes: file.size,
            hasBlob: true,
            versions: [
              {
                version: nextVersion,
                updatedAt: today,
                fileName: file.name,
                fileSizeBytes: file.size,
                note: note || `Replaced file (v${nextVersion})`,
              },
              ...r.versions,
            ],
          }
        : r
    );
    const next = withResourceAudit(
      { ...state, resources },
      actor,
      `Uploaded new version v${nextVersion} for "${target.title}"`,
      target.title,
      reason,
      'warning'
    );
    return saveAppDataStore(next);
  },

  async publishResource(actor: ActorContext, id: string, reason: string) {
    const today = new Date().toISOString().slice(0, 10);
    return resourceService.updateResource(actor, id, { stage: 'Published', publishedAt: today }, reason);
  },

  async unpublishResource(actor: ActorContext, id: string, reason: string) {
    return resourceService.updateResource(actor, id, { stage: 'Draft' }, reason);
  },

  async archiveResource(actor: ActorContext, id: string, reason: string) {
    return resourceService.updateResource(actor, id, { stage: 'Archived' }, reason);
  },

  async restoreResource(actor: ActorContext, id: string, reason: string) {
    return resourceService.updateResource(actor, id, { stage: 'Draft' }, reason);
  },

  async deleteDraft(actor: ActorContext, id: string, reason: string) {
    await delay();
    const state = loadAppDataStore();
    const target = state.resources.find((r) => r.id === id);
    if (!target) throw new Error('Resource not found.');
    if (target.stage !== 'Draft') {
      throw new Error('Only Draft resources can be permanently deleted. Archive published resources instead.');
    }
    const resources = state.resources.filter((r) => r.id !== id);
    const next = withResourceAudit(
      { ...state, resources },
      actor,
      `Deleted draft resource "${target.title}"`,
      target.title,
      reason,
      'critical'
    );
    return saveAppDataStore(next);
  },

  async createCollection(
    actor: ActorContext,
    input: Omit<ResourceCollectionRecord, 'id' | 'createdAt'>,
    reason: string
  ) {
    await delay();
    const state = loadAppDataStore();
    const col: ResourceCollectionRecord = {
      ...input,
      id: `col-${Date.now()}`,
      createdAt: new Date().toISOString().slice(0, 10),
    };
    const next = withResourceAudit(
      { ...state, resourceCollections: [col, ...state.resourceCollections] },
      actor,
      `Created resource collection "${col.title}"`,
      col.title,
      reason
    );
    return saveAppDataStore(next);
  },

  getResources(state: AppDataState, typeFilter?: LearningResourceType | 'all') {
    if (!typeFilter || typeFilter === 'all') return state.resources;
    return state.resources.filter((r) => r.resourceType === typeFilter);
  },

  getStudentResources(state: AppDataState, streamId: string) {
    return state.resources.filter((r) => r.stage === 'Published' && r.streamId === streamId);
  },

  getRelatedResources(state: AppDataState, resource: LearningResourceRecord) {
    return state.resources.filter(
      (r) =>
        r.stage === 'Published' &&
        r.id !== resource.id &&
        (r.linkedPaperId === resource.id ||
          resource.linkedPaperId === r.id ||
          (r.streamId === resource.streamId && r.subject === resource.subject))
    );
  },

  searchResources(resources: LearningResourceRecord[], query: string) {
    const q = query.trim().toLowerCase();
    if (!q) return resources;
    return resources.filter(
      (r) =>
        r.title.toLowerCase().includes(q) ||
        r.description.toLowerCase().includes(q) ||
        r.subject.toLowerCase().includes(q) ||
        r.exam.toLowerCase().includes(q) ||
        r.tags.some((t) => t.toLowerCase().includes(q))
    );
  },

  toggleBookmark(resourceId: string) {
    const state = loadAppDataStore();
    const exists = state.bookmarkedResourceIds.includes(resourceId);
    const bookmarkedResourceIds = exists
      ? state.bookmarkedResourceIds.filter((id) => id !== resourceId)
      : [resourceId, ...state.bookmarkedResourceIds];
    const systemActor: ActorContext = { name: 'System', role: 'analyst' };
    const next = {
      ...state,
      bookmarkedResourceIds,
      auditLogs: [
        {
          id: `aud-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
          actorName: systemActor.name,
          actorRole: systemActor.role,
          action: exists ? 'Removed bookmark' : 'Added bookmark',
          resource: 'curriculum' as import('../admin/types/admin').AdminResource,
          target: resourceId,
          reason: 'User toggled bookmark',
          severity: 'info' as const,
          timestamp: new Date().toLocaleTimeString(),
        },
        ...state.auditLogs,
      ],
    };
    return saveAppDataStore(next);
  },

  async getPreviewUrl(resource: LearningResourceRecord, userId?: string): Promise<string | null> {
    if (userId) {
      const offlineBlob = await resourceBlobDb.getOfflineBlob(userId, resource.id);
      if (offlineBlob) return URL.createObjectURL(offlineBlob);
    }
    if (resource.hasBlob) {
      const blob = await resourceBlobDb.getFileBlob(resource.id, resource.version);
      if (blob) return URL.createObjectURL(blob);
    }
    return null;
  },

  async saveForOffline(
    userId: string,
    planSlug: string,
    resource: LearningResourceRecord
  ): Promise<OfflineVaultEntry> {
    if (typeof navigator !== 'undefined' && !navigator.onLine) {
      throw new Error('Connect to the internet to save resources for offline reading.');
    }
    const state = loadAppDataStore();
    const entitlements = resourceService.getStudentEntitlements(state, planSlug);

    if (!entitlements.canSaveOffline) {
      throw new Error('Subscription Required: Upgrade to Student Pro or Prabodha Pro to save resources for offline reading.');
    }
    if (resource.accessType === 'subscription' && !entitlements.canAccessPremiumResources) {
      throw new Error('Subscription Required: Your current plan does not include premium offline resources.');
    }
    if (!resource.allowOffline) {
      throw new Error('Offline saving is disabled for this resource by the administrator.');
    }

    const existing = await resourceBlobDb.listOfflineEntries(userId);
    const alreadySaved = existing.some((e) => e.resourceId === resource.id);
    if (!alreadySaved && existing.length >= entitlements.maxOfflineResources) {
      throw new Error(`Offline Library limit reached (${entitlements.maxOfflineResources} resources). Remove a saved item first.`);
    }

    let blob: Blob | null = null;
    if (resource.hasBlob) {
      blob = await resourceBlobDb.getFileBlob(resource.id, resource.version);
    }
    const sizeBytes =
      blob?.size ??
      resource.fileSizeBytes ??
      (resource.textContent ? new Blob([resource.textContent]).size : 2048);

    const now = new Date().toISOString();
    const expiresAt =
      entitlements.offlineExpiryPolicy === '30-days'
        ? new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10)
        : undefined;

    const entry: OfflineVaultEntry = {
      key: `${userId}:${resource.id}`,
      userId,
      resourceId: resource.id,
      title: resource.title,
      resourceType: resource.resourceType,
      streamId: resource.streamId,
      subject: resource.subject,
      version: resource.version,
      planSlug,
      savedAt: now.slice(0, 10),
      lastValidatedAt: now.slice(0, 10),
      expiresAt,
      sizeBytes,
      mimeType: resource.mimeType || 'text/html',
      textContent: resource.textContent,
      status: 'available',
    };

    await resourceBlobDb.saveOfflineEntry(entry, blob);
    return entry;
  },

  async removeFromOffline(userId: string, resourceId: string): Promise<void> {
    await resourceBlobDb.removeOfflineEntry(userId, resourceId);
  },

  async syncOfflineEntitlements(userId: string, planSlug: string): Promise<OfflineVaultEntry[]> {
    const entries = await resourceBlobDb.listOfflineEntries(userId);
    if (typeof navigator !== 'undefined' && !navigator.onLine) {
      return entries;
    }

    const state = loadAppDataStore();
    const entitlements = resourceService.getStudentEntitlements(state, planSlug);
    const today = new Date().toISOString().slice(0, 10);
    const updated: OfflineVaultEntry[] = [];

    for (const entry of entries) {
      const live = state.resources.find((r) => r.id === entry.resourceId);
      let nextStatus: OfflineVaultEntry['status'] = 'available';
      let statusReason: string | undefined;

      if (!entitlements.canSaveOffline) {
        nextStatus = 'expired';
        statusReason = 'Offline Access Expired: Active subscription required.';
      } else if (!live || live.stage !== 'Published' || !live.allowOffline) {
        nextStatus = 'revoked';
        statusReason = 'Offline access was unpublished or disabled by administrator.';
      } else if (entry.expiresAt && today > entry.expiresAt) {
        nextStatus = 'expired';
        statusReason = 'Offline Access Expired: Please re-save while online.';
      } else if (live.version > entry.version) {
        nextStatus = 'update_available';
        statusReason = `Version v${live.version} is available. Update Saved Resource while online.`;
      }

      const nextEntry: OfflineVaultEntry = {
        ...entry,
        lastValidatedAt: today,
        status: nextStatus,
        statusReason,
      };
      await resourceBlobDb.saveOfflineEntry(nextEntry, null);
      updated.push(nextEntry);
    }

    return updated;
  },
};
