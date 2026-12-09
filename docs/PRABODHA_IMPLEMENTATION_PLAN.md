# Prabodha AI — Frontend Implementation Plan

**Date:** 2026-12-09  
**Scope:** Frontend/UI/UX only — no backend changes

## Implementation Batches

### Batch 1 — Critical Defects (Frontend Logic Fixes)

| # | Issue | File | Fix | Risk |
|---|-------|------|-----|------|
| 1 | Roadmap XP awarded on un-complete | `src/context/WorkspaceContext.tsx` | Check `wasDone` before awarding XP | Low |
| 2 | AI prompt denominator hardcoded to 5, actual is 3 | `src/context/WorkspaceContext.tsx` + `src/app/screens/OverviewScreen.tsx` | Use constant for max free prompts | Low |
| 3 | Corrupted localStorage not cleared on parse failure | `src/context/WorkspaceContext.tsx` + `src/store/AppDataStore.ts` | Remove key on JSON.parse failure | Low |
| 4 | Unrevoked ObjectURLs in getPreviewUrl | `src/services/resourceService.ts` | Document caller responsibility / revoke | Low |
| 5 | toggleBookmark bypasses mockApi/audit | `src/services/resourceService.ts` | Route through mockApi with actor | Medium |
| 6 | sendMentorMessage stale closure | `src/context/WorkspaceContext.tsx` | Add `profile` to deps or use ref | Low |
| 7 | saveAppDataStore no try/catch | `src/store/AppDataStore.ts` | Wrap setItem in try/catch | Low |
| 8 | Theme doesn't listen for OS media query changes | `src/context/ThemeContext.tsx` | Add matchMedia change listener | Low |
| 9 | WatchlistContext no error boundary | `src/context/WatchlistContext.tsx` | Add try/catch for JSON.parse | Low |
| 10 | parseHashRoute error code parsing fragile | `src/context/WorkspaceContext.tsx` | Validate code before type assertion | Low |
| 11 | AdminCoupons hardcodes startsAt | `src/admin/monetization/AdminMonetization.tsx` | Use current date or make configurable | Low |

### Batch 2 — Design Consistency (UI/UX Corrections)

| # | Issue | File(s) | Fix | Risk |
|---|-------|---------|-----|------|
| 12 | Button press states inconsistent | `src/components/ui/Button.tsx` | Add active scale + shadow adjustment | Low |
| 13 | Tab indicator not smooth | `src/components/ui/DisplayPrimitives.tsx` (Tabs) | Add Framer Motion layout animation | Low |
| 14 | No required field indicators | `src/components/ui/FormControls.tsx` | Add asterisk/required indicator | Low |
| 15 | No show/hide password | `src/components/ui/FormControls.tsx` (Input) | Add password toggle | Low |
| 16 | No tooltip system | `src/components/ui/` | Add Tooltip component | Low |
| 17 | No ARIA live regions for toasts | `src/components/system/NotificationToast.tsx` | Add aria-live="polite" | Low |
| 18 | Inconsistent empty states | Multiple screens | Standardize EmptyState usage | Low |
| 19 | Form validation inconsistent | Multiple screens | Standardize inline validation | Low |

### Batch 3 — Motion System (13 Principles)

| # | Principle | Location(s) | Implementation | Risk |
|---|-----------|-------------|----------------|------|
| 20 | P01 Button Press | All Button variants | Active scale + shadow on press | Low |
| 21 | P02 Tab Indicator | Tabs component | Layout animation on tab change | Low |
| 22 | P03 Number Counter | KPI cards, progress bars | Animated number transitions | Low |
| 23 | P04 Expanding Cards | FAQ, expandable sections | Smooth height transitions | Low |
| 24 | P05 Magnetic Buttons | Primary CTAs (desktop only) | Subtle pointer proximity movement | Low |
| 25 | P06 Mouse Spotlight | Feature cards, hero sections | Subtle pointer-following glow | Low |
| 26 | P07 Icon Morphing | Menu/close, plus/minus, play/pause | Smooth icon transitions | Low |
| 27 | P08 Expanding Buttons | Search, secondary actions | Expand to reveal label/input | Low |
| 28 | P09 Slide Direction | Screen transitions, modals | Directional slide based on navigation | Low |
| 29 | P10 Animated Sorting | Admin tables, skill matrix | Smooth reorder on sort | Low |
| 30 | P11 Drag and Drop | File uploads, reorderable cards | Drag state + drop target | Medium |
| 31 | P12 Interruptible Animations | All animations | Abort previous animation on new action | Low |
| 32 | P13 Animated Undo | Delete/archive/dismiss actions | Toast with undo option | Medium |

### Batch 4 — Advanced Interaction Improvements

| # | Improvement | File(s) | Notes |
|---|-------------|---------|-------|
| 33 | Form schema validation | Multiple forms | Add lightweight validation |
| 34 | Better search interactions | CommandPalette, AdminDataTable | Debounce, keyboard nav |
| 35 | Better table interactions | AdminDataTable | Row hover, keyboard selection |
| 36 | Improved loading states | Multiple screens | Consistent skeletons |
| 37 | Optimistic updates | toggleRoadmapTask, toggleProjectTask | Immediate UI update, rollback on failure |

### Batch 5 — Performance & Accessibility

| # | Improvement | File(s) | Notes |
|---|-------------|---------|-------|
| 38 | Font-display swap | index.html | Add font-display: swap |
| 39 | ARIA live regions | NotificationToast, toasts | aria-live="polite" |
| 40 | Focus trap verification | Dialog, Drawer | Ensure focus stays in modal |
| 41 | Color contrast audit | All components | Verify WCAG AA |
| 42 | Event listener cleanup | All useEffect | Verify cleanup |

### Batch 6 — Final Regression & Polish

| # | Task | Notes |
|---|------|-------|
| 43 | Run TypeScript check | `npx tsc --noEmit` |
| 44 | Run build | `npm run build` |
| 45 | Compare screenshots | Before/after visual comparison |
| 46 | Test all routes | Verify navigation works |
| 47 | Test light/dark mode | Verify theme switching |
| 48 | Test mobile/responsive | Verify breakpoints |

---

## File-Level Change Plan

### Core Context/State Files
1. `src/context/WorkspaceContext.tsx` — Fixes #1, #2, #3, #6
2. `src/store/AppDataStore.ts` — Fixes #3, #7
3. `src/context/ThemeContext.tsx` — Fix #8
4. `src/context/WatchlistContext.tsx` — Fix #9

### Service Files
5. `src/services/resourceService.ts` — Fixes #4, #5

### UI Component Files
6. `src/components/ui/Button.tsx` — Fixes #12, #20 (P01)
7. `src/components/ui/DisplayPrimitives.tsx` — Fixes #13, #14 (P02)
8. `src/components/ui/FormControls.tsx` — Fixes #14, #15
9. `src/components/ui/Overlays.tsx` — Fix #16 (Tooltip)
10. `src/components/system/NotificationToast.tsx` — Fix #17

### Admin Files
11. `src/admin/monetization/AdminMonetization.tsx` — Fix #11
12. `src/admin/shared/AdminComponents.tsx` — Fix #19 (table consistency)

### Documentation
13. `docs/PRABODHA_MOTION_SYSTEM.md` — Motion system documentation
14. `docs/PRABODHA_IMPLEMENTATION_REPORT.md` — Final report

---

## Risk Assessment

- **Low risk:** Visual-only changes, logic fixes with clear intent, adding try/catch
- **Medium risk:** Routing mockApi through toggleBookmark, drag-and-drop implementation
- **High risk:** None identified for frontend-only scope

---

## Testing Strategy

1. TypeScript check: `npx tsc --noEmit`
2. Build: `npm run build`
3. Visual inspection of all routes
4. Light/dark mode testing
5. Mobile/responsive testing at 320px–1920px
6. Keyboard navigation testing
7. Reduced-motion testing
