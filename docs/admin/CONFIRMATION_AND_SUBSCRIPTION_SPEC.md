# Prabodha V2 — Mandatory Confirmation Engine & Monetization Spec

## 1. Mandatory Confirmation Engine (Every Admin Write Action)
No create, update, publish, unpublish, assign, revoke, cancel, suspend, refund, or bulk mutation executes silently.

### Required Flow
1. **Admin Selects Action & Edits Draft** → Client validates required fields.
2. **Preview & Impact Modal Opens (`AdminWriteConfirmationModal`)**:
   - **Action Title & Description**
   - **Current Value vs. Proposed Value** (side-by-side diff)
   - **Affected Scope**: Affected user count (where determinable), affected plans/streams/content
   - **Effective Date & Mode**: Immediate vs. Scheduled, Notification sent (`Yes/No`), Reversible (`Yes/No`)
   - **Potential Consequences** warning
   - **High-Risk Safeguard**: Actions like *Delete Plan*, *Price Change*, *Mass Suspend*, *Revoke Access*, *Change Super Admin / Role*, *Issue Refund*, *Alter Referral Rewards*, or *Archive Active Content* require **typing `CONFIRM`** (and/or audit reason) before `Confirm and Apply` enables.
3. **Server Execution**:
   - Only after confirmation does the client send the API request.
   - If the server returns an error (403/400/500), previous state is retained and the exact error is shown.
   - On success, server writes an `audit_logs` row with `before_json` and `after_json`, and returns verified data.

---

## 2. Subscription, Coupon & Referral Specification
- **Subscription Plans**: `id`, `slug`, `name`, `description`, `monthly_price_inr`, `annual_price_inr`, `trial_days`, `discount_percent`, `features_json`, `quotas_json`, `status` (`active | disabled | archived`), `version`.
- **Pricing History Protection**: Updating `monthly_price_inr` or `annual_price_inr` never mutates existing `subscription_invoices` rows.
- **Coupons**: `code` (unique uppercase), `discount_type` (`fixed | percent`), `discount_value`, `max_discount_inr`, `min_purchase_inr`, `starts_at`, `expires_at`, `max_redemptions`, `redemption_count`, `allowed_plans_json`, `allowed_streams_json`, `status` (`active | disabled | archived`).
- **Referrals**: `campaigns` (`name`, `referrer_reward_inr`, `referred_reward_inr`, `min_eligibility`, `max_rewards_per_user`, `expires_at`, `status`) + `referrals` (`code`, `referrer_email`, `referred_email`, `region`, `status`: `clicked | signed_up | qualified | rewarded | fraud_flagged | rejected`).
