# Prabodha V2 Admin Portal — Permanent Session Context

**Repository:** `https://github.com/Niranjan/Prabodha.AI-Website`  
**Branch:** `main`  
**Status:** Track 1 (Reconnaissance) & Track 2 (Tool Discovery) in progress.

---

## Mandatory Session Checklist (Read Before Every Admin Session)
1. Read `docs/admin/ADMIN_CONTEXT.md` (this file).
2. Read `docs/admin/ADMIN_PRODUCT_SPEC.md` (once created in Track 3).
3. Read `docs/admin/ADMIN_RBAC_MATRIX.md` (once created in Track 3).
4. Read `docs/admin/ADMIN_DESIGN_GUIDELINES.md` (once created in Track 5).
5. Read `docs/admin/ADMIN_IMPLEMENTATION_PLAN.md` and `docs/admin/ADMIN_PROGRESS.md`.
6. Run `git status` and `git log -n 5 --oneline` to inspect latest changes and preserve unrelated work.
7. Check installed tools/skills (`TOOL_AND_SKILL_AUDIT.md`) before starting the active track.

---

## Non-Negotiable Architectural Rules
- **Two Separate Experiences**: Student/User Dashboard (`src/app/`) and Admin/Staff Portal (`src/admin/`) MUST remain separate in layout, navigation, routes, state, and permissions.
- **Never** treat the Admin Portal as a student dashboard with extra links, and **never** expose admin controls to student accounts.
- **Brand Continuity**: Reuse Prabodha's existing design tokens (`src/styles/tokens.css`), `ThemeContext` (light/dark), typography (`Manrope`, `Inter`, `JetBrains Mono`), and shared UI primitives (`src/components/ui/*`).
- **Security Honesty**: Because this repository is currently a frontend-only React/Vite app with no backend server, label any admin demo auth/data as **Demo / Development Only**, never pretend client-side `localStorage` checks are production security, and document backend requirements in `ADMIN_API_REQUIREMENTS.md`.
- **Git Safety**: Never auto-commit, auto-push, deploy, or modify unrelated files (`mobile-app/`, `src/marketing/*`, student features) without explicit user approval.
