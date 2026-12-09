# Prabodha V2 — Existing Product & Repository Audit (Track 1)

**Repository:** `https://github.com/Niranjannedumaran/prabodha_AI`  
**Branch:** `main` (`b8f0408`)  
**Scope:** Reconnaissance of existing codebase before designing or implementing the separate Admin Portal.

---

## 1. Architecture & Routing Summary

- **Entry & Routing (`src/App.tsx`, `src/context/WorkspaceContext.tsx`)**:
  - Hash + pathname hybrid router (`parseHashRoute()`), switching between `mode`: `'marketing' | 'auth' | 'app'`.
  - Known pathnames: `/`, `/index.html`, `/dashboard`, `/app`, `/login`, `/signup`.
  - Current `AppScreen` union includes student screens (`overview`, `growth`, `career`, `skills`, `community`, `learn`, `mentor`, `practice`, `assessment`, `projects`, `portfolio`, `roadmap`, `analytics`, `profile`, `settings`) **plus** `'admin'` rendered inside the **same** student `AppShell` (`src/app/AppShell.tsx`).
  - **Key Finding**: Currently `admin` is NOT separated from the student dashboard — it is a tab/screen inside `AppShell` reachable from `SettingsScreen` and `CommandPalette`, with no role model, no separate login portal, and no route isolation.
- **Design System (`src/styles/tokens.css`, `src/context/ThemeContext.tsx`, `src/components/ui/*`)**:
  - Complete CSS custom property token system (`--color-violet-primary: #8B2CF5`, `--color-accent-lime: #D7FF00`, `--bg-base`, `--bg-elevated`, `--text-primary`, light/dark theme support, `Manrope` / `Inter` / `JetBrains Mono`).
  - Shared primitives: `Card`, `Badge`, `ProgressBar`, `Tabs`, `Avatar`, `Button`, `IconButton`, `Input`, `Textarea`, `Select`, `Switch`, `Checkbox`, `CommandPalette`, `NotificationToast`, `ConfirmationDialog`, `EmptyState`, `ErrorPage`, `NotFoundPage`.

---

## 2. Capability & Migration Audit Table

| Existing capability | Evidence in code | Administrative requirement | Existing backend support | Migration status |
|---|---|---|---|---|
| **Authentication & Session** | `src/app/screens/AuthPage.tsx`, `WorkspaceContext.tsx` (`AuthSession` with 10-min `localStorage` TTL, no role field) | Portal selection (Student vs Admin), trusted server-verified admin role, unauthorized denial for students | **None** (client-side mock login only) | **Needs separation + demo-only guard + backend spec** |
| **Role & Permission Model** | None (`AuthSession` has `{ name, email, expiresAt }` only; `planTier` is `'free' \| 'student' \| 'pro'`) | Least-privilege RBAC matrix (Super Admin, Platform Admin, Academic Ops, Content, Assessment, Career, Moderator, Support, Analyst) | **None** | **New (`src/admin/permissions/` + backend RBAC spec)** |
| **Existing Admin Screen** | `src/app/screens/AdminScreen.tsx` (210 lines inside student `AppShell`, mock `MOCK_USERS`, `AUDIT_LOGS`) | Replace mixed student-shell placement with standalone `/admin/*` `AdminAppShell` and dedicated modules | **None** (static mock arrays) | **Migrate out of student `AppShell` into `/admin/*`** |
| **Streams & Curriculum** | `src/data/streamsData.ts` (`cs` = Company Secretary, `ca` = Chartered Accountancy, `engineering`, `medical`), `prabodhaData.ts`, `careerStudioData.ts` | Stream config, cohort management, curriculum Draft→Review→Published workflow | **None** (static TS data files + `localStorage`) | **Admin read/manage over local state + backend spec** |
| **Assessments & Skills** | `src/app/screens/AssessmentScreen.tsx`, `SkillsScreen.tsx`, `prabodhaData.ts` | Question bank management, difficulty/availability config, attempt analytics, skill taxonomy mapping | **None** | **Frontend admin ops + backend spec** |
| **Career, Jobs & Projects** | `src/app/screens/CareerScreen.tsx`, `ProjectsScreen.tsx`, `PortfolioScreen.tsx` | Role/opportunity catalog, project templates, portfolio verification review queue (protecting private items) | **None** | **Frontend admin ops + backend spec** |
| **AI Tutor & Agent Ops** | `src/app/screens/MentorScreen.tsx`, `src/app/components/AgentTaskRunner.tsx` | Service health, prompt templates, usage/cost telemetry, privacy-guarded safety reviews (no private chat exposure by default) | **None** (local simulated responses) | **Label simulated; no fake API keys** |
| **Community & Moderation** | `src/app/community/CommunityScreen.tsx`, `communityData.ts` (WhatsApp-style rooms, polls, events, announcements, friend requests) | Moderation queue, reported content/users, group & announcement governance, audit-logged mute/suspend actions | **None** (client state) | **Admin moderation workflows + backend spec** |
| **Billing & Subscriptions** | `src/app/components/UpgradeCheckoutModal.tsx`, `SettingsScreen.tsx` | Plan/entitlements view, demo transaction classification, refund/credit policy | **None** (checkout simulator) | **Visibly label Demo-Only; never show fake live payments** |
| **Compliance & DPDP** | `src/app/components/DpdpNoticeModal.tsx`, `TermsOfUseModal.tsx`, `CookieConsentCard.tsx` | Consent version tracking, audit logs, data export governance | **None** | **Governance & audit log module** |

---

## 3. Uncommitted / Local Workspace Note
- `mobile-app/` and `MOBILE_APP_*.md` exist as untracked files in the workspace root (preserved untouched per Part 16).
