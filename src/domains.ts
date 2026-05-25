import type { Program } from './programs';

export type ResourceKind = 'app' | 'tool' | 'ai-solution' | 'strategy' | 'guide' | 'reference';
export type ResourceStatus = 'shipped' | 'wip' | 'planned';

export type Resource = {
  kind: ResourceKind;
  name: string;
  description: string;
  status: ResourceStatus;
  programId?: Program['id'];  // pulls accent/glyph/liveUrl from programs.ts
  href?: string;              // external URL or /artifacts/... download
  internalHref?: string;      // hub-internal route
};

export type DomainContent = {
  id: string;
  resources?: Resource[];
};

// Each domain holds a list of links (apps, tools, strategies, guides).
// Fill in as you ship.
export const domainContent: Record<string, DomainContent> = {
  'attack-surface': {
    id: 'attack-surface',
    resources: [
      {
        kind: 'app',
        name: 'ASM',
        description: 'Attack-surface dashboard scoring exposure across six attacker scenarios. TN Holdings demo data.',
        status: 'shipped',
        programId: 'posture',
      },
      {
        kind: 'strategy',
        name: 'Emerging Threat Program',
        description: 'How I structure the workflow for triaging emerging threats — CVE-of-the-day, nation-state campaigns, supply-chain incidents.',
        status: 'shipped',
        internalHref: '#/d/attack-surface/emerging-threats',
      },
      {
        kind: 'ai-solution',
        name: 'AI-assisted scenario triage',
        description: 'Claude-powered first-pass triage on new findings — auto-tags scenarios, drafts the day-zero rationale, flags blind-spot candidates.',
        status: 'planned',
      },
    ],
  },
  appsec: { id: 'appsec' },
  cloud:  { id: 'cloud' },
  detection: {
    id: 'detection',
    resources: [
      {
        kind: 'app',
        name: 'Analyst',
        description: 'Interactive design for an agentic investigation loop. Seven stages, every one a branch point.',
        status: 'shipped',
        programId: 'analyst',
      },
    ],
  },
  grc: {
    id: 'grc',
    resources: [
      {
        kind: 'app',
        name: 'Keel',
        description: 'GRC dashboard mapping one control library across SOC 2, ISO 27001, NIST CSF, PCI DSS, CIS v8.',
        status: 'shipped',
        programId: 'keel',
      },
    ],
  },
  'ai-security': { id: 'ai-security' },
};
