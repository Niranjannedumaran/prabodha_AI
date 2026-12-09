const DB_NAME = 'prabodha_inapp_resources_v1';
const DB_VERSION = 1;
const BLOB_STORE = 'resource_blobs';
const OFFLINE_STORE = 'offline_vault';

export interface OfflineVaultEntry {
  key: string; // `${userId}:${resourceId}`
  userId: string;
  resourceId: string;
  title: string;
  resourceType: string;
  streamId: string;
  subject: string;
  version: number;
  planSlug: string;
  savedAt: string;
  lastValidatedAt: string;
  expiresAt?: string;
  sizeBytes: number;
  mimeType: string;
  textContent?: string;
  status: 'available' | 'update_available' | 'expired' | 'revoked';
  statusReason?: string;
}

function openResourceDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('Application storage is unavailable in this environment.'));
      return;
    }
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(BLOB_STORE)) {
        db.createObjectStore(BLOB_STORE, { keyPath: 'key' });
      }
      if (!db.objectStoreNames.contains(OFFLINE_STORE)) {
        db.createObjectStore(OFFLINE_STORE, { keyPath: 'key' });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error ?? new Error('Could not open application storage.'));
  });
}

export const resourceBlobDb = {
  async saveFileBlob(resourceId: string, version: number, blob: Blob): Promise<void> {
    const db = await openResourceDb();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(BLOB_STORE, 'readwrite');
      tx.objectStore(BLOB_STORE).put({
        key: `${resourceId}:v${version}`,
        blob,
        sizeBytes: blob.size,
        mimeType: blob.type || 'application/octet-stream',
        savedAt: new Date().toISOString(),
      });
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error ?? new Error('Storage quota exceeded or write failed.'));
    });
  },

  async getFileBlob(resourceId: string, version: number): Promise<Blob | null> {
    const db = await openResourceDb();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(BLOB_STORE, 'readonly');
      const req = tx.objectStore(BLOB_STORE).get(`${resourceId}:v${version}`);
      req.onsuccess = () => resolve(req.result?.blob ?? null);
      req.onerror = () => reject(req.error ?? new Error('Failed to read document.'));
    });
  },

  async saveOfflineEntry(entry: OfflineVaultEntry, blob?: Blob | null): Promise<void> {
    const db = await openResourceDb();
    return new Promise((resolve, reject) => {
      const stores = blob ? [OFFLINE_STORE, BLOB_STORE] : [OFFLINE_STORE];
      const tx = db.transaction(stores, 'readwrite');
      tx.objectStore(OFFLINE_STORE).put(entry);
      if (blob) {
        tx.objectStore(BLOB_STORE).put({
          key: `offline:${entry.userId}:${entry.resourceId}`,
          blob,
          sizeBytes: blob.size,
          mimeType: blob.type || entry.mimeType,
          savedAt: entry.savedAt,
        });
      }
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error ?? new Error('Storage quota exceeded while saving offline.'));
    });
  },

  async getOfflineBlob(userId: string, resourceId: string): Promise<Blob | null> {
    const db = await openResourceDb();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(BLOB_STORE, 'readonly');
      const req = tx.objectStore(BLOB_STORE).get(`offline:${userId}:${resourceId}`);
      req.onsuccess = () => resolve(req.result?.blob ?? null);
      req.onerror = () => reject(req.error ?? new Error('Failed to read offline copy.'));
    });
  },

  async listOfflineEntries(userId: string): Promise<OfflineVaultEntry[]> {
    const db = await openResourceDb();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(OFFLINE_STORE, 'readonly');
      const req = tx.objectStore(OFFLINE_STORE).getAll();
      req.onsuccess = () => {
        const all = (req.result || []) as OfflineVaultEntry[];
        resolve(all.filter((e) => e.userId === userId));
      };
      req.onerror = () => reject(req.error ?? new Error('Failed to list offline library.'));
    });
  },

  async removeOfflineEntry(userId: string, resourceId: string): Promise<void> {
    const db = await openResourceDb();
    return new Promise((resolve, reject) => {
      const tx = db.transaction([OFFLINE_STORE, BLOB_STORE], 'readwrite');
      tx.objectStore(OFFLINE_STORE).delete(`${userId}:${resourceId}`);
      tx.objectStore(BLOB_STORE).delete(`offline:${userId}:${resourceId}`);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error ?? new Error('Failed to remove offline resource.'));
    });
  },
};
