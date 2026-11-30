import React from 'react';
import { AppScreen } from '../../context/WorkspaceContext';
import { AnimatedPrabodhaEmblem } from '../../components/svg/PrabodhaMotionSVGs';

export const Footer: React.FC<{
  onLaunchWorkspace: (screen?: AppScreen) => void;
  onOpenWaitlist: () => void;
}> = ({ onLaunchWorkspace, onOpenWaitlist }) => {
  return (
    <footer id="footer" className="relative overflow-hidden bg-[#101010] text-white pt-16 sm:pt-20 pb-6">
      <div className="max-w-[1280px] mx-auto px-6 sm:px-10 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-14 border-b border-white/10">
          {/* Left Brand + Early Access */}
          <div className="md:col-span-5 space-y-5">
            <div className="flex items-center gap-2.5">
              <AnimatedPrabodhaEmblem size={32} />
              <span className="font-display font-bold text-lg tracking-tight">Prabodha AI</span>
            </div>
            <p className="text-sm text-white/65 max-w-xs leading-relaxed">
              Personal growth intelligence built for real capability. Your growth. Intelligently guided.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={onOpenWaitlist}
                className="h-10 px-4 rounded-[8px] bg-[#8B2CF5] hover:bg-[#A855F7] text-white text-xs font-semibold transition-colors"
              >
                Join the Waitlist
              </button>
              <button
                type="button"
                onClick={() => onLaunchWorkspace('overview')}
                className="h-10 px-4 rounded-[8px] bg-white/10 hover:bg-white/15 text-white text-xs font-medium transition-colors"
              >
                Open Workspace
              </button>
            </div>
          </div>

          {/* Product Column */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="font-mono text-xs uppercase tracking-wider text-white/50">Workspace</h3>
            <ul className="space-y-2 text-sm text-white/75">
              {[
                { label: 'Growth Graph', screen: 'growth' as AppScreen },
                { label: 'AI Mentor', screen: 'mentor' as AppScreen },
                { label: 'Skill Intelligence', screen: 'skills' as AppScreen },
                { label: 'Learning Sessions', screen: 'learn' as AppScreen },
                { label: 'Evidence Portfolio', screen: 'portfolio' as AppScreen },
              ].map((item) => (
                <li key={item.screen}>
                  <button
                    type="button"
                    onClick={() => onLaunchWorkspace(item.screen)}
                    className="hover:text-[#D7FF00] transition-colors"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Explore Column */}
          <div className="md:col-span-2 space-y-3">
            <h3 className="font-mono text-xs uppercase tracking-wider text-white/50">Explore</h3>
            <ul className="space-y-2 text-sm text-white/75">
              <li><a href="#preparation" className="hover:text-[#D7FF00] transition-colors">Clarity</a></li>
              <li><a href="#how-it-works" className="hover:text-[#D7FF00] transition-colors">How it works</a></li>
              <li><a href="#features" className="hover:text-[#D7FF00] transition-colors">Features</a></li>
              <li><a href="#faq" className="hover:text-[#D7FF00] transition-colors">FAQ</a></li>
            </ul>
          </div>

          {/* Contact / Legal Column */}
          <div className="md:col-span-2 space-y-3">
            <h3 className="font-mono text-xs uppercase tracking-wider text-white/50">Prototype</h3>
            <ul className="space-y-2 text-sm text-white/65">
              <li>Frontend Only</li>
              <li>Local Mock Data</li>
              <li>
                <a href="mailto:hello@prabodha.example" className="hover:text-white transition-colors">
                  hello@prabodha.example
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 py-6 text-xs text-white/45">
          <span>© 2026 Prabodha AI. All rights reserved.</span>
          <span>Your growth. Intelligently guided.</span>
        </div>
      </div>

      {/* Giant Watermark Wordmark (matches iAurora footnote.svg) */}
      <div aria-hidden="true" className="w-full overflow-hidden select-none pointer-events-none pt-2">
        <div className="font-display font-extrabold text-[13vw] leading-[0.82] tracking-[-0.05em] text-center text-white/[0.045] whitespace-nowrap">
          PRABODHA AI
        </div>
      </div>
    </footer>
  );
};
