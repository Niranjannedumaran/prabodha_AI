# RESPONSIVE_DESIGN_GUIDE

## Breakpoints (`hooks/useLayout.ts`)
- <360 compact phone · 360–599 standard/large phone · 600–767 large phone/small tablet · 768–1023 tablet · ≥1024 large tablet.

## Rules implemented
- All content containers: `width:'100%', maxWidth:720, alignSelf:'center'` → phones use full width, tablets get a centered readable column.
- Safe-area insets on every screen (notch, Dynamic Island, home indicator, Android nav).
- `KeyboardAvoidingView` on login, assistant, chat composer.
- FlatList for all lists; chat bubbles `maxWidth:78%`.
- Chips/wrap rows use `flexWrap` — no fixed widths anywhere.
- Orientation: `orientation:"default"` — portrait+landscape both supported.

## Device matrix (design intent)
320–430 phones: single column, wrapped chips. 600–767: same, more padding room. 768+: centered 720px column. Landscape tablets: same adaptive column; multi-pane master-detail is a documented TODO for Community (list+chat side-by-side).

## Web preview
`npx expo start --web` → resize browser to phone/tablet widths to verify.

## Device preview shell (dev-only)
Route `/preview` (registered only under `__DEV__`) renders the **real app** inside device-sized iframe viewports:
- iPhone SE 375×667 · iPhone 15 393×852 (notch) · Pixel 8 412×915 · Small phone 320×568 · Large phone 430×932 · iPad portrait 768×1024 · iPad landscape 1024×768 · Android tablet 800×1280
- Portrait/Landscape toggle per device; auto-scaled to fit the desktop window.
- Open `http://localhost:8081/preview` while `expo start --web` runs.

## Login fix
Login content is capped at `maxWidth: 440` centered — no more full-desktop-width stretch. CTA has 52px min touch target.

## Tablet layouts (real, not stretched phone)
- **Community**: split-view ≥768px — conversation list (400px) + live chat pane with composer, polls, bubbles.
- All scroll screens: `maxWidth: 720` centered column (phone = full width).
- Module screens: same adaptive column.
