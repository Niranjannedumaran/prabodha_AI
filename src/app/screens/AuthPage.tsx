import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  Lock,
  Mail,
  Sparkles,
  User,
  ShieldCheck,
} from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { Button } from '../../components/ui/Button';
import { DpdpNoticeModal, DPDP_NOTICE_VERSION, DATA_FIDUCIARY } from '../components/DpdpNoticeModal';
import { Switch } from '../../components/ui/FormControls';

interface AuthSlide {
  id: string;
  badge: string;
  title: string;
  description: string;
  image: string;
  alt: string;
  metric: string;
}

const AUTH_SLIDES: AuthSlide[] = [
  {
    id: 'slide-learning',
    badge: '01 · Daily Focus Studio',
    title: 'Learn with clarity, 15 minutes a day.',
    description:
      'Turn scattered tutorials into a connected daily rhythm with curated articles, lessons, and hands-on practice.',
    image: '/assets/auth/login-learning.png',
    alt: 'Student and Prabodha AI companion studying together with notebook and laptop',
    metric: '15m Daily Cadence',
  },
  {
    id: 'slide-guidance',
    badge: '02 · Skill Intelligence',
    title: 'Map every capability and close real gaps.',
    description:
      'See where you stand against target roles with live proficiency tracking, diagnostics, and an AI Mentor grounded in your graph.',
    image: '/assets/auth/login-guidance.png',
    alt: 'Prabodha AI companion guiding structured skill growth and milestones',
    metric: 'Graph-Grounded AI',
  },
  {
    id: 'slide-achievement',
    badge: '03 · Career Outcomes',
    title: 'Build verified proof employers trust.',
    description:
      'Turn completed projects and assessments into ATS-ready resumes, tracked applications, and measurable career momentum.',
    image: '/assets/auth/login-achievement.png',
    alt: 'Learner and Prabodha AI companion celebrating verified career progress',
    metric: 'Verified Evidence',
  },
];

export interface AuthPageProps {
  initialTab?: 'login' | 'signup';
  onSuccess: (user: { name: string; email: string; isNewSignup: boolean }) => void;
  onBackToSite: () => void;
}

export const AuthPage: React.FC<AuthPageProps> = ({
  initialTab = 'login',
  onSuccess,
  onBackToSite,
}) => {
  const { reducedMotion: themeReduced } = useTheme();
  const shouldReduce = themeReduced || Boolean(useReducedMotion());

  const [tab, setTab] = useState<'login' | 'signup'>(initialTab);
  const [slideIdx, setSlideIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [forgotMode, setForgotMode] = useState(false);
  const [resetSent, setResetSent] = useState(false);
  const [errors, setErrors] = useState<{
    name?: string;
    email?: string;
    password?: string;
    dob?: string;
    consent?: string;
    guardian?: string;
  }>({});
  const [dob, setDob] = useState('');
  const [consentService, setConsentService] = useState(false);
  const [consentPersonalization, setConsentPersonalization] = useState(false);
  const [consentAnalytics, setConsentAnalytics] = useState(false);
  const [consentMarketing, setConsentMarketing] = useState(false);
  const [guardianConsent, setGuardianConsent] = useState(false);
  const [noticeOpen, setNoticeOpen] = useState(false);
  const [showOptionalConsents, setShowOptionalConsents] = useState(false);

  useEffect(() => {
    setTab(initialTab);
  }, [initialTab]);

  // Automatic 3-slide carousel rotation (pauses on hover/focus or reduced motion)
  useEffect(() => {
    if (paused || shouldReduce) return;
    const timer = window.setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % AUTH_SLIDES.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [paused, shouldReduce]);

  const ageYears = dob
    ? (Date.now() - new Date(`${dob}T00:00:00`).getTime()) / (365.25 * 24 * 3600 * 1000)
    : null;
  const isMinor = ageYears !== null && ageYears >= 0 && ageYears < 18;

  const validate = (): boolean => {
    const next: {
      name?: string;
      email?: string;
      password?: string;
      dob?: string;
      consent?: string;
      guardian?: string;
    } = {};
    if (tab === 'signup' && !forgotMode && name.trim().length < 2) {
      next.name = 'Enter your full name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Enter a valid email address.';
    }
    if (!forgotMode && password.length < 6) {
      next.password = 'Password must be at least 6 characters.';
    }
    if (tab === 'signup' && !forgotMode) {
      if (!dob) {
        next.dob = 'Date of birth is required for consent records under the DPDP Act.';
      }
      if (!consentService) {
        next.consent = 'Please accept the Privacy Notice to create your account.';
      }
      if (isMinor && !guardianConsent) {
        next.guardian = 'Users under 18 need verifiable parental/guardian consent.';
      }
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    if (forgotMode) {
      setSubmitting(true);
      window.setTimeout(() => {
        setSubmitting(false);
        setResetSent(true);
      }, 650);
      return;
    }

    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      const displayName =
        tab === 'signup' && name.trim()
          ? name.trim()
          : email.split('@')[0].replace(/[._-]/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()) ||
            'Alex Rivera';
      if (tab === 'signup') {
        try {
          const log = JSON.parse(localStorage.getItem('prabodha_dpdp_consent_log') ?? '[]');
          log.push({
            email: email.trim(),
            name: displayName,
            dob,
            purposes: {
              service: consentService,
              personalization: consentPersonalization,
              analytics: consentAnalytics,
              marketing: consentMarketing,
            },
            guardianConsent: isMinor ? guardianConsent : null,
            noticeVersion: DPDP_NOTICE_VERSION,
            consentedAt: new Date().toISOString(),
          });
          localStorage.setItem('prabodha_dpdp_consent_log', JSON.stringify(log.slice(-50)));
        } catch {
          /* localStorage unavailable — consent record skipped */
        }
      }
      onSuccess({ name: displayName, email: email.trim(), isNewSignup: tab === 'signup' });
    }, 650);
  };

  const activeSlide = AUTH_SLIDES[slideIdx];

  return (
    <div className="min-h-screen bg-[var(--bg-base)] text-[var(--text-primary)] flex items-center justify-center p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-5xl rounded-[24px] border border-[var(--border-strong)] bg-[var(--bg-elevated)] shadow-floating overflow-hidden grid grid-cols-1 lg:grid-cols-12">
        {/* Left: 3 Automatic Slides Mascot Showcase */}
        <section
          aria-label="Prabodha AI highlights"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
          className="lg:col-span-6 relative bg-[#090511] text-[#FAF8FF] p-6 sm:p-8 lg:p-10 flex flex-col justify-between min-h-[380px] lg:min-h-[600px] overflow-hidden"
        >
          {/* Subtle ambient radial glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#8B2CF5]/30 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-24 w-64 h-64 rounded-full bg-[#D7FF00]/10 blur-3xl"
          />

          {/* Top Bar */}
          <div className="relative z-10 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={onBackToSite}
              className="inline-flex items-center gap-2 text-xs font-medium text-[#C8BEDE] hover:text-white transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Website</span>
            </button>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/10 border border-white/15 font-mono text-[10px] text-[#D7FF00]">
              <Sparkles className="w-3 h-3" />
              {activeSlide.metric}
            </span>
          </div>

          {/* Animated Slide Stage */}
          <div className="relative z-10 my-auto py-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSlide.id}
                initial={shouldReduce ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduce ? undefined : { opacity: 0, y: -10 }}
                transition={{ duration: 0.35 }}
                className="space-y-5 text-center lg:text-left"
              >
                <div className="flex justify-center">
                  <img
                    src={activeSlide.image}
                    alt={activeSlide.alt}
                    className="w-60 sm:w-72 h-48 sm:h-56 object-contain drop-shadow-[0_24px_48px_rgba(139,44,245,0.45)]"
                  />
                </div>
                <div className="space-y-2">
                  <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#C98AFF]">
                    {activeSlide.badge}
                  </div>
                  <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-tight text-white">
                    {activeSlide.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-[#C8BEDE] leading-relaxed">
                    {activeSlide.description}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Slide Indicators & Controls */}
          <div className="relative z-10 flex items-center justify-between gap-4 pt-4 border-t border-white/10">
            <div className="flex items-center gap-2" role="tablist" aria-label="Showcase slides">
              {AUTH_SLIDES.map((s, idx) => {
                const active = idx === slideIdx;
                return (
                  <button
                    key={s.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    aria-label={`Slide ${idx + 1}: ${s.title}`}
                    onClick={() => setSlideIdx(idx)}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      active ? 'w-8 bg-[#D7FF00]' : 'w-2 bg-white/30 hover:bg-white/55'
                    }`}
                  />
                );
              })}
            </div>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                aria-label="Previous slide"
                onClick={() => setSlideIdx((i) => (i - 1 + AUTH_SLIDES.length) % AUTH_SLIDES.length)}
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                aria-label="Next slide"
                onClick={() => setSlideIdx((i) => (i + 1) % AUTH_SLIDES.length)}
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </section>

        {/* Right: Login / Signup Form */}
        <section className="lg:col-span-6 p-6 sm:p-8 lg:p-10 flex flex-col justify-center space-y-6">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <img
                src="/assets/brand/prabodha-logo.png"
                alt="Prabodha AI logo"
                className="w-8 h-8 rounded-lg object-cover"
              />
              <span className="font-display font-bold text-base text-[var(--text-primary)]">
                Prabodha AI
              </span>
            </div>

            {!forgotMode && (
              <div
                role="tablist"
                aria-label="Authentication mode"
                className="inline-flex p-1 rounded-full bg-[var(--bg-subtle)] border border-[var(--border-subtle)]"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={tab === 'login'}
                  onClick={() => {
                    setTab('login');
                    setErrors({});
                  }}
                  className={`px-3.5 py-1 rounded-full text-xs font-semibold transition-colors ${
                    tab === 'login'
                      ? 'bg-[#8B2CF5] text-white shadow-sm'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  Sign In
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={tab === 'signup'}
                  onClick={() => {
                    setTab('signup');
                    setErrors({});
                  }}
                  className={`px-3.5 py-1 rounded-full text-xs font-semibold transition-colors ${
                    tab === 'signup'
                      ? 'bg-[#8B2CF5] text-white shadow-sm'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  Sign Up
                </button>
              </div>
            )}
          </div>

          <div>
            <h1 className="type-page-title text-[var(--text-primary)]">
              {forgotMode
                ? 'Reset your password'
                : tab === 'login'
                ? 'Welcome back'
                : 'Create your growth workspace'}
            </h1>
            <p className="text-xs sm:text-sm text-[var(--text-muted)] mt-1">
              {forgotMode
                ? 'Enter your email and we will send recovery instructions.'
                : tab === 'login'
                ? 'Sign in to continue your skill graph, quests, and AI Mentor.'
                : 'Start mapping capabilities, learning paths, and verified proof.'}
            </p>
          </div>

          {resetSent ? (
            <div className="p-4 rounded-[14px] bg-[var(--status-success-bg)] border border-[var(--status-success)]/30 space-y-2 text-xs">
              <div className="flex items-center gap-2 font-semibold text-[var(--status-success)]">
                <CheckCircle2 className="w-4 h-4" />
                <span>Recovery link prepared for {email}</span>
              </div>
              <p className="text-[var(--text-secondary)]">
                Frontend preview mode: no backend email was sent. You can return to Sign In below.
              </p>
              <Button
                size="sm"
                variant="secondary"
                onClick={() => {
                  setForgotMode(false);
                  setResetSent(false);
                }}
              >
                Return to Sign In
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              {tab === 'signup' && !forgotMode && (
                <div>
                  <label
                    htmlFor="auth-name"
                    className="block text-xs font-semibold text-[var(--text-primary)] mb-1.5"
                  >
                    Full Name <span className="text-[var(--status-error)]">*</span>
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-[var(--text-muted)] absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      id="auth-name"
                      type="text"
                      autoComplete="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Alex Rivera"
                      aria-invalid={Boolean(errors.name)}
                      className="w-full h-10 pl-9 pr-3 rounded-[10px] bg-[var(--bg-subtle)] border border-[var(--border-subtle)] focus:border-[#8B2CF5] outline-none text-sm text-[var(--text-primary)]"
                    />
                  </div>
                  {errors.name && (
                    <p role="alert" className="text-[11px] text-[var(--status-error)] mt-1">
                      {errors.name}
                    </p>
                  )}
                </div>
              )}

              <div>
                <label
                  htmlFor="auth-email"
                  className="block text-xs font-semibold text-[var(--text-primary)] mb-1.5"
                >
                  Email Address <span className="text-[var(--status-error)]">*</span>
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-[var(--text-muted)] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    id="auth-email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="alex@prabodha.ai"
                    aria-invalid={Boolean(errors.email)}
                    className="w-full h-10 pl-9 pr-3 rounded-[10px] bg-[var(--bg-subtle)] border border-[var(--border-subtle)] focus:border-[#8B2CF5] outline-none text-sm text-[var(--text-primary)]"
                  />
                </div>
                {errors.email && (
                  <p role="alert" className="text-[11px] text-[var(--status-error)] mt-1">
                    {errors.email}
                  </p>
                )}
              </div>

              {!forgotMode && (
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label
                      htmlFor="auth-password"
                      className="block text-xs font-semibold text-[var(--text-primary)]"
                    >
                      Password <span className="text-[var(--status-error)]">*</span>
                    </label>
                    {tab === 'login' && (
                      <button
                        type="button"
                        onClick={() => {
                          setForgotMode(true);
                          setErrors({});
                        }}
                        className="text-[11px] font-medium text-[#8B2CF5] hover:underline"
                      >
                        Forgot password?
                      </button>
                    )}
                  </div>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-[var(--text-muted)] absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      id="auth-password"
                      type={showPassword ? 'text' : 'password'}
                      autoComplete={tab === 'login' ? 'current-password' : 'new-password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      aria-invalid={Boolean(errors.password)}
                      className="w-full h-10 pl-9 pr-10 rounded-[10px] bg-[var(--bg-subtle)] border border-[var(--border-subtle)] focus:border-[#8B2CF5] outline-none text-sm text-[var(--text-primary)]"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((s) => !s)}
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                  {errors.password && (
                    <p role="alert" className="text-[11px] text-[var(--status-error)] mt-1">
                      {errors.password}
                    </p>
                  )}
                </div>
              )}

              {tab === 'signup' && !forgotMode && (
                <div className="rounded-[16px] border border-[var(--border-subtle)] bg-[var(--bg-subtle)] overflow-hidden">
                  {/* Header */}
                  <div className="flex items-center justify-between gap-2 px-4 py-3 border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)]">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="w-7 h-7 rounded-lg bg-[#8B2CF5]/12 flex items-center justify-center shrink-0">
                        <ShieldCheck className="w-3.5 h-3.5 text-[#8B2CF5]" />
                      </span>
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-[var(--text-primary)]">Privacy &amp; Consent</div>
                        <div className="text-[10px] text-[var(--text-muted)] truncate">
                          Digital Personal Data Protection Act, 2023
                        </div>
                      </div>
                    </div>
                    <span className="shrink-0 font-mono text-[9px] px-1.5 py-0.5 rounded bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-[var(--text-muted)]">
                      v{DPDP_NOTICE_VERSION}
                    </span>
                  </div>

                  <div className="p-4 space-y-3.5">
                    {/* DOB */}
                    <div>
                      <label
                        htmlFor="auth-dob"
                        className="block text-[11px] font-semibold text-[var(--text-primary)] mb-1"
                      >
                        Date of Birth <span className="text-[var(--status-error)]">*</span>
                      </label>
                      <input
                        id="auth-dob"
                        type="date"
                        value={dob}
                        max={new Date().toISOString().slice(0, 10)}
                        onChange={(e) => setDob(e.target.value)}
                        aria-invalid={Boolean(errors.dob)}
                        className="w-full h-9 px-3 rounded-[10px] bg-[var(--bg-elevated)] border border-[var(--border-subtle)] focus:border-[#8B2CF5] outline-none text-xs text-[var(--text-primary)]"
                      />
                      {errors.dob && (
                        <p role="alert" className="text-[11px] text-[var(--status-error)] mt-1">
                          {errors.dob}
                        </p>
                      )}
                    </div>

                    {/* Required consent */}
                    <label className="flex items-start gap-2.5 cursor-pointer rounded-[10px] border border-[#8B2CF5]/25 bg-[#8B2CF5]/5 px-3 py-2.5">
                      <input
                        type="checkbox"
                        checked={consentService}
                        onChange={(e) => setConsentService(e.target.checked)}
                        aria-invalid={Boolean(errors.consent)}
                        className="mt-0.5 w-4 h-4 accent-[#8B2CF5]"
                      />
                      <span className="text-[11px] text-[var(--text-secondary)] leading-relaxed">
                        I agree to the <strong>Terms of Use</strong> and <strong>Privacy Notice</strong> of{' '}
                        <strong>{DATA_FIDUCIARY}</strong>, and consent to processing of my name, email, date of
                        birth and account data to provide my learning workspace.{' '}
                        <strong className="text-[var(--text-primary)]">Required</strong>.
                        {errors.consent && (
                          <span role="alert" className="block text-[var(--status-error)] mt-1">
                            {errors.consent}
                          </span>
                        )}
                      </span>
                    </label>

                    {/* Minor guardian consent */}
                    {isMinor && (
                      <label className="flex items-start gap-2.5 cursor-pointer rounded-[10px] border border-amber-500/30 bg-amber-500/5 px-3 py-2.5">
                        <input
                          type="checkbox"
                          checked={guardianConsent}
                          onChange={(e) => setGuardianConsent(e.target.checked)}
                          className="mt-0.5 w-4 h-4 accent-amber-500"
                        />
                        <span className="text-[11px] text-[var(--text-secondary)] leading-relaxed">
                          Parent/guardian has provided <strong>verifiable consent</strong> for this account
                          (required under DPDP Act for users under 18).
                          {errors.guardian && (
                            <span role="alert" className="block text-amber-600 dark:text-amber-400 mt-1">
                              {errors.guardian}
                            </span>
                          )}
                        </span>
                      </label>
                    )}

                    {/* Optional preferences disclosure */}
                    <div className="rounded-[10px] border border-[var(--border-subtle)]">
                      <button
                        type="button"
                        onClick={() => setShowOptionalConsents((s) => !s)}
                        aria-expanded={showOptionalConsents}
                        className="w-full flex items-center justify-between gap-2 px-3 py-2.5 text-left"
                      >
                        <span className="text-[11px] font-semibold text-[var(--text-primary)]">
                          Optional preferences
                          <span className="ml-1.5 font-normal text-[var(--text-muted)]">
                            — off by default, change anytime
                          </span>
                        </span>
                        <ChevronRight
                          className={`w-3.5 h-3.5 text-[var(--text-muted)] transition-transform ${
                            showOptionalConsents ? 'rotate-90' : ''
                          }`}
                        />
                      </button>
                      {showOptionalConsents && (
                        <div className="px-3 pb-3 space-y-3 border-t border-[var(--border-subtle)] pt-3">
                          <Switch
                            checked={consentPersonalization}
                            onChange={setConsentPersonalization}
                            label="Personalization"
                            description="Tailor learning paths, assessments and AI Mentor to my activity"
                          />
                          <Switch
                            checked={consentAnalytics}
                            onChange={setConsentAnalytics}
                            label="Product analytics"
                            description="Share anonymized usage data to improve the platform"
                          />
                          <Switch
                            checked={consentMarketing}
                            onChange={setConsentMarketing}
                            label="Communications"
                            description="Product updates and learning tips — withdraw anytime"
                          />
                        </div>
                      )}
                    </div>

                    {/* Footer links */}
                    <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() => setNoticeOpen(true)}
                        className="text-[11px] font-medium text-[#8B2CF5] hover:underline inline-flex items-center gap-1"
                      >
                        <ShieldCheck className="w-3 h-3" />
                        Full Privacy Notice (v{DPDP_NOTICE_VERSION})
                      </button>
                      <span className="text-[10px] text-[var(--text-muted)]">
                        Consent logged · Settings → Privacy &amp; Data
                      </span>
                    </div>
                  </div>
                </div>
              )}

              <Button
                type="submit"
                variant="primary"
                className="w-full"
                loading={submitting}
                rightIcon={<ArrowRight className="w-4 h-4" />}
              >
                {forgotMode
                  ? 'Send Recovery Link'
                  : tab === 'login'
                  ? 'Sign In to Workspace'
                  : 'Create Free Account'}
              </Button>

              {forgotMode && (
                <Button
                  type="button"
                  variant="ghost"
                  className="w-full"
                  onClick={() => setForgotMode(false)}
                >
                  Back to Sign In
                </Button>
              )}
            </form>
          )}

          {!forgotMode && (
            <div className="rounded-[14px] border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-4 py-3 space-y-2">
              <div className="flex items-center gap-2 text-xs font-semibold text-[var(--text-primary)]">
                <ShieldCheck className="w-4 h-4 text-[#8B2CF5]" />
                Your Data Rights · DPDP Act, 2023
              </div>
              <p className="text-[11px] text-[var(--text-secondary)] leading-relaxed">
                Access, correction, erasure, grievance redressal and consent withdrawal — exercise via{' '}
                <span className="text-[#8B2CF5] font-medium">privacy@prabodha.ai</span> or Settings → Privacy &amp;
                Data. Consent is logged with timestamp and notice version.
              </p>
              <button
                type="button"
                onClick={() => setNoticeOpen(true)}
                className="text-[11px] font-medium text-[#8B2CF5] hover:underline"
              >
                Read full Privacy Notice →
              </button>
            </div>
          )}

          {!forgotMode && (
            <div className="pt-4 border-t border-[var(--border-subtle)] space-y-3">
              <Button
                type="button"
                variant="secondary"
                className="w-full"
                onClick={() =>
                  onSuccess({
                    name: 'Alex Rivera',
                    email: 'alex@prabodha.ai',
                    isNewSignup: tab === 'signup',
                  })
                }
              >
                Continue with Demo Workspace (Alex Rivera)
              </Button>
              <p className="text-[11px] text-center text-[var(--text-muted)]">
                Frontend workspace preview — credentials stay local in your browser session.
              </p>
            </div>
          )}
        </section>
      </div>

      <DpdpNoticeModal open={noticeOpen} onClose={() => setNoticeOpen(false)} />
    </div>
  );
};
