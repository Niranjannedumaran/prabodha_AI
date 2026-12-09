# Prabodha V2 — Complete Admin Functionality Audit

**Audit Date:** 2026-12-07  
**Scope:** Every route, form, table, modal, confirmation, and student-facing propagation link in `src/admin/`.

---

## 1. Comprehensive 22-Section Audit Matrix

| Section | Existing UI | Missing Logic (Before This Pass) | CRUD | Validation | Persistence | Student Impact |
|---|---|---|---|---|---|---|
| **01. Overview** | KPIs, Stream coverage, Queues, Audit snippet | Mascot integration, remove dev labels | Read | N/A | `AppDataStore` | Reflects live totals |
| **02. Students** | Directory, Add Student, Detail Drawer, Bulk | Full profile edit, archive student, referral/sub tabs | Full CRUD | Email/Name | `AppDataStore` | Suspend/Restore, Stream, Plan |
| **03. Staff / Admin Users** | Staff table + role selector | Add staff invite, suspend staff | Create/Edit | Last Super Admin lock | `AppDataStore` | RBAC permissions |
| **04. Cohorts** | Cohort table + Create | Edit/Archive cohort | Create/Edit/Archive | Name required | `AppDataStore` | Student cohort assignment |
| **05. Streams** | Stream table + Edit tagline + Publish | Create stream, edit subjects/directions | Full CRUD | Slug/Name | `AppDataStore` | `StreamSelectorGrid` |
| **06. Curriculum & Content** | Add Draft, Publish/Archive | Edit module, sections/objectives, reorder, unpublish, preview | Full CRUD | Title/Stream | `AppDataStore` | `LearnScreen` |
| **07. Assessments** | Create + Publish/Archive | Edit assessment, duplicate, passing %, attempt limits, preview | Full CRUD | Title/Duration | `AppDataStore` | `AssessmentScreen` |
| **08. Question Bank** | Count only | Create/edit/reorder MCQ questions, options, explanations, marks | Full CRUD | 2+ options, answer | `AppDataStore` | Assessment questions |
| **09. Skills Taxonomy** | Read-only table | Create/edit/retire skills, category, verification method, mappings | Full CRUD | Name/Target % | `AppDataStore` | `SkillsScreen` & Graph |
| **10. Career & Portfolio** | Jobs create/toggle, Portfolio verify | Edit role/job, archive job, reject/request-changes portfolio | Full CRUD | Title/Company | `AppDataStore` | `JobsBoardPanel` & Portfolio |
| **11. AI Operations** | Read-only KPIs | Edit free turn limit, toggle AI Tutor, prompt templates | Edit/Toggle | Numeric bounds | `AppDataStore` | `MentorScreen` limits |
| **12. Community Moderation** | Resolve / Suspend report | Group/room visibility toggle, appeals | Moderate | Reason required | `AppDataStore` | `CommunityScreen` |
| **13. Notifications** | Create & list | Edit, delete, stream/cohort targeting, preview, send | Full CRUD | Title/Audience | `AppDataStore` | Notification Bell |
| **14. Subscriptions** | Student sub assign/pause/revoke | Upgrade/downgrade, extend renewal, complimentary toggle | Full CRUD | Plan exists | `AppDataStore` | Student `planTier` & Pro |
| **15. Plans & Pricing** | Create/Edit price/Disable/Archive | Duplicate plan, edit features/quotas, preview | Full CRUD | Slug unique, >=0 | `AppDataStore` | `UpgradeCheckoutModal` |
| **16. Payments & Billing** | Invoice table | Filter by status, refund simulation (audited) | Read/Refund | Reason required | `AppDataStore` | Student invoice history |
| **17. Coupons & Promotions** | Create/Disable | Edit discount/expiry/limits, archive | Full CRUD | Code unique | `AppDataStore` | Checkout coupon discount |
| **18. Referrals & Rewards** | Basic campaign + approve/reject | **5-for-15% rule engine**, repeat/stacking flags, reward wallet | Full CRUD | Self/dup guard | `AppDataStore` | **Refer & Earn + Checkout** |
| **19. Analytics & Reports** | Stream/Plan filter + Export | Calculated referral/revenue/assessment metrics | Read/Export | RBAC gated | `AppDataStore` | N/A |
| **20. Roles & Permissions** | Inline in Staff | Dedicated RBAC Matrix viewer | Read | Deny-by-default | `rbac.ts` | Admin access |
| **21. Audit Logs** | Table + JSON export | Filter by resource/severity | Read/Export | Immutable | `AppDataStore` | Governance trail |
| **22. Platform Settings** | Feature flag switches | Reset store utility, remove dev wording | Edit/Reset | RBAC gated | `AppDataStore` | Platform-wide flags |

---

## 2. User-Facing Terminology Cleanup
All user-facing occurrences of `Demo`, `Demo Only`, `DEMO / SIMULATED DATA`, `Simulated`, `Mock`, `Prototype`, and `Dev` are replaced with clean product copy (`Authorized Staff Access`, `Prabodha Admin`, `Live Workspace`, `Preview`, `Local Session`).
