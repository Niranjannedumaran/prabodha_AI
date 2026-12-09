# Prabodha Mobile — README

Expo + React Native + TypeScript app mirroring the Prabodha V2 web product. Runs on Android, iOS, tablets, and Expo Web preview.

## Prerequisites
- Node.js 18+
- Expo Go app (physical device) or Android emulator / iOS simulator
- Same Wi-Fi network for device testing

## Install & run
```bash
cd mobile-app
npm install
npx expo start          # Metro bundler + QR code
```

## Expo Web preview (inspect on desktop)
```bash
npx expo start --web    # opens http://localhost:8081
```
Phone layout at phone widths; tablet content adapts at ≥768px.

## Platform commands
```bash
npx expo start --android   # Android emulator/device
npx expo start --ios       # iOS simulator (macOS only)
npx expo start --tunnel    # QR works over any network
```

## Structure
- `app/` — Expo Router routes (tabs, chat, assistant, module screens)
- `theme/tokens.ts` — Prabodha design tokens
- `store/AppContext.tsx` — session/stream state (expo-secure-store)
- `services/api.ts` — single API seam (mock contract; swap point for real backend)
- `data/seeds.ts` — community/learning seed data
- `docs/` — audit, architecture, plans, testing, limitations

## Backend
The web app has no backend; this app mirrors its client-side contract via `services/api.ts`. Point it at a real API when one exists — screens are decoupled.

## Verify
```bash
npx tsc --noEmit
```

## Status
v0.2 — core shell + all 15 product modules represented; Community has sections/pins(5)/search/polls; AI Assistant chat; tablet-adaptive widths. See `docs/KNOWN_LIMITATIONS.md`.
