# MOBILE_APP_DESIGN_SYSTEM_ANALYSIS — Prabodha Mobile Design Tokens

Derived from the web app's Tailwind theme (`tailwind.config.js`, `src/index.css`, DisplayPrimitives).

## Color tokens (`mobile-app/theme/tokens.ts`)
| Token | Value | Web equivalent |
|---|---|---|
| `brand` | `#8B2CF5` | violet-600 primary |
| `brandDark` | `#5B19C9` | violet-800 / deep purple |
| `brandLight` | `#C084FC` | violet-400 accent text on dark |
| `lime` | `#D7FF00` | signature lime accent |
| `bg` | `#090511` | near-black violet-tinted dark bg |
| `bgElevated` | `#120B24` | card surface |
| `bgSubtle` | `#1B1030` | input/inset surface |
| `border` | `rgba(255,255,255,0.08)` | hairline borders |
| `textPrimary` | `#F5F0FF` | off-white lavender text |
| `textSecondary` | `#B8A8D9` | secondary lavender |
| `textMuted` | `#7A6B96` | muted |
| `success/warning/error/info` | Tailwind 500 ramp | same as web |

## Typography
System font stack (SF Pro on iOS, Roboto on Android) — web uses a similar system-first approach. Scale: 34 hero / 26 screen title / 18-15 card titles / 13-12 body / 10-11 labels & eyebrows (uppercase, letter-spaced).

## Spacing & radius
4-pt base: `xs 4 / sm 8 / md 12 / lg 16 / xl 24 / xxl 32`. Radius `sm 8 / md 12 / lg 16 / xl 24 / full 999`.

## Mobile-native adaptations (vs web)
- Bottom tab bar (5 tabs: Home, Learn, Community, Growth, Profile) replaces desktop sidebar.
- Cards keep glass-dark identity but use solid `bgElevated` + hairline border for mobile perf.
- Chat bubbles: `brandDark` outgoing, `bgElevated` incoming — violet identity, not WhatsApp green (per brief: no unrelated colors).
- Touch targets ≥44px; safe-area insets applied on every screen.
- KeyboardAvoidingView on login + chat composer.
- Stream chips use pill (radius.full) matching web pill language.

## Not yet ported
- Mascot imagery, marketing illustrations, micro-animations, skeleton shimmer, haptics.
- Tablet adaptive layouts (planned two-column on ≥768px width).
