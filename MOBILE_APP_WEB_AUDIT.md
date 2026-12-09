# MOBILE_APP_WEB_AUDIT — Prabodha V2 Web Application Audit

Source of truth: `src/` of the Prabodha V2 web app (React 18 + Vite + TS + Tailwind, fully client-side).

## Architecture findings
- **No backend exists.** All state lives in `WorkspaceContext` (React context) persisted to `localStorage`. Auth is a mock session (name/email/stream) stored client-side. "AI" responses are local mock generators.
- Routing: hash-based (`#/app/<screen>`), parsed in `WorkspaceContext.parseHashRoute`; ~15 app screens dispatched in `App.tsx` `renderScreen()`.
- Design system: Tailwind tokens — violet `#8B2CF5`/`#5B19C9`, lime `#D7FF00`, dark near-black bg, glass cards, badge/avatar primitives in `src/components/ui/DisplayPrimitives.tsx`.
- Assets: logo + mascot in `public/` / `src/marketing`.

## Modules discovered (web → mobile mapping)
| Web module | Mobile approach |
|---|---|
| Auth (mock) | `/login` screen, session in `expo-secure-store` |
| Overview/Home | `(tabs)/index` — greeting, readiness, streak, XP, quick actions |
| Learn (stream selector, blocks, flashcards) | `(tabs)/learn` — stream chips, module cards, AI assistant entry |
| Community (full WhatsApp-style: DMs, groups, communities, pins, polls, events, saved, discovery) | `(tabs)/community` list → `/chat/[id]` native chat. Advanced features (pins, polls, events, discovery) are stubs/TODO |
| Growth/Roadmap/Analytics | `(tabs)/growth` — skill-gap cards with progress bars |
| Profile (tabbed dossier) | `(tabs)/profile` — identity + module menu |
| Settings (account/security/privacy/notifications/data) | Menu rows in profile (navigation stub) |
| Mentor/AI chat | Assistant card on Learn (chat UI not yet ported) |
| Career/Skills/Assessments/Resume/Interview/Jobs/Portfolio/Agent/Subscription/Notifications | Listed in profile menu; **not yet implemented** in mobile scaffold |

## Key implications for mobile
1. There is **no API to integrate** — the "backend integration map" is therefore the local service layer (`services/api.ts`) that mirrors web's mock-data contract and can be swapped for a real API later.
2. Session persistence moves from `localStorage` → `expo-secure-store` (encrypted, per requirement).
3. Community data seeds were ported from `communityData.ts` (4 conversations: DM, accountability group, community, guild).
4. Web uses hash routes; mobile uses Expo Router file-based routes — a 1:1 screen mapping is maintained in `MOBILE_APP_FEATURE_INVENTORY.md`.
