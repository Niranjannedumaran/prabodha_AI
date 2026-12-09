import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Check,
  CheckCircle2,
  CreditCard,
  Crown,
  Eye,
  EyeOff,
  GraduationCap,
  Lock,
  QrCode,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Wifi,
  X,
} from 'lucide-react';
import { PlanTier, SubscriptionRecord, useWorkspace } from '../../context/WorkspaceContext';
import { useSharedStore } from '../../store/useSharedStore';
import { mockApi } from '../../services/mockApi';
import { DATA_FIDUCIARY } from './DpdpNoticeModal';
import { Badge } from '../../components/ui/DisplayPrimitives';
import { Button } from '../../components/ui/Button';

type PaymentTab = 'card' | 'upi';
type UpiSubMode = 'apps' | 'id' | 'qr';

const UPI_APPS = [
  { id: 'gpay', name: 'Google Pay', handle: 'okicici' },
  { id: 'phonepe', name: 'PhonePe', handle: 'ybl' },
  { id: 'paytm', name: 'Paytm', handle: 'paytm' },
  { id: 'bhim', name: 'BHIM UPI', handle: 'upi' },
  { id: 'cred', name: 'CRED Pay', handle: 'cred' },
];

const UpiBrandLogo: React.FC<{ id: string }> = ({ id }) => {
  if (id === 'gpay') {
    return (
      <div className="w-10 h-10 mx-auto rounded-xl bg-white border border-black/10 flex items-center justify-center shadow-xs">
        <svg viewBox="0 0 24 24" className="w-6 h-6" aria-hidden="true">
          <path fill="#4285F4" d="M23.5 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.57-5.17 3.57-8.82z" />
          <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z" />
          <path fill="#FBBC05" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z" />
          <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z" />
        </svg>
      </div>
    );
  }
  if (id === 'phonepe') {
    return (
      <div className="w-10 h-10 mx-auto rounded-xl bg-[#5F259F] flex items-center justify-center shadow-xs text-white font-bold text-lg">
        पे
      </div>
    );
  }
  if (id === 'paytm') {
    return (
      <div className="w-10 h-10 mx-auto rounded-xl bg-white border border-black/10 flex items-center justify-center shadow-xs px-1">
        <span className="font-sans font-extrabold text-[10px] tracking-tight">
          <span className="text-[#002970]">Pay</span>
          <span className="text-[#00BAF2]">tm</span>
        </span>
      </div>
    );
  }
  if (id === 'bhim') {
    return (
      <div className="w-10 h-10 mx-auto rounded-xl bg-white border border-black/10 flex items-center justify-center shadow-xs">
        <svg viewBox="0 0 24 24" className="w-6 h-6" aria-hidden="true">
          <polygon points="9,4 17,12 9,20 12,12" fill="#FF9933" />
          <polygon points="13,4 21,12 13,20 16,12" fill="#138808" />
        </svg>
      </div>
    );
  }
  return (
    <div className="w-10 h-10 mx-auto rounded-xl bg-[#0D0D0F] border border-white/15 flex items-center justify-center shadow-xs">
      <svg viewBox="0 0 24 24" className="w-5 h-5" aria-hidden="true">
        <path d="M5 4h14v7l-7 9-7-9V4z" fill="none" stroke="#FFFFFF" strokeWidth="2" />
        <path d="M9 8h6v3l-3 4-3-4V8z" fill="#FFFFFF" />
      </svg>
    </div>
  );
};

const CardNetworkMark: React.FC<{ brand: string }> = ({ brand }) => {
  if (brand === 'MASTERCARD') {
    return (
      <div className="flex items-center" aria-label="Mastercard">
        <span className="w-5 h-5 rounded-full bg-[#EB001B] inline-block opacity-90" />
        <span className="w-5 h-5 rounded-full bg-[#F79E1B] inline-block -ml-2 opacity-90" />
      </div>
    );
  }
  if (brand === 'VISA') {
    return (
      <span className="font-sans italic font-black text-base tracking-tight text-white">
        VISA
      </span>
    );
  }
  if (brand === 'RUPAY') {
    return (
      <span className="font-sans font-extrabold text-xs tracking-wide px-2 py-0.5 rounded bg-white/15">
        <span className="text-[#FF9933]">Ru</span>
        <span className="text-white">Pay</span>
      </span>
    );
  }
  return (
    <span className="font-mono text-[11px] font-bold tracking-wider px-2 py-0.5 rounded bg-white/15">
      {brand}
    </span>
  );
};

const PRO_PRICE = 499;
const STUDENT_PRICE = Math.round(PRO_PRICE * 0.7); // 30% less than Pro = ₹349

function detectCardBrand(digits: string): 'VISA' | 'MASTERCARD' | 'RUPAY' | 'AMEX' | 'CARD' {
  if (/^4/.test(digits)) return 'VISA';
  if (/^(5[1-5]|2[2-7])/.test(digits)) return 'MASTERCARD';
  if (/^(60|65|81|82|508)/.test(digits)) return 'RUPAY';
  if (/^3[47]/.test(digits)) return 'AMEX';
  return 'CARD';
}

function formatCardNumber(raw: string): string {
  const digits = raw.replace(/\D/g, '').slice(0, 16);
  return digits.replace(/(\d{4})(?=\d)/g, '$1 ');
}

function formatExpiry(raw: string): string {
  const digits = raw.replace(/\D/g, '').slice(0, 4);
  if (digits.length >= 3) return `${digits.slice(0, 2)}/${digits.slice(2)}`;
  return digits;
}

export const UpgradeCheckoutModal: React.FC = () => {
  const {
    checkoutOpen,
    checkoutTargetTier,
    closeCheckout,
    completeCheckout,
    setPlanTier,
    profile,
    academicStream,
    authSession,
  } = useWorkspace();
  const sharedStore = useSharedStore();
  const activePlans = sharedStore.plans.filter((p) => p.status === 'active');
  const paidPlans = activePlans.filter((p) => p.monthlyPriceInr > 0);
  const activeReferral = sharedStore.referralCampaigns.find((c) => c.enabled);

  const [selectedPlanId, setSelectedPlanId] = useState<string>(
    checkoutTargetTier === 'student' ? 'plan-student' : 'plan-pro'
  );
  const [couponInput, setCouponInput] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<{ code: string; discountInr: number } | null>(null);
  const [couponMsg, setCouponMsg] = useState<string | null>(null);
  const [applyReferralReward, setApplyReferralReward] = useState(false);

  const currentStudent =
    sharedStore.students.find(
      (s) => s.email.toLowerCase() === (authSession?.email || 'alex.rivera@example.com').toLowerCase()
    ) ?? sharedStore.students[0];
  const availableReward = sharedStore.referralRewards.find(
    (rw) => rw.userId === currentStudent.id && rw.status === 'available'
  );
  const selectedTier: 'student' | 'pro' = selectedPlanId === 'plan-student' ? 'student' : 'pro';
  const [paymentTab, setPaymentTab] = useState<PaymentTab>('card');
  const [upiMode, setUpiMode] = useState<UpiSubMode>('apps');

  // Card inputs
  const [cardNumber, setCardNumber] = useState('');
  const [cardHolder, setCardHolder] = useState(profile?.name ? profile.name.toUpperCase() : '');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');
  const [cardFlipped, setCardFlipped] = useState(false);
  const [revealCardNumber, setRevealCardNumber] = useState(false);
  const [cardFocused, setCardFocused] = useState(false);

  // Student ID optional field
  const [studentEmail, setStudentEmail] = useState('');

  // UPI inputs
  const [selectedUpiApp, setSelectedUpiApp] = useState(UPI_APPS[0].id);
  const [upiId, setUpiId] = useState('');

  // Processing & Success receipt
  const [step, setStep] = useState<'form' | 'processing' | 'success'>('form');
  const [errorMsg, setErrorMsg] = useState('');
  const [receipt, setReceipt] = useState<SubscriptionRecord | null>(null);
  const payTimerRef = React.useRef<number | null>(null);

  React.useEffect(() => {
    if (checkoutOpen) {
      setSelectedPlanId(checkoutTargetTier === 'student' ? 'plan-student' : 'plan-pro');
      setAppliedCoupon(null);
      setCouponMsg(null);
      setApplyReferralReward(false);
      setStep('form');
      setErrorMsg('');
    }
  }, [checkoutOpen, checkoutTargetTier]);

  React.useEffect(() => {
    if (!checkoutOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && step !== 'processing') {
        closeCheckout();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [checkoutOpen, step, closeCheckout]);

  React.useEffect(() => {
    return () => {
      if (payTimerRef.current !== null) {
        window.clearTimeout(payTimerRef.current);
      }
    };
  }, []);

  const rawDigits = cardNumber.replace(/\D/g, '');
  const cardBrand = detectCardBrand(rawDigits);
  const activePlanObj =
    paidPlans.find((p) => p.id === selectedPlanId) ?? paidPlans[0];
  const baseAmount = activePlanObj?.monthlyPriceInr ?? (selectedTier === 'student' ? STUDENT_PRICE : PRO_PRICE);
  const referralDiscountInr =
    applyReferralReward && availableReward
      ? Math.round((baseAmount * availableReward.discountPercentage) / 100)
      : 0;
  const amount = Math.max(0, baseAmount - (appliedCoupon?.discountInr ?? 0) - referralDiscountInr);

  // Always mask first 12 digits on the card UI for privacy unless user explicitly toggles reveal
  const maskedCardDisplay = useMemo(() => {
    const padded = rawDigits.padEnd(16, '•');
    if (revealCardNumber) {
      return `${padded.slice(0, 4)}  ${padded.slice(4, 8)}  ${padded.slice(8, 12)}  ${padded.slice(12, 16)}`;
    }
    const last4 = rawDigits.length > 12 ? padded.slice(12, 16) : rawDigits.length > 0 ? rawDigits.slice(-4).padStart(4, '•') : '••••';
    return `••••  ••••  ••••  ${last4}`;
  }, [rawDigits, revealCardNumber]);

  const maskedInputVal = useMemo(() => {
    if (revealCardNumber || rawDigits.length <= 4) return cardNumber;
    const maskedPrefix = rawDigits
      .slice(0, -4)
      .replace(/\d/g, '•');
    const tail = rawDigits.slice(-4);
    const combined = maskedPrefix + tail;
    return combined.replace(/(.{4})(?=.)/g, '$1 ');
  }, [cardNumber, rawDigits, revealCardNumber]);

  const handlePay = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    let detail = '';
    let cardLast4: string | undefined;

    if (paymentTab === 'card') {
      if (rawDigits.length > 0 && rawDigits.length < 15) {
        setErrorMsg('Enter a valid 15 or 16-digit card number.');
        return;
      }
      if (rawDigits.length > 0 && !/^\d{2}\/\d{2}$/.test(expiry)) {
        setErrorMsg('Enter a valid expiry in MM/YY format.');
        return;
      }
      if (rawDigits.length > 0 && cvv.replace(/\D/g, '').length < 3) {
        setErrorMsg('Enter a valid 3 or 4-digit CVV.');
        return;
      }
      if (rawDigits.length > 0 && !cardHolder.trim()) {
        setErrorMsg('Enter the cardholder name.');
        return;
      }
      if (rawDigits.length === 0 && expiry === '' && cvv === '' && !cardHolder.trim()) {
        // Card payment not started - allow to proceed with UPI-like flow or show error
        setErrorMsg('Please enter card details or switch to UPI payment.');
        return;
      }
      cardLast4 = rawDigits.length > 0 ? rawDigits.slice(-4) : undefined;
      detail = `${cardBrand} •••• ${cardLast4 ?? ''}`;
    } else {
      if (upiMode === 'id') {
        if (!/^[\w.-]+@[\w.-]+$/.test(upiId.trim())) {
          setErrorMsg('Enter a valid UPI ID (e.g. name@okicici or name@ybl).');
          return;
        }
        detail = `UPI · ${upiId.trim()}`;
      } else if (upiMode === 'apps') {
        const app = UPI_APPS.find((a) => a.id === selectedUpiApp) ?? UPI_APPS[0];
        detail = `${app.name} (@${app.handle})`;
      } else {
        detail = 'UPI QR Scan Verified';
      }
    }

    setStep('processing');
    if (payTimerRef.current !== null) {
      window.clearTimeout(payTimerRef.current);
    }
    payTimerRef.current = window.setTimeout(async () => {
      const txId = `TXN-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
      if (activePlanObj) {
        try {
          await mockApi.subscriptions.completeStudentCheckout({
            studentEmail: authSession?.email || 'alex.rivera@example.com',
            planId: activePlanObj.id,
            billingCycle: 'monthly',
            couponCode: appliedCoupon?.code,
            referralRewardId: applyReferralReward && availableReward ? availableReward.id : undefined,
          });
        } catch {
          // Fallback cleanly
        }
      }
      const record: SubscriptionRecord = {
        tier: selectedTier,
        method: paymentTab === 'card' ? 'Card' : 'UPI',
        detail,
        amountPaid: amount,
        txId,
        date: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        cardBrand: paymentTab === 'card' ? cardBrand : undefined,
        cardLast4,
      };
      completeCheckout(record);
      setReceipt(record);
      setStep('success');
    }, 1150);
  };

  if (!checkoutOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeCheckout}
          className="fixed inset-0 bg-[#090511]/75 backdrop-blur-md"
        />

        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Upgrade Prabodha AI Plan"
          initial={{ opacity: 0, y: 18, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.97 }}
          transition={{ type: 'spring', stiffness: 280, damping: 26 }}
          className="relative z-10 w-full max-w-3xl rounded-[24px] bg-[var(--bg-elevated)] border border-[var(--border-strong)] shadow-floating overflow-hidden my-auto"
        >
          {/* Header */}
          <div className="px-6 py-4 border-b border-[var(--border-subtle)] flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-[#8B2CF5] text-white flex items-center justify-center">
                <Crown className="w-4 h-4 text-[#D7FF00]" />
              </div>
              <div>
                <h2 className="font-display font-bold text-base text-[var(--text-primary)]">
                  Upgrade Workspace Edition
                </h2>
                <p className="text-[11px] text-[var(--text-muted)]">
                  Freemium vs Student (30% Off) vs Pro · Instant UI Activation
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={closeCheckout}
              aria-label="Close checkout"
              className="h-8 w-8 rounded-full hover:bg-[var(--bg-subtle)] text-[var(--text-muted)] flex items-center justify-center"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {step === 'success' && receipt ? (
            <div className="p-8 text-center space-y-5">
              <motion.div
                initial={{ scale: 0.6, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: 'spring', stiffness: 320, damping: 18 }}
                className="w-16 h-16 mx-auto rounded-full bg-[#10B981]/15 border border-[#10B981]/40 flex items-center justify-center text-[#10B981]"
              >
                <CheckCircle2 className="w-9 h-9" />
              </motion.div>

              <div className="space-y-1">
                <Badge tone="lime">Payment Successful · +200 XP Bonus</Badge>
                <h3 className="font-display font-bold text-2xl text-[var(--text-primary)] pt-2">
                  Welcome to {receipt.tier === 'student' ? 'Student Edition (30% Off)' : 'Pro Edition'}!
                </h3>
                <p className="text-sm text-[var(--text-secondary)]">
                  All Pro modules, Analytics, Portfolio Governance, Mock Interviews, and Unlimited AI Mentor are now unlocked.
                </p>
              </div>

              <div className="max-w-md mx-auto rounded-[16px] bg-[var(--bg-subtle)] border border-[var(--border-subtle)] p-4 text-xs space-y-2 text-left tabular-nums">
                <div className="flex justify-between">
                  <span className="text-[var(--text-muted)]">Transaction ID</span>
                  <span className="font-mono font-semibold text-[var(--text-primary)]">{receipt.txId}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[var(--text-muted)]">Plan Activated</span>
                  <span className="font-semibold text-[#8B2CF5]">
                    {receipt.tier === 'student' ? 'Student (30% Discount)' : 'Pro Unlimited'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[var(--text-muted)]">Payment Method</span>
                  <span className="font-semibold text-[var(--text-primary)]">{receipt.detail}</span>
                </div>
                <div className="flex justify-between pt-2 border-t border-[var(--border-subtle)]">
                  <span className="text-[var(--text-muted)]">Amount Paid</span>
                  <span className="font-mono font-bold text-sm text-[var(--text-primary)]">
                    ₹{receipt.amountPaid} / mo (incl. GST)
                  </span>
                </div>
              </div>

              <div className="flex justify-center gap-3 pt-2">
                <Button variant="primary" onClick={closeCheckout}>
                  Explore Unlocked UI
                </Button>
              </div>
            </div>
          ) : step === 'processing' ? (
            <div className="p-14 text-center space-y-4">
              <div className="w-12 h-12 mx-auto rounded-full border-4 border-[#8B2CF5]/25 border-t-[#8B2CF5] animate-spin" />
              <div className="font-display font-semibold text-lg text-[var(--text-primary)]">
                Processing {paymentTab === 'card' ? `${cardBrand} Card` : 'UPI'} Payment...
              </div>
              <p className="text-xs text-[var(--text-muted)]">
                Securing ₹{amount}/mo subscription & unlocking workspace modules
              </p>
            </div>
          ) : (
            <form onSubmit={handlePay} className="p-5 sm:p-6 space-y-5">
              {/* 1. Dynamic Plans Selector (Synced with Admin Portal AppDataStore) */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setPlanTier('free');
                    closeCheckout();
                  }}
                  className="p-3.5 rounded-[14px] border border-[var(--border-subtle)] bg-[var(--bg-subtle)]/50 hover:border-[var(--border-strong)] text-left transition-all"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-[var(--text-primary)]">Freemium</span>
                    <span className="font-mono text-xs text-[var(--text-muted)]">₹0/mo</span>
                  </div>
                  <p className="text-[11px] text-[var(--text-muted)] mt-1">
                    Starter Overview, 5 AI prompts/day & core Learn.
                  </p>
                </button>

                {paidPlans.map((plan) => {
                  const isSelected = activePlanObj?.id === plan.id;
                  return (
                    <button
                      key={plan.id}
                      type="button"
                      onClick={() => {
                        setSelectedPlanId(plan.id);
                        setAppliedCoupon(null);
                        setCouponMsg(null);
                      }}
                      className={`p-3.5 rounded-[14px] border text-left transition-all ${
                        isSelected
                          ? 'border-[#8B2CF5] bg-[#8B2CF5]/12 ring-2 ring-[#8B2CF5]/30'
                          : 'border-[var(--border-subtle)] hover:border-[var(--border-strong)]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1">
                        <span className="text-xs font-bold text-[var(--text-primary)] inline-flex items-center gap-1">
                          {plan.slug === 'student' ? (
                            <GraduationCap className="w-3.5 h-3.5 text-[#8B2CF5]" />
                          ) : (
                            <Crown className="w-3.5 h-3.5 text-[#8B2CF5]" />
                          )}
                          {plan.name}
                        </span>
                        {plan.discountPercent > 0 && <Badge tone="lime">{plan.discountPercent}% OFF</Badge>}
                      </div>
                      <div className="mt-1 flex items-baseline gap-1.5 font-mono">
                        <span className="text-base font-bold text-[var(--text-primary)]">₹{plan.monthlyPriceInr}</span>
                        <span className="text-[10px] text-[var(--text-muted)]">/mo incl. GST</span>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Coupon & Referral Bar (Synced with Admin Coupons & Referrals) */}
              <div className="p-3 rounded-[12px] bg-[var(--bg-subtle)]/60 border border-[var(--border-subtle)] space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <input
                    type="text"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
                    placeholder="Have a coupon code? (e.g. PRABODHA20)"
                    className="flex-1 min-w-[180px] h-8 px-3 rounded-[8px] bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-xs font-mono uppercase"
                  />
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={() => {
                      if (!couponInput.trim() || !activePlanObj) return;
                      try {
                        const res = mockApi.coupons.validateSync(
                          sharedStore,
                          couponInput,
                          activePlanObj.slug,
                          academicStream,
                          baseAmount
                        );
                        setAppliedCoupon({ code: res.code, discountInr: res.discountInr });
                        setCouponMsg(`Applied ${res.code}: -₹${res.discountInr} discount!`);
                      } catch (err) {
                        setAppliedCoupon(null);
                        setCouponMsg(err instanceof Error ? err.message : 'Invalid coupon');
                      }
                    }}
                  >
                    Apply Coupon
                  </Button>
                </div>
                {couponMsg && (
                  <div className={`text-[11px] font-medium ${appliedCoupon ? 'text-[#10B981]' : 'text-[var(--status-error)]'}`}>
                    {couponMsg}
                  </div>
                )}
                {activeReferral && (
                  <div className="text-[11px] text-[var(--text-muted)]">
                    Active Referral Campaign: <strong className="text-[var(--text-primary)]">{activeReferral.name}</strong> · Invite {activeReferral.requiredQualifiedReferrals} friends for {activeReferral.rewardValue}% off
                  </div>
                )}
                {availableReward && (
                  <div className="pt-2 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-2">
                    <div className="text-xs">
                      <span className="font-bold text-[#8B2CF5] dark:text-[#C98AFF]">
                        Unlocked Referral Reward: {availableReward.discountPercentage}% Off
                      </span>
                      {applyReferralReward && (
                        <span className="ml-2 font-mono text-[11px] text-[#10B981]">
                          (-₹{referralDiscountInr} · Final: ₹{amount})
                        </span>
                      )}
                    </div>
                    <Button
                      type="button"
                      size="sm"
                      variant={applyReferralReward ? 'primary' : 'outline'}
                      onClick={() => {
                        setApplyReferralReward((v) => !v);
                        if (!activeReferral?.allowStacking) {
                          setAppliedCoupon(null);
                          setCouponMsg(null);
                        }
                      }}
                    >
                      {applyReferralReward ? 'Reward Applied ✓' : `Apply ${availableReward.discountPercentage}% Off`}
                    </Button>
                  </div>
                )}
              </div>

              {selectedTier === 'student' && (
                <div className="flex flex-col sm:flex-row sm:items-center gap-2 p-3 rounded-[12px] bg-[#E8D5FF]/30 dark:bg-[#8B2CF5]/10 border border-[#8B2CF5]/25 text-xs">
                  <GraduationCap className="w-4 h-4 text-[#8B2CF5] shrink-0" />
                  <span className="text-[var(--text-secondary)]">30% Student Discount applied automatically.</span>
                  <input
                    type="email"
                    value={studentEmail}
                    onChange={(e) => setStudentEmail(e.target.value)}
                    placeholder="Optional .edu / college email"
                    className="sm:ml-auto h-7 px-2.5 rounded-[8px] bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-xs outline-none focus:border-[#8B2CF5]"
                  />
                </div>
              )}

              {/* 2. Payment Method Tabs: Card vs All UPI Options */}
              <div className="flex gap-2 border-b border-[var(--border-subtle)] pb-3">
                <button
                  type="button"
                  onClick={() => setPaymentTab('card')}
                  className={`flex-1 h-10 rounded-[11px] text-xs font-semibold inline-flex items-center justify-center gap-2 border transition-colors ${
                    paymentTab === 'card'
                      ? 'bg-[#8B2CF5] text-white border-[#8B2CF5]'
                      : 'bg-[var(--bg-subtle)] text-[var(--text-secondary)] border-transparent'
                  }`}
                >
                  <CreditCard className="w-4 h-4" />
                  <span>Credit / Debit Card</span>
                </button>
                <button
                  type="button"
                  onClick={() => setPaymentTab('upi')}
                  className={`flex-1 h-10 rounded-[11px] text-xs font-semibold inline-flex items-center justify-center gap-2 border transition-colors ${
                    paymentTab === 'upi'
                      ? 'bg-[#8B2CF5] text-white border-[#8B2CF5]'
                      : 'bg-[var(--bg-subtle)] text-[var(--text-secondary)] border-transparent'
                  }`}
                >
                  <Smartphone className="w-4 h-4" />
                  <span>All UPI Options (GPay, PhonePe, Paytm, QR)</span>
                </button>
              </div>

              {paymentTab === 'card' ? (
                <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
                  {/* Live Realistic & Privacy-Masked Card Preview */}
                  <div className="md:col-span-5">
                    <div
                      className="relative h-48 rounded-[20px] p-5 text-white shadow-floating overflow-hidden flex flex-col justify-between transition-all border border-white/15"
                      style={{
                        background:
                          selectedTier === 'student'
                            ? 'linear-gradient(135deg, #160830 0%, #5B19C9 55%, #0284C7 100%)'
                            : 'linear-gradient(135deg, #090511 0%, #2E1065 55%, #7C3AED 100%)',
                      }}
                    >
                      {/* Metallic Glass Sheen */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -top-12 -right-12 w-44 h-44 rounded-full bg-white/10 blur-2xl"
                      />

                      <div className="flex items-center justify-between relative z-10">
                        <div className="flex items-center gap-2.5">
                          {/* Realistic EMV Chip */}
                          <div className="w-10 h-7 rounded-md bg-gradient-to-br from-[#FDE68A] via-[#F59E0B] to-[#B45309] border border-white/25 relative overflow-hidden">
                            <div className="absolute inset-x-0 top-1/2 h-px bg-black/25" />
                            <div className="absolute inset-y-0 left-1/3 w-px bg-black/25" />
                            <div className="absolute inset-y-0 right-1/3 w-px bg-black/25" />
                          </div>
                          <Wifi className="w-4 h-4 rotate-90 text-white/60" />
                        </div>
                        <CardNetworkMark brand={cardBrand} />
                      </div>

                      {cardFlipped ? (
                        <div className="space-y-2.5 relative z-10">
                          <div className="h-8 -mx-5 bg-black/80" />
                          <div className="flex justify-between items-center bg-white/95 text-[#090511] px-3 py-1.5 rounded text-xs font-mono font-bold">
                            <span className="text-[10px] uppercase text-black/50">Security Code</span>
                            <span>{cvv ? '•'.repeat(cvv.length) : '•••'}</span>
                          </div>
                        </div>
                      ) : (
                        <>
                          <div className="font-mono text-base sm:text-[17px] tracking-[0.14em] font-semibold relative z-10">
                            {maskedCardDisplay}
                          </div>
                          <div className="flex items-end justify-between text-[11px] relative z-10">
                            <div>
                              <div className="text-[9px] uppercase tracking-wider opacity-60">Card Holder</div>
                              <div className="font-semibold tracking-wide truncate max-w-[140px]">
                                {cardHolder || 'YOUR NAME'}
                              </div>
                            </div>
                            <div className="text-right">
                              <div className="text-[9px] uppercase tracking-wider opacity-60">Valid Thru</div>
                              <div className="font-mono font-semibold">{expiry || 'MM/YY'}</div>
                            </div>
                          </div>
                        </>
                      )}
                    </div>
                  </div>

                  {/* Card Form Inputs */}
                  <div className="md:col-span-7 space-y-3">
                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <label className="block text-[11px] font-semibold text-[var(--text-muted)]">
                          Card Number (Privacy Masked)
                        </label>
                        <button
                          type="button"
                          onClick={() => setRevealCardNumber((r) => !r)}
                          className="inline-flex items-center gap-1 text-[10px] font-medium text-[#8B2CF5] hover:underline"
                        >
                          {revealCardNumber ? <EyeOff className="w-3 h-3" /> : <Eye className="w-3 h-3" />}
                          <span>{revealCardNumber ? 'Hide' : 'Show'}</span>
                        </button>
                      </div>
                      <input
                        type={revealCardNumber ? 'text' : (cardFocused ? 'text' : 'password')}
                        inputMode="numeric"
                        value={cardNumber}
                        onFocus={() => {
                          setCardFlipped(false);
                          setCardFocused(true);
                        }}
                        onBlur={() => setCardFocused(false)}
                        onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
                        placeholder="•••• •••• •••• ••••"
                        className="w-full h-10 px-3 rounded-[10px] bg-[var(--bg-subtle)] border border-[var(--border-subtle)] focus:border-[#8B2CF5] font-mono text-sm outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-semibold text-[var(--text-muted)] mb-1">
                        Cardholder Name
                      </label>
                      <input
                        type="text"
                        value={cardHolder}
                        onFocus={() => setCardFlipped(false)}
                        onChange={(e) => setCardHolder(e.target.value.toUpperCase())}
                        placeholder="ALEX RIVERA"
                        className="w-full h-10 px-3 rounded-[10px] bg-[var(--bg-subtle)] border border-[var(--border-subtle)] focus:border-[#8B2CF5] text-sm outline-none"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] font-semibold text-[var(--text-muted)] mb-1">
                          Expiry (MM/YY)
                        </label>
                        <input
                          type="text"
                          inputMode="numeric"
                          value={expiry}
                          onFocus={() => setCardFlipped(false)}
                          onChange={(e) => setExpiry(formatExpiry(e.target.value))}
                          placeholder="08/29"
                          className="w-full h-10 px-3 rounded-[10px] bg-[var(--bg-subtle)] border border-[var(--border-subtle)] focus:border-[#8B2CF5] font-mono text-sm outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold text-[var(--text-muted)] mb-1">
                          CVV
                        </label>
                        <input
                          type="password"
                          inputMode="numeric"
                          maxLength={4}
                          value={cvv}
                          onFocus={() => setCardFlipped(true)}
                          onBlur={() => setCardFlipped(false)}
                          onChange={(e) => setCvv(e.target.value.replace(/\D/g, '').slice(0, 4))}
                          placeholder="•••"
                          className="w-full h-10 px-3 rounded-[10px] bg-[var(--bg-subtle)] border border-[var(--border-subtle)] focus:border-[#8B2CF5] font-mono text-sm outline-none"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                /* All UPI Options */
                <div className="space-y-4">
                  <div className="flex flex-wrap gap-2">
                    {(
                      [
                        { id: 'apps', label: 'UPI Apps' },
                        { id: 'id', label: 'Enter UPI ID' },
                        { id: 'qr', label: 'Scan UPI QR' },
                      ] as const
                    ).map((m) => (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => setUpiMode(m.id)}
                        className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                          upiMode === m.id
                            ? 'bg-[#8B2CF5]/15 border-[#8B2CF5] text-[#8B2CF5]'
                            : 'bg-[var(--bg-subtle)] border-transparent text-[var(--text-secondary)]'
                        }`}
                      >
                        {m.label}
                      </button>
                    ))}
                  </div>

                  {upiMode === 'apps' && (
                    <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
                      {UPI_APPS.map((app) => (
                        <button
                          key={app.id}
                          type="button"
                          onClick={() => setSelectedUpiApp(app.id)}
                          className={`p-3 rounded-[12px] border text-center space-y-1.5 transition-all ${
                            selectedUpiApp === app.id
                              ? 'border-[#8B2CF5] bg-[#8B2CF5]/10 ring-1 ring-[#8B2CF5]'
                              : 'border-[var(--border-subtle)] hover:bg-[var(--bg-subtle)]'
                          }`}
                        >
                          <UpiBrandLogo id={app.id} />
                          <div className="text-xs font-semibold text-[var(--text-primary)]">{app.name}</div>
                          <div className="font-mono text-[10px] text-[var(--text-muted)]">@{app.handle}</div>
                        </button>
                      ))}
                    </div>
                  )}

                  {upiMode === 'id' && (
                    <div className="space-y-1.5">
                      <label className="block text-xs font-semibold text-[var(--text-primary)]">
                        Enter your UPI ID
                      </label>
                      <input
                        type="text"
                        value={upiId}
                        onChange={(e) => setUpiId(e.target.value)}
                        placeholder="yourname@okicici / yourname@ybl / yourname@paytm"
                        className="w-full h-10 px-3.5 rounded-[10px] bg-[var(--bg-subtle)] border border-[var(--border-subtle)] focus:border-[#8B2CF5] text-sm outline-none"
                      />
                    </div>
                  )}

                  {upiMode === 'qr' && (
                    <div className="flex flex-col sm:flex-row items-center gap-4 p-4 rounded-[14px] bg-[var(--bg-subtle)] border border-[var(--border-subtle)]">
                      <div className="w-28 h-28 rounded-xl bg-white p-2 flex items-center justify-center text-[#090511] shrink-0">
                        <QrCode className="w-24 h-24" />
                      </div>
                      <div className="space-y-1 text-xs">
                        <div className="font-semibold text-[var(--text-primary)]">
                          Scan with GPay, PhonePe, Paytm, or BHIM
                        </div>
                        <p className="text-[var(--text-muted)]">
                          Merchant: Prabodha AI · Amount: ₹{amount}/mo ({selectedTier === 'student' ? 'Student 30% Off' : 'Pro'})
                        </p>
                        <p className="font-mono text-[11px] text-[#8B2CF5]">UPI: prabodha@icici</p>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {errorMsg && (
                <div className="p-2.5 rounded-[10px] bg-[var(--status-error-bg)] text-[var(--status-error)] text-xs font-medium">
                  {errorMsg}
                </div>
              )}

              {/* Footer Submit */}
              <div className="pt-3 border-t border-[var(--border-subtle)] flex flex-col sm:flex-row items-center justify-between gap-3">
                <div className="flex items-center gap-1.5 text-[11px] text-[var(--text-muted)]">
                  <ShieldCheck className="w-4 h-4 text-[#10B981]" />
                  <span>Instant local checkout simulation · Unlocks UI +200 XP</span>
                </div>
                <div className="text-[10px] leading-relaxed text-[var(--text-muted)] text-center sm:text-right">
                  Price includes GST · Auto-renews monthly via UPI AutoPay / card mandate (pre-debit
                  notification sent in advance) · Cancel anytime in Settings → Account &amp; Billing. By paying
                  you agree to the Terms of Use and Privacy Notice of {DATA_FIDUCIARY}.
                </div>
                <Button
                  type="submit"
                  variant="primary"
                  leftIcon={<Lock className="w-3.5 h-3.5" />}
                  className="w-full sm:w-auto"
                >
                  Pay ₹{amount} & Activate {selectedTier === 'student' ? 'Student' : 'Pro'}
                </Button>
              </div>
            </form>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
