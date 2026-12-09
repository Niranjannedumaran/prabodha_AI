import React from 'react';
import { ArrowRight, Gift } from 'lucide-react';
import { useWorkspace } from '../../context/WorkspaceContext';
import { useSharedStore } from '../../store/useSharedStore';
import { Badge, Card, ProgressBar } from '../../components/ui/DisplayPrimitives';
import { Button } from '../../components/ui/Button';

export const ReferralDashboardCard: React.FC = () => {
  const { authSession, navigateTo } = useWorkspace();
  const store = useSharedStore();

  const student =
    store.students.find(
      (s) => s.email.toLowerCase() === (authSession?.email || 'alex.rivera@example.com').toLowerCase()
    ) ?? store.students[0];

  const campaign = store.referralCampaigns.find((c) => c.enabled) ?? store.referralCampaigns[0];
  if (!campaign || !campaign.enabled) return null;

  const qualifiedCount = store.referrals.filter(
    (r) =>
      r.referrerUserId === student.id &&
      r.campaignId === campaign.id &&
      r.status === 'qualified'
  ).length;
  const required = campaign.requiredQualifiedReferrals;
  const cycleCount =
    qualifiedCount > 0 && qualifiedCount % required === 0 ? required : qualifiedCount % required;
  const remaining = Math.max(0, required - cycleCount);
  const availableRewards = store.referralRewards.filter(
    (rw) => rw.userId === student.id && rw.status === 'available'
  );

  return (
    <Card
      padding="md"
      className="border-[#8B2CF5]/30 bg-gradient-to-r from-[#8B2CF5]/10 via-[var(--bg-elevated)] to-[#D7FF00]/10"
    >
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-10 h-10 rounded-xl bg-[#8B2CF5] text-white flex items-center justify-center shrink-0">
            <Gift className="w-5 h-5" />
          </div>
          <div className="min-w-0 space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-display font-bold text-sm text-[var(--text-primary)]">
                Refer {required} friends. Get {campaign.rewardValue}% off your next subscription.
              </span>
              {availableRewards.length > 0 ? (
                <Badge tone="lime">{availableRewards.length} Reward Unlocked</Badge>
              ) : (
                <Badge tone="violet">
                  {cycleCount}/{required} Qualified
                </Badge>
              )}
            </div>
            <div className="flex items-center gap-3">
              <div className="w-40 sm:w-56">
                <ProgressBar value={Math.round((cycleCount / Math.max(1, required)) * 100)} size="sm" />
              </div>
              <span className="text-[11px] text-[var(--text-muted)]">
                {availableRewards.length > 0
                  ? `${campaign.rewardValue}% off ready to apply at checkout`
                  : `${remaining} more needed to unlock ${campaign.rewardValue}% off`}
              </span>
            </div>
          </div>
        </div>
        <Button
          size="sm"
          variant="primary"
          rightIcon={<ArrowRight className="w-3.5 h-3.5" />}
          onClick={() => navigateTo('referrals')}
        >
          Refer &amp; Earn
        </Button>
      </div>
    </Card>
  );
};
