# Prabodha V2 Admin Portal — Product Specification (Track 3)

**Product:** Prabodha AI V2 Administration Portal  
**Namespace:** `/admin/*` (Hash: `#/admin/*`) — completely separate from Student Workspace (`#/app/*`)

---

## 1. Two-Portal Architecture & Separation Mandate
1. **Student Portal (`#/app/*`)**: Personal learning, growth graph, skills, career studio, community, and personal settings. Zero admin navigation or controls.
2. **Admin Portal (`#/admin/*`)**: Dedicated `AdminAppShell` with its own sidebar, top command bar, breadcrumbs, role badge, RBAC route guards, and operational workflows.
3. **Portal Selection Entry (`AuthPage` + `AdminAuthPage`)**:
   - **Option A — Student Portal (`Continue as Student`)**: Leads to existing student login/signup & student workspace.
   - **Option B — Admin Portal (`Admin Login`)**: Leads to dedicated administrative sign-in.
   - **Authorization Rule**: Selecting `Admin Login` NEVER grants admin privileges. Account role must be verified. Ordinary student accounts attempting `/admin/*` receive a clear **Access Denied (403)** screen.
   - **Demo-Only Notice**: Because no backend server exists in this repository yet, demo admin accounts are clearly marked **Development / Demo Only** and kept isolated from student accounts.

---

## 2. Administrator Personas & Roles
Evaluated for real operational utility on Prabodha:
1. **Super Admin (`super_admin`)**: Full platform governance, staff/role provisioning, system settings, feature flags, audit logs.
2. **Platform Admin (`platform_admin`)**: Day-to-day operations across students, streams, curriculum, career, and community; cannot promote Super Admins or alter root security secrets.
3. **Academic Operations Manager (`academic_ops`)**: Manages Streams (`cs` Company Secretary, `ca`, `engineering`, `medical`, plus extensible streams), cohorts, curriculum, and assessments.
4. **Content Manager (`content_manager`)**: Creates/reviews/publishes Knowledge Hub articles, guides, videos, and stream learning modules.
5. **Assessment Manager (`assessment_manager`)**: Manages question banks, difficulty tiers, assessment availability, and score reports.
6. **Career & Placement Manager (`career_manager`)**: Manages career pathways, job opportunities, project templates, and public portfolio verification queues.
7. **Community Moderator (`moderator`)**: Reviews reported messages/users, manages community rooms/announcements, executes audited mute/suspend actions.
8. **Student Support Agent (`support_agent`)**: Assists learners with account status, enrollment/stream calibration, and support tickets (no private AI chat access without logged justification).
9. **Read-Only Analyst (`analyst`)**: Views aggregated platform analytics, completion trends, and reports (no PII exports, no destructive actions).

---

## 3. Core Operational Workflows & Metric Governance
Every KPI on `AdminOverview` must declare:
- **Definition**, **Time Window**, **Source**, **Aggregation Method**, and **Permission Requirement**.
- **Privacy Guard**: Private AI Mentor chats and private portfolio evidence items are hidden from admin views by default.
- **Destructive Action Guard**: Account suspension, role changes, content archival, and moderation bans require explicit confirmation (`AdminConfirmationDialog`) and write an entry to the Audit Log.
