export type Accent = 'cyan' | 'magenta' | 'violet' | 'amber' | 'lime';

export type Status = 'live' | 'demo' | 'internal';

export type Program = {
  id: string;
  name: string;
  tagline: string;
  domain: string;
  accent: Accent;
  status: Status;
  glyph: string;
  kpis: { label: string; value: string }[];
  thesis: string;
  // Integration: drop in real URLs once each app is deployed / pushed.
  // If a field is undefined, the tile won't render the corresponding button.
  // Convention: live apps live at <slug>.virtual-ciso.io.
  liveUrl?: string;    // deployed demo, e.g. https://asm.virtual-ciso.io
  sourceUrl?: string;  // GitHub repo, e.g. https://github.com/tomwynn/ASM
};

// hrefs are placeholders until repos are pushed; wire real URLs after first git push
export const programs: Program[] = [
  {
    id: 'posture',
    name: 'ASM',
    domain: 'Attack Surface Management',
    tagline: 'Scenario-first ASM, not finding lists.',
    accent: 'cyan',
    status: 'demo',
    glyph: '◉',
    kpis: [
      { label: 'Attack scenarios', value: '6' },
      { label: 'ASM categories', value: '12' },
      { label: 'Dashboard views', value: '3' },
    ],
    thesis:
      'Six attacker scenarios — Open Front Door, Web Compromise, Data Exfil, Account Takeover, Brand Hijack, Blind Spot — score what a real intruder would chain together. TN Holdings demo persona, swappable for real ASM feeds.',
    liveUrl: 'https://asm.virtual-ciso.io',
    sourceUrl: 'https://github.com/tomwynn/ASM',
  },
  {
    id: 'keel',
    name: 'Keel',
    domain: 'Governance · Risk · Compliance',
    tagline: 'One control program, mapped five ways.',
    accent: 'amber',
    status: 'demo',
    glyph: '⬢',
    kpis: [
      { label: 'Controls', value: '72' },
      { label: 'Frameworks', value: '5' },
      { label: 'Mappings', value: '280' },
    ],
    thesis:
      'A single control library mapped across SOC 2, ISO 27001, NIST CSF, PCI DSS, and CIS v8 — with quality grades on every mapping so auditors never get a vague answer. Halyard Financial demo persona.',
    liveUrl: 'https://keel.virtual-ciso.io',      // PLACEHOLDER — deploy to confirm
    // sourceUrl: '...',  // add when GitHub repo is public
  },
  {
    id: 'analyst',
    name: 'Analyst',
    domain: 'Agentic Security Operations',
    tagline: 'AI agents take the toil. Humans take the calls.',
    accent: 'violet',
    status: 'demo',
    glyph: '◈',
    kpis: [
      { label: 'Phases', value: '5' },
      { label: 'Stages', value: '7' },
      { label: 'Decision points', value: 'every step' },
    ],
    thesis:
      'Interactive design for an agentic investigation loop. Seven stages, every one a branch point — click any to see the data the agent would pull and the decision it would make. Human-in-the-loop where stakes are real.',
    liveUrl: 'https://analyst.virtual-ciso.io',   // PLACEHOLDER — deploy to confirm
    // sourceUrl: '...',  // add when GitHub repo is public
  },
];
