# PRABODHA AI V2 — UI TEMPLATE GUIDE

Use the existing template for each experience; do not force every module into one dashboard grid.

| Experience | Existing template | Reuse guidance |
|---|---|---|
| Public marketing | `src/marketing/*` | Sectioned landing with GSAP/Framer; keep separate from app shell |
| Auth | `AuthPage.tsx` | Split-screen: left mascot carousel, right validated form |
| Main dashboard | `OverviewScreen.tsx` inside `AppShell` | KPI strip + stream context + quests/badges + focus timer + mentor copilot |
| Growth graph | `GrowthGraphScreen.tsx` | SVG node-link explorer with filters and detail inspector |
| Career discovery | `CareerScreen.tsx` + `career/*` panels | Tabs/panels for roles, compare, resume, jobs, applications, interview prep |
| Skills | `SkillsScreen.tsx` | Category filter + skill detail + verification states |
| Learning | `LearnScreen.tsx` | Tabbed knowledge hub: articles/courses/videos/guides/stream/flashcards/saved/lesson/documents/community |
| AI tutor | `MentorScreen.tsx` | Conversation list + mode chips + context pills + composer + attachments |
| Practice | `PracticeScreen.tsx` | Exercise cards with XP, hints, submit, mentor handoff |
| Assessment | `AssessmentScreen.tsx` | Instructions → active questions → results; stream diagnostics |
| Projects | `ProjectsScreen.tsx` | Milestones/tasks, repo URL, README, AI review mock |
| Portfolio | `PortfolioScreen.tsx` | Private evidence + public preview + Pro teaser |
| Roadmap | `RoadmapScreen.tsx` | Timeline/list/grouped/skills/schedule views + stream study blocks/revision |
| Analytics | `AnalyticsScreen.tsx` | KPI strip + SVG trend + benchmark + weekly focus + verification + reports/history |
| Profile | `ProfileScreen.tsx` | Structured profile, interests, goals, experience, certs, docs, stream |
| Settings | `SettingsScreen.tsx` | Profile form, plan/billing, appearance, notifications, stream switcher |
| Admin | `AdminScreen.tsx` | Governance tabs: overview/users/AI-cost/catalog/security |

## Shared building blocks

- Layout: `AppShell` sidebar/topbar/mobile nav; content screens use `space-y-6` and responsive `grid-cols-1 lg:grid-cols-*`.
- Surfaces: `Card` variants (`default/subtle/elevated/glass/dark`) for panels; `ChartContainer` for titled data cards.
- Actions: `Button` variants (`primary/secondary/outline/ghost/lime/danger`), `IconButton`, `Tabs`, `Badge`, `ProgressBar/Ring`.
- Forms: `Input`, `Textarea`, `Select`, `Checkbox`, `Switch` with label/hint/error.
- Overlays: `Dialog`, `Drawer`, `CommandPalette`, `ConfirmationDialog`, `UpgradeCheckoutModal`, `SignupSplashModal`.
- States: `LoadingState`, `Skeleton`, `TableSkeleton`, `EmptyState` (system mascot variants), `ErrorPage`, `NotFoundPage`, `OfflineBanner`, `NotificationToast`.
- Product extras: `ProFeatureTeaser`, `StreamSelectorGrid`, `StreamContextBar`, `ScoreboardCard`, `AgentTaskRunner`, `CommunityPreviewPanel`, career panels.

## When to reuse vs create

- Reuse an existing screen/panel when the capability already has a template (e.g., jobs → `JobsBoardPanel`, resume → `ResumeBuilderPanel`).
- Create a new component only for a distinct authorized workflow (e.g., `AgentTaskRunner` for M10) and place it under `src/app/components` or `src/app/screens/career` following the same Card/Tabs/Button conventions.
- For stream personalization, prefer `StreamContextBar`, `StreamSelectorGrid`, and stream metadata cards inside existing tabs rather than a separate stream app.
