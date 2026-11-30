import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';
import { useTheme } from '../../context/ThemeContext';

gsap.registerPlugin(ScrollTrigger);

/**
 * 8. Animated Prabodha Emblem
 * Official Prabodha AI logo with subtle ambient glow.
 */
export const AnimatedPrabodhaEmblem: React.FC<{ size?: number; className?: string }> = ({
  size = 34,
  className = '',
}) => {
  const wrapRef = useRef<HTMLSpanElement>(null);
  const { reducedMotion } = useTheme();

  useEffect(() => {
    if (reducedMotion || !wrapRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.emblem-glow',
        { opacity: 0.45, scale: 0.94 },
        { opacity: 0.85, scale: 1.06, duration: 2.4, repeat: -1, yoyo: true, ease: 'sine.inOut' }
      );
    }, wrapRef);
    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <span
      ref={wrapRef}
      style={{ width: size, height: size }}
      className={`relative inline-flex items-center justify-center rounded-[9px] overflow-hidden shrink-0 ring-1 ring-[#C98AFF]/35 shadow-[0_2px_12px_rgba(139,44,245,0.35)] ${className}`}
    >
      <span
        aria-hidden="true"
        className="emblem-glow pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#8B2CF5]/30 via-transparent to-[#D7FF00]/20"
      />
      <img
        src="/assets/prabodha-logo.jpg"
        alt="Prabodha AI logo"
        width={size}
        height={size}
        className="relative z-10 w-full h-full object-cover"
      />
    </span>
  );
};

/**
 * 1. Hero Growth Pathway SVG
 * Scroll-independent load entrance showing Identity -> Capabilities -> Evidence -> Target Role.
 */
export const HeroGrowthPathwaySVG: React.FC<{ className?: string }> = ({ className = '' }) => {
  const containerRef = useRef<SVGSVGElement>(null);
  const { reducedMotion } = useTheme();

  useEffect(() => {
    if (reducedMotion || !containerRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.hero-path-line',
        { strokeDashoffset: 420 },
        { strokeDashoffset: 0, duration: 1.4, ease: 'power3.out', stagger: 0.15 }
      );
      gsap.fromTo(
        '.hero-path-node',
        { scale: 0.7, opacity: 0, transformOrigin: 'center' },
        { scale: 1, opacity: 1, duration: 0.6, stagger: 0.12, delay: 0.2, ease: 'back.out(1.6)' }
      );
    }, containerRef);
    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <svg
      ref={containerRef}
      viewBox="0 0 640 340"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`w-full h-auto ${className}`}
      role="img"
      aria-label="Prabodha AI Growth Pathway connecting identity, skills, evidence, and career outcomes"
    >
      <defs>
        <linearGradient id="hero-arc" x1="40" y1="260" x2="580" y2="80" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#5B19C9" />
          <stop offset="55%" stopColor="#8B2CF5" />
          <stop offset="100%" stopColor="#D7FF00" />
        </linearGradient>
      </defs>

      {/* Subtle coordinate grid */}
      <g opacity="0.15" stroke="#C98AFF" strokeDasharray="3 5">
        <line x1="40" y1="90" x2="600" y2="90" />
        <line x1="40" y1="170" x2="600" y2="170" />
        <line x1="40" y1="250" x2="600" y2="250" />
        <line x1="160" y1="40" x2="160" y2="300" />
        <line x1="320" y1="40" x2="320" y2="300" />
        <line x1="480" y1="40" x2="480" y2="300" />
      </g>

      {/* Connecting curves */}
      <path
        className="hero-path-line"
        d="M84 245 C 160 245, 175 140, 255 140 C 335 140, 355 215, 425 180 C 490 148, 515 95, 560 95"
        stroke="url(#hero-arc)"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeDasharray="420"
      />
      <path
        className="hero-path-line"
        d="M255 140 C 310 95, 390 85, 445 105"
        stroke="#A855F7"
        strokeOpacity="0.45"
        strokeWidth="2"
        strokeDasharray="6 6"
      />

      {/* Nodes */}
      <g className="hero-path-node">
        <rect x="34" y="218" width="110" height="54" rx="12" fill="#140D20" stroke="#8B2CF5" strokeWidth="1.5" />
        <text x="50" y="241" fill="#C98AFF" fontSize="10" fontFamily="JetBrains Mono">01 IDENTITY</text>
        <text x="50" y="258" fill="#FAF8FF" fontSize="12" fontWeight="600" fontFamily="Inter">Current Self</text>
      </g>

      <g className="hero-path-node">
        <rect x="195" y="112" width="122" height="54" rx="12" fill="#140D20" stroke="#A855F7" strokeWidth="1.5" />
        <text x="211" y="135" fill="#C98AFF" fontSize="10" fontFamily="JetBrains Mono">02 SKILLS</text>
        <text x="211" y="152" fill="#FAF8FF" fontSize="12" fontWeight="600" fontFamily="Inter">Verified Gaps</text>
      </g>

      <g className="hero-path-node">
        <rect x="364" y="152" width="124" height="54" rx="12" fill="#140D20" stroke="#8B2CF5" strokeWidth="1.5" />
        <text x="380" y="175" fill="#C98AFF" fontSize="10" fontFamily="JetBrains Mono">03 EVIDENCE</text>
        <text x="380" y="192" fill="#FAF8FF" fontSize="12" fontWeight="600" fontFamily="Inter">Built Proof</text>
      </g>

      <g className="hero-path-node">
        <rect x="498" y="68" width="114" height="54" rx="12" fill="#140D20" stroke="#D7FF00" strokeWidth="1.8" />
        <text x="514" y="91" fill="#D7FF00" fontSize="10" fontFamily="JetBrains Mono">04 OUTCOME</text>
        <text x="514" y="108" fill="#FAF8FF" fontSize="12" fontWeight="600" fontFamily="Inter">Target Role</text>
      </g>
    </svg>
  );
};

/**
 * 5. Outcome Intelligence Loop SVG
 * ScrollTrigger animated 5-question cycle.
 */
export const OutcomeIntelligenceLoopSVG: React.FC<{ className?: string }> = ({ className = '' }) => {
  const ref = useRef<SVGSVGElement>(null);
  const { reducedMotion } = useTheme();

  useEffect(() => {
    if (reducedMotion || !ref.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.loop-ring',
        { strokeDashoffset: 560 },
        {
          strokeDashoffset: 0,
          duration: 1.6,
          ease: 'power2.out',
          scrollTrigger: { trigger: ref.current, start: 'top 80%', once: true },
        }
      );
    }, ref);
    return () => ctx.revert();
  }, [reducedMotion]);

  const nodes = [
    { label: '01 Current State', x: 210, y: 38 },
    { label: '02 Target Goal', x: 365, y: 125 },
    { label: '03 Capability Gap', x: 315, y: 270 },
    { label: '04 Next Action', x: 105, y: 270 },
    { label: '05 Proof & Evidence', x: 55, y: 125 },
  ];

  return (
    <svg
      ref={ref}
      viewBox="0 0 420 320"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`w-full h-auto ${className}`}
      role="img"
      aria-label="Outcome intelligence loop diagram"
    >
      <circle
        className="loop-ring"
        cx="210"
        cy="165"
        r="105"
        stroke="#8B2CF5"
        strokeWidth="2.5"
        strokeDasharray="560"
      />
      <circle cx="210" cy="165" r="46" fill="#140D20" stroke="#C98AFF" strokeOpacity="0.4" />
      <text x="210" y="161" textAnchor="middle" fill="#FAF8FF" fontSize="11" fontWeight="700" fontFamily="Manrope">
        GROWTH
      </text>
      <text x="210" y="177" textAnchor="middle" fill="#D7FF00" fontSize="10" fontFamily="JetBrains Mono">
        LOOP
      </text>
      {nodes.map((n) => (
        <g key={n.label}>
          <rect
            x={n.x - 54}
            y={n.y - 16}
            width="108"
            height="32"
            rx="16"
            fill="#140D20"
            stroke="#8B2CF5"
            strokeWidth="1.2"
          />
          <text
            x={n.x}
            y={n.y + 4}
            textAnchor="middle"
            fill="#FAF8FF"
            fontSize="10"
            fontWeight="600"
            fontFamily="Inter"
          >
            {n.label}
          </text>
        </g>
      ))}
    </svg>
  );
};

/**
 * 3. Skill Gap Visualization SVG
 * Visual comparison of current capability vs target requirement.
 */
export const SkillGapVisualizationSVG: React.FC<{
  current: number;
  target: number;
  label: string;
  darkSurface?: boolean;
  delay?: number;
}> = ({ current, target, label, darkSurface = false, delay = 0 }) => {
  const { reducedMotion } = useTheme();
  const barWidth = 280;
  const currentW = Math.round((current / 100) * barWidth);
  const targetX = Math.round((target / 100) * barWidth);

  const labelFill = darkSurface ? '#FAF8FF' : 'var(--text-secondary)';
  const metaFill = darkSurface ? '#C8BEDE' : 'var(--text-muted)';
  const trackFill = darkSurface ? 'rgba(255,255,255,0.12)' : 'var(--bg-subtle)';

  return (
    <svg viewBox="0 0 320 64" className="w-full h-auto" role="img" aria-label={`${label}: current ${current}%, target ${target}%`}>
      <text x="0" y="14" fill={labelFill} fontSize="11" fontWeight="600" fontFamily="Inter">
        {label}
      </text>
      <text x="320" y="14" textAnchor="end" fill={metaFill} fontSize="11" fontFamily="JetBrains Mono">
        {current}% / {target}%
      </text>
      {/* Track */}
      <rect x="0" y="26" width={barWidth} height="12" rx="6" fill={trackFill} />
      {/* Target zone */}
      <motion.rect
        x={currentW}
        y="26"
        rx="4"
        height="12"
        fill="#8B2CF5"
        fillOpacity="0.28"
        initial={reducedMotion ? { width: Math.max(0, targetX - currentW) } : { width: 0 }}
        animate={{ width: Math.max(0, targetX - currentW) }}
        transition={{ duration: 0.7, delay: delay + 0.15, ease: [0.22, 1, 0.36, 1] }}
      />
      {/* Current bar */}
      <motion.rect
        x="0"
        y="26"
        height="12"
        rx="6"
        fill="#8B2CF5"
        initial={reducedMotion ? { width: currentW } : { width: 0 }}
        animate={{ width: currentW }}
        transition={{ duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] }}
      />
      {/* Target marker */}
      <motion.line
        x1={targetX}
        y1="21"
        x2={targetX}
        y2="43"
        stroke="#D7FF00"
        strokeWidth="2.5"
        strokeLinecap="round"
        animate={reducedMotion ? undefined : { opacity: [0.7, 1, 0.7] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
      />
      <text x={targetX} y="56" textAnchor="middle" fill={metaFill} fontSize="9" fontFamily="JetBrains Mono">
        Target
      </text>
    </svg>
  );
};

/**
 * 4. Roadmap Route SVG
 */
export const RoadmapRouteSVG: React.FC<{ progressPercent: number }> = ({ progressPercent }) => {
  const activeWidth = Math.round((progressPercent / 100) * 520);
  return (
    <svg viewBox="0 0 580 72" className="w-full h-auto" role="img" aria-label={`Roadmap progress ${progressPercent}%`}>
      <line x1="30" y1="36" x2="550" y2="36" stroke="var(--border-strong)" strokeWidth="4" strokeLinecap="round" />
      <line x1="30" y1="36" x2={30 + activeWidth} y2="36" stroke="#8B2CF5" strokeWidth="4" strokeLinecap="round" />
      {[
        { x: 30, label: 'Phase 01', done: progressPercent >= 33 },
        { x: 290, label: 'Phase 02', done: progressPercent >= 66 },
        { x: 550, label: 'Phase 03', done: progressPercent >= 99 },
      ].map((pt) => (
        <g key={pt.label}>
          <circle
            cx={pt.x}
            cy="36"
            r="10"
            fill={pt.done ? '#8B2CF5' : 'var(--bg-elevated)'}
            stroke={pt.done ? '#D7FF00' : 'var(--border-strong)'}
            strokeWidth="2.5"
          />
          <text x={pt.x} y="62" textAnchor="middle" fill="var(--text-muted)" fontSize="10" fontFamily="JetBrains Mono">
            {pt.label}
          </text>
        </g>
      ))}
    </svg>
  );
};

/**
 * 6. Career Pathway SVG & 7. Learning Concept Connections SVG
 */
export const LearningConceptConnectionsSVG: React.FC = () => (
  <svg viewBox="0 0 360 140" className="w-full h-auto" role="img" aria-label="Learning concept connections">
    <path d="M55 70 C 110 25, 165 25, 180 70 C 195 115, 250 115, 305 70" stroke="#8B2CF5" strokeWidth="2.2" fill="none" />
    <path d="M55 70 L 180 70 L 305 70" stroke="#C98AFF" strokeOpacity="0.4" strokeDasharray="4 4" />
    {[
      { x: 55, y: 70, t: 'Concept' },
      { x: 180, y: 70, t: 'Pattern' },
      { x: 305, y: 70, t: 'Evidence' },
    ].map((n) => (
      <g key={n.t}>
        <circle cx={n.x} cy={n.y} r="22" fill="var(--bg-elevated)" stroke="#8B2CF5" strokeWidth="1.5" />
        <text x={n.x} y={n.y + 3} textAnchor="middle" fill="var(--text-primary)" fontSize="9" fontWeight="600">
          {n.t}
        </text>
      </g>
    ))}
  </svg>
);
