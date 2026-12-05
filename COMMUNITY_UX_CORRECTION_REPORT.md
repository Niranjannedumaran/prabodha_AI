# Community UX Correction Report

## Information architecture (final)

| Section | Content |
|---|---|
| Chats | All conversations; Pinned (n/5) + Recent sections; Archived collapsible; filters All/Unread/Pinned |
| Groups | kind `group`/`room` only + Discover shortcut + create |
| Communities | kind `community` (incl. Announcements) + Discover shortcut |
| Saved | aggregated bookmarked messages (read-only chat) |
| Discover | dedicated full view — never inside the sidebar |

## Panel system

- Left: 260–460px, default 340px, drag right edge or Arrow keys.
- Right (chat info): 260–420px, default 300px, drag left edge; collapsible via header Info button; full-screen overlay <1024px.
- Persistence: localStorage, clamped, invalid values fall back to defaults.
- Chat always keeps remaining flex width (`min-w-0`); panels can't overlap composer.

## Responsive

- ≥1024px: resizable 3-pane.
- <1024px: two-screen model — list OR full-screen chat (back button), info panel as overlay, Discover as full page, bottom-sheet modals.
- Breakpoints reuse the app's existing `lg:` system; no new global breakpoints introduced.

## Validation

`npm.cmd run build` — tsc + vite pass (2,027 modules). Manual interaction testing recommended for drag feel and 320–1920px sweep (see test report).
