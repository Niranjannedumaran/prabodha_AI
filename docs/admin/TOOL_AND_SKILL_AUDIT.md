# Prabodha V2 Admin Portal — Tool & Skill Audit

**Audit Date:** 2026-12-06  
**Repository:** `https://github.com/Niranjannedumaran/prabodha_AI` (`main` @ `b8f0408`)

---

## 1. Requested Core Tools Evaluation

| Tool / Extension | Marketplace / Environment Status | Installed? | Authenticated / Connected? | Recommendation & Next Step |
|---|---|---|---|---|
| **CodeRabbit** | Installed (`antigravity-plugins-partners/plugin/coderabbit`) | **Yes** | Ready (CLI/MCP) | Active for Track 4 (Auth/RBAC isolation), Track 11 (Security & Final Review), and quality checkpoints. |
| **Context7** | Installed (`antigravity-plugins-partners/plugin/context7`) | **Yes** | Yes | Active for querying version-specific docs (`react@18.3.1`, `vite@5.4.14`, `tailwindcss@3.4.17`, `framer-motion@11.18.2`, etc.). |
| **Conductor** | Not found in Antigravity Marketplace or local skills | **No** | N/A | Unavailable in this environment. Spec-driven lifecycle is maintained via `docs/admin/` (`ADMIN_CONTEXT.md`, `ADMIN_PRODUCT_SPEC.md`, `ADMIN_IMPLEMENTATION_PLAN.md`, `ADMIN_PROGRESS.md`). |
| **Ralph Loop** | Not found in Antigravity Marketplace or local skills | **No** | N/A | Unavailable as an extension. Bounded `INSPECT → PLAN → IMPLEMENT → TEST → REVIEW → FIX` iterations will be executed manually with explicit acceptance criteria and zero auto-commit/push. |
| **Mobbin** | Available in Antigravity Marketplace (`antigravity-plugins-partners/plugin/mobbin`) | **No** | No | Optional: can be connected before Track 5; otherwise Track 5 uses documented SaaS/IAM UX principles adapted to Prabodha's token system. |

---

## 2. Installed & Available Local Skills / Tools

- **Built-in / Installed Skills**:
  - `code-review` / `autofix` / `coderabbit-secure`: Available via CodeRabbit plugin.
  - `context7-mcp`: Available via Context7 plugin.
  - `design-taste-frontend`, `web-perf`, `cloudflare`, `semrush`.
- **Available Subagents**: `browser` (Chrome DevTools automation), `code-reviewer`, `research`.
- **Stack (`package.json`)**: `react@18.3.1`, `react-dom@18.3.1`, `typescript@5.7.3`, `vite@5.4.14`, `tailwindcss@3.4.17`, `framer-motion@11.18.2`, `lucide-react@0.475.0`.
