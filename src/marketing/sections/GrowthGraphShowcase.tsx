import React, { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Network, Sparkles } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { AppScreen } from '../../context/WorkspaceContext';
import { Badge, Card } from '../../components/ui/DisplayPrimitives';
import { Button } from '../../components/ui/Button';

gsap.registerPlugin(ScrollTrigger);

interface GrowthGraphShowcaseProps {
  onLaunchWorkspace: (screen?: AppScreen) => void;
}

type GraphCategory =
  | 'Identity'
  | 'Knowledge'
  | 'Skills'
  | 'Experience'
  | 'Assessment'
  | 'Evidence'
  | 'Career'
  | 'Outcomes';

interface CategoryMeta {
  name: GraphCategory;
  color: string;
}

const CATEGORIES: CategoryMeta[] = [
  { name: 'Identity', color: '#E8D5FF' },
  { name: 'Knowledge', color: '#C98AFF' },
  { name: 'Skills', color: '#A855F7' },
  { name: 'Experience', color: '#8B2CF5' },
  { name: 'Assessment', color: '#60A5FA' },
  { name: 'Evidence', color: '#34D399' },
  { name: 'Career', color: '#F59E0B' },
  { name: 'Outcomes', color: '#D7FF00' },
];

interface GraphNode {
  id: string;
  label: string;
  category: GraphCategory;
  x: number;
  y: number;
  r: number;
  metric: string;
  detail: string;
}

const GRAPH_NODES: GraphNode[] = [
  {
    id: 'identity-core',
    label: 'Learner Profile',
    category: 'Identity',
    x: 250,
    y: 210,
    r: 22,
    metric: 'Core Anchor',
    detail: 'Captures your learning style, weekly capacity, and long-term career intent.',
  },
  {
    id: 'knowledge-sys',
    label: 'System Design',
    category: 'Knowledge',
    x: 135,
    y: 120,
    r: 15,
    metric: '86% Mastery',
    detail: 'Conceptual foundation in distributed architectures, caching, and API contracts.',
  },
  {
    id: 'knowledge-ml',
    label: 'Applied AI',
    category: 'Knowledge',
    x: 245,
    y: 78,
    r: 14,
    metric: '78% Mastery',
    detail: 'Prompt engineering, RAG pipelines, and evaluation heuristics.',
  },
  {
    id: 'skill-ts',
    label: 'TypeScript',
    category: 'Skills',
    x: 100,
    y: 235,
    r: 16,
    metric: 'Level 4 / 5',
    detail: 'Production proficiency in type-safe React architectures and state modeling.',
  },
  {
    id: 'skill-arch',
    label: 'API Modeling',
    category: 'Skills',
    x: 155,
    y: 325,
    r: 14,
    metric: 'Level 3 / 5',
    detail: 'Schema validation, latency budgeting, and error-resilient endpoints.',
  },
  {
    id: 'exp-sprint',
    label: 'Capstone Build',
    category: 'Experience',
    x: 275,
    y: 345,
    r: 15,
    metric: '12 Milestones',
    detail: 'Hands-on implementation translating theoretical knowledge into shipped code.',
  },
  {
    id: 'assess-diag',
    label: 'Skill Diagnostic',
    category: 'Assessment',
    x: 365,
    y: 115,
    r: 15,
    metric: 'Score: 91/100',
    detail: 'Timed scenario evaluation validating real-world debugging and reasoning.',
  },
  {
    id: 'assess-peer',
    label: 'Code Review',
    category: 'Assessment',
    x: 355,
    y: 225,
    r: 13,
    metric: 'Verified',
    detail: 'Structured rubric feedback on maintainability, edge cases, and clarity.',
  },
  {
    id: 'evidence-repo',
    label: 'Proof Artifact',
    category: 'Evidence',
    x: 410,
    y: 315,
    r: 16,
    metric: 'Public Link',
    detail: 'Immutable proof bundle linking live demo, test results, and architecture notes.',
  },
  {
    id: 'career-role',
    label: 'AI Product Eng',
    category: 'Career',
    x: 465,
    y: 165,
    r: 17,
    metric: '88% Role Fit',
    detail: 'Target benchmark role calibrated against live market capability expectations.',
  },
  {
    id: 'outcome-ready',
    label: 'Offer Ready',
    category: 'Outcomes',
    x: 495,
    y: 260,
    r: 18,
    metric: 'Goal Unlocked',
    detail: 'Verified readiness signal backed by connected skills, assessments, and proof.',
  },
  {
    id: 'outcome-mentor',
    label: 'Mentor Sign-off',
    category: 'Outcomes',
    x: 340,
    y: 385,
    r: 13,
    metric: 'Endorsed',
    detail: 'Final capability endorsement recorded on your personal Growth Graph.',
  },
];

const GRAPH_EDGES: Array<[string, string]> = [
  ['identity-core', 'knowledge-sys'],
  ['identity-core', 'knowledge-ml'],
  ['identity-core', 'skill-ts'],
  ['identity-core', 'exp-sprint'],
  ['identity-core', 'assess-peer'],
  ['knowledge-sys', 'skill-ts'],
  ['knowledge-sys', 'assess-diag'],
  ['knowledge-ml', 'assess-diag'],
  ['knowledge-ml', 'career-role'],
  ['skill-ts', 'skill-arch'],
  ['skill-arch', 'exp-sprint'],
  ['exp-sprint', 'evidence-repo'],
  ['exp-sprint', 'outcome-mentor'],
  ['assess-diag', 'career-role'],
  ['assess-peer', 'evidence-repo'],
  ['assess-peer', 'career-role'],
  ['evidence-repo', 'outcome-ready'],
  ['career-role', 'outcome-ready'],
  ['outcome-mentor', 'outcome-ready'],
];

const CATEGORY_COLOR_MAP: Record<GraphCategory, string> = CATEGORIES.reduce(
  (acc, item) => ({ ...acc, [item.name]: item.color }),
  {} as Record<GraphCategory, string>
);

export const GrowthGraphShowcase: React.FC<GrowthGraphShowcaseProps> = ({
  onLaunchWorkspace,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const { reducedMotion } = useTheme();
  const [selectedNodeId, setSelectedNodeId] = useState<string>('identity-core');

  const selectedNode = useMemo(
    () => GRAPH_NODES.find((n) => n.id === selectedNodeId) ?? GRAPH_NODES[0],
    [selectedNodeId]
  );

  const connectedIds = useMemo(() => {
    const set = new Set<string>([selectedNode.id]);
    GRAPH_EDGES.forEach(([a, b]) => {
      if (a === selectedNode.id) set.add(b);
      if (b === selectedNode.id) set.add(a);
    });
    return set;
  }, [selectedNode.id]);

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.graph-node-item', {
        scale: 0,
        opacity: 0,
        duration: 0.55,
        stagger: 0.06,
        transformOrigin: 'center center',
        ease: 'back.out(1.7)',
        scrollTrigger: {
          trigger: '.graph-svg-canvas',
          start: 'top 78%',
          once: true,
        },
      });

      gsap.from('.graph-edge-line', {
        opacity: 0,
        duration: 0.8,
        stagger: 0.02,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.graph-svg-canvas',
          start: 'top 78%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="growth-graph"
      className="relative py-24 sm:py-32 bg-[#0E081A] text-[#FAF8FF] overflow-hidden border-t border-[#C98AFF]/10"
    >
      {/* Violet Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 right-1/4 -translate-y-1/2 w-[560px] h-[560px] rounded-full bg-[#8B2CF5]/18 blur-[150px]"
      />

      <div className="relative max-w-[1280px] mx-auto px-5 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left: Description, 8-Category Legend, CTA */}
          <div className="lg:col-span-5">
            <div className="mb-4">
              <Badge tone="violet" dot>
                <span className="font-mono uppercase tracking-wider text-[10px]">
                  06 · Living Intelligence Memory
                </span>
              </Badge>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight leading-[1.12]">
              Your Personal{' '}
              <span className="bg-gradient-to-r from-[#C98AFF] via-[#E8D5FF] to-[#D7FF00] bg-clip-text text-transparent">
                Growth Graph
              </span>
            </h2>

            <p className="mt-4 text-base sm:text-lg text-[#E8D5FF]/80 leading-relaxed">
              Every skill you sharpen, assessment you pass, and project you ship becomes a
              connected node in a unified capability graph—giving you and evaluators an
              unmistakable picture of your trajectory.
            </p>

            {/* 8-Category Legend */}
            <div className="mt-7">
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#C98AFF]/80 mb-3">
                8 Connected Graph Dimensions
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 gap-2.5">
                {CATEGORIES.map((cat) => {
                  const isCatActive = selectedNode.category === cat.name;
                  return (
                    <button
                      key={cat.name}
                      type="button"
                      onClick={() => {
                        const match = GRAPH_NODES.find((n) => n.category === cat.name);
                        if (match) setSelectedNodeId(match.id);
                      }}
                      className={`flex items-center gap-2.5 px-3 py-2 rounded-lg border text-left transition-all ${
                        isCatActive
                          ? 'bg-[#140D20] border-[#C98AFF]/60 text-[#FAF8FF]'
                          : 'bg-[#140D20]/50 border-[#C98AFF]/15 text-[#E8D5FF]/75 hover:border-[#C98AFF]/35'
                      }`}
                    >
                      <span
                        className="w-2.5 h-2.5 rounded-full shrink-0"
                        style={{
                          backgroundColor: cat.color,
                          boxShadow: `0 0 10px ${cat.color}`,
                        }}
                      />
                      <span className="font-mono text-xs">{cat.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-8">
              <Button
                variant="primary"
                size="lg"
                rightIcon={<ArrowRight className="w-4 h-4" />}
                onClick={() => onLaunchWorkspace('growth')}
              >
                Explore Your Growth Graph
              </Button>
            </div>
          </div>

          {/* Right: Interactive SVG Network Visualization */}
          <div className="lg:col-span-7">
            <Card
              variant="dark"
              padding="none"
              className="relative overflow-hidden border border-[#C98AFF]/20 bg-[#140D20]/90 shadow-[0_24px_64px_-16px_rgba(9,5,17,0.8)]"
            >
              {/* Top Bar */}
              <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#C98AFF]/15 bg-[#090511]/60">
                <div className="flex items-center gap-2 text-xs font-mono text-[#E8D5FF]">
                  <Network className="w-4 h-4 text-[#C98AFF]" />
                  <span>INTERACTIVE GRAPH PREVIEW</span>
                </div>
                <span className="font-mono text-[11px] text-[#D7FF00]">
                  Click or hover any node
                </span>
              </div>

              {/* SVG Canvas */}
              <div className="graph-svg-canvas relative p-3 sm:p-5">
                <svg
                  viewBox="0 0 580 430"
                  className="w-full h-auto overflow-visible select-none"
                  role="img"
                  aria-label="Interactive Personal Growth Graph network"
                >
                  {/* Edges */}
                  {GRAPH_EDGES.map(([sourceId, targetId]) => {
                    const source = GRAPH_NODES.find((n) => n.id === sourceId);
                    const target = GRAPH_NODES.find((n) => n.id === targetId);
                    if (!source || !target) return null;

                    const isHighlighted =
                      source.id === selectedNode.id || target.id === selectedNode.id;

                    return (
                      <line
                        key={`${sourceId}-${targetId}`}
                        x1={source.x}
                        y1={source.y}
                        x2={target.x}
                        y2={target.y}
                        stroke={isHighlighted ? '#D7FF00' : '#A855F7'}
                        strokeOpacity={isHighlighted ? 0.9 : 0.22}
                        strokeWidth={isHighlighted ? 2.2 : 1.2}
                        className="graph-edge-line transition-all duration-200"
                      />
                    );
                  })}

                  {/* Nodes */}
                  {GRAPH_NODES.map((node) => {
                    const color = CATEGORY_COLOR_MAP[node.category];
                    const isSelected = node.id === selectedNode.id;
                    const isConnected = connectedIds.has(node.id);

                    return (
                      <g
                        key={node.id}
                        className="graph-node-item cursor-pointer"
                        onClick={() => setSelectedNodeId(node.id)}
                        onMouseEnter={() => setSelectedNodeId(node.id)}
                      >
                        {isSelected && (
                          <circle
                            cx={node.x}
                            cy={node.y}
                            r={node.r + 9}
                            fill={color}
                            fillOpacity={0.18}
                            stroke={color}
                            strokeWidth={1.2}
                          />
                        )}

                        <circle
                          cx={node.x}
                          cy={node.y}
                          r={node.r}
                          fill="#090511"
                          stroke={color}
                          strokeWidth={isSelected ? 3 : 2}
                          opacity={isConnected ? 1 : 0.45}
                        />

                        <circle
                          cx={node.x}
                          cy={node.y}
                          r={Math.max(4, node.r * 0.36)}
                          fill={color}
                          opacity={isConnected ? 1 : 0.45}
                        />

                        <text
                          x={node.x}
                          y={node.y + node.r + 15}
                          textAnchor="middle"
                          className={`font-mono text-[10.5px] transition-opacity duration-200 ${
                            isSelected
                              ? 'fill-[#FAF8FF] font-bold'
                              : isConnected
                              ? 'fill-[#E8D5FF]'
                              : 'fill-[#E8D5FF]/45'
                          }`}
                        >
                          {node.label}
                        </text>
                      </g>
                    );
                  })}
                </svg>

                {/* Active Node Detail Card */}
                <div className="mt-3 rounded-xl bg-[#090511]/90 border border-[#C98AFF]/25 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2.5 mb-1">
                      <span
                        className="w-2.5 h-2.5 rounded-full"
                        style={{ backgroundColor: CATEGORY_COLOR_MAP[selectedNode.category] }}
                      />
                      <span className="font-mono text-[11px] uppercase tracking-wider text-[#C98AFF]">
                        {selectedNode.category}
                      </span>
                      <span className="font-mono text-[11px] px-2 py-0.5 rounded-full bg-[#8B2CF5]/25 text-[#D7FF00]">
                        {selectedNode.metric}
                      </span>
                    </div>
                    <h3 className="font-display text-base font-bold text-[#FAF8FF]">
                      {selectedNode.label}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#E8D5FF]/80 mt-0.5">
                      {selectedNode.detail}
                    </p>
                  </div>

                  <div className="shrink-0 flex items-center gap-1.5 font-mono text-[11px] text-[#C98AFF]">
                    <Sparkles className="w-3.5 h-3.5 text-[#D7FF00]" />
                    <span>{connectedIds.size - 1} linked nodes</span>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};
