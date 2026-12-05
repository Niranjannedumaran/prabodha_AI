# Device Compatibility Report

## Actually tested
- Production build (`tsc && vite build`) — pass.
- Static code audit of all 15 app routes + auth + marketing — responsive prefixes, overflow wrappers and breakpoints verified in source.

## Tested via code inspection only (no emulation run)
- Community three-pane/two-screen/mobile behavior — implemented per spec, verified by build + review.
- All other modules — already use `sm:`/`md:`/`lg:` grids, `overflow-x-auto` tables, mobile drawer + bottom nav.

## NOT tested (tooling unavailable)
- Physical devices: Android phones/tablets, iPhones/iPads — no device lab.
- Browsers: Safari iOS, Android Chrome, Firefox, Edge — no browser automation in this environment.
- Virtual-keyboard behavior on iOS/Android.
- Viewport sweep at 320/360/375/390/414/430/600/768/820/900/1024/1280/1366/1440/1680/1920 px.

## Compatibility statement
The app uses standard flex/grid + Tailwind breakpoints and semantic HTML; no known desktop-only APIs. Real-device verification is still required before claiming physical-device compatibility.
