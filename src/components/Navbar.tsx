import React, { useState, useEffect } from 'react';
import { PrabodhaLogo } from './PrabodhaLogo';
import { Menu, X, ArrowUpRight, Sun, Moon, Bookmark } from 'lucide-react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';
import { useWatchlist } from '../context/WatchlistContext';

interface NavbarProps {
  onOpenContact: () => void;
  onOpenWatchlist: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenContact, onOpenWatchlist }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const { toggleTheme, isDark } = useTheme();
  const { count: watchlistCount } = useWatchlist();
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      const sections = ['home', 'sessions', 'demo', 'philosophy', 'about', 'vision', 'platform', 'contact'];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'Sessions', href: '#sessions' },
    { label: 'Live Demo', href: '#demo' },
    { label: 'Philosophy', href: '#philosophy' },
    { label: 'Platform', href: '#platform' },
    { label: 'Vision', href: '#vision' },
    { label: 'About', href: '#about' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 py-3 sm:py-4 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <nav
          className={`relative flex items-center justify-between px-4 sm:px-6 py-2.5 sm:py-3 rounded-2xl transition-all duration-300 ${
            isScrolled
              ? 'glass-nav dark:bg-[#120F1D]/85 dark:border-[#302044] shadow-soft border border-[#E8E1F5]/80'
              : 'bg-white/60 dark:bg-[#171324]/60 backdrop-blur-md border border-[#E8E1F5]/40 dark:border-[#302044]/50'
          }`}
          aria-label="Main Navigation"
        >
          {/* Brand Logo */}
          <a
            href="#home"
            className="flex items-center group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7652C8] rounded-lg active:scale-[0.97] transition-transform duration-100"
          >
            <PrabodhaLogo size="md" variant={isDark ? 'light' : 'dark'} />
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center space-x-1 bg-[#F7F4FC]/80 dark:bg-[#1B162B]/80 px-3 py-1.5 rounded-full border border-[#EDE7FA] dark:border-[#302044]">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.replace('#', '');
              return (
                <a
                  key={link.label}
                  href={link.href}
                  className={`text-xs font-semibold px-3.5 py-1.5 rounded-full active:scale-[0.96] transition-all duration-150 ${
                    isActive
                      ? 'bg-white dark:bg-[#7652C8] text-[#7652C8] dark:text-white shadow-sm'
                      : 'text-[#85818D] dark:text-white/60 hover:text-[#17151D] dark:hover:text-white hover:bg-white/60 dark:hover:bg-white/10'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </div>

          {/* Right Action Bar: Theme Toggle + Watchlist + CTA */}
          <div className="hidden md:flex items-center space-x-3">
            {/* Watchlist Quick Button */}
            <button
              onClick={onOpenWatchlist}
              className="relative p-2.5 rounded-xl border border-[#E8E1F5] dark:border-[#302044] bg-white/80 dark:bg-[#1B162B] text-[#17151D] dark:text-white hover:border-[#7652C8] active:scale-[0.93] transition-all duration-150"
              aria-label="Open Saved Watchlist"
              title="Your Saved Watchlist"
            >
              <Bookmark className="w-4 h-4" />
              {watchlistCount > 0 && (
                <motion.span
                  initial={shouldReduceMotion ? { scale: 1 } : { scale: 0.6 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 500, damping: 25 }}
                  className="absolute -top-1.5 -right-1.5 bg-[#7652C8] text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center shadow-sm"
                >
                  {watchlistCount}
                </motion.span>
              )}
            </button>

            {/* Dark / Light Theme Toggle with Rotational Spring Icon Flip */}
            <button
              onClick={toggleTheme}
              className="p-2.5 rounded-xl border border-[#E8E1F5] dark:border-[#302044] bg-white/80 dark:bg-[#1B162B] text-[#17151D] dark:text-white hover:border-[#7652C8] active:scale-[0.93] transition-all duration-150 overflow-hidden"
              aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
              title={`Switch to ${isDark ? 'light' : 'dark'} mode`}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={isDark ? 'sun' : 'moon'}
                  initial={shouldReduceMotion ? { opacity: 0 } : { rotate: -40, scale: 0.8, opacity: 0 }}
                  animate={{ rotate: 0, scale: 1, opacity: 1 }}
                  exit={shouldReduceMotion ? { opacity: 0 } : { rotate: 40, scale: 0.8, opacity: 0 }}
                  transition={{ duration: 0.16, ease: [0.23, 1, 0.32, 1] }}
                >
                  {isDark ? (
                    <Sun className="w-4 h-4 text-amber-400" />
                  ) : (
                    <Moon className="w-4 h-4 text-[#7652C8]" />
                  )}
                </motion.div>
              </AnimatePresence>
            </button>

            {/* Primary Action CTA */}
            <button
              onClick={onOpenContact}
              className="group inline-flex items-center gap-2 bg-[#7652C8] hover:bg-[#633fb5] active:scale-[0.96] text-white px-5 py-2.5 rounded-xl font-medium text-xs sm:text-sm transition-all duration-150 shadow-sm hover:shadow-glow-purple"
            >
              <span>Get in Touch</span>
              <ArrowUpRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>

          {/* Mobile Actions (Theme Toggle + Watchlist + Menu Trigger) */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              onClick={onOpenWatchlist}
              className="relative p-2 rounded-xl text-[#17151D] dark:text-white bg-white/70 dark:bg-[#1B162B] border border-[#E8E1F5] dark:border-[#302044] active:scale-[0.92] transition-transform duration-100"
              aria-label="Open Watchlist"
            >
              <Bookmark className="w-4 h-4" />
              {watchlistCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#7652C8] text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {watchlistCount}
                </span>
              )}
            </button>

            <button
              onClick={toggleTheme}
              className="p-2 rounded-xl text-[#17151D] dark:text-white bg-white/70 dark:bg-[#1B162B] border border-[#E8E1F5] dark:border-[#302044] active:scale-[0.92] transition-transform duration-100"
              aria-label="Toggle Theme"
            >
              {isDark ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-[#7652C8]" />}
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl text-[#17151D] dark:text-white hover:bg-[#EDE7FA]/50 dark:hover:bg-[#1B162B] active:scale-[0.92] transition-transform duration-100 focus:outline-none"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </nav>

        {/* Mobile Dropdown Menu with Spring Fluid Transition */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: -10, scale: 0.98 }
              }
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: -8, scale: 0.98 }
              }
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="md:hidden mt-2 p-5 glass-nav dark:bg-[#120F1D]/95 rounded-2xl shadow-soft-lg border border-[#E8E1F5] dark:border-[#302044]"
            >
              <div className="flex flex-col space-y-2.5">
                {navLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="px-4 py-2.5 rounded-xl text-sm font-semibold text-[#17151D] dark:text-white hover:bg-[#EDE7FA] dark:hover:bg-[#241C35] active:scale-[0.97] transition-all duration-120"
                  >
                    {link.label}
                  </a>
                ))}
                <div className="pt-3 border-t border-[#E8E1F5] dark:border-[#302044]">
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onOpenContact();
                    }}
                    className="w-full flex items-center justify-center gap-2 bg-[#7652C8] hover:bg-[#623cb8] active:scale-[0.98] text-white px-5 py-3 rounded-xl font-medium text-sm shadow-sm transition-all duration-120"
                  >
                    <span>Get in Touch</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
};
