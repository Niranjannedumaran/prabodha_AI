# Community Layout Audit — Root Causes & Fixes

## Root causes found

1. **Discovery rendered inside the 340px sidebar** — `renderDiscoverView()` was returned inside `chatListPanel`, so the card grid was squeezed into the conversation-list column. Cards overlapped/clipped.
2. **No resizable panels** — sidebar was hardcoded `lg:w-[340px]`, info panel `lg:w-[300px]`; no drag handles, no persistence.
3. **Mixed navigation states** — discovery, chats and filters shared one `mainView`/`filter` state, so unrelated experiences competed in the same pane.
4. **Saved messages was a pseudo-row**, not a section.
5. **Two-pane threshold too wide for tablets** — `lg:` (1024px) kept list+chat side-by-side down to 1024px; portrait tablets (768–1023) got a cramped split.

## Fixes implemented (all in `src/app/community/CommunityScreen.tsx`)

- **Section IA**: tab bar in the sidebar — Chats / Groups / Communities / Saved (+ Discover via header icon). Each section filters the same conversation model by kind; Discover is a dedicated full-workspace view with its own header, search, stream/privacy filters and a responsive card grid (`grid-cols-1 sm:2 lg:3 xl:4`). Back-to-chats affordance on all sizes.
- **Resizable panels**: drag handles (`role="separator"`, `aria-valuenow/min/max`, keyboard arrows ±16px, pointer capture, `user-select:none` during drag, listeners cleaned on release). Left panel 260–460px (default 340), info panel 260–420px (default 300). Widths persisted to `localStorage` (`prabodha_community_list_w` / `_info_w`), validated/clamped on load. Handles desktop-only (`lg:`), hidden on mobile.
- **Empty states** per section (Chats/Groups/Communities/Saved) with icons + guidance copy; Discover shortcuts to join/create.
- Chat pane unchanged: header → scrollable history → anchored composer; message area never scrolls behind composer (`flex-1 min-h-0 overflow-y-auto`).

## Files changed
- `src/app/community/CommunityScreen.tsx` only. No global/theme/shared-component changes.
