# Prabodha V2 Admin Portal — Known Limitations

1. **Frontend-Only Demo Auth**: `AdminAuthContext` uses `localStorage` (`prabodha_admin_demo_session_v1`) for demo purposes. Real production admin security requires server-verified sessions and MFA.
2. **In-Memory / Local State**: Changes made in `AdminStudents`, `AdminCohorts`, `AdminCurriculum`, `AdminCommunity`, `AdminStaff`, and `AdminAuditLogs` persist only for the current React session unless backed by a database API.
3. **Simulated AI & Billing**: `AdminAIOps` reflects the local simulated generator mode, and `AdminSubscriptions` is visibly labeled as a Demo Checkout Simulator.
4. **Mobbin Plugin Not Installed**: Mobbin MCP was not installed by the user; UX patterns (sidebar grouping, command/search bar, slide-over detail drawer, RBAC matrix, confirmation modals) were designed using established enterprise SaaS/IAM principles within Prabodha's `tokens.css` system.
