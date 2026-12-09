# MOBILE_APP_BACKEND_INTEGRATION_MAP

## Finding: the web app has no backend
Full audit of `src/`: state is `WorkspaceContext` + `localStorage`; auth is a mock session; AI responses are generated locally. There is **no REST/GraphQL API, no JWT, no database client** in the web repo.

## Mobile integration strategy
- `mobile-app/services/api.ts` is the single integration seam. It exposes typed async functions (`getConversations`, `sendMessage`, `getStreamProgress`, `getSkillGaps`) backed by local seed data — the same data the web app generates in `communityData.ts` / context state.
- When/if a real Prabodha backend is added, only `services/api.ts` (plus auth token plumbing in `store/AppContext.tsx`) needs to change; screens are decoupled.

## Auth/session
- Web: `localStorage` mock session {name, email, stream}.
- Mobile: same contract, persisted via `expo-secure-store` (Keychain/Keystore-encrypted) — satisfies the "no plaintext token storage" requirement even for the mock session.
- Future JWT flow: store access token in SecureStore, refresh token optionally in SecureStore too; add `Authorization` header + 401→refresh interceptor inside `api.ts`.

## Data contracts ported
| Web source | Mobile consumer |
|---|---|
| `src/app/community/communityData.ts` (`buildSeedConversations`, message kinds) | `mobile-app/data/seeds.ts` (subset: dm/group/community kinds, text+system messages) |
| `WorkspaceContext` stream enum | `store/AppContext.tsx` `Stream` type + `streamLabels` |
| Stream progress/stats (mock) | `api.getStreamProgress` |

## Not applicable yet (no backend exists)
Token refresh, request cancellation, pagination, upload endpoints, real-time services, push notifications, subscription APIs — all blocked on a real backend. Documented as 🔧 in `MOBILE_APP_FEATURE_INVENTORY.md` where relevant.
