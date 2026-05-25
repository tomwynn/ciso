import type { Accent } from './programs';

export type FunctionStatus = 'shipped' | 'thesis';

export type SecurityFunction = {
  id: string;
  name: string;
  glyph: string;
  thesis: string;
  status: FunctionStatus;
  accent: Accent;
  programId?: string;
  // When false: card dimmed, not clickable, marked "in progress".
  // When omitted or true: domain is live and navigable.
  // Flip to true as you ship content for each domain.
  active?: boolean;
};

// Six domains that drive a head-of-security hiring conversation in 2026.
// Curated for hiring relevance, not exhaustive coverage of every security
// discipline — depth over breadth.
export const securityFunctions: SecurityFunction[] = [
  {
    id: 'attack-surface',
    name: 'Attack Surface',
    glyph: '◉',
    thesis:
      'Inventory by attacker scenario, not asset class. Scoring reflects what a real intruder would chain together.',
    status: 'shipped',
    accent: 'cyan',
    programId: 'posture',
    active: true,
  },
  {
    id: 'appsec',
    name: 'AppSec & SDLC',
    glyph: '⌬',
    thesis:
      'Shift-left where the cost curve actually bends. Threat models at design, SAST/DAST as release gates, dependency hygiene as a contract.',
    status: 'thesis',
    accent: 'cyan',
    active: false,
  },
  {
    id: 'cloud',
    name: 'Cloud Security',
    glyph: '☁',
    thesis:
      'CSPM ranked by blast radius, not severity. Identity is the perimeter; service-account hygiene is half the job.',
    status: 'thesis',
    accent: 'cyan',
    active: false,
  },
  {
    id: 'detection',
    name: 'Detection & Response',
    glyph: '◈',
    thesis:
      'AI agents take the toil; humans take the calls. Decision points designed in, not bolted on. Throughput up without headcount up.',
    status: 'shipped',
    accent: 'violet',
    programId: 'analyst',
    active: false,
  },
  {
    id: 'grc',
    name: 'GRC & Compliance',
    glyph: '⬢',
    thesis:
      'One control library mapped across every framework you owe. Quality grades on every mapping so auditors never get vague answers.',
    status: 'shipped',
    accent: 'amber',
    programId: 'keel',
    active: false,
  },
  {
    id: 'ai-security',
    name: 'AI / ML Security',
    glyph: '◊',
    thesis:
      'Model endpoints are production attack surface. Prompt-injection threat models, output-handling controls, scoped agent permissions.',
    status: 'thesis',
    accent: 'magenta',
    active: false,
  },
];
