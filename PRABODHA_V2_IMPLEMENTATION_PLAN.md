# PRABODHA AI V2 — AUTHORIZED IMPLEMENTATION PLAN

> **Scope:** Implement missing and incomplete features across the **15 Official Prabodha V2 Modules** and introduce the **4 Primary Academic Streams** (`Computer Science (CS)`, `Chartered Accountancy (CA)`, `Engineering`, `Medical`).
> **Exclusion:** All 12 additional features documented in `PRABODHA_EXISTING_ADDITIONAL_FEATURES.md` are **explicitly excluded** from modification.

---

## 1. Academic Stream System (`cs` | `ca` | `engineering` | `medical`)
- **State (`WorkspaceContext.tsx`)**: Add `academicStream: AcademicStream` (`'cs' | 'ca' | 'engineering' | 'medical'`), persisted in `localStorage`, switchable via `setAcademicStream(stream)` **without** erasing user skills, XP, badges, roadmap, or history.
- **Stream Registry (`src/data/streamsData.ts`)**: Define rich metadata per stream:
  - **Computer Science (`cs`)**: Programming, DSA, Web/Backend, Databases, AI/ML, Coding Assessments, Technical Interviews.
  - **Chartered Accountancy (`ca`)**: Accounting, Auditing, Taxation, Financial Reporting (Ind AS), Corporate Laws, Cost & Management Accounting, CA Foundation/Intermediate/Final.
  - **Engineering (`engineering`)**: Engineering Fundamentals, Mechanics/Circuits/Systems, Engineering Mathematics, Technical Aptitude, Practical Engineering Projects (distinct from CS!).
  - **Medical (`medical`)**: Biology, Human Anatomy & Physiology, Pharmacology, Clinical Knowledge, Subject-wise & NEET/INICET Assessments.
- **Onboarding & Switching**:
  - Add Stream Selection step inside `SignupSplashModal.tsx` (new user onboarding).
  - Add 1-click Stream Switcher inside `ProfileScreen.tsx`, `SettingsScreen.tsx`, and `OverviewScreen.tsx` stream banner so users can switch anytime without re-onboarding.
- **Dynamic Stream Personalization**:
  - `OverviewScreen.tsx`: Stream-aware priority recommendation, subject focus, and target role suggestions.
  - `LearnScreen.tsx`: Stream-filtered & stream-highlighted curated articles, courses, and study topics (preserving existing CS resources and adding CA, Engineering, and Medical tracks).
  - `AssessmentScreen.tsx`: Stream-specific domain knowledge tests (CA Taxation/Audit, Engineering Math/Mechanics, Medical Anatomy/Pharmacology, CS Architecture).
  - `CareerScreen.tsx` & `RoadmapScreen.tsx`: Stream-aligned career recommendations and study schedule/revision planner.

---

## 2. Official 15-Module Gap Implementations

| Priority | Module | Gaps to Implement | Reuse / New Components |
|---|---|---|---|
| 1 | **M01 — Profile** | Short/long-term **Goal Management**, **Work Experience Timeline**, **Certifications Manager**, **Document Upload Queue**, **Stream Selector** | Extend `ProfileScreen.tsx` + `SignupSplashModal.tsx` |
| 2 | **M02 — Career Discovery** | **Career Aptitude Mini-Assessment**, **Salary & Market Demand Insights**, **Career Progression Ladder**, **Industry Exploration** | Extend `CareerScreen.tsx` |
| 3 | **M03 — Skill & Assessment** | **Stream Domain Tests** (CA/Eng/Med/CS), **Logical Reasoning Test**, **AI Quick-Quiz Generator**, **Assessment History Log** | Extend `AssessmentScreen.tsx` |
| 4 | **M04 — Growth Roadmap** | **Daily / Weekly / Monthly Study Schedule**, **Revision Planner**, **Per-Phase Deadlines & Resource Links**, **Adaptive Reprioritize** | Extend `RoadmapScreen.tsx` |
| 5 | **M05 — AI Learning Assistant** | **Interactive Flashcards Deck**, **AI Notes Summarizer**, **Image Attachment Preview**, **Multilingual Selector** (`EN / HI / TA`), **Saved Threads Filter**, **Skill Depth Toggle** | Extend `MentorScreen.tsx` & `LearnScreen.tsx` |
| 6 | **M06 — Project & Portfolio** | **GitHub Repo URL Connector**, **Mock Repository Health Analysis**, **1-Click README Generator**, **AI Deliverable Review**, **Difficulty Filter** | Extend `ProjectsScreen.tsx` |
| 7 | **M07 — Resume Intelligence** | **ATS Score & Keyword Gap Breakdown**, **Cover Letter Generator**, **LinkedIn Headline/About Optimizer**, **Custom Resume Version Cloning** | Extend `ResumeBuilderPanel.tsx` |
| 8 | **M08 — Interview Preparation** | **Technical / HR / Behavioral (STAR) / Coding** modes, **Company Prep Selector**, **Clarity & Structure Heuristic Score**, **Interview History Log** | Extend `InterviewPrepPanel.tsx` |
| 9 | **M09 — Job & Opportunity** | **Job Detail Modal** with Company Snapshot & Eligibility Check, **Resume-to-Job Match**, **Job Alerts Toggle**, **Source Labels** | Extend `JobsBoardPanel.tsx` |
| 10 | **M10 — Personal AI Agent** | **AI Agent Mode** inside `MentorScreen.tsx`: **Multi-Step Task Planner**, **Execution Progress**, **Scheduled Tasks**, **Task History**, **Approval Confirmation** | New `src/app/components/AgentTaskRunner.tsx` |
| 11 | **M11 — Growth Analytics** | **Assessment Performance Summary**, **Project Completion Breakdown**, **Chronological Achievement Timeline**, **Weekly/Monthly Digest Modal** | Extend `AnalyticsScreen.tsx` |
| 12 | **M12 — Community (Expansion)** | Non-disruptive **Community & Study Groups** preview panel (Peer Groups, Mentor Sessions, Challenges) clearly labeled as V2 Expansion | New `src/app/components/CommunityPreviewPanel.tsx` inside `LearnScreen.tsx` |
| 13 | **M13 — Notifications & Productivity** | **Notification History & Category Filter**, **Calendar `.ics` Reminder Export**, **Weekly Summary Card** | Extend `AppShell.tsx` & `SettingsScreen.tsx` |
| 14 | **M14 — Subscription & Monetization** | **Payment History Table** & **Institutional / College Plan Inquiry** in `SettingsScreen.tsx` | Extend `SettingsScreen.tsx` |
| 15 | **M15 — Platform Administration** | Scoped `#/app/admin` **Admin Console** (`AdminScreen.tsx`) accessible via Settings / Command Palette (`Ctrl+K`) with User Activity, Subscription/AI Cost Monitoring, Content/Job Catalog & Security Audit Logs | New `src/app/screens/AdminScreen.tsx` |

---

## 3. Navigation & Responsive Rules
- Keep existing sidebar clean (do not bloat top-level navigation with 15 new items).
- Route `#/app/admin` via Command Palette (`Ctrl+K`) and Governance link in `SettingsScreen.tsx`.
- Verify responsive layouts across Desktop (`1920px`/`1280px`), Tablet (`768px`), and Mobile (`390px`/`360px`), plus Light & Dark themes and `tsc --noEmit` + `vite build`.
