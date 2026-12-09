# API_INTEGRATION

## Reality check
The Prabodha V2 web app has **no backend** — no REST/GraphQL, no JWT, no DB client. All state is `WorkspaceContext` + `localStorage`; AI is a local mock generator.

## Mobile strategy
- `services/api.ts` is the single seam: typed async functions (`getConversations`, `sendMessage`, `getStreamProgress`, `getSkillGaps`) returning the same shapes the web app produces.
- Auth contract matches web (name/email/stream) but persists via `expo-secure-store` instead of localStorage.
- When a real backend lands: add base-URL env config (`app.json` extra / `process.env.EXPO_PUBLIC_API_URL`), JWT in SecureStore, 401-refresh interceptor, pagination + React Query inside `api.ts` only. Screens unchanged.

## Not implemented (blocked on backend)
Real auth/OTP, token refresh, uploads/downloads, real-time community, push notifications, subscriptions/payments, admin APIs.

## Secrets
None in the bundle. No API keys exist yet; `EXPO_PUBLIC_*` vars only for non-secret config when added.
