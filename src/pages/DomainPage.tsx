import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { securityFunctions } from '../functions';
import { programs, type Program } from '../programs';
import { accentHex } from '../colors';
import { domainContent, type Resource, type ResourceKind } from '../domains';

type Props = { id: string };

type Filter = 'all' | 'strategy' | 'toolkit';

const filterKinds: Record<Filter, ResourceKind[]> = {
  all:      ['app', 'tool', 'ai-solution', 'strategy', 'guide', 'reference'],
  strategy: ['strategy', 'guide'],
  toolkit:  ['app', 'tool', 'ai-solution', 'reference'],
};

const filterLabel: Record<Filter, string> = {
  all: 'all',
  strategy: 'strategy',
  toolkit: 'toolkit',
};

export function DomainPage({ id }: Props) {
  const fn = securityFunctions.find((f) => f.id === id);
  const content = domainContent[id];
  const [filter, setFilter] = useState<Filter>('all');

  if (!fn) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-32 text-center">
        <div className="font-mono text-[11px] text-[#6e7494] mb-4">404</div>
        <h1 className="font-display text-3xl text-[#e8ecff] mb-3">Domain not found.</h1>
        <a href="#/" className="font-mono text-xs text-[#5cf3ff] hover:text-[#e8ecff]">← back to topics</a>
      </div>
    );
  }

  const hex = accentHex[fn.accent];
  const resources = content?.resources ?? [];
  const visibleResources = resources.filter((r) => filterKinds[filter].includes(r.kind));

  // Hide filter chips if there's nothing to filter (one or zero resources)
  const showFilter = resources.length > 1;

  return (
    <article className="max-w-4xl mx-auto px-6 pt-12 pb-24">
      <motion.a
        href="#/"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4 }}
        className="inline-flex items-center gap-2 font-mono text-[11px] text-[#6e7494] hover:text-[#e8ecff] transition-colors mb-12"
      >
        ← all topics
      </motion.a>

      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex items-center gap-3 mb-3">
          <span
            className="font-display text-3xl"
            style={{ color: hex, textShadow: `0 0 16px ${hex}66` }}
          >
            {fn.glyph}
          </span>
          <span className="font-mono text-[11px] text-[#6e7494] uppercase tracking-wider">
            topic
          </span>
        </div>

        <h1 className="font-display text-4xl md:text-6xl font-semibold tracking-tight leading-[1.05] text-[#e8ecff] mb-5">
          {fn.name}
        </h1>

        <p className="text-[#c4cae8] text-lg leading-relaxed max-w-2xl">
          {fn.thesis}
        </p>
      </motion.div>

      {resources.length > 0 ? (
        <section className="mt-16">
          {showFilter && (
            <div className="flex items-center gap-2 mb-6">
              {(['all', 'strategy', 'toolkit'] as Filter[]).map((f) => {
                const isActive = filter === f;
                const count = resources.filter((r) => filterKinds[f].includes(r.kind)).length;
                return (
                  <button
                    key={f}
                    type="button"
                    onClick={() => setFilter(f)}
                    disabled={count === 0}
                    className={`font-mono text-[11px] uppercase tracking-wider px-3 py-1.5 rounded border transition-colors ${
                      count === 0 ? 'cursor-default opacity-30' : 'cursor-pointer'
                    }`}
                    style={{
                      color: isActive ? hex : '#9097b8',
                      borderColor: isActive ? `${hex}88` : '#6e749433',
                      background: isActive ? `${hex}15` : 'transparent',
                    }}
                  >
                    {filterLabel[f]} <span className="opacity-50 ml-1">{count}</span>
                  </button>
                );
              })}
            </div>
          )}
          <div className="grid md:grid-cols-2 gap-3">
            <AnimatePresence mode="popLayout">
              {visibleResources.map((r, i) => (
                <ResourceCard key={r.name} resource={r} domainHex={hex} delay={i * 0.04} />
              ))}
            </AnimatePresence>
          </div>
          {visibleResources.length === 0 && (
            <div className="mt-4 text-center font-mono text-[11px] text-[#6e7494] py-8">
              nothing under {filterLabel[filter]} yet
            </div>
          )}
        </section>
      ) : (
        <motion.section
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-16 rounded-xl border border-dashed border-[#6e749433] bg-[#0a0d20]/40 backdrop-blur-sm p-10 text-center"
        >
          <div className="font-mono text-[10px] tracking-wider uppercase text-[#6e7494]">
            apps & tools coming
          </div>
        </motion.section>
      )}

      <div className="mt-20 pt-8 border-t border-[#6e749422] flex items-center justify-between">
        <a
          href="#/"
          className="font-mono text-[11px] text-[#6e7494] hover:text-[#e8ecff] transition-colors"
        >
          ← all topics
        </a>
        <a
          href="https://linkedin.com/in/tannguyen281"
          target="_blank"
          rel="noreferrer"
          className="font-mono text-[11px] text-[#6e7494] hover:text-[#e8ecff] transition-colors"
        >
          linkedin ↗
        </a>
      </div>
    </article>
  );
}

const kindLabel: Record<ResourceKind, string> = {
  app: 'app',
  tool: 'tool',
  'ai-solution': 'ai solution',
  strategy: 'strategy',
  guide: 'guide',
  reference: 'reference',
};

const kindGlyph: Record<ResourceKind, string> = {
  app: '◆',
  tool: '⌬',
  'ai-solution': '◊',
  strategy: '✦',
  guide: '◐',
  reference: '⬡',
};

type LinkInfo = {
  kind: 'external' | 'download' | 'internal' | 'none';
  cta: string;
  openInNewTab: boolean;
};

function classifyLink(url: string | undefined): LinkInfo {
  if (!url) return { kind: 'none', cta: 'in progress', openInNewTab: false };
  if (/^https?:\/\//.test(url)) return { kind: 'external', cta: 'open ↗', openInNewTab: true };
  if (url.startsWith('/artifacts/') || /\.(md|pdf|xlsx|csv|json|yaml|yml|zip)$/i.test(url)) {
    return { kind: 'download', cta: 'download ↓', openInNewTab: false };
  }
  if (url.startsWith('#')) return { kind: 'internal', cta: 'read →', openInNewTab: false };
  return { kind: 'external', cta: 'open ↗', openInNewTab: false };
}

type ResourceCardProps = {
  resource: Resource;
  domainHex: string;
  delay: number;
};

function ResourceCard({ resource, domainHex, delay }: ResourceCardProps) {
  const program: Program | undefined = resource.programId
    ? programs.find((p) => p.id === resource.programId)
    : undefined;

  const hex = program ? accentHex[program.accent] : domainHex;
  const glyph = program?.glyph ?? kindGlyph[resource.kind];

  const isShipped = resource.status === 'shipped';
  const openUrl = program?.liveUrl ?? resource.href ?? resource.internalHref;
  const isOpenable = isShipped && !!openUrl;
  const link = classifyLink(openUrl);

  const Wrapper: React.ElementType = isOpenable ? motion.a : motion.div;
  const wrapperProps = isOpenable
    ? {
        href: openUrl,
        target: link.openInNewTab ? '_blank' : undefined,
        rel: link.openInNewTab ? 'noreferrer' : undefined,
        download: link.kind === 'download' ? resource.name : undefined,
      }
    : {};

  return (
    <Wrapper
      {...wrapperProps}
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, delay, ease: [0.2, 0.7, 0.3, 1] }}
      whileHover={isOpenable ? { y: -2 } : {}}
      className={`group relative rounded-xl p-5 overflow-hidden flex flex-col border ${
        isOpenable
          ? 'bg-[#0a0d20]/80 backdrop-blur-sm cursor-pointer'
          : 'bg-[#0a0d20]/40 backdrop-blur-sm cursor-default'
      }`}
      style={{
        borderColor: isShipped ? `${hex}55` : '#6e749433',
        boxShadow: isShipped ? `0 0 0 1px ${hex}22, 0 12px 32px -16px ${hex}33` : 'none',
      }}
    >
      <div className="flex items-start justify-between mb-3 relative z-10">
        <div className="flex items-center gap-2">
          <span
            className="font-display text-xl"
            style={{ color: hex, textShadow: isShipped ? `0 0 12px ${hex}` : 'none' }}
          >
            {glyph}
          </span>
          <span className="font-mono text-[9.5px] uppercase tracking-wider text-[#6e7494]">
            {kindLabel[resource.kind]}
          </span>
        </div>
        <span
          className="font-mono text-[9px] uppercase tracking-wider px-2 py-0.5 rounded border"
          style={{
            color: isShipped ? hex : '#6e7494',
            borderColor: isShipped ? `${hex}55` : '#6e749455',
            background: isShipped ? `${hex}10` : 'transparent',
          }}
        >
          {resource.status}
        </span>
      </div>

      <h4
        className="font-display text-lg font-semibold leading-tight mb-2 relative z-10"
        style={{ color: '#e8ecff' }}
      >
        {resource.name}
      </h4>

      <p className="text-[#9097b8] text-[13px] leading-relaxed relative z-10 flex-1 mb-4">
        {resource.description}
      </p>

      <div
        className="flex items-center justify-between pt-3 border-t relative z-10"
        style={{ borderColor: isShipped ? `${hex}22` : '#6e749422' }}
      >
        <span className="font-mono text-[10px] lowercase" style={{ color: isShipped ? hex : '#6e7494' }}>
          {program ? program.name.toLowerCase() : resource.kind}
        </span>
        <span
          className="font-mono text-[10px] lowercase transition-opacity group-hover:opacity-100"
          style={{
            color: isOpenable ? hex : '#6e7494',
            opacity: isOpenable ? 0.7 : 0.5,
          }}
        >
          {isOpenable ? link.cta : isShipped ? 'no live url yet' : 'in progress'}
        </span>
      </div>
    </Wrapper>
  );
}
