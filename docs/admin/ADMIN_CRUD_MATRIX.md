# Prabodha V2 — Full Administrative CRUD Matrix

Every module supports explicit **Create, Read, Update, Delete/Archive, Publish/Unpublish, Activate/Deactivate**, gated by RBAC and wrapped in the mandatory Confirmation Engine.

| Domain / Entity | Create | Read / Search | Update | Publish / Activate | Archive / Delete / Suspend | Student-Facing Effect |
|---|---|---|---|---|---|---|
| **Subscription Plans** | New plan + quotas + features | List + filter + metric totals | Edit name, desc, monthly/annual price, trial, limits | Enable / Disable plan | Archive obsolete plan (preserves historical invoices) | Student pricing & `UpgradeCheckoutModal` + feature gates |
| **Student Subscriptions** | Grant complimentary plan | View plan, renewal, billing history | Upgrade, downgrade, extend, pause/resume | Activate / Resume | Cancel / Revoke access (requires typed confirm) | Student `planTier`, `isProAccess`, feature entitlements |
| **Coupons & Promotions** | Create fixed/% code + rules | List + redemption analytics | Edit limits, expiry, plan/stream restrictions | Enable / Disable code | Archive expired code | Student checkout validates & applies real discount |
| **Referrals & Rewards** | Create campaign & reward rules | Inspect referrals, conversions, fraud flags | Update referrer/referred rewards & min eligibility | Activate / Deactivate campaign | Reject fraudulent referral / Approve reward | Student referral rewards & eligibility logic |
| **Students & Accounts** | Create authorized learner | Search, filter, 14-tab profile | Edit profile, assign stream & cohort | Restore / Activate | Suspend account (requires reason + confirm) | Student login/access restriction & stream/cohort |
| **Streams & Cohorts** | Create stream / cohort | List streams & cohort enrollments | Edit subjects, career directions, batch size | Publish / Unpublish stream | Archive stream / cohort | Student stream selector (`StreamSelectorGrid`) & dashboard |
| **Curriculum & Content** | Create lesson/article/module | Filter by stream & stage | Edit body, metadata, version snapshot | Draft → Review → Approved → Published | Archive content (preserves student progress) | Student `LearnScreen` & Knowledge Hub |
| **Assessments & Questions** | Create assessment / question | View attempts & pass stats | Edit questions, difficulty, duration | Publish new version | Archive assessment | Student `AssessmentScreen` delivers published version |
| **Skills Taxonomy** | Add skill & target benchmark | Search by category | Edit target levels & career links | Activate / Deactivate | Archive skill | Student `SkillsScreen` & Growth Graph |
| **Career & Opportunities** | Create role / job listing | Filter by domain, level, mode | Edit requirements, comp, eligibility | Publish / Unpublish opportunity | Archive listing | Student `CareerScreen` & `JobsBoardPanel` |
| **Projects & Portfolio** | Create project template | Review public portfolio queue | Edit rubric & requirements | Verify / Approve public item | Flag / Reject public evidence | Student `ProjectsScreen` & `PortfolioScreen` |
| **AI Ops & Prompts** | Add prompt template | View usage, errors, health | Edit model limits & feature flags | Enable / Disable AI feature | Archive prompt | Student `MentorScreen` availability & behavior |
| **Community & Moderation** | Create announcement / event | View reports & room activity | Assign moderators, edit rooms | Publish announcement | Mute / Suspend user (audited) | Student `CommunityScreen` & announcements |
| **Notifications** | Create targeted campaign | View delivery log (demo) | Edit template & audience | Send / Schedule | Cancel campaign | Student in-app notification bell |
| **Staff, Roles & Settings** | Invite staff (Super Admin) | View staff, MFA, audit logs | Assign role (no self/super escalation) | Toggle feature flags | Revoke staff / Lock last Super Admin | Platform-wide behavior & access boundaries |
