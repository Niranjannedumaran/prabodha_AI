# Prabodha V2 Admin Portal — Design Guidelines & Implementation Plan

## Design Continuity (`src/styles/tokens.css`)
- Reuse exact Prabodha tokens: `#8B2CF5` primary violet, `#5B19C9` deep violet, `#D7FF00` lime accent, `#FAF8FF` / `#090511` / `#140D20` surfaces, `Manrope` display, `Inter` body, `JetBrains Mono` data/codes.
- Support both **Light** and **Dark** themes via `ThemeContext`.
- **Admin Information Density**: High-clarity operational tables, filter bars, KPI cards with explicit metric provenance, slide-over detail drawers (`AdminDetailPanel`), and confirmation dialogs (`AdminConfirmationDialog`).

## Execution Roadmap (Tracks 4–12)
- **Track 4**: Portal Selection (`AuthPage`) + Dedicated `AdminAuthPage` + RBAC (`src/admin/permissions/`) + Separate `#/admin/*` routing in `App.tsx` + Remove `admin` from student `AppShell`.
- **Track 5**: `AdminAppShell`, `AdminSidebar`, `AdminTopbar`, `AdminBreadcrumbs`, and reusable Admin Component System (`src/admin/shared/`).
- **Track 6**: `AdminOverview` Command Center with metric provenance tooltips & role-aware widgets.
- **Track 7**: `AdminStudents`, `AdminCohorts`, `AdminStreams`, `AdminCurriculum`, `AdminAssessments`, `AdminSkills`.
- **Track 8**: `AdminCareer` (pathways, jobs, portfolio review queue) & `AdminAIOps`.
- **Track 9**: `AdminCommunity` (moderation queue, audited actions) & `AdminNotifications`.
- **Track 10**: `AdminAnalytics`, `AdminSubscriptions` (Demo), `AdminStaff`, `AdminAuditLogs`, `AdminSettings`.
- **Track 11**: Security, RBAC isolation, responsive/theme QA, CodeRabbit review & fixes.
- **Track 12**: Final acceptance & remaining docs (`ADMIN_API_REQUIREMENTS.md`, `ADMIN_SECURITY_REVIEW.md`, `ADMIN_TEST_REPORT.md`, `ADMIN_KNOWN_LIMITATIONS.md`).
