# Prabodha V2 — Gamified Refer & Earn System Specification

## 1. Core Product Rule
- **Default Campaign**: **Invite 5 eligible new members and unlock a 15% discount on your next eligible subscription.**
- **Headline**: `"Grow Together. Earn Together."`
- **Description**: `"Invite your friends to Prabodha. When 5 friends successfully join, unlock 15% off your next subscription."`

## 2. Deterministic Data Models
- `ReferralCampaign`: `id`, `name`, `codePrefix`, `requiredQualifiedReferrals` (default `5`), `rewardType: 'subscription_discount'`, `rewardValue` (default `15`), `minEligibility`, `repeatRewards` (default `true`), `allowStacking` (default `false`), `rewardExpiryDays` (default `90`), `expiresAt`, `enabled` (`boolean`).
- `Referral`: `id`, `campaignId`, `referrerUserId`, `referrerEmail`, `referredUserId`, `referredName`, `referredEmail`, `referralCode`, `region`, `status` (`'invited' | 'joined' | 'pending' | 'qualified' | 'ineligible'`), `createdAt`, `qualifiedAt?`.
- `ReferralReward`: `id`, `userId`, `campaignId`, `referralCountRequired`, `discountPercentage`, `status` (`'locked' | 'available' | 'redeemed' | 'expired'`), `redeemedSubscriptionId?`, `createdAt`, `redeemedAt?`, `expiresAt`.

## 3. Non-Negotiable Business Rules
1. **Self-Referral Block**: `referrerEmail === referredEmail` or `referrerUserId === referredUserId` is rejected.
2. **Duplicate Attribution Block**: One `referredEmail` / `referredUserId` can only be attributed once per campaign.
3. **Only Qualified Count**: `invited`, `joined`, `pending`, and `ineligible` referrals **never** increment the reward unlock count.
4. **Deterministic Recalculation**: `recalculateReferralRewards(state, userId)` computes `Math.floor(qualifiedCount / campaign.requiredQualifiedReferrals)` (or capped at 1 if `!campaign.repeatRewards`), unlocking new `ReferralReward` records without altering already-earned `discountPercentage` values when Admin updates future campaign rules!
5. **Checkout Integration**:
   - Student selects an eligible paid plan in `UpgradeCheckoutModal`.
   - Available `ReferralReward` (e.g., `15% off`) can be toggled ON, displaying `Original Price`, `15% Referral Discount`, and `Final Amount`.
   - Reward is marked `redeemed` ONLY after checkout succeeds; reusing a `redeemed` reward is rejected.
