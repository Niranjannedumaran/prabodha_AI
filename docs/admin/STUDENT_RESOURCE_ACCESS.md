# Prabodha V2 — Student Resource Access & Entitlement Rules

- **Learn → PYQs & Library (`StudentResourceLibraryPanel.tsx`)**: Filters published resources by active `academicStream`, category (`Previous Year Papers`, `Notes & Study Materials`, `Collections`, `Saved Bookmarks`), year, and search query.
- **In-App Reader (`InAppResourceViewer.tsx`)**:
  - Checks `navigator.onLine`: offline users opening unsaved resources see `"You're offline — Connect to the internet to access your learning resources."`
  - Checks `entitlements.canAccessPremiumResources`: free users opening subscription resources see `"Subscription Required"`.
  - Paid subscribers with `entitlements.canSaveOffline && resource.allowOffline` can tap **Save for Offline** and read inside **My Offline Library** (`#/app/offline-library`).
