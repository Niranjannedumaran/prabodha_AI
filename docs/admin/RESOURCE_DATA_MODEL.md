# Prabodha V2 — Resource Data Model & Storage Architecture

- **Metadata Store (`AppDataStore.ts`)**: `LearningResourceRecord`, `ResourceCollectionRecord`, `ResourceVersionSnapshot`, and `PlanEntitlements` (`canViewOnline`, `canSaveOffline`, `canAccessPremiumResources`, `maxOfflineResources`, `offlineExpiryPolicy`).
- **Binary Blob & Offline Vault (`src/services/storage/resourceBlobDb.ts`)**:
  - IndexedDB `prabodha_inapp_resources_v1` with object stores `resource_blobs` (`${resourceId}:v${version}` and `offline:${userId}:${resourceId}`) and `offline_vault` (`OfflineVaultEntry`).
  - Browser-based storage is subject to browser quota limits and is scoped to the current browser/device; multi-device delivery requires a future backend object store.
