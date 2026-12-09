# Prabodha V2 Admin Portal — Security Review

## Implemented Frontend Safeguards
1. **Portal & Route Separation**:
   - Student workspace (`#/app/*` via `AppShell`) and Admin Portal (`#/admin/*` via `AdminAppShell`) are completely separated in `src/App.tsx`.
   - Removed `'admin'` from `WorkspaceContext.tsx` (`AppScreen`), `AppShell.tsx` command palette, and `SettingsScreen.tsx` so students see zero admin controls.
2. **Portal Selection Does Not Grant Access**:
   - Choosing `Admin Login` in `AuthPage.tsx` only routes to `#/admin/login`.
   - Attempting to visit `#/admin/*` while signed in as a student renders `AdminUnauthorizedScreen` (403).
   - Signing into `AdminAuthPage.tsx` with a non-`@prabodha.ai` email (e.g., `student@gmail.com`) is explicitly rejected with 403.
3. **Least-Privilege RBAC & Anti-Escalation**:
   - `src/admin/permissions/rbac.ts` enforces deny-by-default across 9 roles and 16 resources.
   - `canAssignRole()` prevents non-Super Admins from assigning or modifying `super_admin` or `platform_admin`.
4. **Privacy & Secret Hygiene**:
   - Private student AI Mentor chats and private portfolio items are excluded from admin views.
   - Zero API keys or secrets exist in frontend code.
   - Destructive actions (suspend student, suspend community user, archive content) require `AdminConfirmationDialog` and log to `auditLogs`.

## Critical Production Limitation
- Client-side `localStorage` demo sessions (`prabodha_admin_demo_session_v1`) are **for development/demo UX only** and cannot prevent determined client-side tampering without the backend APIs specified in `ADMIN_API_REQUIREMENTS.md`.
