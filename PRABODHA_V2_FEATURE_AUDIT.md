# PRABODHA AI V2 — OFFICIAL 15-MODULE FEATURE AUDIT

> **Scope:** `React 18.3.1 + Vite 5.4 + TypeScript` codebase in `C:\Users\Niranjan\Documents\Prabodha.AI-Website`.
> **Formula:** `Completion % = Fully Implemented / Total Official Features × 100`. Partial features are never counted as complete.
> **Basis:** source inspection of routes/screens/context/data plus `npm.cmd run build` (`tsc && vite build`) passing after this cycle's changes.

## Executive Summary

| Metric | Value |
|---|---:|
| Total official features audited | **217** |
| IMPLEMENTED | **76** |
| PARTIALLY IMPLEMENTED | **121** |
| MISSING | **20** |
| Strict completion | **35.0%** |
| Weighted estimate (Partial = 0.5, estimate only) | **62.9%** |

## Module Summary

| Module | Total | Implemented | Partial | Missing | Strict % |
|---|---:|---:|---:|---:|---:|
| 01 Personal Intelligence Profile | 14 | 9 | 5 | 0 | 64.3% |
| 02 Career Discovery Intelligence | 13 | 3 | 8 | 2 | 23.1% |
| 03 Skill Intelligence & Assessment | 15 | 5 | 8 | 2 | 33.3% |
| 04 Personalized Growth Roadmap | 14 | 7 | 6 | 1 | 50.0% |
| 05 AI Learning Assistant | 19 | 7 | 12 | 0 | 36.8% |
| 06 Project & Portfolio Intelligence | 16 | 6 | 10 | 0 | 37.5% |
| 07 Resume Intelligence | 13 | 5 | 8 | 0 | 38.5% |
| 08 Interview Preparation | 13 | 3 | 8 | 2 | 23.1% |
| 09 Job & Opportunity Intelligence | 16 | 8 | 7 | 1 | 50.0% |
| 10 Personal AI Agent Intelligence | 22 | 0 | 17 | 5 | 0.0% |
| 11 Personal Growth Analytics | 14 | 11 | 3 | 0 | 78.6% |
| 12 Community & Collaboration | 10 | 0 | 8 | 2 | 0.0% |
| 13 Notifications & Productivity | 12 | 6 | 2 | 4 | 50.0% |
| 14 Subscription & Monetization | 11 | 5 | 5 | 1 | 45.5% |
| 15 Administration & Platform Management | 15 | 1 | 14 | 0 | 6.7% |

## Detailed Audit

### MODULE 01 — PERSONAL INTELLIGENCE PROFILE

| # | Feature | Status | Evidence | Required Action |
|---:|---|---|---|---|
| 1 | AI-powered onboarding | PARTIAL | `SignupSplashModal` stream intro + `AuthPage`; scripted, not AI-generated | Backend onboarding generator |
| 2 | Personal profile management | IMPLEMENTED | `ProfileScreen`, `SettingsScreen`, `updateProfile` | Preserve |
| 3 | Education and qualification records | PARTIAL | Single `education` string + certifications; no structured multi-record education | Structured education entries |
| 4 | Skills and competency records | IMPLEMENTED | `SkillsScreen`, `skills` state, verification states | Preserve |
| 5 | Work experience and internships | IMPLEMENTED | `workExperiences`, `addWorkExperience` in `ProfileScreen` | Preserve |
| 6 | Certifications and achievements | IMPLEMENTED | `certifications`, badges, evidence types | Preserve |
| 7 | Career interests and preferences | IMPLEMENTED | `interestAreas`, target career, preferences in profile | Preserve |
| 8 | Short-term and long-term goals | IMPLEMENTED | `goals`, `addGoal`, `toggleGoal` | Preserve |
| 9 | Project and portfolio information | IMPLEMENTED | `ProjectsScreen`, `PortfolioScreen`, evidence | Preserve |
| 10 | Resume and document uploads | PARTIAL | `uploadedDocs` metadata + document study mock; no file content parsing | Real upload/parsing backend |
| 11 | GitHub and portfolio links | PARTIAL | URLs stored/displayed; GitHub health is mock | GitHub API integration |
| 12 | Dynamic profile updates | PARTIAL | Local `updateProfile`; not AI-driven refresh | Profile inference service |
| 13 | Personal Growth Graph | IMPLEMENTED | `GrowthGraphScreen`, `GRAPH_NODES`, context edges | Preserve |
| 14 | User context and history management | IMPLEMENTED | conversations, assessment/interview history, saved convs, notifications | Preserve |

### MODULE 02 — CAREER DISCOVERY INTELLIGENCE

| # | Feature | Status | Evidence | Required Action |
|---:|---|---|---|---|
| 1 | AI career recommendations | PARTIAL | `CAREER_ROLES` + target matching; heuristic not AI | Recommendation model |
| 2 | Career aptitude assessments | PARTIAL | Stream diagnostics exist; no dedicated aptitude/work-style assessment | Aptitude instrument |
| 3 | Interest-based career exploration | IMPLEMENTED | interest filters/search in `CareerScreen` | Preserve |
| 4 | Work-preference assessment | MISSING | No work-style/preference quiz found | Implement assessment |
| 5 | Career path comparison | IMPLEMENTED | `CareerComparePanel` | Preserve |
| 6 | Industry exploration | PARTIAL | `domain` groups only; no deep industry pages | Industry content DB |
| 7 | Job role exploration | IMPLEMENTED | role list/detail in `CareerScreen` | Preserve |
| 8 | Career transition recommendations | PARTIAL | mentor heuristic "transition plan" | Personalized transition engine |
| 9 | Emerging career information | MISSING | No emerging-role dataset | Content source |
| 10 | Qualification requirements | PARTIAL | `requiredCapabilities`; not formal qualifications | Qualification schema |
| 11 | Salary and market insights | PARTIAL | job compensation strings only | Market data integration |
| 12 | Career progression pathways | PARTIAL | `roadmapFocus`/roles; no explicit pathway ladder | Pathway model |
| 13 | Personalized career reports | PARTIAL | readiness CSV + resume; no career report artifact | Career report generator |

### MODULE 03 — SKILL INTELLIGENCE & ASSESSMENT

| # | Feature | Status | Evidence | Required Action |
|---:|---|---|---|---|
| 1 | Technical skill assessments | PARTIAL | React/perf + 4 stream diagnostics; limited coverage | Expand banks |
| 2 | Non-technical skill assessments | MISSING | No soft-skill test engine | Add instruments |
| 3 | Programming assessments | PARTIAL | Practice coding exercises; not full assessment | Programming assessment mode |
| 4 | Coding challenges | PARTIAL | mock sandbox in `PracticeScreen` | Real execution backend |
| 5 | Logical reasoning tests | MISSING | No reasoning test found | Add test type |
| 6 | Communication assessments | PARTIAL | interview communication questions only | Dedicated rubric |
| 7 | Interview-based assessments | PARTIAL | mock interview eval in `InterviewPrepPanel` | Structured assessment |
| 8 | AI-generated assessments | PARTIAL | pre-authored stream banks; not generated | Generator service |
| 9 | Skill-gap analysis | IMPLEMENTED | gap matrix, recommended actions, graph | Preserve |
| 10 | Skill proficiency levels | IMPLEMENTED | `currentLevel/targetLevel` states | Preserve |
| 11 | Competency mapping | IMPLEMENTED | categories, graph nodes, role requirements | Preserve |
| 12 | Skill improvement recommendations | IMPLEMENTED | `recommendedAction`, mentor prompts | Preserve |
| 13 | Domain knowledge tests | PARTIAL | stream diagnostics cover domains but small banks | Expand domain tests |
| 14 | Practical skill evaluations | PARTIAL | practice/rubric hints; no verified eval | Evaluation backend |
| 15 | Assessment history and analytics | IMPLEMENTED | `assessmentHistory`, analytics summary | Preserve |

### MODULE 04 — PERSONALIZED GROWTH ROADMAP

| # | Feature | Status | Evidence | Required Action |
|---:|---|---|---|---|
| 1 | AI-generated career roadmaps | PARTIAL | fixed roadmap + mentor plan heuristic | Roadmap generator |
| 2 | Skill-based learning paths | IMPLEMENTED | `LEARNING_PATHS`, modules/lessons | Preserve |
| 3 | Daily, weekly and monthly plans | PARTIAL | weekly study blocks only | Daily/monthly planner |
| 4 | Personalized study schedules | PARTIAL | stream `studyBlocks`; not adaptive | Adaptive scheduler |
| 5 | Adaptive learning recommendations | PARTIAL | gap-based static recommendations | Adaptive engine |
| 6 | Learning objectives | IMPLEMENTED | lesson objectives | Preserve |
| 7 | Practical exercises | IMPLEMENTED | `PracticeScreen`, roadmap task links | Preserve |
| 8 | Project milestones | IMPLEMENTED | project milestones/tasks | Preserve |
| 9 | Roadmap completion tracking | IMPLEMENTED | milestone/task states | Preserve |
| 10 | Goal deadlines | PARTIAL | goal `deadline` strings; no enforcement/alerts | Deadline engine |
| 11 | Progress checkpoints | IMPLEMENTED | milestones/checkpoints | Preserve |
| 12 | Revision planning | IMPLEMENTED | stream spaced-revision tab | Preserve |
| 13 | Resource recommendations | PARTIAL | knowledge base not fully stream-filtered | Stream resource graph |
| 14 | Automatic roadmap adjustment | MISSING | No performance-based re-planning | Adaptive roadmap service |

### MODULE 05 — AI LEARNING ASSISTANT

| # | Feature | Status | Evidence | Required Action |
|---:|---|---|---|---|
| 1 | AI-powered tutor | PARTIAL | rule/template mentor replies | LLM integration |
| 2 | Context-aware conversations | IMPLEMENTED | context pills, related skills, graph grounding copy | Preserve |
| 3 | Concept explanations | IMPLEMENTED | lessons/articles/mentor explanations | Preserve |
| 4 | Step-by-step problem solving | PARTIAL | mentor modes; not always stepwise | Tutor workflow |
| 5 | PDF and document analysis | PARTIAL | document study mock; no parse | Document AI backend |
| 6 | Image-based question understanding | PARTIAL | attachment stores filename only | Vision pipeline |
| 7 | Notes summarization | PARTIAL | local truncation summary | Real summarizer |
| 8 | Study material generation | PARTIAL | Ask AI text; no persisted material | Material generator |
| 9 | Practice question generation | PARTIAL | fixed quizzes | Question generator |
| 10 | Flashcards | IMPLEMENTED | stream flashcards + flip UI | Preserve |
| 11 | Revision assistance | IMPLEMENTED | flashcards/revision planner | Preserve |
| 12 | Programming assistance | PARTIAL | mentor + snippets | Code assistant backend |
| 13 | Code explanations | PARTIAL | snippets/mentor | Code explainer |
| 14 | Multilingual learning support | PARTIAL | language selector UI only | Translation/localization |
| 15 | Voice interaction | PARTIAL | simulated/pro-gated voice input | Speech API integration |
| 16 | Conversation history | IMPLEMENTED | conversations persisted locally | Preserve |
| 17 | Saved conversations | IMPLEMENTED | `savedConvIds`, bookmark toggle | Preserve |
| 18 | Personalized explanations by skill level | PARTIAL | uses skills, not level-specific pedagogy | Adaptive tutor |
| 19 | Interactive quizzes | IMPLEMENTED | lesson knowledge checks | Preserve |

### MODULE 06 — PROJECT & PORTFOLIO INTELLIGENCE

| # | Feature | Status | Evidence | Required Action |
|---:|---|---|---|---|
| 1 | AI project recommendations | PARTIAL | fixed projects; stream sampleProjects not wired into Projects | Recommendation engine |
| 2 | Beginner-to-advanced project paths | PARTIAL | difficulty labels only | Project path model |
| 3 | Project planning | IMPLEMENTED | milestones/tasks UI | Preserve |
| 4 | Task breakdown | IMPLEMENTED | task lists per milestone | Preserve |
| 5 | Project milestones | IMPLEMENTED | milestone completion | Preserve |
| 6 | AI coding assistance | PARTIAL | mentor handoff only | Coding assistant |
| 7 | Code review support | PARTIAL | static AI review mock | Review service |
| 8 | GitHub integration | PARTIAL | repo URL + mock health badge | GitHub API |
| 9 | Repository analysis | PARTIAL | mock badge only | Repo analyzer |
| 10 | README generation | IMPLEMENTED | local template generator | Preserve |
| 11 | Project documentation | IMPLEMENTED | notes/brief fields | Preserve |
| 12 | Portfolio website generation | PARTIAL | public preview mode; no site export | Site generator |
| 13 | Project showcase | IMPLEMENTED | portfolio evidence/showcase | Preserve |
| 14 | Practical skill verification | PARTIAL | tasks/evidence; no verification | Verification workflow |
| 15 | Project-based assessments | PARTIAL | AI review mock | Project eval service |
| 16 | Achievement generation | PARTIAL | evidence/badges manual | Achievement engine |

### MODULE 07 — RESUME INTELLIGENCE

| # | Feature | Status | Evidence | Required Action |
|---:|---|---|---|---|
| 1 | AI resume builder | PARTIAL | profile→template builder; not AI-generated | Generative builder |
| 2 | ATS-friendly templates | IMPLEMENTED | 3 templates in `ResumeBuilderPanel` | Preserve |
| 3 | Resume analysis | IMPLEMENTED | tailor score/heuristic analysis | Preserve |
| 4 | Resume quality feedback | PARTIAL | missing/gap warnings only | Deeper feedback |
| 5 | Job-description-based optimization | IMPLEMENTED | select job → match score | Preserve |
| 6 | Keyword recommendations | IMPLEMENTED | matched/missing skills | Preserve |
| 7 | Achievement rewriting | PARTIAL | mentor polish/cover letter | Rewriter service |
| 8 | Project description generation | PARTIAL | uses existing descriptions | Description generator |
| 9 | Multiple role-specific resumes | PARTIAL | fixed versions; no create/edit | Version manager |
| 10 | Cover letter generation | PARTIAL | template-based letter | Generative letter |
| 11 | LinkedIn profile improvement | PARTIAL | headline suggestion only | LinkedIn optimizer |
| 12 | Resume version management | PARTIAL | fixed 3 versions | Editable versions |
| 13 | PDF export | IMPLEMENTED | `window.print` export | Preserve |

### MODULE 08 — INTERVIEW PREPARATION

| # | Feature | Status | Evidence | Required Action |
|---:|---|---|---|---|
| 1 | AI mock interviews | PARTIAL | simulated Q&A + heuristic score | Interview engine |
| 2 | Technical interview preparation | IMPLEMENTED | technical/coding question sets | Preserve |
| 3 | HR interview preparation | PARTIAL | HR filter only | HR question bank |
| 4 | Behavioral interview simulations | PARTIAL | one communication question | Behavioral scenarios |
| 5 | Coding interview practice | PARTIAL | links to practice lab | Coding interview mode |
| 6 | Company-specific preparation | MISSING | roleTrack only; no company packs | Company prep content |
| 7 | Role-specific interview questions | IMPLEMENTED | `INTERVIEW_QUESTIONS` role tracks | Preserve |
| 8 | AI answer evaluation | PARTIAL | heuristic score | Eval model |
| 9 | Communication feedback | PARTIAL | rubric/sample outline only | Feedback dimensions |
| 10 | Confidence and clarity feedback | MISSING | No dedicated confidence/clarity metrics | Add metrics |
| 11 | Personalized improvement plans | PARTIAL | rubric/outline hints | Improvement planner |
| 12 | Interview performance reports | PARTIAL | score history only | Report generator |
| 13 | Interview history | IMPLEMENTED | `interviewHistory`, `recordInterviewAttempt` | Preserve |

### MODULE 09 — JOB & OPPORTUNITY INTELLIGENCE

| # | Feature | Status | Evidence | Required Action |
|---:|---|---|---|---|
| 1 | Job discovery | IMPLEMENTED | `JOB_OPPORTUNITIES`, filters | Preserve |
| 2 | Internship discovery | IMPLEMENTED | level filter includes internships | Preserve |
| 3 | Multi-source job aggregation | PARTIAL | single curated local source | Job source integrations |
| 4 | AI-powered job matching | IMPLEMENTED | heuristic match %/reasons | Preserve |
| 5 | Skill-based recommendations | IMPLEMENTED | required skill matching | Preserve |
| 6 | Resume-to-job matching | PARTIAL | job match uses skills; not resume versions | Resume-aware match |
| 7 | Job description analysis | PARTIAL | highlights/skills only | JD parser |
| 8 | Company research | MISSING | No company research panel | Company data |
| 9 | Salary insights | PARTIAL | compensation strings only | Salary dataset |
| 10 | Eligibility analysis | PARTIAL | match reasons; no formal eligibility | Eligibility rules |
| 11 | Application tracking | IMPLEMENTED | applications kanban/stage filter | Preserve |
| 12 | Application status management | IMPLEMENTED | stage updates + notes | Preserve |
| 13 | Job alerts | IMPLEMENTED | saved jobs + notification prefs/alerts | Preserve |
| 14 | Saved opportunities | IMPLEMENTED | `savedJobIds`, saved panel | Preserve |
| 15 | Application preparation | IMPLEMENTED | resume/interview links | Preserve |
| 16 | Follow-up reminders | PARTIAL | fields exist; no scheduler | Reminder engine |

### MODULE 10 — PERSONAL AI AGENT INTELLIGENCE

| # | Feature | Status | Evidence | Required Action |
|---:|---|---|---|---|
| 1 | Natural-language task understanding | PARTIAL | preset chips + free text routed to mentor | Intent parser |
| 2 | Personal context awareness | PARTIAL | mentor uses profile/skills context | Deeper context graph |
| 3 | Long-term memory | MISSING | Session/local state only | Memory store |
| 4 | Conversation memory | PARTIAL | chat history within runs | Persistent memory |
| 5 | Goal understanding | PARTIAL | goals exist; not agent-planned | Goal reasoning |
| 6 | Intelligent task planning | PARTIAL | preset workflow plans | Planner service |
| 7 | Multi-step task execution | PARTIAL | sequential mock steps | Execution engine |
| 8 | Specialist agent coordination | PARTIAL | single agent personas | Multi-agent router |
| 9 | Tool and API integrations | MISSING | No real tool/API calls | Integration layer |
| 10 | AI model routing | MISSING | No model router | Router service |
| 11 | Document processing | PARTIAL | document study mock | Document pipeline |
| 12 | Career research | PARTIAL | career data static | Research service |
| 13 | Learning task execution | PARTIAL | mentor/learn actions | Task executor |
| 14 | Resume assistance | PARTIAL | resume panel separate | Agent resume workflow |
| 15 | Interview preparation workflows | PARTIAL | interview panel separate | Agent interview workflow |
| 16 | Progress monitoring | PARTIAL | run status UI only | Monitoring backend |
| 17 | Proactive recommendations | PARTIAL | static notifications | Proactive engine |
| 18 | Scheduled tasks | MISSING | No scheduler | Scheduler service |
| 19 | Task history | PARTIAL | session history local | Persistent task log |
| 20 | Execution status | PARTIAL | step status in runner | Status backend |
| 21 | Result verification | PARTIAL | mock verification | Verification service |
| 22 | Approval workflows for sensitive actions | MISSING | No approval gate | Approval workflow |

### MODULE 11 — PERSONAL GROWTH ANALYTICS

| # | Feature | Status | Evidence | Required Action |
|---:|---|---|---|---|
| 1 | Personal growth dashboard | IMPLEMENTED | `AnalyticsScreen`, overview KPIs | Preserve |
| 2 | Skill development analytics | IMPLEMENTED | capability matrix/trends | Preserve |
| 3 | Learning activity analytics | PARTIAL | weekly focus only | Activity events |
| 4 | Assessment performance | IMPLEMENTED | assessment history summary | Preserve |
| 5 | Roadmap completion | IMPLEMENTED | milestone/project completion | Preserve |
| 6 | Goal progress | PARTIAL | goals not in analytics | Goal analytics |
| 7 | Project completion tracking | IMPLEMENTED | project status counts | Preserve |
| 8 | Achievement timeline | IMPLEMENTED | evidence timeline | Preserve |
| 9 | Learning consistency | IMPLEMENTED | streak/weekly focus SLA | Preserve |
| 10 | Career readiness indicators | IMPLEMENTED | readiness %, benchmark | Preserve |
| 11 | Competency improvement history | PARTIAL | skill states/trends; no history series | History model |
| 12 | Weekly reports | IMPLEMENTED | weekly growth report CSV snapshot | Preserve |
| 13 | Monthly reports | IMPLEMENTED | monthly growth report CSV snapshot | Preserve |
| 14 | Personalized next-step recommendations | IMPLEMENTED | top gap/next steps in reports | Preserve |

### MODULE 12 — COMMUNITY & COLLABORATION

| # | Feature | Status | Evidence | Required Action |
|---:|---|---|---|---|
| 1 | Learning communities | PARTIAL | `CommunityPreviewPanel` preview | Real community backend |
| 2 | Study groups | MISSING | No group creation/join | Group service |
| 3 | Project collaboration | PARTIAL | scoreboard/community preview | Collaboration tools |
| 4 | Peer learning | PARTIAL | preview only | Peer workflows |
| 5 | Mentor discovery | PARTIAL | AI mentor only; no mentor directory | Mentor directory |
| 6 | Mentor sessions | PARTIAL | AI mentor sessions | Human mentor booking |
| 7 | Expert guidance | PARTIAL | mentor modes | Expert network |
| 8 | Community discussions | PARTIAL | preview UI | Discussion backend |
| 9 | Peer project reviews | MISSING | No review exchange | Review workflow |
| 10 | Group learning challenges | PARTIAL | scoreboard/challenges copy | Challenge engine |

### MODULE 13 — NOTIFICATIONS & PRODUCTIVITY

| # | Feature | Status | Evidence | Required Action |
|---:|---|---|---|---|
| 1 | Personalized reminders | IMPLEMENTED | notification center + prefs + event notifications | Preserve |
| 2 | Learning reminders | IMPLEMENTED | daily priority on 15m SLA | Preserve |
| 3 | Goal deadline alerts | MISSING | No deadline scheduler | Deadline alerts |
| 4 | Roadmap milestone notifications | PARTIAL | prefs exist; milestone events not wired | Wire milestone events |
| 5 | Job alerts | IMPLEMENTED | saved jobs/applications notifications | Preserve |
| 6 | Interview reminders | IMPLEMENTED | interview attempt notifications | Preserve |
| 7 | Agent task notifications | PARTIAL | subscription notification only | Agent event wiring |
| 8 | Daily priorities | IMPLEMENTED | overview priority + notification | Preserve |
| 9 | Weekly summaries | IMPLEMENTED | weekly growth report export | Preserve |
| 10 | Calendar integration | MISSING | No `.ics`/calendar sync | Calendar export/sync |
| 11 | Email notifications | MISSING | No email service | Email provider |
| 12 | Push notifications | MISSING | No push service | Push provider |

### MODULE 14 — SUBSCRIPTION & MONETIZATION

| # | Feature | Status | Evidence | Required Action |
|---:|---|---|---|---|
| 1 | Free and premium plans | IMPLEMENTED | free/student/pro tiers | Preserve |
| 2 | Subscription management | PARTIAL | plan switch + settings; no renewal management | Subscription service |
| 3 | Payment integration | PARTIAL | simulated card/UPI checkout | Payment gateway |
| 4 | Premium AI access | IMPLEMENTED | `isProAccess`, prompt limits, teasers | Preserve |
| 5 | Usage and quota management | IMPLEMENTED | `freePromptsRemaining` | Preserve |
| 6 | Subscription renewal | MISSING | No renewal cycle | Billing renewal |
| 7 | Payment history | PARTIAL | single local subscription record | Payment ledger |
| 8 | Upgrade and downgrade | IMPLEMENTED | `setPlanTier`, checkout, settings | Preserve |
| 9 | Feature access control | IMPLEMENTED | ProFeatureTeaser/gating | Preserve |
| 10 | Institutional subscriptions | PARTIAL | student discount + admin link | Institution billing |
| 11 | Student and college plans | PARTIAL | student tier exists | College plan workflow |

### MODULE 15 — ADMINISTRATION & PLATFORM MANAGEMENT

| # | Feature | Status | Evidence | Required Action |
|---:|---|---|---|---|
| 1 | Admin dashboard | IMPLEMENTED | `AdminScreen` overview metrics | Preserve |
| 2 | User management | PARTIAL | mock user table | User admin backend |
| 3 | User activity analytics | PARTIAL | mock activity | Analytics backend |
| 4 | Subscription management | PARTIAL | session tier/subscription display | Admin billing |
| 5 | Payment monitoring | PARTIAL | payment history card | Payment monitoring |
| 6 | AI usage monitoring | PARTIAL | simulated cost bars | Usage telemetry |
| 7 | Model cost analytics | PARTIAL | static percentages | Cost analytics backend |
| 8 | Knowledge base management | PARTIAL | article counts only | CMS backend |
| 9 | Career database management | PARTIAL | role/job counts only | Career DB admin |
| 10 | Learning content management | PARTIAL | catalog counts only | Content admin |
| 11 | Assessment management | PARTIAL | assessment counts only | Assessment admin |
| 12 | Job source management | PARTIAL | job source counts only | Job source admin |
| 13 | Agent execution monitoring | PARTIAL | simulated health | Agent telemetry |
| 14 | Feedback management | PARTIAL | feedback queue card | Feedback backend |
| 15 | Security and audit logs | PARTIAL | static audit log list | Audit log service |
