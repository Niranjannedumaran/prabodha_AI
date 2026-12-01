import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Sun, Moon, Menu, X, ArrowRight } from 'lucide-react';
import { AppScreen } from '../../context/WorkspaceContext';
import { useTheme } from '../../context/ThemeContext';
import { AnimatedPrabodhaEmblem } from '../../components/svg/PrabodhaMotionSVGs';
import { IconButton } from '../../components/ui/Button';

const NAV_LINKS = [
  { id: 'top', label: 'Home' },
  { id: 'how-it-works', label: 'How it works' },
  { id: 'features', label: 'Features' },
  { id: 'faq', label: 'FAQ' },
];

export const MarketingNav: React.FC<{
  onLaunchWorkspace: (screen?: AppScreen) => void;
  onOpenWaitlist: () => void;
}> = ({ onLaunchWorkspace, onOpenWaitlist }) => {
  const { isDark, toggleTheme, reducedMotion: themeReducedMotion } = useTheme();
  const framerReduced = useReducedMotion();
  const shouldReduce = themeReducedMotion || Boolean(framerReduced);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>('top');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_LINKS.map((l) => document.getElementById(l.id)).filter(Boolean) as HTMLElement[];
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((e) => e.isIntersecting);
        if (visible?.target?.id) setActiveId(visible.target.id);
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );
    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  return (
    <motion.header
      initial={shouldReduce ? false : { y: -12, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: 'spring', damping: 28, stiffness: 220, delay: shouldReduce ? 0 : 0.12 }}
      className={`sticky top-0 inset-x-0 z-40 transition-colors duration-300 backdrop-blur-xl ${
        scrolled
          ? 'bg-white/95 dark:bg-[#090511]/95 border-b border-[rgba(91,25,201,0.14)] dark:border-white/10 shadow-sm text-[#090511] dark:text-[#FAF8FF]'
          : 'bg-[#1A0742]/95 dark:bg-[#090511]/95 border-b border-white/10 text-white'
      }`}
    >
      <div className="max-w-[1340px] mx-auto px-5 sm:px-8 h-16 sm:h-[76px] flex items-center justify-between gap-4">
        <motion.a
          href="#top"
          whileHover={shouldReduce ? undefined : { scale: 1.02 }}
          transition={{ type: 'spring', stiffness: 400, damping: 26 }}
          className="flex items-center gap-2.5 shrink-0"
        >
          <AnimatedPrabodhaEmblem size={32} />
          <span className="font-display font-bold text-base tracking-tight">Prabodha AI</span>
        </motion.a>

        <nav aria-label="Primary landing navigation" className="hidden lg:flex items-center gap-8">
          {NAV_LINKS.map((link) => {
            const active = activeId === link.id;
            return (
              <motion.a
                key={link.id}
                href={`#${link.id}`}
                whileHover={shouldReduce ? undefined : { scale: 1.04 }}
                transition={{ type: 'spring', stiffness: 400, damping: 24 }}
                className={`relative text-sm font-medium transition-colors py-1 ${
                  active
                    ? scrolled
                      ? 'text-[#8B2CF5] dark:text-[#D7FF00]'
                      : 'text-[#D7FF00]'
                    : scrolled
                    ? 'text-[#3D3550] hover:text-[#090511] dark:text-[#C8BEDE] dark:hover:text-white'
                    : 'text-white/80 hover:text-white'
                }`}
              >
                {link.label}
                {active && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className={`absolute left-0 right-0 -bottom-0.5 h-[2px] rounded-full ${
                      scrolled ? 'bg-[#8B2CF5] dark:bg-[#D7FF00]' : 'bg-[#D7FF00]'
                    }`}
                  />
                )}
              </motion.a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <IconButton
            label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            onClick={toggleTheme}
            className={scrolled ? '' : '!text-white hover:!bg-white/15'}
          >
            {isDark ? <Sun className="w-4 h-4 text-[#D7FF00]" /> : <Moon className="w-4 h-4" />}
          </IconButton>

          <motion.button
            type="button"
            onClick={() => onLaunchWorkspace('overview')}
            whileHover={shouldReduce ? undefined : { scale: 1.02 }}
            whileTap={shouldReduce ? undefined : { scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 380, damping: 24 }}
            className={`hidden sm:inline-flex items-center h-10 px-4 rounded-[10px] text-sm font-medium transition-colors ${
              scrolled
                ? 'text-[#3D3550] hover:bg-[#F3EEFF] dark:text-[#E8D5FF] dark:hover:bg-white/10'
                : 'text-white/90 hover:bg-white/12'
            }`}
          >
            Open Workspace
          </motion.button>

          <motion.button
            type="button"
            onClick={onOpenWaitlist}
            whileHover={shouldReduce ? undefined : { scale: 1.03 }}
            whileTap={shouldReduce ? undefined : { scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 380, damping: 24 }}
            className="hidden sm:inline-flex items-center gap-2 h-10 px-4 rounded-[10px] bg-[#8B2CF5] hover:bg-[#5B19C9] text-white text-sm font-medium transition-colors shadow-sm"
          >
            <span>Join the Waitlist</span>
          </motion.button>

          <IconButton
            label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className={`lg:hidden ${scrolled ? '' : '!text-white hover:!bg-white/15'}`}
            onClick={() => setMobileOpen((o) => !o)}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </IconButton>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={shouldReduce ? false : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={shouldReduce ? undefined : { opacity: 0, height: 0 }}
            transition={{ type: 'spring', damping: 28, stiffness: 260 }}
            className="lg:hidden overflow-hidden bg-white dark:bg-[#090511] text-[#090511] dark:text-white border-t border-[rgba(91,25,201,0.14)] px-6 py-5 space-y-3 shadow-xl"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={() => setMobileOpen(false)}
                className="block py-1.5 text-sm font-medium hover:text-[#8B2CF5]"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-3 border-t border-[rgba(91,25,201,0.12)] flex flex-col gap-2.5">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onLaunchWorkspace('overview');
                }}
                className="w-full h-10 rounded-[10px] border border-[rgba(91,25,201,0.25)] font-medium text-sm"
              >
                Open Workspace
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenWaitlist();
                }}
                className="w-full h-10 rounded-[10px] bg-[#8B2CF5] text-white font-semibold text-sm flex items-center justify-center gap-2"
              >
                Join the Waitlist <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};
