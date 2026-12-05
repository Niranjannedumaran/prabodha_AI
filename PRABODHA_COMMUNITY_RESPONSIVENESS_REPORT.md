# Prabodha AI — Community Responsiveness Report

## Strategy

Community uses the app shell's flex chain (`flex-1 min-h-0` + `overflow-y-auto` panes) rather than fixed pixel layouts. The `lg:` (1024 px) breakpoint switches between three-pane desktop and mobile list/chat modes — consistent with the existing design system's breakpoints.

## Behavior by viewport class

| Viewport | Behavior |
|---|---|
| ≥1024 px (desktop) | Persistent 340 px list · flexible chat · optional 300 px info panel (toggle) |
| 768–1023 px (tablet) | List + chat two-pane; info panel overlays as near-full-width sheet; filters scroll horizontally |
| <768 px (mobile) | Conversation list is landing; opening a chat goes full-screen with back arrow; info panel becomes full-screen overlay; bottom-sheet modals (new chat) and centered dialogs (poll/event/confirm) fit viewport |

## Mobile specifics implemented

- Back button in chat header returns to list (`mobileChat` state)
- Touch-friendly targets: row menus via hover `…` button (always reachable), ≥36 px icon buttons
- Composer stays in flex flow above content; textarea grows to `max-h-32` then scrolls
- Modals: `max-w-md`/`max-w-sm` with `p-4` gutters; bottom sheet capped at `max-h-[75vh]`
- Long text wraps (`whitespace-pre-wrap`, `truncate` on previews/names); filenames truncate with meta text
- No horizontal overflow: all panes `min-w-0`, grids collapse to single column on small screens (`sm:`/`xl:` grid classes in Discover)
- Safe-area: inherits shell's `pb-16 lg:pb-0` for the mobile bottom nav

## Tablet notes

Portrait tablets keep list+chat; the info panel defaults closed and opens as an overlay — avoids the squeezed three-column layout. Landscape ≥1024 px gets the full three-pane.

## Not device-tested

No browser automation/device lab was available in this environment; verification is build + code review. Recommend manual passes at 320/375/768/1024/1440 px and on iOS Safari (viewport units, safe areas) before release.
