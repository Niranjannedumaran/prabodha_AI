# FEATURE_MIGRATION_MATRIX

| Web Feature | Web Route | Mobile Screen | Native Interaction | API | Status |
|---|---|---|---|---|---|
| Mock auth + stream pick | auth flow | `/login` | Form + chips | local/SecureStore | Fully implemented |
| Session restore/sign-out | shell | `index` gate, profile | SecureStore | local | Fully implemented |
| Home dashboard | `#/app` overview | `(tabs)/index` | Cards, progress bar | `api.getStreamProgress` | Fully implemented (mock data) |
| Learn/stream/modules | Learn screen | `(tabs)/learn` | Chips + cards | local | Partially (module detail pages TODO) |
| AI Assistant chat | Mentor screen | `/assistant` | Chat bubbles, suggestions, mock replies | local generator | Partially (no attachments/history persistence) |
| Community list | Community sidebar | `(tabs)/community` | Tabs/Groups/Communities/Saved, search, 5-pin limit, long-press pin/save | `api.getConversations` | Fully implemented (core) |
| Chat thread | Community chat pane | `/chat/[id]` | Bubbles, polls, keyboard composer, send | `api.sendMessage` | Partially (no attachments/reactions/edit/delete; in-memory only) |
| Community polls | inline | `/chat/[id]` poll card | Vote bars | seed data | Partially (display only) |
| Community events/announcements/mentions/discovery/group-mgmt/moderation | Community | — | — | — | Blocked: needs backend; UI TODO |
| Growth skill gaps | Growth | `(tabs)/growth` | Progress bars + targets | `api.getSkillGaps` | Fully implemented (mock) |
| Roadmap/analytics | Roadmap/Analytics | `/module/roadmap`, `/module/analytics` | Structured cards | local | Partially |
| Career/skills/resume/interview/jobs/portfolio/agent/notifications/settings | respective screens | `/module/<name>` ×11 | Cards/rows/progress | local | Partially (structured UI, mock data, no forms) |
| Subscription/monetization | paywall/settings | — | — | — | Blocked: no backend/payment; not faked |
| Admin | n/a in web | — | — | — | Not applicable (no admin area in web app) |
| Push notifications | — | — | — | — | Blocked: needs backend + EAS |

Zero silent omissions: every web module has a mobile route; gaps are marked, not hidden.
