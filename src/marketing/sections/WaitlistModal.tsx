import React, { useState } from 'react';
import { X, ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';
import { AnimatedPrabodhaEmblem, HeroGrowthPathwaySVG } from '../../components/svg/PrabodhaMotionSVGs';

interface WaitlistModalProps {
  open: boolean;
  onClose: () => void;
  onLaunchWorkspace: () => void;
}

export const WaitlistModal: React.FC<WaitlistModalProps> = ({
  open,
  onClose,
  onLaunchWorkspace,
}) => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) return;
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="waitlist-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-[780px] rounded-[20px] overflow-hidden bg-[#140D20] text-[#FAF8FF] border border-white/15 shadow-2xl grid grid-cols-1 md:grid-cols-2"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Left: Dark Starfield & Animated Pathway Visual (matches iAurora modal left half) */}
        <div className="relative bg-[#090511] p-7 flex flex-col justify-between min-h-[260px] md:min-h-[400px] overflow-hidden">
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-45"
            style={{
              backgroundImage:
                'radial-gradient(1px 1px at 20px 30px, #fff, transparent), radial-gradient(1px 1px at 90px 80px, #C98AFF, transparent), radial-gradient(1.5px 1.5px at 160px 45px, #D7FF00, transparent), radial-gradient(1px 1px at 230px 140px, #fff, transparent)',
              backgroundSize: '260px 180px',
            }}
          />
          <div className="relative z-10 flex items-center gap-2.5">
            <AnimatedPrabodhaEmblem size={30} />
            <span className="font-display font-bold text-sm tracking-tight">PRABODHA AI</span>
          </div>

          <div className="relative z-10 my-auto py-4">
            <HeroGrowthPathwaySVG />
          </div>

          <div className="relative z-10 flex items-center gap-2 text-xs text-[#C98AFF]">
            <Sparkles className="w-3.5 h-3.5 text-[#D7FF00]" />
            <span>Early Access · Personal Growth Intelligence</span>
          </div>
        </div>

        {/* Right: Form (matches iAurora modal right half) */}
        <div className="relative p-7 sm:p-9 flex flex-col justify-center bg-[#140D20]">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close waitlist modal"
            className="absolute top-4 right-4 w-8 h-8 rounded-full flex items-center justify-center text-[#C8BEDE] hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>

          {!submitted ? (
            <>
              <h2 id="waitlist-modal-title" className="font-display font-bold text-2xl sm:text-3xl tracking-tight text-white">
                Join the Waitlist
              </h2>
              <p className="text-sm text-[#C8BEDE] mt-2.5 leading-relaxed">
                Be among the first to experience Prabodha AI V2. Get early access, roadmap updates, and explore the interactive workspace today.
              </p>

              <form onSubmit={handleSubmit} className="mt-6 space-y-3">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="w-full h-12 px-4 rounded-[10px] bg-white/10 border border-white/15 text-sm text-white placeholder:text-[#8E82AA] focus:outline-none focus:border-[#A855F7]"
                />
                <button
                  type="submit"
                  className="w-full h-12 rounded-[10px] bg-[#FAF8FF] hover:bg-[#D7FF00] text-[#090511] font-semibold text-sm transition-colors flex items-center justify-center gap-2"
                >
                  <span>Reserve My Spot</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>

              <div className="mt-4 flex items-center justify-between text-xs text-[#8E82AA]">
                <span>No spam. Prototype demo ready now.</span>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onLaunchWorkspace();
                  }}
                  className="text-[#C98AFF] hover:text-[#D7FF00] font-medium underline underline-offset-2"
                >
                  Open Workspace
                </button>
              </div>
            </>
          ) : (
            <div className="text-center py-6 space-y-4">
              <div className="w-12 h-12 rounded-full bg-[#D7FF00]/15 text-[#D7FF00] flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h3 className="font-display font-bold text-2xl text-white">You’re on the list!</h3>
              <p className="text-sm text-[#C8BEDE]">
                Saved locally for <span className="text-white font-medium">{email}</span>. Want to try the full 13-screen workspace right now?
              </p>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onLaunchWorkspace();
                }}
                className="w-full h-11 rounded-[10px] bg-[#8B2CF5] hover:bg-[#A855F7] text-white font-semibold text-sm transition-colors"
              >
                Launch Interactive Workspace →
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
