# Prabodha AI — Community UX Specification

## Information architecture

Community is a top-level module (`#/app/community`), entered from the sidebar "Community" item. It reuses the global shell (sidebar, top bar, theme) but renders full-bleed like Mentor — no dashboard cards.

Default landing: **Chats**. Other views are reached through in-module controls, never simultaneous:

- **Chats** (default) — conversation list + active chat + optional info panel
- **Discover** — community browser (toggled from the panel header; returns to Chats)
- **New chat** — bottom sheet: member directory + friend requests + create group/community
- **Saved messages** — pseudo-conversation aggregating bookmarks (read-only)
- **Archived** — collapsible section at the bottom of the chat list

## Layout

```
┌──────────────┬──────────────────────────┬─────────────┐
│ LEFT 340px   │ CENTER (flex)           │ RIGHT 300px │
│ identity     │ header (avatar,status,  │ chat info   │
│ search       │  poll/event/search/info)│ members,    │
│ filters      │ pinned banner           │ media, docs,│
│ Pinned n/5   │ messages (bubbles,      │ links, perms│
│ Recent       │  polls, events)         │ settings    │
│ Archived     │ composer                │             │
└──────────────┴──────────────────────────┴─────────────┘
```

Right panel is collapsible (header Info button) and becomes a full-screen overlay on mobile.

## Key interactions

- **Pin chat**: row "…" menu or right-click → Pin chat. Max 5; 6th attempt shows warning toast and switches to the Pinned filter. Order = pin sequence, persisted across reloads.
- **Message actions**: hover a bubble → quick reactions + reply + ⋯ menu (copy, reply, pin, save, forward, report, edit/delete own).
- **Polls**: group-chat header chart icon → create; options show live % bars; click to vote (toggle for single-choice).
- **Events**: header calendar icon → create; card shows RSVP counts; Going/Maybe/Can't go buttons update instantly.
- **Announcements**: dedicated channel with megaphone badge; non-admins see a locked-composer notice instead of the input.
- **Mentions**: `@name` highlights in messages; `@all` is admin-only (blocked with toast for members).
- **Search**: list search filters conversations; in-chat search (header icon) filters messages with a live result count; Escape closes.
- **Group settings** (info panel): edit info (admin), permissions matrix (6 rules), invite link copy, QR invite, searchable member list with admin badges and promote action, Leave.

## Visual language

100% existing Prabodha tokens — `var(--bg-*)`, `var(--border-*)`, `#8B2CF5` brand purple, existing `Button`/`Badge`/`Avatar`/`Input` primitives, framer-motion for entry/exit only. No WhatsApp green anywhere; presence green is the only borrowed semantic color (already used for online dots).

## Progressive disclosure rules applied

Every secondary action lives in a contextual menu, modal, or the collapsible info panel — nothing is permanently displayed that isn't needed for the primary chat task.
