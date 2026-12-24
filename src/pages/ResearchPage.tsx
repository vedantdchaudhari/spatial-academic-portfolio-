import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Link, useSearchParams } from 'react-router-dom';
import {
  ArrowUpRight,
  Crosshair,
  List,
  Maximize2,
  Network,
  RotateCcw,
  Search,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { PROJECTS, RESEARCH_EDGES, RESEARCH_NODES } from '../data/portfolioData';
import { GraphNodeType, ResearchNode } from '../types/portfolio';
import { PageHeader } from '../components/PageHeader';
import { TiltCard } from '../components/MotionPrimitives';

const NODE_COLORS: Record<GraphNodeType, string> = {
  domain: '#D95D39',
  publication: '#2563EB',
  project: '#10B981',
  course: '#8B5CF6',
};

export const ResearchPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [typeFilter, setTypeFilter] = useState<'all' | GraphNodeType>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'graph' | 'list'>('graph');
  const [selectedId, setSelectedId] = useState<string | null>(
    () => searchParams.get('node') || RESEARCH_NODES[0]?.id || null,
  );
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [positions, setPositions] = useState<Record<string, { x: number; y: number }>>(() =>
    Object.fromEntries(RESEARCH_NODES.map((n) => [n.id, { x: n.x, y: n.y }])),
  );

  const svgRef = useRef<SVGSVGElement>(null);
  const dragState = useRef<{
    mode: 'none' | 'pan' | 'node';
    nodeId?: string;
    startX: number;
    startY: number;
    origX: number;
    origY: number;
  }>({ mode: 'none', startX: 0, startY: 0, origX: 0, origY: 0 });

  useEffect(() => {
    const paramNode = searchParams.get('node');
    if (paramNode && RESEARCH_NODES.some((n) => n.id === paramNode)) {
      setSelectedId(paramNode);
    }
  }, [searchParams]);

  const visibleNodes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return RESEARCH_NODES.filter((n) => {
      const matchesType = typeFilter === 'all' || n.type === typeFilter;
      if (!matchesType) return false;
      if (!q) return true;
      return (
        n.label.toLowerCase().includes(q) ||
        n.code.toLowerCase().includes(q) ||
        n.summary.toLowerCase().includes(q) ||
        n.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [typeFilter, searchQuery]);

  const visibleNodeSet = useMemo(() => new Set(visibleNodes.map((n) => n.id)), [visibleNodes]);

  const activeFocusId = hoveredId ?? selectedId;

  const connectedToFocus = useMemo(() => {
    const set = new Set<string>();
    if (!activeFocusId) return set;
    set.add(activeFocusId);
    for (const e of RESEARCH_EDGES) {
      if (e.source === activeFocusId) set.add(e.target);
      if (e.target === activeFocusId) set.add(e.source);
    }
    return set;
  }, [activeFocusId]);

  const selectedNode: ResearchNode | undefined = useMemo(
    () => RESEARCH_NODES.find((n) => n.id === selectedId),
    [selectedId],
  );

  const selectedConnections = useMemo(() => {
    if (!selectedNode) return [];
    return RESEARCH_EDGES.filter(
      (e) => e.source === selectedNode.id || e.target === selectedNode.id,
    ).map((e) => {
      const otherId = e.source === selectedNode.id ? e.target : e.source;
      const other = RESEARCH_NODES.find((n) => n.id === otherId)!;
      return { relation: e.relation, node: other, outgoing: e.source === selectedNode.id };
    });
  }, [selectedNode]);

  const handleSelectNode = (id: string) => {
    setSelectedId(id);
    setSearchParams({ node: id }, { replace: true });
  };

  const handlePointerDownCanvas = (e: React.PointerEvent<SVGSVGElement>) => {
    if ((e.target as HTMLElement).closest('[data-node-id]')) return;
    dragState.current = {
      mode: 'pan',
      startX: e.clientX,
      startY: e.clientY,
      origX: pan.x,
      origY: pan.y,
    };
  };

  const handlePointerDownNode = (e: React.PointerEvent<SVGGElement>, nodeId: string) => {
    e.stopPropagation();
    const pos = positions[nodeId];
    dragState.current = {
      mode: 'node',
      nodeId,
      startX: e.clientX,
      startY: e.clientY,
      origX: pos.x,
      origY: pos.y,
    };
    handleSelectNode(nodeId);
  };

  const handlePointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    const st = dragState.current;
    if (st.mode === 'none') return;
    const dx = e.clientX - st.startX;
    const dy = e.clientY - st.startY;
    if (st.mode === 'pan') {
      setPan({ x: st.origX + dx, y: st.origY + dy });
    } else if (st.mode === 'node' && st.nodeId) {
      setPositions((prev) => ({
        ...prev,
        [st.nodeId!]: {
          x: Math.max(60, Math.min(840, st.origX + dx / zoom)),
          y: Math.max(50, Math.min(470, st.origY + dy / zoom)),
        },
      }));
    }
  };

  const handlePointerUp = () => {
    dragState.current.mode = 'none';
  };

  const resetGraph = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
    setSearchQuery('');
    setTypeFilter('all');
    setPositions(Object.fromEntries(RESEARCH_NODES.map((n) => [n.id, { x: n.x, y: n.y }])));
  };

  return (
    <div className="space-y-8">
      <PageHeader
        code="04"
        routePath="/research"
        title="Research Knowledge Graph"
        subtitle="Obsidian-style interactive graph mapping research domains, publications, laboratory projects, and coursework. Hover or click nodes to highlight pathways and inspect connections."
        actions={
          <div className="flex items-center gap-2">
            <div className="inline-flex rounded-lg border border-[var(--border-color)] bg-[var(--bg-surface)] p-0.5 font-mono text-xs">
              <button
                type="button"
                onClick={() => setViewMode('graph')}
                className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 transition-colors ${
                  viewMode === 'graph'
                    ? 'bg-[var(--accent-cobalt)] text-white'
                    : 'text-[var(--text-secondary)]'
                }`}
              >
                <Network className="h-3.5 w-3.5" />
                <span>Graph</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('list')}
                className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 transition-colors ${
                  viewMode === 'list'
                    ? 'bg-[var(--accent-cobalt)] text-white'
                    : 'text-[var(--text-secondary)]'
                }`}
              >
                <List className="h-3.5 w-3.5" />
                <span>List View</span>
              </button>
            </div>
            <Link
              to="/projects"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-color)] bg-[var(--bg-surface)] px-3 py-1.5 font-mono text-xs text-[var(--text-primary)] hover:border-[var(--accent-cobalt)]"
            >
              <span>Projects Lab</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        }
      />

      {/* Search + Category Filters + Graph Zoom Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <div className="relative">
            <Search className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-[var(--text-muted)]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter nodes..."
              aria-label="Search research graph nodes"
              className="w-44 rounded-lg border border-[var(--border-color)] bg-[var(--bg-surface)] py-1.5 pr-2.5 pl-8 font-mono text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-cobalt)] focus:outline-none"
            />
          </div>

          {(
            [
              { id: 'all', label: 'All Nodes' },
              { id: 'domain', label: 'Domains' },
              { id: 'publication', label: 'Publications' },
              { id: 'project', label: 'Projects' },
              { id: 'course', label: 'Courses' },
            ] as const
          ).map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTypeFilter(t.id)}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 font-mono text-xs transition-colors ${
                typeFilter === t.id
                  ? 'border-[var(--accent-orange)] bg-[var(--accent-orange)] text-white'
                  : 'border-[var(--border-color)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--accent-cobalt)]'
              }`}
            >
              {t.id !== 'all' && (
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: NODE_COLORS[t.id] }}
                />
              )}
              <span>{t.label}</span>
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1.5 font-mono text-xs">
          <button
            type="button"
            onClick={() => setZoom((z) => Math.min(2, Number((z + 0.15).toFixed(2))))}
            aria-label="Zoom in"
            className="rounded-lg border border-[var(--border-color)] bg-[var(--bg-surface)] p-2 text-[var(--text-secondary)] hover:border-[var(--accent-cobalt)] hover:text-[var(--text-primary)]"
          >
            <ZoomIn className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => setZoom((z) => Math.max(0.55, Number((z - 0.15).toFixed(2))))}
            aria-label="Zoom out"
            className="rounded-lg border border-[var(--border-color)] bg-[var(--bg-surface)] p-2 text-[var(--text-secondary)] hover:border-[var(--accent-cobalt)] hover:text-[var(--text-primary)]"
          >
            <ZoomOut className="h-4 w-4" />
          </button>
          <span className="rounded-lg border border-[var(--border-color)] bg-[var(--bg-secondary)] px-2.5 py-1.5 text-[var(--text-primary)]">
            {Math.round(zoom * 100)}%
          </span>
          <button
            type="button"
            onClick={resetGraph}
            aria-label="Reset zoom, pan, and node positions"
            className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-color)] bg-[var(--bg-surface)] px-2.5 py-2 text-[var(--text-secondary)] hover:border-[var(--accent-orange)] hover:text-[var(--accent-orange)]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* Main Graph/List View + Glassmorphic Slide-over Inspector Drawer */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="relative overflow-hidden rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] lg:col-span-8">
          {viewMode === 'graph' ? (
            <>
              <div className="flex items-center justify-between border-b border-[var(--border-color)] bg-[var(--bg-secondary)]/60 px-4 py-2 font-mono text-[11px] text-[var(--text-muted)]">
                <span className="inline-flex items-center gap-1.5">
                  <Network className="h-3.5 w-3.5 text-[var(--accent-cobalt)]" />
                  Drag canvas to pan • Drag nodes to rearrange • Hover/click to trace pathways
                </span>
                <span className="hidden sm:inline">
                  {visibleNodes.length} nodes / {RESEARCH_EDGES.length} edges
                </span>
              </div>

              <svg
                ref={svgRef}
                viewBox="0 0 900 500"
                onPointerDown={handlePointerDownCanvas}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerLeave={handlePointerUp}
                onWheel={(e) => {
                  e.preventDefault();
                  const delta = e.deltaY < 0 ? 0.1 : -0.1;
                  setZoom((z) =>
                    Math.max(0.55, Math.min(2, Number((z + delta).toFixed(2)))),
                  );
                }}
                className="h-[420px] w-full cursor-grab touch-none active:cursor-grabbing sm:h-[480px]"
              >
                <g transform={`translate(${pan.x}, ${pan.y}) scale(${zoom})`}>
                  {/* Edges with animated pathway highlighting */}
                  {RESEARCH_EDGES.map((edge, idx) => {
                    if (!visibleNodeSet.has(edge.source) || !visibleNodeSet.has(edge.target)) {
                      return null;
                    }
                    const s = positions[edge.source];
                    const t = positions[edge.target];
                    const isHighlighted =
                      activeFocusId &&
                      (edge.source === activeFocusId || edge.target === activeFocusId);

                    return (
                      <g key={`${edge.source}-${edge.target}-${idx}`}>
                        <motion.line
                          x1={s.x}
                          y1={s.y}
                          x2={t.x}
                          y2={t.y}
                          initial={{ opacity: 0 }}
                          animate={{
                            opacity: activeFocusId ? (isHighlighted ? 0.95 : 0.22) : 0.65,
                          }}
                          transition={{ duration: 0.3, delay: idx * 0.01 }}
                          stroke={isHighlighted ? 'var(--accent-orange)' : 'var(--border-color)'}
                          strokeWidth={isHighlighted ? 2.4 : 1.25}
                          strokeDasharray={isHighlighted ? '6 4' : undefined}
                        />
                        {isHighlighted && (
                          <text
                            x={(s.x + t.x) / 2}
                            y={(s.y + t.y) / 2 - 6}
                            textAnchor="middle"
                            className="fill-[var(--text-primary)] font-mono text-[9px] font-medium"
                          >
                            {edge.relation}
                          </text>
                        )}
                      </g>
                    );
                  })}

                  {/* Nodes */}
                  {visibleNodes.map((node) => {
                    const pos = positions[node.id];
                    const isSelected = selectedId === node.id;
                    const isConnected = connectedToFocus.has(node.id);
                    const dimmed = Boolean(activeFocusId && !isConnected);
                    const color = NODE_COLORS[node.type];

                    return (
                      <g
                        key={node.id}
                        data-node-id={node.id}
                        transform={`translate(${pos.x}, ${pos.y})`}
                        onPointerDown={(e) => handlePointerDownNode(e, node.id)}
                        onMouseEnter={() => setHoveredId(node.id)}
                        onMouseLeave={() => setHoveredId(null)}
                        className="cursor-pointer"
                        style={{ opacity: dimmed ? 0.28 : 1, transition: 'opacity 150ms ease' }}
                      >
                        {isSelected && (
                          <circle
                            r={26}
                            fill="none"
                            stroke={color}
                            strokeWidth={1.75}
                            strokeDasharray="4 3"
                          />
                        )}
                        <circle
                          r={node.type === 'domain' ? 18 : 14}
                          fill={color}
                          stroke="var(--bg-surface)"
                          strokeWidth={2.5}
                        />
                        <text
                          y={node.type === 'domain' ? 32 : 27}
                          textAnchor="middle"
                          className="fill-[var(--text-primary)] font-mono text-[10px] font-bold select-none"
                        >
                          {node.label}
                        </text>
                      </g>
                    );
                  })}
                </g>
              </svg>
            </>
          ) : (
            <div className="divide-y divide-[var(--border-color)] p-4">
              {visibleNodes.map((node) => (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => handleSelectNode(node.id)}
                  className={`flex w-full items-center justify-between gap-3 rounded-xl px-4 py-3 text-left transition-colors ${
                    selectedId === node.id
                      ? 'bg-[var(--accent-cobalt)]/10'
                      : 'hover:bg-[var(--bg-secondary)]/60'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 font-mono text-[11px]">
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{ backgroundColor: NODE_COLORS[node.type] }}
                      />
                      <span className="uppercase text-[var(--text-muted)]">{node.type}</span>
                      <span className="text-[var(--accent-orange)]">{node.code}</span>
                    </div>
                    <div className="mt-1 truncate font-heading text-sm font-bold text-[var(--text-primary)]">
                      {node.label}
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--accent-cobalt)]" />
                </button>
              ))}
            </div>
          )}

          {/* Readable mobile quick-list strip under graph for touch accessibility */}
          {viewMode === 'graph' && (
            <div className="border-t border-[var(--border-color)] bg-[var(--bg-secondary)]/40 p-3 md:hidden">
              <div className="mb-2 font-mono text-[10px] uppercase text-[var(--text-muted)]">
                Touch Quick-Select ({visibleNodes.length} nodes)
              </div>
              <div className="flex gap-2 overflow-x-auto pb-1">
                {visibleNodes.map((n) => (
                  <button
                    key={n.id}
                    type="button"
                    onClick={() => handleSelectNode(n.id)}
                    className={`shrink-0 rounded-lg border px-2.5 py-1.5 font-mono text-[11px] ${
                      selectedId === n.id
                        ? 'border-[var(--accent-orange)] bg-[var(--accent-orange)] text-white'
                        : 'border-[var(--border-color)] bg-[var(--bg-surface)] text-[var(--text-secondary)]'
                    }`}
                  >
                    {n.code}: {n.label}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Glassmorphic Node Inspector Drawer */}
        <aside className="lg:col-span-4">
          <AnimatePresence mode="wait">
            {selectedNode ? (
              <motion.div
                key={selectedNode.id}
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -12 }}
                transition={{ duration: 0.2 }}
                className="flex h-full flex-col justify-between rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)]/85 p-6 shadow-lg backdrop-blur-xl"
              >
                <div>
                  <div className="mb-4 flex items-center justify-between">
                    <span
                      className="inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 font-mono text-[11px] font-bold uppercase text-white"
                      style={{ backgroundColor: NODE_COLORS[selectedNode.type] }}
                    >
                      {selectedNode.type} // {selectedNode.code}
                    </span>
                    <button
                      type="button"
                      onClick={() => setSelectedId(null)}
                      aria-label="Close inspector"
                      className="rounded-md p-1 text-[var(--text-muted)] hover:bg-[var(--bg-secondary)]"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>

                  <h2 className="font-heading text-xl font-bold text-[var(--text-primary)]">
                    {selectedNode.label}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {selectedNode.summary}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {selectedNode.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded border border-[var(--border-color)] bg-[var(--bg-secondary)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-secondary)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-6 border-t border-[var(--border-color)] pt-4">
                    <div className="mb-2.5 font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                      Connected Pathways ({selectedConnections.length})
                    </div>
                    <div className="max-h-44 space-y-1.5 overflow-y-auto pr-1">
                      {selectedConnections.map(({ relation, node, outgoing }, idx) => (
                        <button
                          key={`${node.id}-${idx}`}
                          type="button"
                          onClick={() => handleSelectNode(node.id)}
                          className="flex w-full items-center justify-between rounded-lg border border-[var(--border-color)] bg-[var(--bg-primary)] px-3 py-2 text-left text-xs transition-colors hover:border-[var(--accent-cobalt)]"
                        >
                          <span className="truncate font-medium text-[var(--text-primary)]">
                            {node.label}
                          </span>
                          <span className="ml-2 shrink-0 font-mono text-[10px] text-[var(--text-muted)]">
                            {outgoing ? `→ ${relation}` : `← ${relation}`}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-6 border-t border-[var(--border-color)] pt-4">
                  <Link
                    to={selectedNode.linkedRoute}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[var(--accent-cobalt)] px-4 py-2.5 text-sm font-medium text-white transition-opacity hover:opacity-95"
                  >
                    <Maximize2 className="h-4 w-4" />
                    <span>Open Linked Route ({selectedNode.linkedRoute})</span>
                  </Link>
                </div>
              </motion.div>
            ) : (
              <div className="flex h-full min-h-[300px] flex-col items-center justify-center rounded-2xl border border-dashed border-[var(--border-color)] bg-[var(--bg-surface)] p-6 text-center">
                <Crosshair className="mb-3 h-8 w-8 text-[var(--text-muted)]" />
                <p className="font-heading text-base font-semibold text-[var(--text-primary)]">
                  Select a Graph Node
                </p>
                <p className="mt-1 text-xs text-[var(--text-muted)]">
                  Click any domain, publication, project, or course node to inspect connections.
                </p>
              </div>
            )}
          </AnimatePresence>
        </aside>
      </div>

      {/* Research Project Details Strip with 3D Tilt Cards */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-xl font-bold text-[var(--text-primary)]">
            Connected Laboratory Projects
          </h2>
          <Link
            to="/projects"
            className="font-mono text-xs text-[var(--accent-orange)] hover:underline"
          >
            View All in Projects Lab →
          </Link>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {PROJECTS.map((proj) => (
            <TiltCard key={proj.id} maxTilt={5} className="rounded-xl">
              <Link
                to={`/projects?project=${encodeURIComponent(proj.id)}`}
                className="block h-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-5 transition-colors hover:border-[var(--accent-cobalt)]"
              >
                <div className="mb-2 flex items-center justify-between font-mono text-[11px]">
                  <span className="text-[var(--accent-orange)]">{proj.code}</span>
                  <span className="text-[var(--text-muted)]">{proj.status}</span>
                </div>
                <h3 className="font-heading text-base font-bold text-[var(--text-primary)]">
                  {proj.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {proj.summary}
                </p>
              </Link>
            </TiltCard>
          ))}
        </div>
      </section>
    </div>
  );
};
