import {
  AppDataState,
  AssessmentQuestionRecord,
  AssessmentRecord,
  CouponRecord,
  CurriculumRecord,
  loadAppDataStore,
  NotificationRecord,
  ReferralCampaignRecord,
  ReferralEntryRecord,
  ReferralRewardRecord,
  resetAppDataStore,
  saveAppDataStore,
  SkillTaxonomyRecord,
  StudentRecord,
  SubscriptionPlanRecord,
} from '../../store/AppDataStore';
import { canAssignRole } from '../../admin/permissions/rbac';
import { AdminResource, AdminRole } from '../../admin/types/admin';

const delay = (ms = 120) => new Promise((r) => setTimeout(r, ms));

export interface ActorContext {
  name: string;
  role: AdminRole;
}

function withAudit(
  state: AppDataState,
  actor: ActorContext,
  action: string,
  resource: AdminResource,
  target: string,
  reason: string,
  severity: 'info' | 'warning' | 'critical' = 'info'
): AppDataState {
  return {
    ...state,
    auditLogs: [
      {
        id: `aud-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
        actorName: actor.name,
        actorRole: actor.role,
        action,
        resource,
        target,
        reason,
        severity,
        timestamp: new Date().toLocaleTimeString(),
      },
      ...state.auditLogs,
    ],
  };
}

/**
 * Deterministic Referral Reward Recalculation:
 * - Counts ONLY unique qualified referrals for (userId, campaignId).
 * - Unlocks 1 reward per campaign.requiredQualifiedReferrals (default 5 -> 15% off).
 * - Preserves already-unlocked rewards and their original discountPercentage!
 */
export function recalculateReferralRewards(
  state: AppDataState,
  userId: string,
  campaignId: string
): AppDataState {
  const campaign = state.referralCampaigns.find((c) => c.id === campaignId);
  if (!campaign || !campaign.enabled) return state;

  const uniqueQualifiedEmails = new Set(
    state.referrals
      .filter(
        (r) =>
          r.referrerUserId === userId &&
          r.campaignId === campaignId &&
          r.status === 'qualified'
      )
      .map((r) => r.referredEmail.toLowerCase())
  );

  const qualifiedCount = uniqueQualifiedEmails.size;
  const rawEarnedGroups = Math.floor(
    qualifiedCount / Math.max(1, campaign.requiredQualifiedReferrals)
  );
  const targetRewardsCount = campaign.repeatRewards
    ? rawEarnedGroups
    : Math.min(1, rawEarnedGroups);

  const existingRewardsForCampaign = state.referralRewards.filter(
    (rw) => rw.userId === userId && rw.campaignId === campaignId
  );

  if (existingRewardsForCampaign.length >= targetRewardsCount) {
    return state;
  }

  const toCreate = targetRewardsCount - existingRewardsForCampaign.length;
  const now = new Date();
  const expiryDate = new Date(
    now.getTime() + campaign.rewardExpiryDays * 24 * 60 * 60 * 1000
  )
    .toISOString()
    .slice(0, 10);

  const newRewards: ReferralRewardRecord[] = [];
  for (let i = 0; i < toCreate; i++) {
    newRewards.push({
      id: `rwd-${Date.now()}-${i}-${Math.floor(Math.random() * 1000)}`,
      userId,
      campaignId: campaign.id,
      campaignName: campaign.name,
      referralCountRequired: campaign.requiredQualifiedReferrals,
      discountPercentage: campaign.rewardValue,
      status: 'available',
      createdAt: now.toISOString().slice(0, 10),
      expiresAt: expiryDate,
    });
  }

  return {
    ...state,
    referralRewards: [...newRewards, ...state.referralRewards],
  };
}

export const mockApi = {
  subscriptions: {
    async createPlan(
      actor: ActorContext,
      input: Omit<SubscriptionPlanRecord, 'id' | 'version' | 'updatedAt'>,
      reason: string
    ) {
      await delay();
      if (!input.name.trim()) throw new Error('Plan name is required.');
      const state = loadAppDataStore();
      const slug = input.slug.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-');
      if (state.plans.some((p) => p.slug === slug)) {
        throw new Error(`Plan slug "${slug}" already exists.`);
      }
      const plan: SubscriptionPlanRecord = {
        ...input,
        id: `plan-${Date.now()}`,
        slug,
        version: 1,
        updatedAt: new Date().toISOString(),
      };
      const next = withAudit(
        { ...state, plans: [...state.plans, plan] },
        actor,
        `Created subscription plan "${plan.name}" (₹${plan.monthlyPriceInr}/mo)`,
        'subscriptions',
        plan.id,
        reason
      );
      return saveAppDataStore(next);
    },

    async duplicatePlan(actor: ActorContext, planId: string, reason: string) {
      await delay();
      const state = loadAppDataStore();
      const src = state.plans.find((p) => p.id === planId);
      if (!src) throw new Error('Plan not found.');
      const copy: SubscriptionPlanRecord = {
        ...src,
        id: `plan-${Date.now()}`,
        slug: `${src.slug}-copy-${Math.floor(Math.random() * 90 + 10)}`,
        name: `${src.name} (Copy)`,
        status: 'disabled',
        version: 1,
        updatedAt: new Date().toISOString(),
      };
      const next = withAudit(
        { ...state, plans: [...state.plans, copy] },
        actor,
        `Duplicated plan "${src.name}"`,
        'subscriptions',
        copy.id,
        reason
      );
      return saveAppDataStore(next);
    },

    async updatePlan(
      actor: ActorContext,
      planId: string,
      patch: Partial<SubscriptionPlanRecord>,
      reason: string
    ) {
      await delay();
      const state = loadAppDataStore();
      const existing = state.plans.find((p) => p.id === planId);
      if (!existing) throw new Error('Plan not found.');
      const updated = {
        ...existing,
        ...patch,
        version: existing.version + 1,
        updatedAt: new Date().toISOString(),
      };
      const plans = state.plans.map((p) => (p.id === planId ? updated : p));
      const next = withAudit(
        { ...state, plans },
        actor,
        `Updated plan "${updated.name}" (₹${updated.monthlyPriceInr}/mo, status: ${updated.status})`,
        'subscriptions',
        planId,
        reason,
        'warning'
      );
      return saveAppDataStore(next);
    },

    async updateStudentSubscription(
      actor: ActorContext,
      studentId: string,
      patch: {
        planId?: string;
        subscriptionStatus?: StudentRecord['subscriptionStatus'];
        renewalDate?: string;
        isComplimentary?: boolean;
      },
      reason: string
    ) {
      await delay();
      const state = loadAppDataStore();
      const student = state.students.find((s) => s.id === studentId);
      if (!student) throw new Error('Student not found.');
      const targetPlan = patch.planId
        ? state.plans.find((p) => p.id === patch.planId)
        : state.plans.find((p) => p.id === student.planId);
      if (!targetPlan) throw new Error('Target plan not found.');
      const nextStatus = patch.subscriptionStatus ?? student.subscriptionStatus;
      const effectiveSlug =
        nextStatus === 'revoked' || nextStatus === 'cancelled' || nextStatus === 'expired'
          ? 'free'
          : targetPlan.slug;
      const students = state.students.map((s) =>
        s.id === studentId
          ? {
              ...s,
              planId: targetPlan.id,
              planSlug: effectiveSlug,
              subscriptionStatus: nextStatus,
              renewalDate: patch.renewalDate ?? s.renewalDate,
              isComplimentary: patch.isComplimentary ?? s.isComplimentary,
            }
          : s
      );
      const next = withAudit(
        { ...state, students },
        actor,
        `Updated subscription for ${student.name}: ${targetPlan.name} (${nextStatus})`,
        'subscriptions',
        student.email,
        reason,
        nextStatus === 'revoked' ? 'critical' : 'warning'
      );
      return saveAppDataStore(next);
    },

    async refundInvoice(actor: ActorContext, invoiceId: string, reason: string) {
      await delay();
      const state = loadAppDataStore();
      const inv = state.invoices.find((i) => i.id === invoiceId);
      if (!inv) throw new Error('Invoice not found.');
      if (inv.status === 'refunded') throw new Error('Invoice already refunded.');
      const invoices = state.invoices.map((i) =>
        i.id === invoiceId ? { ...i, status: 'refunded' as const } : i
      );
      const next = withAudit(
        { ...state, invoices },
        actor,
        `Issued refund for invoice ${inv.id} (₹${inv.amountInr})`,
        'subscriptions',
        inv.studentName,
        reason,
        'critical'
      );
      return saveAppDataStore(next);
    },

    async completeStudentCheckout(input: {
      studentEmail: string;
      planId: string;
      billingCycle: 'monthly' | 'annual';
      couponCode?: string;
      referralRewardId?: string;
    }) {
      await delay();
      const state = loadAppDataStore();
      const plan = state.plans.find((p) => p.id === input.planId && p.status === 'active');
      if (!plan) throw new Error('Selected plan is unavailable.');
      const student =
        state.students.find((s) => s.email.toLowerCase() === input.studentEmail.toLowerCase()) ??
        state.students[0];

      const baseAmount = input.billingCycle === 'annual' ? plan.annualPriceInr : plan.monthlyPriceInr;
      let discountInr = 0;
      let coupons = state.coupons;
      let referralRewards = state.referralRewards;
      const appliedCode = input.couponCode?.trim().toUpperCase() || null;

      if (appliedCode) {
        const check = mockApi.coupons.validateSync(state, appliedCode, plan.slug, student.streamId, baseAmount);
        discountInr += check.discountInr;
        coupons = state.coupons.map((c) =>
          c.code === appliedCode ? { ...c, redemptionCount: c.redemptionCount + 1 } : c
        );
      }

      if (input.referralRewardId) {
        const reward = state.referralRewards.find((rw) => rw.id === input.referralRewardId);
        if (!reward || reward.userId !== student.id) {
          throw new Error('Referral reward not found for this account.');
        }
        if (reward.status !== 'available') {
          throw new Error(`Referral reward cannot be redeemed (status: ${reward.status}).`);
        }
        const campaign = state.referralCampaigns.find((c) => c.id === reward.campaignId);
        if (appliedCode && !campaign?.allowStacking) {
          throw new Error('Referral reward cannot be stacked with a coupon code.');
        }
        const refDiscount = Math.round((baseAmount * reward.discountPercentage) / 100);
        discountInr = Math.min(baseAmount, discountInr + refDiscount);
      }

      const finalAmount = Math.max(0, baseAmount - discountInr);
      const subId = `sub-${Date.now()}`;
      const invoice = {
        id: `inv-${Date.now()}`,
        studentId: student.id,
        studentName: student.name,
        planId: plan.id,
        planName: plan.name,
        amountInr: finalAmount,
        couponCode: appliedCode,
        referralRewardId: input.referralRewardId ?? null,
        discountInr,
        status: 'paid' as const,
        createdAt: new Date().toISOString().slice(0, 10),
      };

      if (input.referralRewardId) {
        referralRewards = state.referralRewards.map((rw) =>
          rw.id === input.referralRewardId
            ? {
                ...rw,
                status: 'redeemed' as const,
                redeemedSubscriptionId: subId,
                redeemedAt: new Date().toISOString().slice(0, 10),
              }
            : rw
        );
      }

      const students = state.students.map((s) =>
        s.id === student.id
          ? {
              ...s,
              planId: plan.id,
              planSlug: plan.slug,
              subscriptionStatus: 'active' as const,
              billingCycle: input.billingCycle,
            }
          : s
      );

      const saved = saveAppDataStore({
        ...state,
        coupons,
        referralRewards,
        students,
        invoices: [invoice, ...state.invoices],
      });
      return { state: saved, invoice };
    },
  },

  coupons: {
    validateSync(
      state: AppDataState,
      rawCode: string,
      planSlug: string,
      streamId: string,
      amountInr: number
    ) {
      const code = rawCode.trim().toUpperCase();
      const coupon = state.coupons.find((c) => c.code.toUpperCase() === code);
      if (!coupon || coupon.status !== 'active') {
        throw new Error('Coupon code is invalid or disabled.');
      }
      const today = new Date().toISOString().slice(0, 10);
      if (today < coupon.startsAt || today > coupon.expiresAt) {
        throw new Error('Coupon is outside its active date window.');
      }
      if (coupon.redemptionCount >= coupon.maxRedemptions) {
        throw new Error('Coupon redemption limit reached.');
      }
      if (amountInr < coupon.minPurchaseInr) {
        throw new Error(`Minimum purchase ₹${coupon.minPurchaseInr} required.`);
      }
      if (coupon.allowedPlans.length > 0 && !coupon.allowedPlans.includes(planSlug)) {
        throw new Error(`Coupon not valid for "${planSlug}" plan.`);
      }
      if (coupon.allowedStreams.length > 0 && !coupon.allowedStreams.includes(streamId)) {
        throw new Error('Coupon restricted to specific academic streams.');
      }
      let discountInr =
        coupon.discountType === 'fixed'
          ? coupon.discountValue
          : Math.round((amountInr * coupon.discountValue) / 100);
      if (coupon.maxDiscountInr > 0) discountInr = Math.min(discountInr, coupon.maxDiscountInr);
      discountInr = Math.min(discountInr, amountInr);
      return {
        valid: true,
        code: coupon.code,
        discountInr,
        finalAmountInr: Math.max(0, amountInr - discountInr),
      };
    },

    async createCoupon(actor: ActorContext, input: Omit<CouponRecord, 'id' | 'redemptionCount'>, reason: string) {
      await delay();
      const state = loadAppDataStore();
      const code = input.code.trim().toUpperCase();
      if (!code) throw new Error('Coupon code is required.');
      if (state.coupons.some((c) => c.code === code)) {
        throw new Error(`Coupon "${code}" already exists.`);
      }
      const coupon: CouponRecord = { ...input, id: `cpn-${Date.now()}`, code, redemptionCount: 0 };
      const next = withAudit(
        { ...state, coupons: [coupon, ...state.coupons] },
        actor,
        `Created coupon ${code}`,
        'coupons',
        code,
        reason
      );
      return saveAppDataStore(next);
    },

    async updateCoupon(actor: ActorContext, id: string, patch: Partial<CouponRecord>, reason: string) {
      await delay();
      const state = loadAppDataStore();
      const existing = state.coupons.find((c) => c.id === id);
      if (!existing) throw new Error('Coupon not found.');
      const coupons = state.coupons.map((c) => (c.id === id ? { ...c, ...patch } : c));
      const next = withAudit(
        { ...state, coupons },
        actor,
        `Updated coupon ${existing.code}`,
        'coupons',
        existing.code,
        reason,
        'warning'
      );
      return saveAppDataStore(next);
    },
  },

  referrals: {
    async createCampaign(
      actor: ActorContext,
      input: Omit<ReferralCampaignRecord, 'id'>,
      reason: string
    ) {
      await delay();
      const state = loadAppDataStore();
      const campaign: ReferralCampaignRecord = { ...input, id: `refc-${Date.now()}` };
      const next = withAudit(
        { ...state, referralCampaigns: [campaign, ...state.referralCampaigns] },
        actor,
        `Created referral campaign "${campaign.name}" (${campaign.requiredQualifiedReferrals} -> ${campaign.rewardValue}%)`,
        'referrals',
        campaign.id,
        reason,
        'warning'
      );
      return saveAppDataStore(next);
    },

    async updateCampaign(
      actor: ActorContext,
      id: string,
      patch: Partial<ReferralCampaignRecord>,
      reason: string
    ) {
      await delay();
      const state = loadAppDataStore();
      const target = state.referralCampaigns.find((c) => c.id === id);
      if (!target) throw new Error('Campaign not found.');
      const referralCampaigns = state.referralCampaigns.map((c) =>
        c.id === id ? { ...c, ...patch } : c
      );
      // Note: Already-unlocked ReferralReward records keep their original discountPercentage!
      const next = withAudit(
        { ...state, referralCampaigns },
        actor,
        `Updated referral campaign "${target.name}"`,
        'referrals',
        target.name,
        reason,
        'warning'
      );
      return saveAppDataStore(next);
    },

    async inviteOrJoinStudent(input: {
      referrerUserId: string;
      referredName: string;
      referredEmail: string;
      region?: string;
      qualifyImmediately?: boolean;
    }) {
      await delay();
      const state = loadAppDataStore();
      const referrer = state.students.find((s) => s.id === input.referrerUserId) ?? state.students[0];
      const campaign = state.referralCampaigns.find((c) => c.enabled) ?? state.referralCampaigns[0];
      if (!campaign || !campaign.enabled) throw new Error('No active referral campaign.');

      const email = input.referredEmail.trim().toLowerCase();
      if (!email || !email.includes('@')) throw new Error('Valid friend email is required.');
      if (email === referrer.email.toLowerCase()) {
        throw new Error('Self-referrals are not eligible.');
      }
      if (
        state.referrals.some(
          (r) => r.campaignId === campaign.id && r.referredEmail.toLowerCase() === email
        )
      ) {
        throw new Error('This member has already been referred.');
      }

      const nowDate = new Date().toISOString().slice(0, 10);
      const entry: ReferralEntryRecord = {
        id: `ref-${Date.now()}`,
        campaignId: campaign.id,
        referrerUserId: referrer.id,
        referrerEmail: referrer.email,
        referredUserId: `usr-${Date.now()}`,
        referredName: input.referredName.trim() || email.split('@')[0],
        referredEmail: email,
        referralCode: referrer.referralCode,
        region: input.region || 'Maharashtra',
        status: input.qualifyImmediately ? 'qualified' : 'pending',
        createdAt: nowDate,
        qualifiedAt: input.qualifyImmediately ? nowDate : undefined,
      };

      let next: AppDataState = {
        ...state,
        referrals: [entry, ...state.referrals],
      };
      if (input.qualifyImmediately) {
        next = recalculateReferralRewards(next, referrer.id, campaign.id);
      }
      return saveAppDataStore(next);
    },

    async decideReferral(
      actor: ActorContext,
      id: string,
      status: 'qualified' | 'ineligible' | 'pending',
      reason: string
    ) {
      await delay();
      const state = loadAppDataStore();
      const target = state.referrals.find((r) => r.id === id);
      if (!target) throw new Error('Referral entry not found.');
      const referrals = state.referrals.map((r) =>
        r.id === id
          ? {
              ...r,
              status,
              qualifiedAt: status === 'qualified' ? new Date().toISOString().slice(0, 10) : r.qualifiedAt,
            }
          : r
      );
      let next: AppDataState = withAudit(
        { ...state, referrals },
        actor,
        `Referral for ${target.referredEmail} marked ${status}`,
        'referrals',
        target.referralCode,
        reason,
        status === 'ineligible' ? 'warning' : 'info'
      );
      next = recalculateReferralRewards(next, target.referrerUserId, target.campaignId);
      return saveAppDataStore(next);
    },
  },

  students: {
    async createStudent(
      actor: ActorContext,
      input: { name: string; email: string; streamId: string; cohort: string; region: string },
      reason: string
    ) {
      await delay();
      const state = loadAppDataStore();
      const email = input.email.trim().toLowerCase();
      if (!email.includes('@')) throw new Error('Valid email is required.');
      if (state.students.some((s) => s.email.toLowerCase() === email)) {
        throw new Error('Student email already exists.');
      }
      const codeSuffix = input.name.replace(/[^a-zA-Z]/g, '').slice(0, 4).toUpperCase() || 'USER';
      const stu: StudentRecord = {
        id: `stu-${Date.now()}`,
        name: input.name.trim(),
        email,
        streamId: input.streamId,
        cohort: input.cohort,
        planId: 'plan-free',
        planSlug: 'free',
        subscriptionStatus: 'active',
        billingCycle: 'monthly',
        renewalDate: '2027-01-06',
        isComplimentary: false,
        accountStatus: 'Active',
        readiness: 65,
        xp: 500,
        region: input.region || 'Maharashtra',
        referralCode: `PRAB-${codeSuffix}`,
        createdAt: new Date().toISOString(),
      };
      const next = withAudit(
        { ...state, students: [stu, ...state.students] },
        actor,
        `Created student account ${stu.name}`,
        'students',
        stu.email,
        reason
      );
      return saveAppDataStore(next);
    },

    async updateStudent(
      actor: ActorContext,
      id: string,
      patch: Partial<StudentRecord>,
      reason: string
    ) {
      await delay();
      const state = loadAppDataStore();
      const target = state.students.find((s) => s.id === id);
      if (!target) throw new Error('Student not found.');
      const students = state.students.map((s) => (s.id === id ? { ...s, ...patch } : s));
      const next = withAudit(
        { ...state, students },
        actor,
        `Updated student ${target.name} (${patch.accountStatus ?? patch.streamId ?? 'profile'})`,
        'students',
        target.email,
        reason,
        patch.accountStatus === 'Suspended' || patch.accountStatus === 'Archived' ? 'critical' : 'info'
      );
      return saveAppDataStore(next);
    },

    async bulkUpdate(
      actor: ActorContext,
      ids: string[],
      patch: { cohort?: string; accountStatus?: StudentRecord['accountStatus'] },
      reason: string
    ) {
      await delay();
      const state = loadAppDataStore();
      const students = state.students.map((s) => (ids.includes(s.id) ? { ...s, ...patch } : s));
      const next = withAudit(
        { ...state, students },
        actor,
        `Bulk updated ${ids.length} students`,
        'students',
        ids.join(', '),
        reason,
        'critical'
      );
      return saveAppDataStore(next);
    },
  },

  academics: {
    async updateStream(actor: ActorContext, id: string, patch: Partial<AppDataState['streams'][0]>, reason: string) {
      await delay();
      const state = loadAppDataStore();
      const streams = state.streams.map((s) => (s.id === id ? { ...s, ...patch } : s));
      const next = withAudit({ ...state, streams }, actor, `Updated stream ${id}`, 'streams', id, reason);
      return saveAppDataStore(next);
    },

    async createCohort(actor: ActorContext, name: string, streamId: string, reason: string) {
      await delay();
      const state = loadAppDataStore();
      const cohorts = [
        { id: `coh-${Date.now()}`, name: name.trim(), streamId, learnerCount: 0, status: 'Active' as const },
        ...state.cohorts,
      ];
      const next = withAudit({ ...state, cohorts }, actor, `Created cohort "${name}"`, 'cohorts', name, reason);
      return saveAppDataStore(next);
    },

    async toggleCohortStatus(actor: ActorContext, id: string, reason: string) {
      await delay();
      const state = loadAppDataStore();
      const cohorts = state.cohorts.map((c) =>
        c.id === id ? { ...c, status: c.status === 'Active' ? ('Archived' as const) : ('Active' as const) } : c
      );
      const next = withAudit({ ...state, cohorts }, actor, `Toggled cohort ${id}`, 'cohorts', id, reason);
      return saveAppDataStore(next);
    },

    async createCurriculum(
      actor: ActorContext,
      input: { title: string; streamId: string; category: string; readMinutes: number; summary: string; objectives?: string[] },
      reason: string
    ) {
      await delay();
      const state = loadAppDataStore();
      const item: CurriculumRecord = {
        id: `cur-${Date.now()}`,
        title: input.title,
        streamId: input.streamId,
        category: input.category,
        readMinutes: input.readMinutes,
        summary: input.summary,
        objectives: input.objectives ?? ['Understand core principles'],
        published: 'Draft',
        version: 1,
        order: state.curriculum.length + 1,
      };
      const next = withAudit(
        { ...state, curriculum: [item, ...state.curriculum] },
        actor,
        `Created curriculum "${item.title}"`,
        'curriculum',
        item.title,
        reason
      );
      return saveAppDataStore(next);
    },

    async updateCurriculum(
      actor: ActorContext,
      id: string,
      patch: Partial<CurriculumRecord>,
      reason: string
    ) {
      await delay();
      const state = loadAppDataStore();
      const target = state.curriculum.find((c) => c.id === id);
      if (!target) throw new Error('Curriculum item not found.');
      const curriculum = state.curriculum.map((c) =>
        c.id === id ? { ...c, ...patch, version: c.version + 1 } : c
      );
      const next = withAudit(
        { ...state, curriculum },
        actor,
        `Updated curriculum "${target.title}" (${patch.published ?? 'edited'})`,
        'curriculum',
        target.title,
        reason,
        patch.published === 'Archived' ? 'warning' : 'info'
      );
      return saveAppDataStore(next);
    },

    async createAssessment(
      actor: ActorContext,
      input: { title: string; streamId: string; skillName: string; durationMin: number; passingPercent: number },
      reason: string
    ) {
      await delay();
      const state = loadAppDataStore();
      const item: AssessmentRecord = {
        id: `ass-${Date.now()}`,
        title: input.title,
        streamId: input.streamId,
        skillName: input.skillName,
        questionCount: 1,
        durationMin: input.durationMin,
        passingPercent: input.passingPercent,
        attemptLimit: 3,
        difficulty: 'Intermediate',
        status: 'Published',
        version: 1,
        questions: [
          {
            id: `q-${Date.now()}`,
            prompt: `Sample diagnostic check for ${input.title}`,
            options: ['Correct Approach', 'Partial Approach', 'Incorrect Approach'],
            correctIndex: 0,
            explanation: 'Option A aligns with standard rubric criteria.',
            marks: 10,
          },
        ],
      };
      const next = withAudit(
        { ...state, assessments: [item, ...state.assessments] },
        actor,
        `Created assessment "${item.title}"`,
        'assessments',
        item.title,
        reason
      );
      return saveAppDataStore(next);
    },

    async updateAssessment(
      actor: ActorContext,
      id: string,
      patch: Partial<AssessmentRecord>,
      reason: string
    ) {
      await delay();
      const state = loadAppDataStore();
      const target = state.assessments.find((a) => a.id === id);
      if (!target) throw new Error('Assessment not found.');
      const assessments = state.assessments.map((a) =>
        a.id === id ? { ...a, ...patch, version: a.version + 1 } : a
      );
      const next = withAudit(
        { ...state, assessments },
        actor,
        `Updated assessment "${target.title}"`,
        'assessments',
        target.title,
        reason,
        'warning'
      );
      return saveAppDataStore(next);
    },

    async duplicateAssessment(actor: ActorContext, id: string, reason: string) {
      await delay();
      const state = loadAppDataStore();
      const src = state.assessments.find((a) => a.id === id);
      if (!src) throw new Error('Assessment not found.');
      const copy: AssessmentRecord = {
        ...src,
        id: `ass-${Date.now()}`,
        title: `${src.title} (Copy)`,
        status: 'Draft',
        version: 1,
      };
      const next = withAudit(
        { ...state, assessments: [copy, ...state.assessments] },
        actor,
        `Duplicated assessment "${src.title}"`,
        'assessments',
        copy.title,
        reason
      );
      return saveAppDataStore(next);
    },

    async addAssessmentQuestion(
      actor: ActorContext,
      assessmentId: string,
      question: Omit<AssessmentQuestionRecord, 'id'>,
      reason: string
    ) {
      await delay();
      const state = loadAppDataStore();
      const target = state.assessments.find((a) => a.id === assessmentId);
      if (!target) throw new Error('Assessment not found.');
      const newQ: AssessmentQuestionRecord = { ...question, id: `q-${Date.now()}` };
      const assessments = state.assessments.map((a) =>
        a.id === assessmentId
          ? {
              ...a,
              questions: [...a.questions, newQ],
              questionCount: a.questions.length + 1,
              version: a.version + 1,
            }
          : a
      );
      const next = withAudit(
        { ...state, assessments },
        actor,
        `Added question to "${target.title}"`,
        'assessments',
        target.title,
        reason
      );
      return saveAppDataStore(next);
    },

    async createSkill(
      actor: ActorContext,
      input: Omit<SkillTaxonomyRecord, 'id' | 'retired'>,
      reason: string
    ) {
      await delay();
      const state = loadAppDataStore();
      const skill: SkillTaxonomyRecord = { ...input, id: `sk-${Date.now()}`, retired: false };
      const next = withAudit(
        { ...state, skills: [skill, ...state.skills] },
        actor,
        `Added skill "${skill.name}"`,
        'skills',
        skill.name,
        reason
      );
      return saveAppDataStore(next);
    },

    async updateSkill(
      actor: ActorContext,
      id: string,
      patch: Partial<SkillTaxonomyRecord>,
      reason: string
    ) {
      await delay();
      const state = loadAppDataStore();
      const skills = state.skills.map((s) => (s.id === id ? { ...s, ...patch } : s));
      const next = withAudit({ ...state, skills }, actor, `Updated skill ${id}`, 'skills', id, reason);
      return saveAppDataStore(next);
    },
  },

  career: {
    async createRole(
      actor: ActorContext,
      input: { title: string; domain: string; category: string; interestArea: string },
      reason: string
    ) {
      await delay();
      const state = loadAppDataStore();
      const role = { id: `role-${Date.now()}`, ...input, status: 'Published' as const };
      const next = withAudit(
        { ...state, careerRoles: [role, ...state.careerRoles] },
        actor,
        `Created career role "${role.title}"`,
        'career',
        role.title,
        reason
      );
      return saveAppDataStore(next);
    },

    async createJob(
      actor: ActorContext,
      input: { title: string; company: string; location: string; level: string; workType: string; compensation: string },
      reason: string
    ) {
      await delay();
      const state = loadAppDataStore();
      const job = {
        id: `job-${Date.now()}`,
        ...input,
        requiredSkills: ['Core'],
        eligibility: 'Verified learners',
        expiresAt: '2027-06-30',
        status: 'Published' as const,
      };
      const next = withAudit(
        { ...state, jobs: [job, ...state.jobs] },
        actor,
        `Published job "${job.title}" @ ${job.company}`,
        'career',
        job.title,
        reason
      );
      return saveAppDataStore(next);
    },

    async toggleJobStatus(actor: ActorContext, id: string, status: 'Published' | 'Draft' | 'Archived', reason: string) {
      await delay();
      const state = loadAppDataStore();
      const target = state.jobs.find((j) => j.id === id);
      if (!target) throw new Error('Job not found.');
      const jobs = state.jobs.map((j) => (j.id === id ? { ...j, status } : j));
      const next = withAudit(
        { ...state, jobs },
        actor,
        `Set job "${target.title}" to ${status}`,
        'career',
        target.title,
        reason
      );
      return saveAppDataStore(next);
    },

    async verifyPortfolio(
      actor: ActorContext,
      id: string,
      reviewStatus: 'Verified' | 'Changes Requested' | 'Rejected',
      reason: string
    ) {
      await delay();
      const state = loadAppDataStore();
      const portfolioReviews = state.portfolioReviews.map((p) =>
        p.id === id ? { ...p, reviewStatus } : p
      );
      const next = withAudit(
        { ...state, portfolioReviews },
        actor,
        `Marked portfolio item ${id} as ${reviewStatus}`,
        'career',
        id,
        reason
      );
      return saveAppDataStore(next);
    },
  },

  community: {
    async decideReport(actor: ActorContext, id: string, status: 'Resolved' | 'Suspended', reason: string) {
      await delay();
      const state = loadAppDataStore();
      const target = state.communityReports.find((r) => r.id === id);
      if (!target) throw new Error('Report not found.');
      const communityReports = state.communityReports.map((r) =>
        r.id === id ? { ...r, status } : r
      );
      const next = withAudit(
        { ...state, communityReports },
        actor,
        `Moderation ${status} on ${target.targetUser}`,
        'community',
        target.room,
        reason,
        status === 'Suspended' ? 'critical' : 'info'
      );
      return saveAppDataStore(next);
    },
  },

  notifications: {
    async publishAnnouncement(
      actor: ActorContext,
      input: { title: string; audience: string; cohortTarget: string; status: NotificationRecord['status'] },
      reason: string
    ) {
      await delay();
      const state = loadAppDataStore();
      const notifications: NotificationRecord[] = [
        {
          id: `not-${Date.now()}`,
          title: input.title.trim(),
          audience: input.audience,
          cohortTarget: input.cohortTarget,
          channel: 'In-App',
          status: input.status,
          createdAt: 'Just now',
        },
        ...state.notifications,
      ];
      const next = withAudit(
        { ...state, notifications },
        actor,
        `Published announcement "${input.title}"`,
        'notifications',
        input.audience,
        reason
      );
      return saveAppDataStore(next);
    },

    async deleteNotification(actor: ActorContext, id: string, reason: string) {
      await delay();
      const state = loadAppDataStore();
      const notifications = state.notifications.filter((n) => n.id !== id);
      const next = withAudit({ ...state, notifications }, actor, `Deleted notification ${id}`, 'notifications', id, reason, 'warning');
      return saveAppDataStore(next);
    },
  },

  governance: {
    async updateStaffRole(actor: ActorContext, staffId: string, nextRole: AdminRole, reason: string) {
      await delay();
      const state = loadAppDataStore();
      const target = state.staff.find((s) => s.id === staffId);
      if (!target) throw new Error('Staff member not found.');
      if (!canAssignRole(actor.role, nextRole)) {
        throw new Error(`Role "${actor.role}" cannot assign "${nextRole}".`);
      }
      if (target.role === 'super_admin' && nextRole !== 'super_admin') {
        const superCount = state.staff.filter((s) => s.role === 'super_admin' && s.status === 'Active').length;
        if (superCount <= 1) {
          throw new Error('Cannot demote the last active Super Admin.');
        }
      }
      const staff = state.staff.map((s) => (s.id === staffId ? { ...s, role: nextRole } : s));
      const next = withAudit(
        { ...state, staff },
        actor,
        `Updated ${target.name} role to ${nextRole}`,
        'staff',
        target.email,
        reason,
        'critical'
      );
      return saveAppDataStore(next);
    },

    async updateSettings(actor: ActorContext, patch: Partial<AppDataState['settings']>, reason: string) {
      await delay();
      const state = loadAppDataStore();
      const settings = { ...state.settings, ...patch };
      const next = withAudit(
        { ...state, settings },
        actor,
        'Updated platform configuration',
        'settings',
        Object.keys(patch).join(', '),
        reason,
        'warning'
      );
      return saveAppDataStore(next);
    },

    async resetSeedData(actor: ActorContext, reason: string) {
      await delay();
      const reset = resetAppDataStore();
      const next = withAudit(reset, actor, 'Reset workspace data to initial defaults', 'settings', 'AppDataStore', reason, 'critical');
      return saveAppDataStore(next);
    },
  },
};
