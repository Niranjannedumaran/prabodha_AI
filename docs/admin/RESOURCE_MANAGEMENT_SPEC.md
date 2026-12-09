# Prabodha V2 — Learning Resource Management Specification

## 1. Scope
Covers Previous Year Question Papers (PYQs), Answer Keys, Detailed Solutions, Exam/Chapter Notes, Study Materials, Syllabus, Question Banks, Practice Sets, Reference Guides, Video/External Resources, and Collections.

## 2. In-App Viewing & No-External-Download Policy
- **All resources are viewed inside Prabodha** (`InAppResourceViewer.tsx`).
- **Zero OS Download Links**: No ordinary Downloads-folder export or `a[download]` action is exposed in the Student UI.
- **Free Users**: Can browse and read free resources **online only** (`navigator.onLine`). Offline saving is blocked with `Subscription Required`.
- **Paid Subscribers**: Eligible plans (`Student Pro`, `Prabodha Pro`) with `canSaveOffline: true` can **Save for Offline** inside application-managed storage (`resourceBlobDb.ts`) and read anytime in **My Offline Library** (`OfflineLibraryScreen.tsx`).
