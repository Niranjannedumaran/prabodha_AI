# Prabodha V2 Admin Portal — RBAC Permission Matrix

**Model:** Deny-by-default. Every admin route and action checks `hasPermission(role, resource, action)`.

## Role-to-Capability Matrix

| Resource / Capability | `super_admin` | `platform_admin` | `academic_ops` | `content_manager` | `assessment_manager` | `career_manager` | `moderator` | `support_agent` | `analyst` |
|---|---|---|---|---|---|---|---|---|---|
| **Admin Overview** | Full | Full | Scoped | Scoped | Scoped | Scoped | Scoped | Scoped | Read-only |
| **Students (PII & Status)** | Full | Full | Assigned Stream | No | Aggregated | Aggregated | Limited (Report) | Support View | Aggregated Only |
| **Cohorts** | Full | Full | Full | Read-only | Read-only | No | No | Read-only | Read-only |
| **Streams** | Full | Full | Full | Read-only | Read-only | Read-only | No | No | Read-only |
| **Curriculum & Content** | Full | Full | Approve/Publish | Draft/Review/Publish | Read-only | No | No | No | Read-only |
| **Assessments & Q-Bank** | Full | Full | Full | Limited | Full | No | No | No | Read-only |
| **Skills Taxonomy** | Full | Full | Full | Read-only | Map | Map | No | No | Read-only |
| **Career, Jobs & Portfolio** | Full | Full | Read-only | No | No | Full | No | No | Read-only |
| **AI Ops (Health/Prompts)** | Full | Full | Read-only | Prompt Review | No | No | Safety Queue | No | Telemetry Only |
| **Community Moderation** | Full | Full | No | No | No | No | Full (Audited) | Escalate | Aggregated |
| **Notifications / Campaigns** | Full | Full | Stream Scope | No | No | Career Scope | Announcements | No | Read-only |
| **Analytics & Reports** | Full + Export | Full + Export | Stream + Export | Content Metrics | Assessment Metrics | Career Metrics | Safety Metrics | No | Full (Aggregated) |
| **Subscriptions (Demo)** | Full | View | No | No | No | No | No | Support View | Aggregated |
| **Staff & Role Assignment** | Full | Invite Non-Super | No | No | No | No | No | No | No |
| **Audit Logs** | Full | Full | Own Scope | No | No | No | Moderation Logs | Own Logs | No |
| **Platform Settings & Flags** | Full | Feature Flags | No | No | No | No | No | No | No |

## Critical Invariants
1. **Student accounts (`role: 'student'`)** have **zero** permissions in the Admin RBAC matrix and are blocked from `#/admin/*` with a 403 Unauthorized screen.
2. **Privilege Escalation Prevention**: Only `super_admin` can assign or modify `super_admin` or `platform_admin` roles.
3. **Audit Logging**: Every mutating action (`publish`, `suspend`, `role_change`, `flag_toggle`, `export`) appends an immutable audit event with actor, role, target, timestamp, and reason.
