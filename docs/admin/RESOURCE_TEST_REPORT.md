# Prabodha V2 — Resource & Offline Mode Test Report

**Date:** 2026-12-07  
**Build Check:** `npx.cmd tsc --noEmit` & `npx.cmd vite build`

| Scenario | Implementation / Verification | Status |
|---|---|---|
| 1. Free user views free PYQ online | `InAppResourceViewer` renders when `accessType === 'free'` and `navigator.onLine === true` | Verified in code |
| 2. Free user attempts Save for Offline | `resourceService.saveForOffline` throws `Subscription Required` | Verified in code |
| 3. Paid subscriber saves eligible PYQ | Stored in `resourceBlobDb` (`offline_vault` + `resource_blobs`) | Verified in code |
| 4. Offline Library displays & opens offline | `OfflineLibraryScreen` reads `resourceBlobDb.listOfflineEntries()` without network | Verified in code |
| 5. Zero external Downloads-folder export | No `a[download]` or OS save dialog; PDF rendered with `#toolbar=0&navpanes=0` | Verified in code |
| 6. Admin disables offline / replaces version | `syncOfflineEntitlements()` flags `revoked` or `update_available` on reconnect | Verified in code |
| 7. TypeScript & Vite production bundle | `tsc --noEmit` + `vite build` | Verified below |
