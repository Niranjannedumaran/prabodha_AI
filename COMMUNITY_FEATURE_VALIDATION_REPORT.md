# Community Feature Validation Report

Validated against the implemented data model (all client-side simulated — no backend exists).

## Working with real (local) data
DMs, groups, communities, rooms · per-conversation threads · unread/pinned(5)/mute/archive/mark-unread/delete/clear-history · friend requests (Add/Pending/auto-accept/Chat) · polls (vote, %, multi/anon) · events (RSVP counts) · announcements (admin-gated composer) · @mentions + admin-only @all · message reply/react/edit/delete/copy/save/forward/report/pin · image/doc attachments · in-chat search · emoji picker · drafts per conversation · saved-messages view · discovery join/request · group settings (edit, 6 permissions, invite link, member search, promote, leave) · live simulated incoming messages.

## Partial
Drag-reorder of pinned chats (order kept, no drag UI) · link previews (seeded only) · forward (toast only) · QR invite (stub) · upload progress (instant).

## Missing (backend-required)
Real persistence/realtime/presence/read-receipt sync · server authorization · file storage · pagination · notifications · voice/calls · block/unblock · multi-select · message formatting · disappearing messages.

## Decorative-control audit
No dead buttons found in the corrected layout; permission toggles and promote actions are local-state demos clearly scoped to the prototype.
