# MOBILE_APP_FEATURE_INVENTORY — Web → Mobile Feature Mapping

Status codes: ✅ implemented · 🟡 partial/scaffolded · ⬜ missing · 🔧 needs backend · 🚫 not suitable

| # | Web feature | Mobile screen | Mobile interaction | Backend/API | Status |
|---|---|---|---|---|---|
| 1 | Mock auth (name/email/stream) | `/login` | Form + stream chips, SecureStore session | `api` local | ✅ |
| 2 | Session restore + sign out | `app/index.tsx` redirect, profile sign-out | SecureStore read on launch | SecureStore | ✅ |
| 3 | Academic stream switcher | Learn chips, login | Persists via SecureStore | local | ✅ |
| 4 | Home dashboard (readiness, streak, XP, level, focus) | `(tabs)/index` | Cards + progress bar | `api.getStreamProgress` | ✅ (mock data) |
| 5 | Quick actions | `(tabs)/index` | Navigation rows | — | ✅ |
| 6 | Learn modules/blocks | `(tabs)/learn` | Stream chips + module cards | local | 🟡 static modules |
| 7 | AI Learning Assistant chat | Learn assistant card | Entry point only | — | 🟡 entry stub |
| 8 | Community conversation list | `(tabs)/community` | FlatList, unread badges, pull-refresh | `api.getConversations` | ✅ |
| 9 | Chat thread (text messages, send) | `/chat/[id]` | Bubbles, keyboard-aware composer | `api.sendMessage` | ✅ (in-memory) |
| 10 | Community pins (max 5), mute/archive/delete, saved, discovery, polls, events, mentions, group mgmt | — | — | — | ⬜ TODO |
| 11 | Growth skill gaps | `(tabs)/growth` | Progress bars w/ target markers | `api.getSkillGaps` | ✅ (mock) |
| 12 | Roadmap, analytics charts | — | — | — | ⬜ |
| 13 | Career discovery, roadmap, skills/assessments, resume, interview, jobs, portfolio, agent, analytics, notifications, settings | `/module/<name>` (11 modules) | Card/row/progress UI per module | `api` local | 🟡 structured screens, mock data |
| 14 | Dark theme + brand identity | `theme/tokens.ts` | Applied app-wide | — | ✅ |
| 15 | Tablet layouts | all screens | maxWidth 720 centered content ≥768px | — | 🟡 adaptive width, no multi-pane yet |

## Notes
- Web Community is ~2000 LOC with many sub-features; mobile v0.1 ships core list+chat. Remaining items are tracked as TODOs, not silently dropped.
- "Backend changes required" does not apply anywhere yet because the web app has no backend; when one is added, `services/api.ts` is the single swap point.
