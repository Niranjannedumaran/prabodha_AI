# Prabodha V2 — Backend & Database Capability Audit

**Audit Date:** 2026-12-06  
**Repository:** `https://github.com/Niranjannedumaran/prabodha_AI`  
**Runtime Detected:** Node.js `v26.13.0` (includes built-in `node:sqlite` & `node:crypto`)

---

## 1. Current Backend & Database Reality
- **Existing Backend**: **None.** `package.json` contains only frontend Vite/React scripts (`dev`, `build`, `preview`).
- **Existing Persistence**: Client-only `localStorage` (`prabodha_v2_auth_session`, `prabodha_admin_demo_session_v1`, `prabodha_v2_workspace_state`). Changes made in one browser session do not propagate to other users, browsers, or devices.
- **Existing Pricing / Checkout (`UpgradeCheckoutModal.tsx`)**: Hardcoded client-side plans (`Starter Free`, `Student ₹349/mo`, `Pro ₹499/mo`) with simulated payment UI. No coupon engine, no referral attribution engine, no real payment gateway webhooks.

---

## 2. Target Backend & Shared Database Architecture (To Be Implemented)
To make Admin Portal actions genuinely persist and affect the Student Portal across sessions:

1. **API Server (`server/index.mjs`)**:
   - Node.js HTTP REST server (`PORT=4000`, proxied via `/api/*` in `vite.config.ts`).
   - Environment variables via `.env.example` (`PRABODHA_SESSION_SECRET`, `PRABODHA_DB_PATH`, `ADMIN_BOOTSTRAP_EMAIL`, `ADMIN_BOOTSTRAP_PASSWORD`).
   - Security headers, CORS policy, JSON body size limits, rate-limiting on auth/mutations, and `HttpOnly; SameSite=Lax` signed session cookies.
2. **Authoritative Database (`server/db.mjs` + `server/migrations/`)**:
   - SQLite via built-in `node:sqlite` (`DatabaseSync`) with SQL migrations (`001_initial_schema.sql`) and seed data (`server/seed.mjs`) matching `streamsData.ts`, `prabodhaData.ts`, and `careerStudioData.ts`.
   - ACID transactions (`BEGIN IMMEDIATE ... COMMIT / ROLLBACK`) for multi-record mutations (plan price updates preserving historical invoices, coupon redemptions, referral reward issuance, role changes).
3. **External Providers Still Requiring Production Credentials (Documented Setup)**:
   - **Payments (Razorpay / Stripe)**: Live checkout, webhook signature verification, and real refunds require provider API keys & webhook secrets. Local server tracks simulated/demo payment records visibly tagged `mode: 'demo'` without fabricating live charges.
   - **AI LLM Provider (Gemini / OpenAI)**: Live model inference requires server-side API keys.
   - **Outbound Email / Push / WhatsApp**: Requires SMTP/FCM/WhatsApp Business credentials.
