import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Copy,
  Gift,
  Lock,
  Share2,
  Sparkles,
  UserPlus,
} from 'lucide-react';
import { useWorkspace } from '../../context/WorkspaceContext';
import { useSharedStore } from '../../store/useSharedStore';
import { mockApi } from '../../services/mockApi';
import { Badge, Card, ProgressBar } from '../../components/ui/DisplayPrimitives';
import { Button } from '../../components/ui/Button';

const MILESTONE_LABELS: Record<number, string> = {
  0: 'Start inviting',
  1: 'First member joined',
  2: 'Building momentum',
  3: 'Halfway there',
  4: 'One more to unlock',
  5: '15% subscription reward unlocked!',
};

export const ReferAndEarnScreen: React.FC = () => {
  const { authSession, openCheckout, showToast } = useWorkspace();
  const store = useSharedStore();

  const currentStudent =
    store.students.find(
      (s) => s.email.toLowerCase() === (authSession?.email || 'alex.rivera@example.com').toLowerCase()
    ) ?? store.students[0];

  const activeCampaign =
    store.referralCampaigns.find((c) => c.enabled) ?? store.referralCampaigns[0];

  const myReferrals = useMemo(
    () =>
      store.referrals.filter(
        (r) => r.referrerUserId === currentStudent.id && (!activeCampaign || r.campaignId === activeCampaign.id)
      ),
    [store.referrals, currentStudent.id, activeCampaign]
  );

  const qualifiedCount = myReferrals.filter((r) => r.status === 'qualified').length;
  const requiredCount = activeCampaign?.requiredQualifiedReferrals ?? 5;
  const rewardPct = activeCampaign?.rewardValue ?? 15;
  const currentCycleProgress =
    qualifiedCount > 0 && qualifiedCount % requiredCount === 0
      ? requiredCount
      : qualifiedCount % requiredCount;
  const remaining = Math.max(0, requiredCount - currentCycleProgress);
  const progressPct = Math.round((currentCycleProgress / Math.max(1, requiredCount)) * 100);

  const myRewards = store.referralRewards.filter((rw) => rw.userId === currentStudent.id);
  const availableRewards = myRewards.filter((rw) => rw.status === 'available');
  const redeemedRewards = myRewards.filter((rw) => rw.status === 'redeemed');

  const referralCode = currentStudent.referralCode || 'PRAB-ALEX';
  const referralLink = `https://prabodha.ai/signup?ref=${referralCode}`;

  const [friendName, setFriendName] = useState('');
  const [friendEmail, setFriendEmail] = useState('');
  const [inviteError, setInviteError] = useState<string | null>(null);
  const [inviting, setInviting] = useState(false);

  const milestoneText =
    availableRewards.length > 0 && currentCycleProgress === requiredCount
      ? MILESTONE_LABELS[5]
      : MILESTONE_LABELS[Math.min(5, currentCycleProgress)] ?? `${currentCycleProgress}/${requiredCount}`;

  const handleCopy = (text: string, label: string) => {
    navigator.clipboard?.writeText(text).catch(() => {});
    showToast(`Copied ${label} to clipboard.`);
  };

  const handleInvite = async (qualifyImmediately: boolean) => {
    setInviteError(null);
    setInviting(true);
    try {
      await mockApi.referrals.inviteOrJoinStudent({
        referrerUserId: currentStudent.id,
        referredName: friendName,
        referredEmail: friendEmail,
        qualifyImmediately,
      });
      setFriendName('');
      setFriendEmail('');
      showToast(
        qualifyImmediately
          ? 'Referral joined and qualified! Progress updated.'
          : 'Invitation sent! Pending friend verification.'
      );
    } catch (err) {
      setInviteError(err instanceof Error ? err.message : 'Could not send invitation.');
    } finally {
      setInviting(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Hero Banner */}
      <Card
        padding="lg"
        className="relative overflow-hidden border-[var(--border-strong)] bg-gradient-to-br from-[#8B2CF5]/10 via-[var(--bg-elevated)] to-[#D7FF00]/10"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-8 space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <Badge tone="violet">Refer &amp; Earn</Badge>
              <Badge tone="lime">
                {requiredCount} Referrals → {rewardPct}% Off Next Subscription
              </Badge>
            </div>
            <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-tight text-[var(--text-primary)]">
              Grow Together. Earn Together.
            </h2>
            <p className="text-sm text-[var(--text-secondary)] max-w-2xl leading-relaxed">
              Invite your friends to Prabodha. When {requiredCount} friends successfully join and
              complete onboarding, unlock {rewardPct}% off your next eligible subscription.
            </p>

            {/* Personal Code & Link */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <div className="p-3 rounded-[12px] bg-[var(--bg-elevated)] border border-[var(--border-subtle)] flex items-center justify-between gap-2">
                <div>
                  <div className="text-[10px] uppercase tracking-[0.1em] text-[var(--text-muted)]">
                    Personal Referral Code
                  </div>
                  <div className="font-mono font-bold text-sm text-[#8B2CF5] dark:text-[#C98AFF]">
                    {referralCode}
                  </div>
                </div>
                <Button
                  size="sm"
                  variant="outline"
                  leftIcon={<Copy className="w-3.5 h-3.5" />}
                  onClick={() => handleCopy(referralCode, 'referral code')}
                >
                  Copy
                </Button>
              </div>

              <div className="p-3 rounded-[12px] bg-[var(--bg-elevated)] border border-[var(--border-subtle)] flex items-center justify-between gap-2 min-w-0">
                <div className="min-w-0">
                  <div className="text-[10px] uppercase tracking-[0.1em] text-[var(--text-muted)]">
                    Unique Referral Link
                  </div>
                  <div className="font-mono text-xs text-[var(--text-primary)] truncate">
                    {referralLink}
                  </div>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <Button
                    size="sm"
                    variant="outline"
                    leftIcon={<Copy className="w-3.5 h-3.5" />}
                    onClick={() => handleCopy(referralLink, 'referral link')}
                  >
                    Copy
                  </Button>
                  <Button
                    size="sm"
                    variant="primary"
                    leftIcon={<Share2 className="w-3.5 h-3.5" />}
                    onClick={() => handleCopy(referralLink, 'invitation link')}
                  >
                    Share
                  </Button>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-4 flex justify-center">
            <img
              src={availableRewards.length > 0 ? '/assets/admin/thumbsup.png' : '/assets/admin/tablet.png'}
              alt="Prabodha Referral Mascot"
              className="w-44 sm:w-52 h-44 sm:h-52 object-contain drop-shadow-[0_16px_32px_rgba(139,44,245,0.28)] transition-transform duration-300 hover:scale-[1.03]"
            />
          </div>
        </div>
      </Card>

      {/* Milestone Tracker (0/5 -> 5/5) */}
      <Card padding="lg" className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="text-xs font-semibold text-[#8B2CF5] dark:text-[#C98AFF]">
              {currentCycleProgress}/{requiredCount} Qualified Referrals · {milestoneText}
            </div>
            <h3 className="type-section-title text-[var(--text-primary)] mt-0.5">
              {remaining === 0 && availableRewards.length > 0
                ? `${rewardPct}% Subscription Reward Ready to Redeem!`
                : `${remaining} more qualified referral${remaining === 1 ? '' : 's'} to unlock ${rewardPct}% off`}
            </h3>
          </div>
          <Badge tone={availableRewards.length > 0 ? 'lime' : 'violet'}>
            {qualifiedCount} Total Qualified
          </Badge>
        </div>

        <ProgressBar value={progressPct} showLabel size="md" />

        <div className="grid grid-cols-5 gap-2 pt-1">
          {[1, 2, 3, 4, 5].map((step) => {
            const reached = currentCycleProgress >= step;
            return (
              <div
                key={step}
                className={`p-2.5 rounded-[12px] border text-center transition-all ${
                  reached
                    ? 'border-[#8B2CF5] bg-[#8B2CF5]/12 text-[var(--text-primary)]'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-subtle)]/50 text-[var(--text-muted)]'
                }`}
              >
                <div className="font-mono font-bold text-xs">
                  {step}/{requiredCount}
                </div>
                <div className="text-[10px] mt-0.5 truncate">
                  {step === 5 ? `${rewardPct}% Off` : MILESTONE_LABELS[step]}
                </div>
              </div>
            );
          })}
        </div>
      </Card>

      {/* Reward Wallet + Invite a Friend */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Reward Wallet */}
        <Card padding="lg" className="lg:col-span-6 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="type-section-title text-[var(--text-primary)] inline-flex items-center gap-2">
              <Gift className="w-4 h-4 text-[#8B2CF5]" />
              Reward Wallet
            </h3>
            <Badge tone="violet">{availableRewards.length} Available</Badge>
          </div>

          {availableRewards.length > 0 ? (
            <div className="space-y-2.5">
              {availableRewards.map((rw) => (
                <div
                  key={rw.id}
                  className="p-3.5 rounded-[14px] border border-[#8B2CF5]/40 bg-[#8B2CF5]/10 flex flex-wrap items-center justify-between gap-3"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <Badge tone="lime">{rw.discountPercentage}% OFF</Badge>
                      <span className="text-xs font-bold text-[var(--text-primary)]">
                        {rw.campaignName}
                      </span>
                    </div>
                    <div className="text-[11px] text-[var(--text-muted)] mt-1">
                      Unlocked on {rw.createdAt} · Expires {rw.expiresAt}
                    </div>
                  </div>
                  <Button
                    size="sm"
                    variant="primary"
                    leftIcon={<Sparkles className="w-3.5 h-3.5" />}
                    onClick={() => openCheckout('pro')}
                  >
                    Apply at Checkout
                  </Button>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-4 rounded-[12px] bg-[var(--bg-subtle)]/70 border border-[var(--border-subtle)] flex items-center gap-3 text-xs text-[var(--text-muted)]">
              <Lock className="w-4 h-4 shrink-0" />
              <span>
                Unlock your {rewardPct}% subscription discount by completing {remaining} more
                qualified referral{remaining === 1 ? '' : 's'}.
              </span>
            </div>
          )}

          {redeemedRewards.length > 0 && (
            <div className="pt-3 border-t border-[var(--border-subtle)] space-y-2">
              <div className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--text-muted)]">
                Redemption History
              </div>
              {redeemedRewards.map((rw) => (
                <div
                  key={rw.id}
                  className="p-2.5 rounded-[10px] bg-[var(--bg-subtle)] flex items-center justify-between text-xs"
                >
                  <span>
                    {rw.discountPercentage}% Off Subscription ({rw.redeemedSubscriptionId})
                  </span>
                  <Badge tone="success">Redeemed · {rw.redeemedAt}</Badge>
                </div>
              ))}
            </div>
          )}
        </Card>

        {/* Invite Friend Form */}
        <Card padding="lg" className="lg:col-span-6 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="type-section-title text-[var(--text-primary)] inline-flex items-center gap-2">
              <UserPlus className="w-4 h-4 text-[#8B2CF5]" />
              Send Invitation
            </h3>
          </div>
          <p className="text-xs text-[var(--text-muted)]">
            Invite a classmate or colleague by email. Self-referrals and duplicate emails are
            automatically blocked.
          </p>
          <div className="space-y-3">
            <input
              type="text"
              value={friendName}
              onChange={(e) => setFriendName(e.target.value)}
              placeholder="Friend's Name (e.g. Kabir Joshi)"
              className="w-full h-9 px-3 rounded-[9px] bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-xs"
            />
            <input
              type="email"
              value={friendEmail}
              onChange={(e) => {
                setFriendEmail(e.target.value);
                setInviteError(null);
              }}
              placeholder="friend@example.com"
              className="w-full h-9 px-3 rounded-[9px] bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-xs"
            />
            {inviteError && (
              <div className="text-xs text-[var(--status-error)] font-medium">{inviteError}</div>
            )}
            <div className="flex flex-wrap gap-2">
              <Button
                size="sm"
                variant="outline"
                disabled={inviting}
                onClick={() => handleInvite(false)}
              >
                Send Invitation (Pending)
              </Button>
              <Button
                size="sm"
                variant="primary"
                disabled={inviting}
                leftIcon={<CheckCircle2 className="w-3.5 h-3.5" />}
                onClick={() => handleInvite(true)}
              >
                Register &amp; Verify Friend
              </Button>
            </div>
          </div>
        </Card>
      </div>

      {/* Referral History */}
      <Card padding="lg" className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="type-section-title text-[var(--text-primary)]">Referral History</h3>
          <span className="text-xs font-mono text-[var(--text-muted)]">
            {myReferrals.length} record{myReferrals.length === 1 ? '' : 's'}
          </span>
        </div>
        <div className="divide-y divide-[var(--border-subtle)] text-xs">
          {myReferrals.map((ref) => (
            <div key={ref.id} className="py-2.5 flex flex-wrap items-center justify-between gap-2">
              <div>
                <div className="font-semibold text-[var(--text-primary)]">{ref.referredName}</div>
                <div className="text-[11px] text-[var(--text-muted)]">
                  Joined {ref.createdAt}
                  {ref.qualifiedAt ? ` · Qualified ${ref.qualifiedAt}` : ''}
                </div>
              </div>
              <Badge
                tone={
                  ref.status === 'qualified'
                    ? 'success'
                    : ref.status === 'ineligible'
                    ? 'error'
                    : 'warning'
                }
              >
                {ref.status}
              </Badge>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};
