# Prabodha AI — Community Test Report

## Automated

| Check | Result |
|---|---|
| `tsc` typecheck | Pass |
| `vite build` | Pass — 2,027 modules, 0 errors |
| Bundle impact | CommunityScreen lazy chunk 88.85 kB; LearnScreen −41 kB after tab removal |
| Lint | No eslint script in repo; TS strict covers unused/type errors |
| Unit/integration tests | None exist in repo (no test runner configured) |

## Manual verification checklist (to run in browser)

### Five-pin limit (mandatory scenario)
1. Open a DM → row "…" → Pin chat → appears under "Pinned · 1/5".
2. Pin a group → Pinned 2/5.
3. Pin three more conversations → Pinned 5/5.
4. Attempt 6th pin → toast "Pin limit reached…", filter switches to Pinned, nothing pinned.
5. Unpin one → pin the rejected chat → works.
6. Reload → pins persist (localStorage).

### Chat management
- [ ] Mute shows VolumeX icon; unmute removes it
- [ ] Archive moves chat to Archived section; unarchive restores
- [ ] Mark as unread sets badge ≥1
- [ ] Clear history empties messages, keeps conversation
- [ ] Delete chat removes it (confirm dialog); group copy note shown
- [ ] Right-click row opens same menu

### Messaging
- [ ] Enter sends, Shift+Enter newline
- [ ] DM reply: typing dots → reply → ticks turn blue
- [ ] Hover bubble → reactions/reply/menu; own messages show Edit+Delete
- [ ] Edit shows "edited"; delete removes
- [ ] Reply quote renders; pin shows banner + info-panel list
- [ ] Save → appears in "Saved messages" view (read-only)
- [ ] Image/doc attach sends attachment card; image previews
- [ ] In-chat search filters + counts; Escape closes

### Groups / announcements / polls / events
- [ ] Poll create → vote → % bars update; second vote switches choice
- [ ] Event create → RSVP Going/Maybe/Can't update counts
- [ ] Announcements channel: composer shows admin-only notice for non-admin
- [ ] @all in group → warning toast, message not sent
- [ ] Info panel: edit info saves, permissions toggle (admin only), invite link copies, member search filters

### Discovery / friends
- [ ] Discover filters by stream/public/private; Join adds conversation; private → "Request pending"
- [ ] New chat → Add member → Pending → auto-accept → Chat opens DM

## Known gaps
No automated test suite exists; all verification above is manual. Recommend adding Playwright smoke tests for the pin-limit flow before backend integration.
