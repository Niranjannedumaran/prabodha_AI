import React from 'react';
import { AppScreen } from '../../context/WorkspaceContext';
import { SectionGuides } from './SectionGuides';

export const DownloadBanner: React.FC<{
  onLaunchWorkspace: (screen?: AppScreen) => void;
  onOpenWaitlist: () => void;
}> = ({ onLaunchWorkspace, onOpenWaitlist }) => {
  return (
    <section
      id="waitlist"
      className="section-guided section-guided--light relative bg-[var(--bg-base)] px-[var(--section-guide-inset)] py-4"
    >
      <SectionGuides />

      <div
        className="relative overflow-hidden rounded-[24px] bg-[#090511] text-white px-6 sm:px-14 py-20 sm:py-28"
        style={{
          backgroundImage:
            'radial-gradient(circle at 80% 30%, rgba(139,44,245,0.35) 0%, transparent 50%), radial-gradient(circle at 15% 85%, rgba(91,25,201,0.3) 0%, transparent 45%)',
        }}
      >
        <div className="max-w-[1160px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10">
          <div className="lg:col-span-7 space-y-6">
            <h2 className="font-display font-medium tracking-[-0.04em] text-[2.25rem] sm:text-[3.5rem] lg:text-[4.25rem] leading-[1.03] text-white">
              Intelligent growth that works in the background.
            </h2>
            <p className="text-sm sm:text-base text-[#C8BEDE] max-w-lg leading-relaxed">
              Every lesson, practice session, and shipped project keeps your personal Growth Graph accurate—so you always know what to do next.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={onOpenWaitlist}
                className="shiny-button relative overflow-hidden inline-flex items-center justify-center min-w-[164px] h-[52px] px-6 rounded-[10px] bg-[#8B2CF5] hover:bg-[#A855F7] text-white text-sm font-medium transition-all"
              >
                <span
                  aria-hidden="true"
                  className="shiny-glint pointer-events-none absolute -top-3/4 -bottom-3/4 left-0 w-full bg-gradient-to-r from-transparent via-white/30 to-transparent"
                />
                <span className="relative z-10">Join the Waitlist</span>
              </button>

              <button
                type="button"
                onClick={() => onLaunchWorkspace('overview')}
                className="inline-flex items-center justify-center gap-2.5 min-w-[152px] h-[52px] px-6 rounded-[10px] bg-white text-[#090511] text-sm font-medium hover:bg-[#D7FF00] transition-colors"
              >
                <span className="w-0 h-0 border-y-[6px] border-y-transparent border-l-[10px] border-l-[#090511]" />
                <span>Explore App</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <img
              src="/assets/mascots/robot-cheer.png"
              alt="Prabodha AI companion"
              className="w-52 sm:w-64 h-auto object-contain drop-shadow-[0_24px_48px_rgba(139,44,245,0.4)]"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
