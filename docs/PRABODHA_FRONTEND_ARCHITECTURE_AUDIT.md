# Prabodha AI — Frontend Architecture Audit

**Date:** 2026-12-09  
**Status:** Complete  
**Scope:** Frontend/UI/UX only — no backend changes

## 1. Application Startup

```
index.html
  └── main.tsx (ReactDOM.createRoot)
        └── App.tsx (AppRouter)
              ├── ThemeProvider (light/dark + reducedMotion)
              ├── WorkspaceProvider (mode: marketing|auth|app, screen, auth, subscription, gamification, etc.)
              ├── WorkspaceProvider → AppRouter
              │     ├── ErrorBoundary
              │     ├── AdminPortalApp (when #/admin/*)
              │     ├── AuthPage (when mode === 'auth')
              │     ├── MarketingWebsite (when mode === 'marketing')
              │     └── AppShell → Screen (when mode === 'app')
              ├── OfflineBanner
              └── CookieConsentCard
```

**Routing strategy:** Hash-based routing (`window.location.hash`) for admin (`#/admin/*`) and app (`#/app/*`) screens; pathname-based for marketing (`/`, `/login`, `/signup`, `/dashboard`).

## 2. Authentication

- **Student auth:** 10-minute TTL session stored in `localStorage` key `prabodha_v2_auth_session`. Checked every 15s and on window focus.
- **Admin auth:** 30-minute TTL session stored in `localStorage` key `prabodha_admin_demo_session_v1`. Email must end with `@prabodha.ai` and exist in the staff directory.
- **Mode switching:** `WorkspaceContext.setMode()` handles transitions between `marketing`, `auth`, and `app`.

## 3. User Roles & Authorization

**Student roles:** Free / Student / Pro (plan tiers).
**Admin roles (10):** `super_admin`, `platform_admin`, `academic_ops`, `content_manager`, `assessment_manager`, `career_manager`, `moderator`, `support_agent`, `analyst`, plus student accounts are explicitly blocked from admin.

**Permission matrix:** `src/admin/permissions/rbac.ts` — each role has allowed actions (`view`, `create`, `edit`, `publish`, `moderate`, `export`, `manage_roles`) per resource.

## 4. Routes

### Marketing
| Route | Component |
|-------|-----------|
| `/` | MarketingWebsite (Hero, AudienceMarquee, PreparationSection, HowStepsSticky, ResponseComparison, FeaturesBento, DownloadBanner, FAQ, FutureNextSection, Footer) |
| `/login` | AuthPage |
| `/signup` | AuthPage |

### Student App (`#/app/*`)
| Route | Screen |
|-------|--------|
| overview | OverviewScreen |
| growth | GrowthGraphScreen |
| career | CareerScreen |
| skills | SkillsScreen |
| community | CommunityScreen |
| learn | LearnScreen |
| offline-library | OfflineLibraryScreen |
| practice | PracticeScreen |
| assessment | AssessmentScreen |
| mentor | MentorScreen |
| projects | ProjectsScreen |
| portfolio | PortfolioScreen |
| roadmap | RoadmapScreen |
| analytics | AnalyticsScreen |
| referrals | ReferAndEarnScreen |
| profile | ProfileScreen |
| settings | SettingsScreen |

### Admin (`#/admin/*`)
| Route | Section |
|-------|---------|
| overview | AdminOverview |
| students | AdminStudents |
| cohorts | AdminCohorts |
| streams | AdminStreams |
| curriculum | AdminCurriculum |
| assessments | AdminAssessments |
| skills | AdminSkills |
| career | AdminCareer |
| ai-ops | AdminAIOps |
| community | AdminCommunity |
| notifications | AdminNotifications |
| subscriptions | AdminSubscriptions |
| coupons | AdminCoupons |
| referrals | AdminReferrals |
| analytics | AdminAnalytics |
| staff | AdminStaff |
| audit | AdminAuditLogs |
| settings | AdminSettings |

## 5. State Management

### WorkspaceContext (`src/context/WorkspaceContext.tsx`, ~1,573 lines)
The "god context" for the student portal. Manages: profile, skills, learning paths, projects, evidence, roadmap, conversations, notifications, toasts, gamification (XP, levels, badges, quests), subscription, checkout, career applications, academic stream, goals, work experience, certifications, uploaded docs, assessment history, interview history.

**Persistence:** `localStorage` key `prabodha_v2_workspace_state`, auto-saved on every state change via `useEffect`.

### ThemeContext (`src/context/ThemeContext.tsx`)
Light/dark theme (`darkMode: 'class'` in Tailwind), `reducedMotion` support, persisted in `localStorage`.

### WatchlistContext (`src/context/WatchlistContext.tsx`)
Session bookmarking with `localStorage` persistence (`prabodha-watchlist`).

### AppDataStore (`src/store/AppDataStore.ts`, 881 lines)
Shared platform store for admin/monetization data. Persisted at `prabodha_shared_platform_store_v2`. Contains plans, students, invoices, coupons, referrals, streams, cohorts, curriculum, resources, assessments, skills taxonomy, career roles, jobs, portfolio reviews, community reports, notifications, staff, audit logs, settings.

**Persistence:** `localStorage` with cross-tab sync via `storage` event + custom `prabodha-store-updated` event.

## 6. Services & Data Layer

- `src/services/apiClient.ts` — Generic fetch wrapper with credentials
- `src/services/resourceService.ts` — Resource CRUD, file upload (15MB limit), offline saving, IndexedDB blob storage
- `src/services/storage/resourceBlobDb.ts` — IndexedDB wrapper (`prabodha_inapp_resources_v1`)
- `src/services/mockApi/index.ts` (~1,119 lines) — In-memory "backend" simulation with ActorContext and audit logging on every mutation

## 7. Data Models

- `src/data/prabodhaData.ts` — Skills (6), Career Roles (10), Learning Paths (2), Practice Exercises (4), Assessments (2), Projects (2), Evidence (4), Roadmap (2), Mentor conversations, User profile, Graph nodes/edges
- `src/data/streamsData.ts` — 4 academic streams (CS, CA, Engineering, Medical), 30 flashcards, stream-specific assessments, dynamic skills, projects, evidence, roadmaps, jobs, interviews, 36 knowledge articles
- `src/data/careerStudioData.ts` — Knowledge articles/videos/guides, 4 jobs, 3 applications, 3 interview questions, scoreboards

## 8. Design System

**Tokens** (`tailwind.config.js`):
- Colors: brand.violet `#8B2CF5`, brand.deep `#5B19C9`, brand.electric `#A855F7`, brand.lime `#D7FF00`, brand.black `#090511`, brand['dark-surface'] `#140D20`, brand['warm-white'] `#FAF8FF`
- Surfaces: base/subtle/elevated/floating/glass via CSS variables
- Border radius: control 8px, input 10px, card 14px, panel 20px, hero 24px
- Shadows: subtle, card, elevated, floating, violet-glow, lime-glow
- Animations: pulse-soft (3s), float-gentle (5s)

**Typography:** Manrope (display), Inter (UI), JetBrains Mono (data)

**UI Components** (`src/components/ui/`): Button, IconButton, Card, Badge, Avatar, Divider, Skeleton, ProgressBar, ProgressRing, Tabs, EmptyState, FieldWrapper, Input, Textarea, Select, Checkbox, Switch, Dialog, Drawer, CommandPalette, StatDisplay, ChartContainer, ActivityItem

**Overlays** (`src/components/ui/Overlays.tsx`): Dialog, Drawer, CommandPalette

## 9. Mobile App

**Expo 52 + React Native 0.76 + expo-router** (`mobile-app/`)
- File-based routing: index, login, assistant, preview, chat/[id], module/[name], tabs/(index|learn|growth|community|profile)
- State: AppContext (session, stream, theme) via AsyncStorage + expo-secure-store
- Seeds: conversations with DMs, groups, communities, polls

## 10. Shared UI Components (Admin)

`src/admin/shared/AdminComponents.tsx`: AdminPageHeader, AdminKpiCard, AdminStatusBadge, AdminDataTable (search, sort, pagination, bulk actions), AdminDetailPanel, AdminConfirmationDialog, AdminPermissionGuard

`src/admin/shared/AdminWriteConfirmationModal.tsx`: Mandatory confirmation modal with audit reason (min 3 chars), high-risk "TYPE CONFIRM" requirement, before/after preview
