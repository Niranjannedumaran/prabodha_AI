# Prabodha V2 Admin Portal — Gaps & Backend Dependencies

**Audit Date:** 2026-12-06  
**Repository:** `https://github.com/Niranjannedumaran/prabodha_AI`

---

## 1. What Can Be Implemented Immediately (Frontend Architecture & Operational UX)

1. **Portal Selection & Separate Auth Entry (`AuthPage` + `AdminAuth`)**:
   - Present clear **Student Portal** (`Continue as Student`) vs **Admin Portal** (`Admin Login`) choice preserving Prabodha branding, mascots, and themes.
   - Enforce strict client-side route separation (`/student/*` vs `/admin/*` mapped cleanly alongside existing hash routes) and show explicit **Access Denied / Unauthorized** UI if a student account attempts to enter `/admin/*`.
   - Clearly label the client-side admin demo accounts as **Development / Demo Only** (since no backend auth server exists in this repo).
2. **Separate `AdminAppShell` & Information Architecture**:
   - Dedicated left sidebar, top command bar, breadcrumbs, admin identity/role badge, and role-filtered navigation completely separate from the student `AppShell`.
   - Remove `'admin'` from student `AppShell` navigation/command palette so students never see admin controls.
3. **RBAC Guard Layer & Permission Matrix**:
   - Deny-by-default `hasPermission(role, resource, action)` utility, `AdminPermissionGuard` component, and role-scoped views for all 9 admin roles.
4. **Reusable Admin Component System**:
   - `AdminKpiCard`, `AdminDataTable` (search, sort, filter, pagination, column toggle, row selection, bulk actions), `AdminFilterBar`, `AdminBulkActionBar`, `AdminDetailPanel`, `AdminStatusBadge`, `AdminConfirmationDialog`, `AdminAuditTable`, `AdminEmptyState`.
5. **Operational Modules Grounded in Real Repo Data**:
   - **Overview Command Center**: Derived from `ACADEMIC_STREAMS`, `CAREER_ROLES`, `JOB_OPPORTUNITIES`, `KNOWLEDGE_ARTICLES`, `ASSESSMENTS`, and community data, with explicit metric definitions/sources.
   - **Students, Streams & Cohorts**: Directory, detail drawer (privacy-respecting tabs), stream configuration (supporting CS = Company Secretary, CA, Engineering, Medical, plus extensible streams).
   - **Curriculum, Assessments & Skills**: Draft → Review → Approved → Published workflows, question bank viewer, skill taxonomy.
   - **Career, Projects & Portfolio Reviews**: Opportunity/role catalog, portfolio verification queue.
   - **Community Moderation**: Reports queue, group/announcement governance, audited moderation actions with destructive confirmation.
   - **Governance, Audit Logs & Settings**: Role/permission matrix viewer, immutable local audit log stream, feature flags, and system health (honestly reflecting client/demo state).

---

## 2. What Requires Backend Support (Cannot Be Securely Enforced Frontend-Only)

1. **Real Authentication, MFA & Trusted Role Claims**:
   - Server-issued `HttpOnly` / `Secure` session cookies or signed JWTs with server-verified `role` and `permissions` claims, MFA enforcement for Super Admin / Platform Admin, and session revocation.
2. **Server-Side Authorization & Data Isolation**:
   - Every `/api/admin/*` endpoint must enforce RBAC, deny-by-default, IDOR protection, and rate limiting. Client-side route guards are UX only.
3. **Database Persistence & Real Telemetry**:
   - Persistent storage for students, cohorts, curriculum versions, assessment attempts, moderation decisions, audit logs, and real event analytics.
4. **Real AI Provider & Payment Gateways**:
   - Server-side LLM proxy (never exposing API keys to the browser), real token/cost metering, and Razorpay/Stripe webhook reconciliation.
5. **Outbound Notifications**:
   - Email, push, and WhatsApp campaign delivery workers.
