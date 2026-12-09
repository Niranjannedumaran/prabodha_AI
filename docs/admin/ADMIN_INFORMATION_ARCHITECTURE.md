# Prabodha V2 Admin Portal — Information Architecture & Routes

All Admin routes live under `#/admin/<section>` (and `/admin/*` pathname awareness) inside `AdminAppShell`, completely isolated from `#/app/*`.

## Navigation Hierarchy

1. **Overview** (`#/admin/overview`)
   - Role-aware Operational Command Center, KPIs with metric definitions, Pending Queues, System Alerts, Recent Admin Activity.
2. **People**
   - **Students** (`#/admin/students`): Searchable/filterable learner directory, cohort/stream filters, privacy-respecting Student Detail Drawer (Overview, Profile, Learning, Skills, Assessments, Roadmap, Projects, Career, Activity, Support).
   - **Cohorts** (`#/admin/cohorts`): Cohort creation, stream assignment, enrollment monitoring.
3. **Academics**
   - **Streams** (`#/admin/streams`): Manage `cs` (Company Secretary), `ca` (Chartered Accountancy), `engineering`, `medical`, and extensible streams.
   - **Curriculum & Content** (`#/admin/curriculum`): Knowledge Hub articles/guides/videos, Draft → Review → Approved → Published → Archived workflow.
   - **Assessments** (`#/admin/assessments`): Question banks, difficulty levels, availability, attempt analytics.
   - **Skills Taxonomy** (`#/admin/skills`): Skill categories, verification states, career/content mappings.
4. **Career & Growth**
   - **Career & Jobs** (`#/admin/career`): Career pathways, job opportunity catalog, project templates, public portfolio verification queue.
5. **AI & Community**
   - **AI Operations** (`#/admin/ai-ops`): Simulated AI Tutor/Agent health, prompt template governance, safety incident queue (no API keys exposed, no unlogged private chat access).
   - **Community Moderation** (`#/admin/community`): Reported content/users queue, room/group governance, audited mute/suspend/archive actions.
6. **Engagement & Insights**
   - **Notifications** (`#/admin/notifications`): In-app announcements, stream/cohort-targeted campaigns (labeled local/simulated until backend push/email exists).
   - **Platform Analytics** (`#/admin/analytics`): Stream comparisons, completion trends, skill distribution, retention (clearly labeled with data source).
   - **Subscriptions (Demo)** (`#/admin/subscriptions`): Plan tiers & entitlements (`Free`, `Student -30%`, `Pro`) — visibly labeled **Demo Simulator**.
7. **Governance & Platform**
   - **Staff & Roles** (`#/admin/staff`): Admin staff directory, role assignments, RBAC matrix viewer.
   - **Audit Logs** (`#/admin/audit`): Filterable administrative action history, sensitive access logs, export history.
   - **Platform Settings** (`#/admin/settings`): Feature flags, environment/service health, maintenance controls.
