import React, { useState } from 'react';
import { AppScreen } from '../../context/WorkspaceContext';
import { SectionGuides } from './SectionGuides';

const MANUAL_STEPS = [
  { text: 'Pick a random course playlist', active: false },
  { text: 'Watch hours without diagnostics', active: false },
  { text: 'Ask generic AI with zero context', active: false },
  { text: 'Forget what you studied last week', active: false },
  { text: 'List unverified skills on a resume', active: true },
];

const PRABODHA_STEPS = [
  { text: 'One daily priority from your roadmap', active: true },
  { text: 'Gap-targeted 15-minute learning', active: true },
  { text: 'Context-aware AI Mentor guidance', active: true },
  { text: 'Diagnostics update your Growth Graph', active: true },
  { text: 'Ship proof to your Evidence Portfolio', active: true },
];

export const ResponseComparison: React.FC<{ onLaunchWorkspace: (screen?: AppScreen) => void }> = ({
  onLaunchWorkspace,
}) => {
  const [mobileTab, setMobileTab] = useState<'manual' | 'prabodha'>('prabodha');

  return (
    <section className="section-guided section-guided--light relative bg-[var(--bg-base)] text-[var(--text-primary)]">
      <SectionGuides />

      <div className="mx-[var(--section-guide-inset)]">
        {/* Centered Heading (matches iAurora .response-comparison__heading) */}
        <div className="text-center px-6 pt-16 pb-10 sm:pb-14">
          <h2 className="font-display font-medium tracking-[-0.045em] text-[2.25rem] sm:text-[3.25rem] lg:text-[4rem] leading-[1.05] text-[var(--text-primary)] flex flex-col items-center">
            <span>Go from guesswork to</span>
            <span className="inline-flex items-center gap-2.5 text-[#8B2CF5] mt-2">
              <span>15 mins a day.</span>
            </span>
          </h2>
          <p className="mt-4 text-sm sm:text-lg text-[var(--text-secondary)] max-w-2xl mx-auto">
            Stop scattering your focus across disconnected videos, notes, and generic chat threads.
          </p>
        </div>

        {/* Mobile Tab Switcher (matches iAurora .response-tabs) */}
        <div className="flex justify-center pb-5 md:hidden px-4">
          <div className="grid grid-cols-2 gap-1 p-1.5 rounded-[10px] bg-[#F4F4F4] dark:bg-[#140D20] border border-[#E3E3E3] dark:border-white/10 w-full max-w-[260px]">
            <button
              type="button"
              onClick={() => setMobileTab('manual')}
              className={`h-10 rounded-[8px] text-sm font-medium transition-colors ${
                mobileTab === 'manual' ? 'bg-white dark:bg-[#8B2CF5] text-[var(--text-primary)] dark:text-white shadow-sm' : 'text-[var(--text-muted)]'
              }`}
            >
              Without
            </button>
            <button
              type="button"
              onClick={() => setMobileTab('prabodha')}
              className={`h-10 rounded-[8px] text-sm font-medium transition-colors ${
                mobileTab === 'prabodha' ? 'bg-white dark:bg-[#8B2CF5] text-[var(--text-primary)] dark:text-white shadow-sm' : 'text-[var(--text-muted)]'
              }`}
            >
              Prabodha
            </button>
          </div>
        </div>

        {/* 2-Column Split Comparison (matches iAurora .response-comparison__content) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-1">
          {/* Left Panel: Manual / Without */}
          <div
            className={`${
              mobileTab === 'manual' ? 'flex' : 'hidden md:flex'
            } flex-col justify-between bg-[#EDE9FE] dark:bg-[#140D20] min-h-[460px] sm:min-h-[540px] pt-10 pb-10 pl-6 sm:pl-12 pr-0 overflow-hidden`}
          >
            <div className="pr-6 max-w-md">
              <h3 className="font-display font-medium text-2xl sm:text-[30px] tracking-tight text-[#090511] dark:text-white">
                Scattered Learning
              </h3>
              <p className="text-sm sm:text-base text-[#3D3550] dark:text-[#C8BEDE] mt-3 leading-snug">
                The traditional approach to upskilling, often requiring hours of setup with no proof of readiness.
              </p>
            </div>

            <div className="relative flex items-end min-h-[300px] mt-8">
              {/* Giant Metric Counter bottom-left */}
              <div className="flex items-end gap-2 pb-1">
                <strong className="font-display font-normal tracking-[-0.07em] text-[68px] sm:text-[96px] leading-[0.75] text-[#090511] dark:text-white">
                  45
                </strong>
                <div className="flex flex-col items-start gap-1">
                  <span className="px-2.5 py-1 rounded-[10px] bg-white text-[#8B2CF5] font-mono text-base font-bold leading-none">
                    +
                  </span>
                  <span className="text-sm font-medium text-[#090511] dark:text-[#C8BEDE]">Hrs / mo</span>
                </div>
              </div>

              {/* Right-aligned Flush Pill Steps */}
              <ul className="ml-auto w-[62%] sm:w-[64%] space-y-2">
                {MANUAL_STEPS.map((s) => (
                  <li
                    key={s.text}
                    className={`flex items-center gap-2.5 min-h-[44px] px-3.5 rounded-l-[14px] bg-white dark:bg-[#1B122B] text-xs sm:text-sm text-[#090511] dark:text-[#FAF8FF] ${
                      s.active ? 'border border-r-0 border-red-400/70' : ''
                    }`}
                  >
                    <span
                      className={`w-4 h-4 rounded-full border-2 shrink-0 ${
                        s.active ? 'border-red-500' : 'border-[#D4C5F9] dark:border-white/20'
                      }`}
                    />
                    <span className="truncate">{s.text}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Panel: Prabodha AI */}
          <div
            onClick={() => onLaunchWorkspace('overview')}
            className={`${
              mobileTab === 'prabodha' ? 'flex' : 'hidden md:flex'
            } flex-col justify-between bg-[#DFCCFF] dark:bg-[#22123B] min-h-[460px] sm:min-h-[540px] pt-10 pb-10 pl-6 sm:pl-12 pr-0 overflow-hidden cursor-pointer`}
          >
            <div className="pr-6 max-w-md">
              <h3 className="font-display font-medium text-2xl sm:text-[30px] tracking-tight text-[#090511] dark:text-white">
                Prabodha AI
              </h3>
              <p className="text-sm sm:text-base text-[#1E0E38] dark:text-[#E8D5FF] mt-3 leading-snug">
                One connected growth system where every lesson, practice drill, and project updates your readiness.
              </p>
            </div>

            <div className="relative flex items-end min-h-[300px] mt-8">
              {/* Giant Metric Counter bottom-left */}
              <div className="flex items-end gap-2 pb-1">
                <strong className="font-display font-normal tracking-[-0.07em] text-[76px] sm:text-[104px] leading-[0.75] text-[#5B19C9] dark:text-[#D7FF00]">
                  15
                </strong>
                <div className="flex flex-col items-start pb-1">
                  <span className="text-sm sm:text-base font-semibold text-[#090511] dark:text-white">Mins</span>
                  <span className="text-xs text-[#3D3550] dark:text-[#C8BEDE]">Focused daily</span>
                </div>
              </div>

              {/* Right-aligned Flush Pill Steps */}
              <ul className="ml-auto w-[62%] sm:w-[64%] space-y-2">
                {PRABODHA_STEPS.map((s) => (
                  <li
                    key={s.text}
                    className="flex items-center gap-2.5 min-h-[44px] px-3.5 rounded-l-[14px] bg-white dark:bg-[#140D20] text-xs sm:text-sm text-[#090511] dark:text-[#FAF8FF] border border-r-0 border-[#8B2CF5]/40 shadow-sm"
                  >
                    <span className="w-4 h-4 rounded-full border-2 border-[#8B2CF5] bg-[#D7FF00] shrink-0" />
                    <span className="truncate font-medium">{s.text}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
