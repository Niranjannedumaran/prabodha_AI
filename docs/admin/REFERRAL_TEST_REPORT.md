# Prabodha V2 — Referral System Verification Report

**Date:** 2026-12-07  
**Scope:** 5-Referral → 15% Subscription Discount Engine (`AppDataStore.ts`, `mockApi`, `ReferAndEarnScreen.tsx`, `UpgradeCheckoutModal.tsx`, `AdminReferrals`)

| Scenario | Expected Behavior | Verification Status |
|---|---|---|
| 1. Default campaign active | `5 qualified referrals → 15% discount` active in store | Verified in `createSeedData()` |
| 2. Student sees campaign | `ReferAndEarnScreen` & `ReferralDashboardCard` display headline & rules | Verified in code |
| 3. Copy/Share link | Copies `PRAB-ALEX` & `https://prabodha.ai/signup?ref=PRAB-ALEX` | Verified in code |
| 4. Friend joins & qualifies | `inviteOrJoinStudent()` adds record & increments qualified count | Verified in `mockApi.referrals` |
| 5. Pending referral | `status: 'pending'` does NOT increment qualified count | Verified in `recalculateReferralRewards()` |
| 6. 5/5 unlock | Reaching 5 unique `qualified` referrals creates `available` 15% reward | Verified in `recalculateReferralRewards()` |
| 7. Self-referral & duplicates | Same email or duplicate `referredEmail` throws validation error | Verified in `inviteOrJoinStudent()` |
| 8. Checkout price math | Applies 15% discount (`baseAmount - Math.round(base * 0.15)`) | Verified in `UpgradeCheckoutModal` & `mockApi` |
| 9. Reward redemption & lock | Marks reward `redeemed` with `redeemedSubscriptionId` only on success; rejects reuse | Verified in `completeStudentCheckout()` |
| 10. Campaign rule preservation | Admin changing `rewardValue` preserves existing unlocked `ReferralReward.discountPercentage` | Verified in `updateCampaign()` |
| 11. Persistence | `localStorage` (`prabodha_shared_platform_store_v2`) + `storage` event sync | Verified in `AppDataStore.ts` |
