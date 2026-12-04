import React, { useMemo, useState } from 'react';
import { ZoomIn, ZoomOut, RotateCcw, ArrowRight, Info, MessageSquare } from 'lucide-react';
import { GraphCategory, GraphNode } from '../../data/prabodhaData';
import { CAREER_ROLES } from '../../data/prabodhaData';
import { getStreamGraph } from '../../data/streamsData';
import { useWorkspace } from '../../context/WorkspaceContext';
import { Card, Badge } from '../../components/ui/DisplayPrimitives';
import { Button, IconButton } from '../../components/ui/Button';
import { StreamModulePanel } from '../components/StreamModulePanel';

const CATEGORY_META: Record<
  GraphCategory,
  { label: string; color: string; shape: 'circle' | 'rect' | 'diamond' | 'hex' }
> = {
  IDENTITY: { label: 'Identity', color: '#8B2CF5', shape: 'circle' },
  KNOWLEDGE: { label: 'Knowledge', color: '#3B82F6', shape: 'rect' },
  SKILLS: { label: 'Skills', color: '#A855F7', shape: 'hex' },
  EXPERIENCE: { label: 'Experience', color: '#10B981', shape: 'rect' },
  ASSESSMENT: { label: 'Assessment', color: '#F59E0B', shape: 'diamond' },
  EVIDENCE: { label: 'Evidence', color: '#D7FF00', shape: 'rect' },
  CAREER: { label: 'Career', color: '#EC4899', shape: 'hex' },
  OUTCOMES: { label: 'Outcomes', color: '#06B6D4', shape: 'diamond' },
};

export const GrowthGraphScreen: React.FC = () => {
  const { navigateTo, askMentorAbout, profile, academicStream } = useWorkspace();
  const targetRole = CAREER_ROLES.find((r) => r.id === profile.targetCareerId) ?? CAREER_ROLES[0];
  const { nodes: graphNodes, edges: graphEdges } = useMemo(
    () =>
      getStreamGraph(academicStream, {
        name: profile.name,
        careerTitle: targetRole.title,
        experience: profile.experience,
      }),
    [academicStream, profile.name, profile.experience, targetRole.title]
  );
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selectedNode: GraphNode =
    graphNodes.find((n) => n.id === selectedId) ?? graphNodes[0];
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [activeCategories, setActiveCategories] = useState<GraphCategory[]>(
    Object.keys(CATEGORY_META) as GraphCategory[]
  );
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState<{ startX: number; startY: number } | null>(null);

  const toggleCategory = (cat: GraphCategory) => {
    setActiveCategories((prev) =>
      prev.includes(cat) ? (prev.length > 1 ? prev.filter((c) => c !== cat) : prev) : [...prev, cat]
    );
  };

  const visibleNodes = graphNodes.filter((n) => activeCategories.includes(n.category));
  const visibleIds = new Set(visibleNodes.map((n) => n.id));
  const visibleEdges = graphEdges.filter((e) => visibleIds.has(e.from) && visibleIds.has(e.to));

  const isConnectedToHover = (nodeId: string) => {
    if (!hoveredId) return true;
    if (hoveredId === nodeId) return true;
    return visibleEdges.some(
      (e) => (e.from === hoveredId && e.to === nodeId) || (e.to === hoveredId && e.from === nodeId)
    );
  };

  const handleOpenLinked = (node: GraphNode) => {
    if (node.category === 'SKILLS') navigateTo('skills', node.linkedId);
    else if (node.category === 'CAREER') navigateTo('career');
    else if (node.category === 'KNOWLEDGE') navigateTo('learn');
    else if (node.category === 'EXPERIENCE') navigateTo('projects');
    else if (node.category === 'ASSESSMENT') navigateTo('assessment');
    else if (node.category === 'EVIDENCE') navigateTo('portfolio');
    else if (node.category === 'OUTCOMES') navigateTo('roadmap');
    else navigateTo('settings');
  };

  return (
    <div className="space-y-5">
      <StreamModulePanel view="schedule" />

      {/* Filter & Legend Strip */}
      <Card padding="sm" className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {(Object.keys(CATEGORY_META) as GraphCategory[]).map((cat) => {
            const active = activeCategories.includes(cat);
            const meta = CATEGORY_META[cat];
            return (
              <button
                key={cat}
                type="button"
                onClick={() => toggleCategory(cat)}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border transition-all ${
                  active
                    ? 'bg-[var(--bg-elevated)] border-[var(--border-strong)] text-[var(--text-primary)] shadow-subtle'
                    : 'bg-transparent border-transparent text-[var(--text-muted)] opacity-55 hover:opacity-85'
                }`}
              >
                <span className="w-2.5 h-2.5 rounded-sm shrink-0" style={{ backgroundColor: meta.color }} />
                <span>{meta.label}</span>
              </button>
            );
          })}
        </div>

        <div className="hidden md:flex items-center gap-1">
          <IconButton label="Zoom out" size="sm" onClick={() => setZoom((z) => Math.max(0.7, +(z - 0.15).toFixed(2)))}>
            <ZoomOut className="w-4 h-4" />
          </IconButton>
          <span className="type-data text-xs text-[var(--text-muted)] w-12 text-center">
            {Math.round(zoom * 100)}%
          </span>
          <IconButton label="Zoom in" size="sm" onClick={() => setZoom((z) => Math.min(1.5, +(z + 0.15).toFixed(2)))}>
            <ZoomIn className="w-4 h-4" />
          </IconButton>
          <IconButton
            label="Reset view"
            size="sm"
            onClick={() => {
              setZoom(1);
              setPan({ x: 0, y: 0 });
            }}
          >
            <RotateCcw className="w-4 h-4" />
          </IconButton>
        </div>
      </Card>

      {/* Desktop Interactive Graph + Contextual Detail Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Interactive Canvas (Desktop/Tablet) */}
        <Card padding="none" className="hidden md:block lg:col-span-8 overflow-hidden bg-[#090511] border-[#8B2CF5]/25 relative">
          <div className="absolute top-3 left-4 z-10 flex items-center gap-3 text-[11px] text-[#C8BEDE] bg-[#140D20]/90 px-3 py-1.5 rounded-full border border-white/10">
            <span>Drag to pan · Click any node to inspect</span>
            <span className="text-[#D7FF00]">— — Gap / Priority</span>
          </div>

          <svg
            viewBox="0 0 900 540"
            className="w-full h-[500px] cursor-grab active:cursor-grabbing select-none"
            onMouseDown={(e) => setDragging({ startX: e.clientX - pan.x, startY: e.clientY - pan.y })}
            onMouseMove={(e) => {
              if (!dragging) return;
              setPan({ x: e.clientX - dragging.startX, y: e.clientY - dragging.startY });
            }}
            onMouseUp={() => setDragging(null)}
            onMouseLeave={() => setDragging(null)}
          >
            <defs>
              <pattern id="graph-grid" width="32" height="32" patternUnits="userSpaceOnUse">
                <circle cx="1" cy="1" r="1" fill="#C98AFF" fillOpacity="0.14" />
              </pattern>
            </defs>
            <rect width="900" height="540" fill="url(#graph-grid)" />

            <g transform={`translate(${pan.x}, ${pan.y}) scale(${zoom})`} style={{ transformOrigin: '450px 270px' }}>
              {/* Edges */}
              {visibleEdges.map((edge, idx) => {
                const from = graphNodes.find((n) => n.id === edge.from);
                const to = graphNodes.find((n) => n.id === edge.to);
                if (!from || !to) return null;
                const highlighted =
                  !hoveredId || hoveredId === edge.from || hoveredId === edge.to;
                return (
                  <g key={idx} opacity={highlighted ? 1 : 0.2}>
                    <line
                      x1={from.x}
                      y1={from.y}
                      x2={to.x}
                      y2={to.y}
                      stroke={edge.strength === 'gap' ? '#D7FF00' : edge.strength === 'strong' ? '#8B2CF5' : '#C98AFF'}
                      strokeWidth={edge.strength === 'strong' ? 2.4 : 1.6}
                      strokeDasharray={edge.strength === 'gap' ? '6 5' : undefined}
                    />
                    {edge.label && (
                      <text
                        x={(from.x + to.x) / 2}
                        y={(from.y + to.y) / 2 - 6}
                        textAnchor="middle"
                        fill={edge.strength === 'gap' ? '#D7FF00' : '#C98AFF'}
                        fontSize="10"
                        fontFamily="JetBrains Mono"
                      >
                        {edge.label}
                      </text>
                    )}
                  </g>
                );
              })}

              {/* Nodes */}
              {visibleNodes.map((node) => {
                const meta = CATEGORY_META[node.category];
                const isSelected = selectedNode.id === node.id;
                const activeOpacity = isConnectedToHover(node.id) ? 1 : 0.3;
                return (
                  <g
                    key={node.id}
                    transform={`translate(${node.x}, ${node.y})`}
                    opacity={activeOpacity}
                    className="cursor-pointer transition-opacity duration-150"
                    onMouseEnter={() => setHoveredId(node.id)}
                    onMouseLeave={() => setHoveredId(null)}
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedId(node.id);
                    }}
                  >
                    {isSelected && (
                      <circle r="40" fill="none" stroke="#D7FF00" strokeWidth="1.5" strokeDasharray="3 3" />
                    )}
                    {meta.shape === 'circle' ? (
                      <circle r="34" fill="#140D20" stroke={meta.color} strokeWidth="2.5" />
                    ) : meta.shape === 'diamond' ? (
                      <polygon points="0,-32 68,0 0,32 -68,0" fill="#140D20" stroke={meta.color} strokeWidth="2" />
                    ) : (
                      <rect x="-66" y="-23" width="132" height="46" rx="11" fill="#140D20" stroke={meta.color} strokeWidth="2" />
                    )}
                    <text
                      y="-2"
                      textAnchor="middle"
                      fill="#FAF8FF"
                      fontSize="11"
                      fontWeight="600"
                      fontFamily="Inter"
                    >
                      {node.label}
                    </text>
                    <text
                      y="12"
                      textAnchor="middle"
                      fill="#C98AFF"
                      fontSize="9"
                      fontFamily="JetBrains Mono"
                    >
                      {meta.label}
                    </text>
                  </g>
                );
              })}
            </g>
          </svg>
        </Card>

        {/* Mobile List-Based Alternative */}
        <div className="md:hidden space-y-2.5">
          <div className="text-xs text-[var(--text-muted)] flex items-center gap-1.5">
            <Info className="w-3.5 h-3.5 text-[#8B2CF5]" />
            Tap any node below to inspect connections and next steps.
          </div>
          {visibleNodes.map((node) => (
            <Card
              key={node.id}
              padding="sm"
              interactive
              onClick={() => setSelectedId(node.id)}
              className={selectedNode.id === node.id ? 'border-[#8B2CF5] ring-1 ring-[#8B2CF5]' : ''}
            >
              <div className="flex items-center justify-between gap-2">
                <div>
                  <div className="text-sm font-semibold text-[var(--text-primary)]">{node.label}</div>
                  <div className="text-xs text-[var(--text-muted)]">{node.subtitle}</div>
                </div>
                <Badge tone="violet">{CATEGORY_META[node.category].label}</Badge>
              </div>
            </Card>
          ))}
        </div>

        {/* Contextual Node Detail Panel */}
        <Card padding="lg" className="lg:col-span-4 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2">
              <Badge tone="violet">{CATEGORY_META[selectedNode.category].label}</Badge>
              <span className="type-data text-xs text-[var(--text-muted)]">{selectedNode.status}</span>
            </div>

            <div>
              <h2 className="type-section-title text-[var(--text-primary)]">{selectedNode.label}</h2>
              <p className="text-xs font-medium text-[#8B2CF5] mt-0.5">{selectedNode.subtitle}</p>
            </div>

            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{selectedNode.details}</p>

            <div className="pt-3 border-t border-[var(--border-subtle)]">
              <div className="type-label text-[var(--text-muted)] mb-2">Connected Nodes</div>
              <div className="flex flex-wrap gap-1.5">
                {graphEdges.filter((e) => e.from === selectedNode.id || e.to === selectedNode.id).map((e, i) => {
                  const otherId = e.from === selectedNode.id ? e.to : e.from;
                  const other = graphNodes.find((n) => n.id === otherId);
                  if (!other) return null;
                  return (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setSelectedId(other.id)}
                      className="text-xs px-2.5 py-1 rounded-[8px] bg-[var(--bg-subtle)] hover:bg-[#E8D5FF]/60 dark:hover:bg-[#8B2CF5]/25 text-[var(--text-primary)] transition-colors"
                    >
                      {other.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="mt-6 space-y-2">
            <Button
              variant="primary"
              className="w-full"
              rightIcon={<ArrowRight className="w-4 h-4" />}
              onClick={() => handleOpenLinked(selectedNode)}
            >
              Open {CATEGORY_META[selectedNode.category].label} Workspace
            </Button>
            <Button
              variant="outline"
              className="w-full"
              leftIcon={<MessageSquare className="w-4 h-4" />}
              onClick={() =>
                askMentorAbout({
                  title: `Graph Node: ${selectedNode.label}`,
                  relatedSkill: selectedNode.label,
                  question: `Explain how "${selectedNode.label}" (${selectedNode.subtitle}) impacts my growth graph and what next action unblocks connected nodes.`,
                  mode: 'Evaluate',
                })
              }
            >
              Ask AI Mentor about Node
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
};
