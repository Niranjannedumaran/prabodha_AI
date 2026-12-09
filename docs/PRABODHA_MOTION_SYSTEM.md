# Prabodha AI — Motion System Documentation

**Date:** 2026-12-09  
**Scope:** Frontend motion and animation system

## Motion Philosophy

**Same design. Same layout. Only motion changes.**

Prabodha AI is a professional learning, career development, and competitive-exam platform. Motion should feel modern, dependable, intelligent, and professional — never like an arcade game or animated marketing template.

Every animation must have a reason. Animations are subtle, interruptible, and respect `prefers-reduced-motion`.

## Motion Tokens (based on existing Framer Motion + GSAP architecture)

| Token | Value | Usage |
|-------|-------|-------|
| `--motion-fast` | 0.15s | Button press, hover, toggle |
| `--motion-standard` | 0.25s | Page transitions, modal open/close |
| `--motion-slow` | 0.4s | Card expansion, list reordering |
| `--ease-standard` | `cubic-bezier(0.4, 0, 0.2, 1)` | Standard easing |
| `--ease-emphasized` | `cubic-bezier(0.175, 0.885, 0.32, 1.275)` | Entrance/exit emphasis |
| `--ease-press` | `cubic-bezier(0.2, 0, 0, 1)` | Button press |
| `--spring-gentle` | `{ type: 'spring', stiffness: 300, damping: 30 }` | Gentle spring |
| `--spring-responsive` | `{ type: 'spring', stiffness: 400, damping: 28 }` | Responsive spring |

## The 13 Motion Principles — Implementation Plan

| # | Principle | Where Applied | Status |
|---|-----------|---------------|--------|
| P01 | Button Press | All Button variants | Planned |
| P02 | Tab Indicator | Tabs component | Planned |
| P03 | Number Counter | KPI cards, progress, XP | Planned |
| P04 | Expanding Cards | FAQ, expandable sections | Planned |
| P05 | Magnetic Buttons | Primary CTAs (desktop) | Planned |
| P06 | Mouse Spotlight | Feature cards, hero | Planned |
| P07 | Icon Morphing | Menu/close, plus/minus, play/pause | Planned |
| P08 | Expanding Buttons | Search, secondary actions | Planned |
| P09 | Slide Direction | Screen transitions, modals | Planned |
| P10 | Animated Sorting | Admin tables, skill matrix | Planned |
| P11 | Drag and Drop | File uploads, reorderable cards | Planned |
| P12 | Interruptible Animations | All animations | Planned |
| P13 | Animated Undo | Delete/archive/dismiss | Planned |

## Performance Standards

- Prefer `transform` and `opacity` for animations (compositor-friendly)
- Avoid layout-triggering properties (width, height, top, left)
- Use animation lifecycle cleanup (`useEffect` return)
- Avoid continuous/infinite animations except ambient background
- Respect `prefers-reduced-motion` — substitute with opacity or immediate state
- No animations on touch devices where they interfere with interaction

## Accessibility Standards

- All animated components must be keyboard accessible
- Reduced motion must not break functionality
- Focus management must work during transitions
- Screen readers must not be confused by animated content
- ARIA live regions for dynamic announcements
