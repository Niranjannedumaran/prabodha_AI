# KNOWN_LIMITATIONS — v0.3

## Theme fidelity (updated)
- `theme/tokens.ts` is now an **exact port of `src/styles/tokens.css`** — both light (`#FAF8FF` base) and dark (`#090511`) palettes with all status/action tokens.
- Theme state persists via AsyncStorage (`prabodha_theme`); default **dark** (matches current screens). Light theme is wired into: root nav chrome, tab bar, login, home — **inner module screens still render dark-only** pending per-screen palette conversion.
- Real fonts loaded: **Manrope** (display), **Inter** (UI), **JetBrains Mono** via @expo-google-fonts.
- Real brand assets copied: `assets/logo.png` (used on login), `assets/mascot.png` (robot-welcome). Other mascots/illustrations in `public/assets/` not yet wired.

## Prior limitations (still true)
1. **No backend exists** in the web app — all data seeded/mock via `services/api.ts`.
2. Community: pins(5)/sections/search/mute/archive/save/reactions/edit/delete/copy/polls-vote/attachments/in-chat-search/group-info done **locally**; events/mentions/discovery/moderation/block-report partial; no real delivery.

1. **No backend exists** in the web app either — all data is seeded/mock via `services/api.ts`. Real API integration is a swap, not a rewrite, but is not done.
2. **Community core done; advanced features TODO**: 5-pin limit ✅, sections ✅, search ✅, polls (display) ✅ — still missing: saved-messages view persistence, archived view, mute/delete/mark-unread, mentions, events, attachments, reactions, message edit/delete, group management panel, in-chat search, discovery browse, block/report.
3. **Module screens are structured UI over mock data** — forms, uploads, real scoring, and persistence are TODO.
4. **AI Assistant**: local mock replies; no conversation history persistence, attachments, voice, or streaming.
5. **Subscription/monetization**: intentionally absent (no backend; fake payments forbidden).
6. **Tablet**: adaptive width ✅; multi-pane master-detail (community list+chat, analytics grids) TODO.
7. **Icons**: text glyphs in tabs; real icon set TODO.
8. **Not device-tested**: physical Android/iOS pending; only typecheck + web bundle verified.
9. **Repo**: work is in `prabodha_AI` worktree; brief referenced `Prabodha-v2` — confirm target before push.
10. **Uncommitted**: awaiting explicit deploy approval.
