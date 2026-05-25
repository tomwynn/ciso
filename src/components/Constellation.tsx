import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { securityFunctions } from '../functions';
import { accentHex } from '../colors';
import { constellationLayout, constellationEdges, VIEWBOX } from '../constellation';
import { domainHref } from '../useRoute';

type Story = { path: string[]; caption: string };

const stories: Story[] = [
  { path: ['appsec', 'attack-surface', 'detection', 'grc'],
    caption: 'a code-level vuln becomes a compliance event' },
  { path: ['cloud', 'attack-surface', 'detection', 'grc'],
    caption: 'a cloud misconfig becomes a board signal' },
  { path: ['ai-security', 'detection', 'grc'],
    caption: 'a model risk surfaces in audit' },
  { path: ['appsec', 'detection', 'grc'],
    caption: 'a vuln class triggers a control gap' },
];

const SEGMENT_MS = 1200;
const STORY_PAUSE_MS = 1400;
const easeInOut = (t: number) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);

type Tracer = {
  storyIdx: number;
  segmentIdx: number;
  progress: number;
  inPause: boolean;
};

function computeTracer(ms: number): Tracer {
  let cursor = ms;
  for (let safety = 0; safety < 10_000; safety++) {
    const storyIdx = safety % stories.length;
    const story = stories[storyIdx];
    const segmentsMs = (story.path.length - 1) * SEGMENT_MS;
    const totalMs = segmentsMs + STORY_PAUSE_MS;
    if (cursor < totalMs) {
      if (cursor >= segmentsMs) {
        return { storyIdx, segmentIdx: story.path.length - 2, progress: 1, inPause: true };
      }
      const segmentIdx = Math.floor(cursor / SEGMENT_MS);
      const raw = (cursor - segmentIdx * SEGMENT_MS) / SEGMENT_MS;
      return { storyIdx, segmentIdx, progress: easeInOut(raw), inPause: false };
    }
    cursor -= totalMs;
  }
  return { storyIdx: 0, segmentIdx: 0, progress: 0, inPause: false };
}

function useTick(paused: boolean) {
  const [tick, setTick] = useState(0);
  const startRef = useRef<number | null>(null);
  const pauseStartRef = useRef<number | null>(null);

  useEffect(() => {
    let raf = 0;
    const loop = (t: number) => {
      if (paused) {
        if (pauseStartRef.current === null) pauseStartRef.current = t;
        raf = requestAnimationFrame(loop);
        return;
      }
      if (pauseStartRef.current !== null && startRef.current !== null) {
        startRef.current += t - pauseStartRef.current;
        pauseStartRef.current = null;
      }
      if (startRef.current === null) startRef.current = t;
      setTick(t - startRef.current);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [paused]);

  return tick;
}

export function Constellation() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const tick = useTick(hoveredId !== null);
  const tracer = computeTracer(tick);
  const story = stories[tracer.storyIdx];
  const fromId = story.path[tracer.segmentIdx];
  const toId = story.path[tracer.segmentIdx + 1];
  const fromPos = constellationLayout[fromId];
  const toPos = constellationLayout[toId];
  const dotX = fromPos.x + (toPos.x - fromPos.x) * tracer.progress;
  const dotY = fromPos.y + (toPos.y - fromPos.y) * tracer.progress;

  const activeStoryNodes = new Set(
    story.path.slice(0, tracer.inPause ? story.path.length : tracer.segmentIdx + 2),
  );

  const hoverRelated = (() => {
    if (!hoveredId) return null;
    const set = new Set<string>([hoveredId]);
    for (const e of constellationEdges) {
      if (e.from === hoveredId) set.add(e.to);
      if (e.to === hoveredId) set.add(e.from);
    }
    return set;
  })();

  const edgeIsHovered = (e: { from: string; to: string }) =>
    hoveredId !== null && (e.from === hoveredId || e.to === hoveredId);
  const edgeIsTracer = (e: { from: string; to: string }) =>
    !tracer.inPause && e.from === fromId && e.to === toId;

  return (
    <div className="flex flex-col items-center gap-3 w-full max-w-[460px]">
      <motion.svg
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.0, delay: 0.3 }}
        viewBox={`0 0 ${VIEWBOX.w} ${VIEWBOX.h}`}
        className="w-full h-auto"
        aria-label="Topology of six security disciplines and how they connect"
        role="img"
      >
        {constellationEdges.map((e, i) => {
          const from = constellationLayout[e.from];
          const to = constellationLayout[e.to];
          const hovered = edgeIsHovered(e);
          const traced = edgeIsTracer(e);
          const dimByHover = hoveredId !== null && !hovered;
          const opacity = dimByHover ? 0.06 : traced ? 0.55 : hovered ? 0.5 : 0.18;
          const stroke = traced || hovered ? '#e8ecff' : '#9097b8';
          const strokeWidth = traced ? 1.3 : hovered ? 1.2 : 0.7;
          return (
            <motion.line
              key={`edge-${i}`}
              x1={from.x}
              y1={from.y}
              x2={to.x}
              y2={to.y}
              stroke={stroke}
              strokeWidth={strokeWidth}
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity }}
              transition={{
                pathLength: { duration: 1.0, delay: 0.6 + i * 0.04 },
                opacity: { duration: 0.25 },
              }}
              style={{ pointerEvents: 'none' }}
            />
          );
        })}

        {!tracer.inPause && (
          <g style={{ pointerEvents: 'none' }}>
            <circle cx={dotX} cy={dotY} r={9} fill="#e8ecff" opacity={0.18} />
            <circle cx={dotX} cy={dotY} r={5} fill="#e8ecff" opacity={0.4} />
            <circle
              cx={dotX}
              cy={dotY}
              r={2.4}
              fill="#ffffff"
              style={{ filter: 'drop-shadow(0 0 6px #e8ecff)' }}
            />
          </g>
        )}

        {securityFunctions.map((fn, i) => {
          const pos = constellationLayout[fn.id];
          if (!pos) return null;
          const hex = accentHex[fn.accent];
          const isShipped = fn.status === 'shipped';
          const dimByHover = hoverRelated !== null && !hoverRelated.has(fn.id);
          const hovered = hoveredId === fn.id;
          const inStory = activeStoryNodes.has(fn.id);
          const arrivedHere = !tracer.inPause && tracer.progress > 0.92 && toId === fn.id;

          const isActive = fn.active !== false;
          const inactiveOpacity = 0.35;
          const baseOpacity = isActive ? 1 : inactiveOpacity;

          const NodeWrapper: React.ElementType = isActive ? 'a' : 'g';
          const wrapperProps = isActive
            ? { href: domainHref(fn.id), 'aria-label': `Open ${fn.name}` }
            : { 'aria-label': `${fn.name} — coming soon` };

          return (
            <NodeWrapper key={fn.id} {...wrapperProps}>
            <motion.g
              transform={`translate(${pos.x}, ${pos.y})`}
              onMouseEnter={() => setHoveredId(fn.id)}
              onMouseLeave={() => setHoveredId(null)}
              initial={{ opacity: 0 }}
              animate={{ opacity: dimByHover ? Math.min(0.28, baseOpacity) : baseOpacity }}
              transition={{ duration: 0.4, delay: 0.5 + i * 0.05 }}
              style={{ cursor: isActive ? 'pointer' : 'default' }}
            >
              {isShipped && !hovered && (
                <motion.circle
                  r={6}
                  fill="none"
                  stroke={hex}
                  strokeWidth={1}
                  animate={{ r: [6, 16], opacity: [0.45, 0] }}
                  transition={{ duration: 2.6, repeat: Infinity, ease: 'easeOut' }}
                  style={{ pointerEvents: 'none' }}
                />
              )}

              {(isShipped || inStory) && (
                <motion.circle
                  r={hovered ? 18 : 13}
                  fill={hex}
                  animate={{
                    opacity: hovered ? 0.28 : inStory ? 0.22 : 0.14,
                    scale: arrivedHere ? 1.35 : 1,
                  }}
                  transition={{ duration: 0.25 }}
                  style={{ pointerEvents: 'none' }}
                />
              )}

              <circle r={14} fill="transparent" />

              <motion.circle
                r={isShipped ? 6 : 3.5}
                fill={hex}
                stroke={isShipped ? '#e8ecff' : 'transparent'}
                strokeWidth={isShipped ? 0.8 : 0}
                animate={{ scale: hovered || arrivedHere ? 1.3 : 1 }}
                transition={{ duration: 0.25, ease: [0.2, 0.7, 0.3, 1] }}
                style={{
                  filter: isShipped ? `drop-shadow(0 0 6px ${hex})` : undefined,
                  pointerEvents: 'none',
                }}
              />

              <text
                x={0}
                y={22}
                textAnchor="middle"
                fontFamily="ui-monospace, SF Mono, Menlo, monospace"
                fontSize={8.5}
                fill={hovered || inStory ? '#e8ecff' : '#6e7494'}
                style={{ pointerEvents: 'none', transition: 'fill 0.2s' }}
              >
                {fn.name}
              </text>
            </motion.g>
            </NodeWrapper>
          );
        })}
      </motion.svg>

      <div className="h-5 w-full text-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={hoveredId ? `hover-${hoveredId}` : `story-${tracer.storyIdx}`}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.35 }}
            className="font-mono text-[10.5px] text-[#6e7494]"
          >
            {hoveredId
              ? securityFunctions.find((fn) => fn.id === hoveredId)?.name.toLowerCase()
              : story.caption}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
