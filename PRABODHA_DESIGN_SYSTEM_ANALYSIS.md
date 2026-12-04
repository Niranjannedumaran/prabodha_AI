# PRABODHA AI V2 — DESIGN SYSTEM ANALYSIS

> Reverse-engineered from `src/styles/tokens.css`, `tailwind.config.js`, `src/components/ui/*`, `src/app/AppShell.tsx`, and the rendered routes in `src/App.tsx`. Values below are the values present in code, not generic recommendations.

## 1. Brand identity

- **Product:** Prabodha AI — Personal Intelligence & Growth Platform.
- **Visual direction:** violet/purple primary, lavender surfaces, lime action accent, near-black dark surfaces, pink-white light surfaces.
- **Mascot/illustration system:** `src/components/illustrations/*` and `MascotIllustration` provide category-seeded empty/error/loading art; auth/marketing use `/assets/auth/*.png` and brand assets under `/assets/brand/*`.
- **Logo:** `/assets/brand/prabodha-logo.png` used in auth/app chrome; `AnimatedPrabodhaEmblem` SVG is used in the shell.

## 2. Theme ideology

- **Theme provider:** `src/context/ThemeContext.tsx` stores `prabodha-v2-theme` (`light`/`dark`) and `prabodha-v2-reduced-motion` in `localStorage`.
- **Dark mode:** Tailwind `darkMode: 'class'`; `document.documentElement.classList` toggles `dark` and `reduced-motion`.
- **Token strategy:** CSS custom properties in `src/styles/tokens.css` feed Tailwind colors (`bg-base`, `bg-elevated`, `bg-subtle`, `bg-floating`, `bg-glass`, `border-subtle`, `border-strong`, `text-primary`, `text-secondary`, `text-muted`, `status-*`) plus shadow/type utilities.
- **Light theme:** warm white/lavender (`#FAF8FF`, `#F3EEFF`, `#E8D5FF`).
- **Dark theme:** obsidian violet (`#090511`, `#140D20`, `#1A1030`, `#2A1B4D`).

## 3. Extracted color tokens

| Token | Light | Dark | Usage |
|---|---|---|---|
| Primary | `#8B2CF5` | `#8B2CF5` / hover `#A855F7` | Primary buttons, active nav, focus rings, links |
| Primary deep | `#5B19C9` | `#5B19C9` | Pressed/gradient end, dark text on lavender |
| Primary soft | `#A855F7` | `#A855F7` | Hover/secondary violet |
| Lavender surface | `#E8D5FF` | `#8B2CF5/20` | Secondary buttons, badges, highlights |
| Accent lime | `#D7FF00` | `#D7FF00` | KPI accents, Pro badges, benchmark line, CTA emphasis |
| Page background | `#FAF8FF` | `#090511` | `bg-base` |
| Elevated surface | `#FFFFFF` | `#140D20` | Cards, panels, modals |
| Subtle surface | `#F3EEFF` | `#1A1030` | Wells, tabs, secondary fills |
| Floating surface | `#FFFFFF` | `#1A1030` | Menus, drawers, dialogs |
| Glass | `rgba(255,255,255,0.75)` | `rgba(20,13,32,0.75)` | Frosted overlays |
| Border subtle | `#ECE5F7` | `#2A1B4D` | Default separation |
| Border strong | `#D8C8F0` | `#4B2D85` | Hover/emphasis borders |
| Text primary | `#1A102E` | `#FAF8FF` | Headings/body |
| Text secondary | `#4D3D6B` | `#C8BEDE` | Supporting copy |
| Text muted | `#7A6B92` | `#8D7BA8` | Labels/meta |
| Success | `#10B981` | `#10B981` | Verified/done states |
| Warning | `#F59E0B` | `#F59E0B` | Unsaved/attention |
| Error | `#EF4444` | `#EF4444` | Errors/danger |
| Info | `#3B82F6` | `#3B82F6` | Neutral info badges |

## 4. Typography system

- **Fonts:** `Inter` for UI/body, `Sora`/`Space Grotesk`-style display stack via `font-display`, `JetBrains Mono` for data/mono labels.
- **Type utilities:** `type-page-title`, `type-section-title`, `type-card-title`, `type-label`, `type-data` in `tokens.css`.
- **Hierarchy observed:** page title → section title → card title → label → data. Dense screens use `text-xs`/`text-[11px]` metadata and `font-mono` values.
- **Responsive text:** marketing uses larger display sizing; app screens stay compact (`text-sm`, `text-xs`) for dashboard density.

## 5. Spacing, radius, elevation

- **Spacing:** Tailwind scale; screens use `space-y-6`, `gap-4/5/6`, card padding `p-4/p-6/p-8` through `Card padding` (`sm/md/lg`).
- **Radius:** controls `rounded-[8px]`/`[10px]`, cards `rounded-[14px]`, dialogs/drawers `rounded-[16px]`–`[20px]`, pills `rounded-full`.
- **Elevation:** `shadow-card`, `shadow-subtle`, `shadow-floating`, `shadow-elevated`, `shadow-violet-glow`; dark mode deepens shadow opacity.

## 6. Component inventory

| Component | Location | Variants/notes |
|---|---|---|
| Button / IconButton | `src/components/ui/Button.tsx` | `primary`, `secondary`, `outline`, `ghost`, `lime`, `danger`; `sm/md/lg`; loading, selected, icons |
| Card | `src/components/ui/DisplayPrimitives.tsx` | `default`, `subtle`, `elevated`, `glass`, `dark`; padding `none/sm/md/lg`; interactive hover |
| Badge | same | `violet`, `lime`, `neutral`, `success`, `warning`, `error`, `info`; optional dot |
| Avatar | same | `sm/md/lg/xl`, initials fallback, image support |
| ProgressBar / ProgressRing | same | `violet/lime/success`, sizes, label |
| Tabs | same | pill tablist with counts/icons |
| EmptyState | same + `src/components/system/EmptyState.tsx` | icon/illustration variants with mascot categories |
| Input/Textarea/Select/Checkbox/Switch | `src/components/ui/FormControls.tsx` | label/hint/error, focus ring `#8B2CF5` |
| Dialog/Drawer/CommandPalette | `src/components/ui/Overlays.tsx` | Escape close, modal semantics, command search |
| StatDisplay/ChartContainer/ActivityItem | `src/components/ui/DataDisplay.tsx` | KPI stat, titled chart frame, timeline rows |
| LoadingState/Skeleton/TableSkeleton | `src/components/system/LoadingState.tsx` | page/inline/upload/ai/document/search modes |
| ErrorPage/NotFoundPage/OfflineBanner | `src/components/system/*`, `src/components/feedback/*` | HTTP catalog, offline notice, route fallback |
| NotificationToast/ConfirmationDialog | `src/components/system/*` | toast tones + undo, destructive confirm |
| ProFeatureTeaser | `src/app/components/ProFeatureTeaser.tsx` | blurred preview + Student/Pro checkout CTA |
| UpgradeCheckoutModal | `src/app/components/UpgradeCheckoutModal.tsx` | 3-tier plan, card/UPI simulator, receipt |
| StreamSelectorGrid/StreamContextBar | `src/app/components/StreamSelectorGrid.tsx` | 4 academic streams, confirm-on-switch |

## 7. Page template inventory

| Template | Where used | Structure |
|---|---|---|
| Marketing landing | `src/marketing/*` via `App.tsx` | GSAP/Framer sections, nav, hero, bento, FAQ, footer |
| Auth split-screen | `src/app/screens/AuthPage.tsx` | left mascot carousel, right login/signup form, forgot-password mode |
| App shell dashboard | `AppShell.tsx` + screens | sidebar/topbar, route content, command palette, notifications, checkout |
| Overview dashboard | `OverviewScreen.tsx` | KPI strip, stream context, quests/badges, focus timer, mentor copilot, scoreboard |
| Graph explorer | `GrowthGraphScreen.tsx` | SVG node-link graph, filters, detail inspector, pan/zoom |
| Career studio | `CareerScreen.tsx` + `src/app/screens/career/*` | tabs for roles, compare, resume, jobs, applications, interview prep |
| Skills matrix | `SkillsScreen.tsx` | category filter, skill detail, verification states, practice/learn CTAs |
| Knowledge hub | `LearnScreen.tsx` | tabs: articles, courses, videos, guides, stream focus, flashcards, saved, lesson reader, documents, community |
| Mentor workspace | `MentorScreen.tsx` | conversation list, mode chips, context pills, chat composer, attachments |
| Practice lab | `PracticeScreen.tsx` | XP arena, MC/text exercises, mentor handoff |
| Assessment runner | `AssessmentScreen.tsx` | instructions → active → results phases, stream diagnostics, history |
| Project workspace | `ProjectsScreen.tsx` | milestones/tasks, repo URL, README generator, AI review mock |
| Portfolio showcase | `PortfolioScreen.tsx` | private evidence, public preview mode, Pro teaser |
| Roadmap planner | `RoadmapScreen.tsx` | timeline/list/grouped/skills/schedule views, stream study blocks, revision |
| Analytics dashboard | `AnalyticsScreen.tsx` | trend chart, benchmark, weekly focus, verification confidence, reports, history |
| Profile/settings | `ProfileScreen.tsx`, `SettingsScreen.tsx` | structured forms, goals/experience/certs/docs, plan, notifications, stream switcher |
| Admin console | `AdminScreen.tsx` | overview/users/AI-cost/catalog/security mock governance tabs |

## 8. Navigation system

- **Modes:** `marketing | auth | app` in `WorkspaceContext`; `App.tsx` chooses marketing site, auth page, or `AppShell`.
- **Routes:** path routes `/`, `/dashboard`, `/app`, `/login`, `/signup`; app screens via hash `#/app/<screen>`; error routes `#/error/<code>`.
- **Shell nav:** grouped sidebar (`Intelligence`, `Daily Studio`, `Tracking`), mobile drawer + bottom nav, command palette (`Ctrl+K`), notifications dropdown, plan switcher.
- **Stream switcher:** `StreamSelectorGrid` in onboarding/profile/settings; `StreamContextBar` on stream-aware screens.

## 9. Animation & interaction ideology

- **Libraries:** `framer-motion` for UI transitions, `gsap` for marketing scroll/hero effects.
- **Patterns:** page/screen transitions, modal/drawer scale+fade, skeleton shimmer, progress bar transitions, graph pan/zoom, reduced-motion respected via `useReducedMotion` and `.reduced-motion`.
- **Micro-interactions:** button `active:scale-[0.98]`, card hover lift, tab pill transitions, toast undo, focus rings.

## 10. Responsive rules

- **Desktop:** `lg:` two/three-column grids, persistent sidebar, topbar utilities.
- **Tablet/mobile:** sidebar collapses to drawer/bottom nav; grids stack to `grid-cols-1`; charts remain SVG `viewBox` scaled; modals become full-width constrained cards.
- **Touch targets:** buttons `h-8/h-10/h-11`, icon buttons `w-8/w-9/w-10`; mobile bottom nav for core routes.

## 11. Asset inventory

- **Brand:** `public/assets/brand/prabodha-logo.png`.
- **Auth art:** `public/assets/auth/login-learning.png`, `login-guidance.png`, `login-achievement.png`.
- **Illustrations:** `src/components/illustrations/*` category registry for empty/error/loading states.
- **Icons:** `lucide-react` throughout; no custom icon font.
- **SVG motion:** `src/components/svg/PrabodhaMotionSVGs.tsx` (`AnimatedPrabodhaEmblem`, concept connection, etc.).

## 12. Existing design strengths

- Coherent violet/lime token system with light/dark parity.
- Strong component reuse (`Card`, `Button`, `Tabs`, `Badge`, `EmptyState`).
- Meaningful states: loading skeletons, empty states, error catalog, offline banner, toasts with undo.
- Accessibility groundwork: skip link, ARIA labels/roles, focus rings, reduced-motion.
- Stream personalization uses existing card/tab/banner patterns rather than a new visual language.

## 13. Existing design inconsistencies / risks

- Some screens still use CS-only copy/data inside stream-aware modules (jobs, projects, career roles are CS-biased).
- Admin and several “AI” surfaces are clearly labeled mock/simulated; docs must not present them as live backend features.
- A few settings/preferences were local-only until this cycle; notification prefs are now persisted in workspace state.
- Chart/data visualizations are hand-built SVG/divs rather than a chart library; keep that convention for new authorized UI.

## 14. Rules for new authorized UI

1. Reuse `Card`, `Button`, `IconButton`, `Badge`, `Tabs`, `ProgressBar`, `EmptyState`, `LoadingState`, `Dialog`, `Drawer`, `StreamContextBar`.
2. Use tokens (`bg-*`, `text-*`, `border-*`, `status-*`) and type utilities; do not hardcode one-off palettes except inside `Card variant="dark"` marketing-style panels.
3. Match screen templates: dashboard grids for analytics, workspace tabs for learn/career, focused runner layouts for assessment/practice/interview.
4. Label simulated integrations honestly (`mock`, `local`, `simulated`) and route real integrations through future backend work.
5. Preserve reduced-motion, keyboard focus, ARIA labels, and responsive stacking.
