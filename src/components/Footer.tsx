import React from 'react';
import { PrabodhaLogo } from './PrabodhaLogo';
import { Linkedin, Instagram, Youtube, ArrowUpRight, Heart } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

interface FooterProps {
  onOpenContact: () => void;
  onOpenLegal: (type: 'privacy' | 'terms') => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenContact, onOpenLegal }) => {
  const currentYear = new Date().getFullYear();
  const { isDark } = useTheme();

  return (
    <footer id="contact" className="bg-[#08070D] text-white pt-16 sm:pt-20 pb-12 border-t border-white/10 select-none">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 sm:gap-12 pb-14 border-b border-white/10">
          
          {/* Brand Info */}
          <div className="md:col-span-5 space-y-4">
            <PrabodhaLogo variant="light" size="lg" />
            <p className="text-lg sm:text-xl font-medium text-[#EDE7FA] tracking-tight font-editorial italic">
              Learn. Explore. Evolve.
            </p>
            <p className="text-xs sm:text-sm text-white/60 leading-relaxed max-w-sm font-light">
              Building a more connected future for learning, discovery and personal growth.
            </p>
            <div className="pt-2 flex items-center gap-3">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-xl bg-white/5 hover:bg-[#7652C8] text-white/70 hover:text-white flex items-center justify-center transition-colors border border-white/10"
                aria-label="Prabodha AI on LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-xl bg-white/5 hover:bg-[#7652C8] text-white/70 hover:text-white flex items-center justify-center transition-colors border border-white/10"
                aria-label="Prabodha AI on Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-xl bg-white/5 hover:bg-[#7652C8] text-white/70 hover:text-white flex items-center justify-center transition-colors border border-white/10"
                aria-label="Prabodha AI on YouTube"
              >
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-[11px] font-mono font-bold tracking-widest uppercase text-white/40">
              Navigation
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-white/70 font-light">
              <li>
                <a href="#home" className="hover:text-white transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#sessions" className="hover:text-white transition-colors">
                  Curriculum Tracks
                </a>
              </li>
              <li>
                <a href="#demo" className="hover:text-white transition-colors">
                  Interactive Sandbox
                </a>
              </li>
              <li>
                <a href="#philosophy" className="hover:text-white transition-colors">
                  Brand Philosophy
                </a>
              </li>
              <li>
                <a href="#platform" className="hover:text-white transition-colors">
                  Platform Schematic
                </a>
              </li>
              <li>
                <a href="#vision" className="hover:text-white transition-colors">
                  Our Vision
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-white transition-colors">
                  About
                </a>
              </li>
              <li>
                <button
                  onClick={onOpenContact}
                  className="hover:text-white transition-colors text-left"
                >
                  Contact & Inquiries
                </button>
              </li>
            </ul>
          </div>

          {/* Connect & Update Section */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="text-[11px] font-mono font-bold tracking-widest uppercase text-white/40">
              Get Involved
            </h4>
            <p className="text-xs sm:text-sm text-white/60 font-light leading-relaxed">
              Prabodha AI is in active development. Reach out to collaborate or follow our milestone disclosures.
            </p>
            <button
              onClick={onOpenContact}
              className="inline-flex items-center gap-2 bg-[#7652C8] hover:bg-[#855fe0] text-white text-xs font-semibold px-4 py-2.5 rounded-xl transition-all shadow-sm"
            >
              <span>Connect with the team</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

        </div>

        {/* Bottom Legal Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-white/50 gap-4 font-mono">
          <div>
            © {currentYear} Prabodha AI. All rights reserved.
          </div>

          <div className="flex items-center gap-6">
            <button
              onClick={() => onOpenLegal('privacy')}
              className="hover:text-white transition-colors"
            >
              Privacy Policy
            </button>
            <span className="text-white/20">•</span>
            <button
              onClick={() => onOpenLegal('terms')}
              className="hover:text-white transition-colors"
            >
              Terms & Conditions
            </button>
          </div>

          <div className="flex items-center gap-1.5 text-white/40">
            <span>Potential has no syllabus</span>
            <Heart className="w-3 h-3 text-[#7652C8] fill-[#7652C8]" />
          </div>
        </div>

      </div>
    </footer>
  );
};
