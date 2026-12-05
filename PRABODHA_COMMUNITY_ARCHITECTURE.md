# Prabodha AI — Community Platform: Architecture

## Module layout

```
src/app/community/
  communityData.ts      — types, seed factories, member directory, discovery templates
  CommunityScreen.tsx   — entire session UI + state (single-screen architecture)
```

State is held in `CommunityScreen` via `useState`/`useMemo`; seed data is generated per `academicStream` from `WorkspaceContext`. All Community state is isolated — it resets when the academic stream changes and nothing writes to other modules' state.

## Integration points (minimal, backward-compatible)

| File | Change |
|---|---|
| `src/context/WorkspaceContext.tsx` | `'community'` added to `AppScreen` union + hash-route whitelist |
| `src/app/AppShell.tsx` | Nav item (MessageCircle icon, Intelligence group), `SCREEN_TITLES` entry, main-area full-bleed class extended to `community` (same branch as `mentor`), page title block hidden for community |
| `src/App.tsx` | Lazy `CommunityScreen` import + `case 'community'` |
| `src/app/screens/LearnScreen.tsx` | Community tab, union member, tab entry and `CommunityPreviewPanel` render removed; import removed (bundle −41 kB) |

`CommunityPreviewPanel.tsx` still exists in `src/app/components/` but is no longer referenced — kept on disk pending a decision to delete.

## Data model (communityData.ts)

- `Conversation` — id, kind (`dm|group|community|room`), identity, counts, flags (`isPinned` legacy, `isMuted`, `isArchived`, `isAnnouncement`, `isPrivate`, `joined`), `messages[]`, `admins[]`, `memberIds[]`.
- `CommunityMessage` — sender, text, time, `kind` (`text|image|doc|link|system|poll|event`), `status` (sent/delivered/read), `replyToId`, `reactions[]`, `edited`, `pinned`, `saved`, `poll?`, `event?`, `isAnnouncement?`.
- `CommunityPoll` / `CommunityEvent` — embedded in messages so polls/events live inside conversation history.
- `DiscoverableCommunity` — discovery cards generated from `STREAM_COMMUNITY_TEMPLATES` × 4 academic streams.
- `COMMUNITY_MEMBERS` — 12-member directory with presence statuses.

## State architecture in CommunityScreen

- `conversations` — single source of truth; every mutation goes through `patchConversation` / `setConversations`.
- `pinnedIds` — ordered string array, max 5, persisted to `localStorage` (`prabodha_community_pins_v1`). Separate from message-level `m.pinned`.
- `friendStates` / `dmContacts` — friend-request state machine (none → pending-out/in → friend).
- `draftsRef` — per-conversation composer drafts.
- `groupPerms` — local permission toggles (prototype ACL).
- Derived: `filteredConvos`, `pinnedConvos`, `recentConvos`, `savedConvo` (aggregated bookmarks), `discoverable`.

## Simulated real-time

- ~28 s interval injects incoming messages into random non-DM conversations (+ unread).
- DM replies: typing indicator → reply after ~2.6 s; own ticks advance sent→delivered→read.
- Outgoing friend requests auto-accept after ~7 s.

## Responsive strategy

- `lg:` (1024 px+) — three-pane: list / chat / info.
- Below `lg` — list OR full-screen chat; chat header back button returns; info panel becomes full-screen overlay.
- Composer is a single flex row; textarea caps at `max-h-32`; long filenames truncate.
- All panels use `min-h-0`/`overflow-y-auto` — no fixed pixel heights except the shell-provided flex chain.

## Security decisions

- Announcement posting gated by `isAnnouncement` + admin check (UI-level; must be enforced server-side later).
- `@all` mentions blocked for non-admins.
- Destructive actions (delete chat, clear history) behind confirmation dialog.
- No encryption claims anywhere.
- Report flows route to the existing legal/takedown contact established earlier.
