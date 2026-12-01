import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { Button } from '../../components/ui/Button';
import { AppScreen } from '../../context/WorkspaceContext';

gsap.registerPlugin(ScrollTrigger);

interface FinalCTAProps {
  onLaunchWorkspace: (screen?: AppScreen) => void;
}

export const FinalCTA: React.FC<FinalCTAProps> = ({ onLaunchWorkspace }) => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submittedEmail, setSubmittedEmail] = useState<string | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const { reducedMotion } = useTheme();

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.final-cta-reveal',
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            once: true,
          },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, [reducedMotion]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed) {
      setError('Please enter your email address.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError('Please enter a valid email address.');
      return;
    }
    setError(null);
    setSubmittedEmail(trimmed);
    setEmail('');
  };

  return (
    <section
      ref={sectionRef}
      id="waitlist"
      className="relative py-24 sm:py-32 bg-[#090511] text-[#FAF8FF] overflow-hidden"
    >
      {/* Ambient Violet Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
      >
        <div className="w-[760px] h-[420px] rounded-full bg-gradient-to-r from-[#5B19C9]/30 via-[#8B2CF5]/30 to-[#A855F7]/25 blur-[130px]" />
      </div>

      <div className="relative z-10 max-w-[1280px] mx-auto px-5 sm:px-6">
        <div className="rounded-3xl bg-gradient-to-br from-[#140D20] via-[#120A1E] to-[#1A0F2E] border border-[#C98AFF]/20 p-7 sm:p-12 lg:p-14 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left: Headline + Waitlist Form */}
            <div className="lg:col-span-7 space-y-6">
              <div className="final-cta-reveal inline-flex items-center gap-2 rounded-full bg-[#8B2CF5]/20 border border-[#C98AFF]/30 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-[#E8D5FF]">
                <Sparkles className="w-3.5 h-3.5 text-[#D7FF00]" />
                <span>Early Access Waitlist</span>
              </div>

              <h2 className="final-cta-reveal font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.08]">
                Ready to grow with intelligence?
              </h2>

              <p className="final-cta-reveal text-base sm:text-lg text-[#FAF8FF]/75 max-w-xl leading-relaxed">
                Reserve your spot for early access, or jump straight into the live interactive
                workspace to test the Growth Graph and AI Mentor today.
              </p>

              {/* Waitlist Form or Confirmation */}
              <div className="final-cta-reveal pt-1">
                {submittedEmail ? (
                  <div
                    role="status"
                    className="rounded-xl bg-[#D7FF00]/10 border border-[#D7FF00]/40 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 max-w-xl"
                  >
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-[#D7FF00] shrink-0 mt-0.5" />
                      <div>
                        <p className="text-sm font-semibold text-[#FAF8FF]">
                          You&apos;re on the early-access list
                        </p>
                        <p className="text-xs text-[#FAF8FF]/75">
                          Recorded locally for <span className="font-mono text-[#D7FF00]">{submittedEmail}</span>.
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSubmittedEmail(null)}
                      className="text-xs font-mono text-[#C98AFF] hover:text-[#FAF8FF] underline self-start sm:self-center"
                    >
                      Add another
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="max-w-xl space-y-2">
                    <div className="flex flex-col sm:flex-row gap-3">
                      <label htmlFor="waitlist-email" className="sr-only">
                        Email address
                      </label>
                      <input
                        id="waitlist-email"
                        type="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (error) setError(null);
                        }}
                        placeholder="you@domain.com"
                        className="flex-1 h-12 px-4 rounded-[8px] bg-[#090511]/90 border border-white/15 text-sm text-[#FAF8FF] placeholder:text-[#FAF8FF]/40 focus:outline-none focus:ring-2 focus:ring-[#D7FF00] focus:border-transparent"
                      />
                      <Button
                        type="submit"
                        variant="lime"
                        size="lg"
                        rightIcon={<ArrowRight className="w-4 h-4" />}
                        className="h-12 px-6 shrink-0"
                      >
                        Get Early Access
                      </Button>
                    </div>
                    {error && (
                      <p role="alert" className="text-xs text-rose-400 font-medium">
                        {error}
                      </p>
                    )}
                  </form>
                )}
              </div>

              {/* Secondary Workspace CTA + Social Proof */}
              <div className="final-cta-reveal flex flex-col sm:flex-row sm:items-center gap-4 pt-2">
                <Button
                  variant="outline"
                  size="md"
                  onClick={() => onLaunchWorkspace('overview')}
                  className="!border-white/20 !text-[#FAF8FF] hover:!bg-white/10"
                >
                  Launch Interactive Workspace
                </Button>
                <span className="text-xs sm:text-sm font-mono text-[#C98AFF]">
                  Join 2,400+ early adopters exploring intelligent personal growth
                </span>
              </div>
            </div>

            {/* Right: Mascot Visual Warmth */}
            <div className="final-cta-reveal lg:col-span-5">
              <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-[#090511]/80 shadow-xl">
                <img
                  src="/assets/mascots/duo-reach-composition.jpg"
                  alt="Learner and Prabodha AI companion reaching toward growth milestones"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-64 sm:h-80 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#090511]/80 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs font-mono text-[#FAF8FF]/90">
                  <span className="px-2.5 py-1 rounded-full bg-[#090511]/75 border border-white/15 backdrop-blur-sm">
                    Human agency + AI clarity
                  </span>
                  <span className="px-2.5 py-1 rounded-full bg-[#D7FF00] text-[#090511] font-semibold">
                    V2 Prototype Live
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
