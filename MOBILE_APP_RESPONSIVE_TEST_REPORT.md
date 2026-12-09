# MOBILE_APP_RESPONSIVE_TEST_REPORT — v0.1

## Method
Code-level layout audit + Metro bundle verification. **No physical device/simulator run yet** — that requires the user to scan the QR (see LOCAL_RUN_GUIDE). Claims below are design-intent, not measured results.

## What was verified in code
- Safe-area insets (`useSafeAreaInsets`) applied to every screen's top padding and the chat composer bottom — handles notches, Dynamic Island, home indicator.
- `KeyboardAvoidingView` on login and chat — inputs/composer stay visible.
- Lists use `FlatList`/`ScrollView` — no fixed heights, no horizontal overflow risks; chat bubbles `maxWidth: 78%`.
- Bottom tab bar fixed 60px — standard mobile pattern; no desktop sidebar ported.
- Stream chips wrap (`flexWrap`) — no overflow on 320px widths.
- Grid stats on Home use `flex: 1` row of 4 — compresses gracefully; may get tight at 320px (flagged for visual pass).

## Width matrix (design intent — pending device verification)
320/344/360/375/390 phones: single-column cards, wrapped chips — expected OK.
430/480 large phones: same layout, more whitespace — OK.
600–1024 tablets: currently renders phone layout stretched — **known gap**, two-column adaptive layout is planned, not yet implemented.
Portrait/landscape: `orientation: "default"` in app.json — both supported; landscape tablet layout untested.

## Android/iOS specifics
- Android: edge-to-edge enabled, system nav handled by safe-area insets.
- iOS: supportsTablet=true, safe areas throughout.
- Back button: Expo Router stack handles Android hardware back natively.

## Pending (requires device run)
Physical rendering at each width, keyboard overlap on small screens, gesture/back behavior, Dynamic Island clearance, tablet two-column pass.
