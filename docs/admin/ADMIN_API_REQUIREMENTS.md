# Prabodha V2 Admin Portal — Backend & API Requirements

Because this repository is currently a frontend-only React + Vite SPA, the following backend contracts are required before production deployment:

## 1. Authentication & Session Security
- `POST /api/admin/auth/login` — Verifies staff credentials + MFA (TOTP/WebAuthn), sets `HttpOnly`, `Secure`, `SameSite=Strict` session cookie, returns `{ id, name, email, role, permissions }`.
- `POST /api/admin/auth/logout` — Revokes server session & invalidates refresh token.
- `GET /api/admin/auth/me` — Server-validated identity & permissions (never trust client `localStorage` claims).

## 2. Authorization & Governance Middleware
- Deny-by-default RBAC middleware checking `hasPermission(session.role, resource, action)` on every `/api/admin/*` route.
- Separate database/API namespace from `/api/student/*`.
- Rate limiting on login, exports, and bulk mutations; CSRF token validation on all state-changing requests.

## 3. Core Operational Endpoints
- `GET /api/admin/overview` — Aggregated KPIs with defined time windows (`24h`, `7d`, `30d`).
- `GET /api/admin/students`, `PATCH /api/admin/students/:id/status` — Paginated directory + audited account suspend/reactivate.
- `GET/POST/PATCH /api/admin/cohorts`, `/api/admin/streams`, `/api/admin/curriculum`, `/api/admin/assessments`.
- `GET/POST /api/admin/community/reports/:id/resolve|suspend` — Audited moderation decisions.
- `GET /api/admin/audit-logs`, `POST /api/admin/staff/:id/role` (Super Admin only for `super_admin`/`platform_admin` changes).
- `POST /api/admin/ai/proxy` — Server-side LLM gateway (never expose provider API keys to browser).
