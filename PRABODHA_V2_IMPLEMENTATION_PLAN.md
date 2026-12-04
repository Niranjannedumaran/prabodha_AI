# PRABODHA AI V2 — CONTROLLED IMPLEMENTATION PLAN

> **Scope:** Evolve the existing React 18 + Vite + TypeScript workspace toward the official 15-module V2 specification while preserving the current design system, routes, V1 capabilities, and the 12 documented additional features.
> **Rule:** Audit first, implement only authorized gaps, keep local simulations clearly labelled, and do not treat partial UI as backend integration.

## 1. Information Architecture Decision — Profile vs Settings

| Surface | Owns | Does not own |
|---|---|---|
| **Profile** | Identity, biography, education/experience summaries, interests, verified links, academic stream, career/track direction, goals, work history, certifications, uploaded documents, evidence/badges snapshot. | Account security, privacy toggles, notification preferences, billing administration, local-data erasure. |
| **Settings** | Account identity summary (read-only), plan/billing, password/session controls, privacy flags, appearance/accessibility, learning defaults, notification preferences, integration status/exports, workspace export/reset/erase. | Editing personal profile fields, stream selection UI, career exploration. |

**Duplication resolved:** profile editing now lives only in Profile; Settings shows account identity read-only with an explicit “Edit Profile” path. Academic stream is managed in Profile; Settings shows the current stream and links back to Profile. Notification preferences and billing remain platform controls in Settings.

## 2. Profile Screen Structure

`src/app/screens/ProfileScreen.tsx` is organized as an identity dossier with persistent header/snapshot and four tabs:

- **Overview** — executive banner, readiness/XP/evidence/badge snapshot, editable professional profile, about/background, verified links, top capabilities.
- **Career & Stream** — academic stream selector (`StreamSelectorGrid`) and career/competitive track switcher.
- **Experience & Goals** — short/long-term goals, work experience timeline, certifications.
- **Documents** — resume/document upload queue.

All existing Profile functionality is preserved; only grouping/navigation changed.

## 3. Settings Screen Structure

`src/app/screens/SettingsScreen.tsx` is a platform console with six tabs:

- **Account & Billing** — read-only account identity, active session, plan tier switcher, checkout, payment history, institutional/admin entry.
- **Security & Privacy** — local password-change simulation, two-factor/session-timeout preferences, analytics/personalization/data-sharing/public-profile flags.
- **Preferences** — theme, reduced motion, compact density, learning pace, language, timezone, current academic stream summary.
- **Notifications** — persisted notification category preferences plus email-digest intent.
- **Integrations** — GitHub/LinkedIn/portfolio status derived from Profile links, `.ics` focus reminder export, email digest control.
- **Data & Danger** — workspace JSON export, calendar export, demo reset, confirmed local-data erase + sign-out.

Preferences persist to `localStorage` keys: `prabodha_display_prefs`, `prabodha_privacy_prefs`, `prabodha-v2-theme`, `prabodha-v2-reduced-motion`, `prabodha_v2_workspace_state`, `prabodha_v2_auth_session`.

## 4. Official Module Work Included

- Four academic streams (`cs`, `ca`, `engineering`, `medical`) with non-destructive switching.
- Stream-aware Learn focus, roadmap/assessment context, and preserved progress.
- Notification preference lifecycle and filtering in `WorkspaceContext`.
- Assessment history and weekly/monthly growth report export.
- Profile goals/experience/certifications/documents managers.
- Settings billing/payment history, security/privacy/preferences/notifications/integrations/data controls.
- Scoped admin console route remains available via Settings/Admin entry points.

## 5. Explicit Non-Goals

- No backend auth, payments, LLM, GitHub, calendar sync, push/email delivery, or community backend is claimed.
- No redesign of unrelated screens, no removal of routes/components, no changes to the 12 additional features.
- No global component-library replacement; existing `Card`, `Tabs`, `Switch`, `Select`, `Input`, `Button`, `Badge`, `Avatar`, `ProgressBar` primitives are reused.

## 6. Validation Plan

- `npm.cmd run build` (`tsc && vite build`) must pass.
- Verify Profile tabs render all original sections and Settings tabs expose account/platform controls without duplicating profile editing.
- Confirm stream switching preserves skills/XP/history and Settings links back to Profile for stream management.
