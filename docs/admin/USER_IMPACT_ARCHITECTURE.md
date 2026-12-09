# Prabodha V2 — User-Impact Dependency & Propagation Architecture

## 1. End-to-End Authoritative Data Flow

```
ADMIN PORTAL (AdminAuthContext + Confirmation Engine)
    ↓  (Authenticated Staff Cookie + CSRF/Role Check)
ADMIN REST APIs (/api/admin/*)
    ↓  (Input Validation + RBAC + ACID Transaction + Audit Log)
SHARED SQLITE DATABASE (server/prabodha.db)
    ↓  (Immediate Persistence + Cache Invalidation)
STUDENT REST APIs (/api/student/*)
    ↓  (Authenticated Student Session + Account Status Check)
STUDENT PORTAL (WorkspaceContext + Checkout + Learn + Career + Assessment)
```

---

## 2. User-Impact Dependency Matrix

| Admin Action | Database Tables Mutated | Student API / Endpoint Affected | Immediate Student Experience Impact |
|---|---|---|---|
| **Create / Edit / Price Subscription Plan** | `subscription_plans`, `audit_logs` | `GET /api/student/catalog` | Student `UpgradeCheckoutModal` & `SettingsScreen` render updated plans & prices; old `subscription_invoices` remain immutable. |
| **Assign / Upgrade / Pause / Revoke Student Plan** | `student_subscriptions`, `students`, `audit_logs` | `GET /api/student/bootstrap` | Student `planTier` and `isProAccess` update on next poll/refresh; revoked users lose Pro access. |
| **Create / Toggle Coupon** | `coupons`, `audit_logs` | `POST /api/student/checkout/validate-coupon` | Student checkout validates expiry, max redemptions, plan/stream eligibility, and computes exact discount. |
| **Update Referral Campaign / Approve Reward** | `referral_campaigns`, `referrals`, `audit_logs` | `GET /api/student/referrals`, `POST /api/student/referrals/apply` | Student referral banner/eligibility & reward credits reflect updated rules; fraud-flagged referrals are blocked. |
| **Suspend / Restore Student Account** | `students`, `sessions`, `audit_logs` | `POST /api/auth/login`, `GET /api/student/bootstrap` | Suspended student is blocked from signing in / accessing workspace with clear policy notice. |
| **Edit / Publish Stream or Subject** | `streams`, `audit_logs` | `GET /api/student/catalog` | Student `StreamSelectorGrid`, `OverviewScreen`, and `LearnScreen` reflect updated stream metadata. |
| **Publish / Archive Curriculum Module** | `curriculum_items`, `audit_logs` | `GET /api/student/catalog` | Published modules appear in `LearnScreen`; archived modules disappear while preserving `student_progress`. |
| **Publish Assessment Version** | `assessments`, `audit_logs` | `GET /api/student/catalog` | New attempts receive the updated assessment version; historical `assessment_attempts` keep their immutable score/snapshot. |
| **Publish / Unpublish Job Opportunity** | `job_opportunities`, `audit_logs` | `GET /api/student/catalog` | `JobsBoardPanel` immediately adds/removes the opportunity. |
| **Verify / Flag Public Portfolio Item** | `portfolio_reviews`, `audit_logs` | `GET /api/student/bootstrap` | Verification badge updates on student's public portfolio item. |
| **Publish Announcement / Toggle Feature Flag** | `notifications`, `platform_settings`, `audit_logs` | `GET /api/student/bootstrap` | Student notification bell & feature availability update immediately. |
