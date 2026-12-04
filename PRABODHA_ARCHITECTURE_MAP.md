# PRABODHA AI V2 — ARCHITECTURE MAP

## 1. Application structure

- **Root:** `src/App.tsx` composes `ErrorBoundary > ThemeProvider > WorkspaceProvider > AppRouter`.
- **Providers:** `ThemeContext` (theme/reduced-motion), `WorkspaceContext` (all product state, routing mode, auth session, plan, streams, notifications).
- **Shell:** `src/app/AppShell.tsx` wraps authenticated app screens with sidebar, topbar, command palette, notifications, checkout, toasts, mobile nav.
- **Marketing:** `src/marketing/MarketingWebsite.tsx` lazy-loaded for `mode === 'marketing'`.
- **Auth:** `src/app/screens/AuthPage.tsx` lazy-loaded for `mode === 'auth'`.

## 2. Routing architecture

- **Path routes:** `/`, `/dashboard`, `/app`, `/login`, `/signup`; unknown paths render `NotFoundPage`.
- **Hash app routes:** `#/app/<screen>` where screen ∈ `overview | growth | career | skills | learn | mentor | practice | assessment | projects | portfolio | roadmap | analytics | profile | admin | settings`.
- **Auth deep links:** `#/auth/login`, `#/auth/signup`, `/login`, `/signup`.
- **Error routes:** `#/error/<http-code>` renders `ErrorPage` catalog.
- **Mode transitions:** `WorkspaceContext.navigateTo`, `setMode`, `openAuth`, `completeAuth`, `signOut` update `mode`/`screen` and sync history/hash.

## 3. Component relationships

- **Context → Screens:** all screens consume `useWorkspace()` for profile, skills, roadmap, projects, evidence, conversations, XP/badges/quests, plan/subscription, applications, saved jobs/resources, assessment/interview history, stream, goals/experience/certs/docs, notifications/toasts, auth.
- **Context → Shell:** `AppShell` consumes nav state, notifications, plan, profile, export utilities, checkout/toast/dialog state.
- **Data → Context:** `src/data/prabodhaData.ts`, `careerStudioData.ts`, `streamsData.ts`, `sessionsData.ts` provide static/mock datasets and types.
- **Utils:** `src/utils/exportReport.ts` generates readiness CSV and growth report CSV.
- **UI primitives:** `src/components/ui/*` are the shared design system; `src/components/system/*`, `feedback/*`, `illustrations/*`, `svg/*`, `uiverse/*` provide states/assets.

## 4. Design system location

- Tokens: `src/styles/tokens.css` + `tailwind.config.js`.
- Theme state: `src/context/ThemeContext.tsx`.
- Primitives: `src/components/ui/{Button,DisplayPrimitives,FormControls,Overlays,DataDisplay}.tsx`.
- Product components: `src/app/components/*` and `src/app/screens/career/*`.

## 5. Data and API integration boundaries

- **No backend/API client exists.** All persistence is `localStorage` under `prabodha_v2_workspace_state` and `prabodha_v2_auth_session`.
- **Auth:** local simulated session with 10-minute TTL; no OAuth/provider integration.
- **AI:** `sendMentorMessage` uses deterministic rule/template replies keyed by `MentorMode`; no LLM API.
- **Payments:** `UpgradeCheckoutModal` simulates card/UPI validation and stores a local `SubscriptionRecord`; no payment gateway.
- **Integrations mocked:** GitHub repo URL health, document study, image attachment, voice input, job sources, admin telemetry.

## 6. Authentication flow

1. `AuthPage` validates name/email/password client-side.
2. `completeAuth` stores `AuthSession { name, email, expiresAt }` in state + `localStorage`.
3. `parseHashRoute`/`navigateTo` require `loadValidAuthSession()` for `app` mode; expired sessions return to auth.
4. `signOut` clears session and returns to marketing/auth.

## 7. Shared components

- Shell: `AppShell`, `CommandPalette`, `UpgradeCheckoutModal`, `SignupSplashModal`, `ConfirmationDialog`, `NotificationToast`, `StreamSelectorGrid`, `StreamContextBar`, `ProFeatureTeaser`, `ScoreboardCard`, `AgentTaskRunner`, `CommunityPreviewPanel`.
- Career panels: `CareerComparePanel`, `ResumeBuilderPanel`, `JobsBoardPanel`, `ApplicationsPanel`, `InterviewPrepPanel` under `src/app/screens/career/`.

## 8. V1 capabilities preserved

- Marketing site and legacy components under `src/components/*` and `src/marketing/*`.
- `sessionsData.ts` / curriculum watchlist concepts remain in repo; current app routes center on V2 workspace.
- Additional non-spec features documented in `PRABODHA_EXISTING_ADDITIONAL_FEATURES.md` are preserved.

## 9. Existing dependencies

- React 18.3.1, Vite 5.4, TypeScript 5.7.
- `framer-motion`, `gsap`, `lucide-react`, Tailwind CSS 3.4.
- No test framework configured; validation is `tsc && vite build`.

## 10. Data flow summary

`Static data (data/*) → WorkspaceProvider state → Context value → Screens/Shell → localStorage persistence → UI events mutate context → derived analytics/notifications/toasts`.
