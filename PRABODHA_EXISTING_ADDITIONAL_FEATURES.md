# PRABODHA AI — EXISTING ADDITIONAL FEATURES DISCOVERY REPORT

> **Scope Policy:** Every feature below exists in the repository today and falls **outside** the official 15-module V2 specification.
> **Strict Rule:** **Discover and document only. Zero modifications, deletions, or merges were performed on these features.**

---

## Summary Counts

| Category | Count |
|---|---:|
| Total Additional Features Discovered | **12** |
| 1. Fully Functional Additional Features | **7** |
| 2. Partially Functional Additional Features | **2** |
| 3. UI-Only Additional Features | **2** |
| 4. Experimental or Unfinished Additional Features | **1** |

---

## Inventory Table

| No. | Additional Feature | Description | Existing Route / Entry Point | Current Status |
|---:|---|---|---|---|
| 1 | **V2 Marketing Landing Website** | Full 10-section Apple/iAurora-inspired public landing page (`HeroSection`, `AudienceMarquee`, `PreparationSection`, `HowStepsSticky`, `ResponseComparison`, `FeaturesBento`, `DownloadBanner`, `FAQ`, `FutureNextSection`, `Footer`) | `/` (default `mode === 'marketing'`) | Fully functional |
| 2 | **V1 Legacy Marketing Components** | Original V1 landing sections (`Hero.tsx`, `Navbar.tsx`, `Footer.tsx`, `AboutPrabodha.tsx`, `BrandPhilosophy.tsx`, `OurApproach.tsx`, `OurVision.tsx`, `TheProblem.tsx`, `WhoWeBuildFor.tsx`, `IntroducingPrabodha.tsx`, `FinalCTA.tsx`, `FAQ.tsx`) | `src/components/*` (preserved in codebase) | Fully functional (legacy) |
| 3 | **V1 Interactive Sandbox Demo** | Standalone interactive preview widget (`InteractiveDemo.tsx`) | `src/components/InteractiveDemo.tsx` | Fully functional (legacy) |
| 4 | **V1 Curriculum Sessions & Watchlist Drawer** | Curriculum session browser (`SessionsSection.tsx`, `SessionPreviewModal.tsx`, `sessionsData.ts`) + persistent `WatchlistContext` & `WatchlistDrawer.tsx` | `src/components/SessionsSection.tsx`, `WatchlistDrawer.tsx` | Fully functional (V1) |
| 5 | **V1 Contact & Legal Modals** | Contact form modal (`ContactModal.tsx`) & Privacy/Terms modal (`LegalModal.tsx`) | `src/components/ContactModal.tsx`, `LegalModal.tsx` | Fully functional |
| 6 | **Floating Mascot Companion Widget** | Interactive floating robot companion (`MascotCompanion.tsx`) | `src/components/MascotCompanion.tsx` | UI-only / V1 widget |
| 7 | **Local & Global Gamified Scoreboard** | Live leaderboard ranking the user against Local Cohort (`Engineering Org · Q4`) and Global Learners with rank-up XP delta | `#/app/overview` (`ScoreboardCard.tsx`) | Fully functional |
| 8 | **Daily Learning Quests & +75 XP Chest** | 3-quest daily challenge loop with `1.25x` streak multiplier and claimable `+75 XP` chest | `#/app/overview` (`OverviewScreen.tsx`, `WorkspaceContext.tsx`) | Fully functional |
| 9 | **Interactive Card & UPI Checkout Simulator** | 3D privacy-masked card preview (`•••• 4242` + eye toggle) + Google Pay/PhonePe/Paytm/BHIM/CRED UPI simulator | Modal in `AppShell.tsx` (`UpgradeCheckoutModal.tsx`) | Partially functional (simulated frontend payment) |
| 10 | **Cookie Consent Banner** | Persistent `localStorage` cookie consent floating card | Global overlay in `App.tsx` (`CookieConsentCard.tsx`) | Fully functional |
| 11 | **UIverse Loaders & Pre-Mount Shimmer Skeleton** | CSS-module animated browser/dots/card loaders (`src/components/uiverse/*`) & raw HTML pre-mount skeleton in `index.html` | `index.html`, `src/components/uiverse/*` | UI-only |
| 12 | **Waitlist Modal** | Marketing early-access waitlist signup modal | Triggered from `MarketingNav` / `HeroSection` / `DownloadBanner` (`WaitlistModal.tsx`) | Partially functional (local client state only) |

---

## Detailed Feature Breakdown

### 1. Fully Functional Additional Features
1. **V2 Marketing Landing Website (`src/marketing/*`)**: Accessible at `/` before entering the authenticated workspace. Uses GSAP + Framer Motion + architectural `SectionGuides`. Self-contained, no backend dependency.
2. **V1 Legacy Marketing & Interactive Sandbox (`src/components/Hero.tsx`, `InteractiveDemo.tsx`, etc.)**: Preserved V1 marketing sections and interactive demo widget.
3. **V1 Curriculum Sessions & Watchlist (`SessionsSection.tsx`, `WatchlistContext.tsx`, `WatchlistDrawer.tsx`)**: Allows browsing V1 curriculum tracks and saving sessions to a `localStorage`-backed watchlist.
4. **V1 Contact & Legal Modals (`ContactModal.tsx`, `LegalModal.tsx`)**: Provides Privacy/Terms reading and contact form submission UI.
5. **Local & Global Gamified Scoreboard (`ScoreboardCard.tsx`)**: Embedded inside `OverviewScreen.tsx` for both Free and Student/Pro tiers; dynamically ranks user XP against `LOCAL_SCOREBOARD_PEERS` and `GLOBAL_SCOREBOARD_LEADERS`.
6. **Daily Learning Quests & +75 XP Chest (`OverviewScreen.tsx`)**: Tracks daily reading, practice, and 15-minute focus completion in `WorkspaceContext`.
7. **Cookie Consent Banner (`CookieConsentCard.tsx`)**: Persists user cookie choice in `window.localStorage`.

### 2. Partially Functional Additional Features
1. **Interactive Card & UPI Checkout Simulator (`UpgradeCheckoutModal.tsx`)**: Validates card/UPI format client-side and activates local tier state; does **not** connect to a real payment gateway (Razorpay/Stripe).
2. **Waitlist Modal (`WaitlistModal.tsx`)**: Validates email client-side and shows confirmation state without sending to a backend endpoint.

### 3. UI-Only Additional Features
1. **Floating Mascot Companion (`MascotCompanion.tsx`)**: Decorative/interactive mascot helper widget.
2. **UIverse Loaders & Pre-Mount Skeleton (`src/components/uiverse/*`, `index.html`)**: Visual CSS loading animations and instant initial-paint skeleton.

### 4. Experimental / Unfinished Additional Features
1. **Org Track Switcher (`WORKSPACE_TRACKS` in `AppShell.tsx`)**: Switches top-left workspace label between `Engineering Org · Q4` and `Personal Growth OS` locally without multi-tenant backend data separation.

---

## Navigation & Preservation Notes
- **Navigation not covered by the 15 modules**: Landing anchor navigation (`#hero`, `#features`, `#how-it-works`, `#faq`, etc.) in `MarketingNav.tsx`.
- **Preservation Status**: All 12 additional features remain **100% untouched** and regression-safe.
