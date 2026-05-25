import type { Accent } from './programs';

export const accentHex: Record<Accent, string> = {
  cyan: '#5cf3ff',
  magenta: '#ff5cf2',
  violet: '#9d6cff',
  amber: '#ffce5c',
  lime: '#5cffb1',
};

export const accentGlow: Record<Accent, string> = {
  cyan: 'glow-cyan',
  magenta: 'glow-magenta',
  violet: 'glow-violet',
  amber: 'glow-amber',
  lime: 'glow-lime',
};

export const accentText: Record<Accent, string> = {
  cyan: 'text-glow-cyan',
  magenta: 'text-glow-magenta',
  violet: 'text-glow-violet',
  amber: 'text-glow-cyan',
  lime: 'text-glow-cyan',
};
