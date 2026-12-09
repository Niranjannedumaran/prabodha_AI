# MOBILE_ARCHITECTURE

## Stack
Expo SDK 52 · RN 0.76.9 · TypeScript strict · Expo Router 4 (file-based) · New Architecture · expo-secure-store · react-native-safe-area-context/screens.

## Layers
- **Routes** (`app/`): `_layout` (providers+Stack) → `index` (session gate) → `login` → `(tabs)` (5-tab shell) → `chat/[id]`, `assistant`, `module/[name]` (stack screens).
- **State** (`store/AppContext.tsx`): session {name,email,stream} + stream, persisted via SecureStore; `restoreSession()` on launch.
- **Services** (`services/api.ts`): typed async seam over local seed data — the only place a real backend plugs in.
- **Theme** (`theme/tokens.ts`): colors/spacing/radius/stream labels mirroring web Tailwind tokens.
- **Data** (`data/seeds.ts`): conversations/messages ported from web `communityData.ts`.
- **Hooks** (`hooks/useLayout.ts`): `useIsTablet` (≥768px), `useContentWidth`.

## Navigation
Bottom tabs (Home/Learn/Community/Growth/Profile) on phones; same tabs with 720px-centered content on tablets. Deep screens pushed on the stack. Android hardware back handled by expo-router.

## Responsive strategy
`useWindowDimensions` + safe-area insets everywhere; content `maxWidth:720, alignSelf:center` on wide screens; `KeyboardAvoidingView` on forms/chat; FlatList virtualization for lists.

## State management decision
React Context (not Zustand) — app state is tiny (session+stream). React Query deferred until a real backend exists (no server state to cache yet).
