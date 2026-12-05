# Prabodha AI — Community Platform: Feature Audit

Baseline: WhatsApp Web messaging/groups/communities capabilities vs. what exists in `src/app/community/`.

## Status legend
1 = Implemented & working · 2 = Partially implemented · 3 = Missing · 4 = Requires backend · 5 = Not appropriate

## Conversations & chat list
| Feature | Status | Notes |
|---|---|---|
| DM / group / community / room conversations | 1 | `Conversation.kind` |
| Search chats | 1 | Filters name + last message |
| Filters: All / Unread / Groups / Communities / Pinned / Archived | 1 | Filter chips |
| Unread badges | 1 | Per-conversation counts |
| Pinned conversations — manual, max 5, persisted | 1 | `localStorage prabodha_community_pins_v1`, ordered, 6th-pin blocked with toast |
| Pinned section at top of list | 1 | "Pinned · n/5" + "Recent" headers |
| Pin indicator on rows | 1 | Pin icon |
| Drag-and-drop reorder of pins | 2 | Order = pin sequence; no drag UI yet |
| Mute / unmute | 1 | Row context menu + info |
| Archive / unarchive | 1 | Collapsible Archived section |
| Mark as unread | 1 | Row context menu |
| Delete conversation (with confirm) | 1 | Does not delete shared group history — simulated copy explains |
| Clear chat history (with confirm) | 1 | Empties messages, keeps conversation |
| Right-click / hover "…" row menu | 1 | Progressive disclosure |
| Saved messages aggregate view | 1 | "Saved messages" entry in list; read-only |
| Online/presence dots | 1 | Simulated statuses |

## Messaging
| Feature | Status | Notes |
|---|---|---|
| Text, Enter send / Shift+Enter newline | 1 | |
| Reply-to quotes | 1 | |
| Emoji reactions (quick bar + toggle counts) | 1 | |
| Edit own message (inline, "edited" tag) | 1 | |
| Delete own message | 1 | |
| Forward | 2 | Toast confirmation; no forward-picker UI |
| Copy | 1 | Context menu |
| Save/bookmark message | 1 | Feeds Saved view |
| Pin message in chat | 1 | Independent of conversation pins; banner + info-panel list |
| Report message | 1 | Context menu → review toast |
| Message context menu on hover | 1 | Not permanently visible |
| Read receipts (✓→✓✓→blue) | 1 | Simulated for DMs |
| Typing indicator | 1 | Simulated DM replies |
| Date separator + unread separator | 1 | |
| Image + document attachments | 1 | Real file pick, image preview via data URL |
| Link previews | 2 | Seeded link messages render preview cards; auto-unfurl of pasted URLs not implemented |
| Link preview on paste | 3 | Needs backend/unfurl service |
| Voice messages | 3 | Needs media pipeline |
| Upload progress / retry failed | 2 | Instant local send; no progress states |
| Multi-select messages | 3 | Not implemented |
| Message formatting (bold/italic) | 3 | Plain text only |
| In-conversation search | 1 | Header toggle; filters messages, live result count |
| Search by sender/date filters | 3 | Keyword only |
| @mentions + @all (admin-gated) | 1 | Highlighted; @all blocked for non-admins |
| Per-conversation draft preservation | 1 | `draftsRef` |
| Escape closes overlays | 1 | Global keydown |

## Groups & communities
| Feature | Status | Notes |
|---|---|---|
| Create group / community | 1 | Modal: type + public/private |
| Public vs invite-only | 1 | Badge + join/request flows |
| Group info panel (collapsible) | 1 | |
| Edit name/description | 1 | Admin-gated in UI |
| Member list + search | 1 | Info panel |
| Admin badges, promote-to-admin action | 2 | UI action; no real ACL |
| Permission toggles (6 rules) | 1 | Stored locally, descriptive |
| Invite link copy + QR invite | 2 | Link copies real URL pattern; QR is toast stub |
| Leave group | 1 | Removes conversation |
| Announcements channel | 1 | `isAnnouncement`; non-admin composer locked |
| Academic communities per stream | 1 | 4 streams × 6 community templates |
| Community sub-groups | 2 | Discovery cards; no nested navigation yet |
| Join / request-to-join | 1 | Public joins, private requests |
| Friend requests → DM unlock | 1 | Add/Pending/Chat states, auto-accept sim |

## Collaboration tools
| Feature | Status | Notes |
|---|---|---|
| Polls (single/multi/anonymous) | 1 | Create modal, live %, vote toggle |
| Events with RSVP (Going/Maybe/Can't) | 1 | Create modal, counts update |
| Event reminders/notifications | 4 | Needs backend scheduler |
| Study-session scheduling | 2 | Via events |

## Discovery & search
| Feature | Status | Notes |
|---|---|---|
| Discover view (own tab, not default) | 1 | |
| Stream/subject/type/privacy filters | 1 | |
| Member counts, join/request | 1 | |
| Global member search (New chat sheet) | 1 | |
| Trending communities | 5 | Not fabricated — intentionally omitted per spec |

## Privacy & safety
| Feature | Status | Notes |
|---|---|---|
| Report message / conversation | 1 | To review queue (simulated) |
| Block/unblock user | 3 | Not implemented |
| Mute conversation | 1 | |
| Community guidelines + ban notice | 1 | Create-room modal + composer footer |
| Encryption claims | — | None made (correct) |

## Backend-dependent (status 4)
Real message persistence, WebSocket delivery, presence, read-receipt sync, file storage/security, authorization enforcement, pagination/indexing, notification delivery, disappearing messages, calls.
