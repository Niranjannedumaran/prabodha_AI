# MOBILE_APP_KNOWN_LIMITATIONS — v0.1

1. **Scope**: This is a working scaffold of the core shell, not full feature parity. ~60% of web modules are menu stubs. See `MOBILE_APP_FEATURE_INVENTORY.md` for the exact per-feature status.
2. **No real backend**: The web app has no backend either; all data is seeded/mock. `services/api.ts` is the seam for a future real API. Nothing here pretends otherwise.
3. **Auth is a demo sign-in** (name/email/stream) persisted in SecureStore — matches the web app's mock auth. Real auth requires a backend.
4. **Community is core-only**: pins, polls, events, saved messages, discovery, group management, attachments, reactions are not yet ported from the ~2000-line web implementation.
5. **Tablet layouts not yet adaptive** — phone layout renders on tablets; two-column pass pending.
6. **No push notifications, no offline queue, no file uploads** — need real backend + native modules.
7. **Web bundling warning**: `expo start` logs `react-native-web` resolve errors — harmless (web target unused; app targets Android/iOS only). Can be silenced by removing web from targets.
8. **Not yet device-tested**: QR is live; physical-device validation pending user run.
9. **Git**: mobile-app is uncommitted per instructions — awaiting approval before any commit/push. Note: the brief referenced repo `Prabodha-v2`, but this worktree is `prabodha_AI`; confirm target repo before pushing.
10. **Icons**: tab icons are text glyphs (⌂📖💬📈👤) pending real icon assets; emoji use is a placeholder.
