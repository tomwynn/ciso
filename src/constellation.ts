// Positions and relationship edges for the hero constellation diagram.
// Tuned for 6 nodes on a 400×280 viewBox.

export type Edge = { from: string; to: string };

export const VIEWBOX = { w: 400, h: 280 };

export const constellationLayout: Record<string, { x: number; y: number }> = {
  // Surface/prevention row (top)
  'appsec':         { x: 90,  y: 70  },
  'attack-surface': { x: 200, y: 60  },
  'cloud':          { x: 310, y: 70  },
  // Detection (middle, the nexus)
  'detection':      { x: 200, y: 150 },
  // AI security (middle-right, flows into detection and grc)
  'ai-security':    { x: 320, y: 170 },
  // GRC (bottom — where everything rolls up)
  'grc':            { x: 200, y: 235 },
};

export const constellationEdges: Edge[] = [
  // Surface disciplines feed attack-surface
  { from: 'appsec', to: 'attack-surface' },
  { from: 'cloud',  to: 'attack-surface' },
  // Everything proactive feeds detection
  { from: 'attack-surface', to: 'detection' },
  { from: 'appsec',         to: 'detection' },
  { from: 'cloud',          to: 'detection' },
  { from: 'ai-security',    to: 'detection' },
  // Detection and AI security inform compliance posture
  { from: 'detection',   to: 'grc' },
  { from: 'ai-security', to: 'grc' },
];
