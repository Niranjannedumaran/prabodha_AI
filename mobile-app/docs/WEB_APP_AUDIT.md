# WEB_APP_AUDIT (mobile-app/docs)

Full audit: `../../MOBILE_APP_WEB_AUDIT.md` at repo root.

## Summary
Web app = React 18 + Vite + TS + Tailwind, **fully client-side**: `WorkspaceContext` + localStorage, hash routes (`#/app/<screen>`), ~15 screens, mock AI responses, mock auth. No REST API, no DB, no JWT. Community module is the largest (~2100 LOC, WhatsApp-style).

## Design source
Tailwind violet `#8B2CF5`/`#5B19C9`, lime `#D7FF00`, dark `#090511`, glass cards → ported to `theme/tokens.ts`.

## Key port decisions
- localStorage session → expo-secure-store
- hash routes → Expo Router file routes
- communityData.ts seeds → data/seeds.ts
- All "AI" features are local generators on web → mirrored as local generators on mobile (documented, not faked as real AI)
