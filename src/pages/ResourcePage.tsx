import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { securityFunctions } from '../functions';
import { accentHex } from '../colors';
import { domainContent, type ResourceKind } from '../domains';
import { domainHref } from '../useRoute';

type Props = { domainId: string; resourceId: string };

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

type LoadState =
  | { kind: 'loading' }
  | { kind: 'ok'; content: string }
  | { kind: 'missing' };

export function ResourcePage({ domainId, resourceId }: Props) {
  const fn = securityFunctions.find((f) => f.id === domainId);
  const content = domainContent[domainId];
  const expectedHref = `#/d/${domainId}/${resourceId}`;
  const resource = content?.resources?.find((r) => r.internalHref === expectedHref);

  const [state, setState] = useState<LoadState>({ kind: 'loading' });

  useEffect(() => {
    let cancelled = false;
    setState({ kind: 'loading' });
    fetch(`/strategies/${domainId}/${resourceId}.md`)
      .then((r) => {
        if (!r.ok) throw new Error(String(r.status));
        return r.text();
      })
      .then((text) => {
        if (!cancelled) setState({ kind: 'ok', content: text });
      })
      .catch(() => {
        if (!cancelled) setState({ kind: 'missing' });
      });
    return () => {
      cancelled = true;
    };
  }, [domainId, resourceId]);

  if (!fn) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-32 text-center">
        <div className="font-mono text-[11px] text-[#6e7494] mb-4">404</div>
        <h1 className="font-display text-3xl text-[#e8ecff] mb-3">Topic not found.</h1>
        <a href="#/" className="font-mono text-xs text-[#5cf3ff] hover:text-[#e8ecff]">← back to topics</a>
      </div>
    );
  }

  const hex = accentHex[fn.accent];
  const kind = resource?.kind ?? 'strategy';
  const name = resource?.name ?? resourceId.replace(/-/g, ' ');

  return (
    <article className="max-w-3xl mx-auto px-6 pt-12 pb-24">
      {/* breadcrumb */}
      <motion.nav
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4 }}
        className="flex items-center gap-2 font-mono text-[11px] text-[#6e7494] mb-12"
      >
        <a href="#/" className="hover:text-[#e8ecff] transition-colors">all topics</a>
        <span>›</span>
        <a href={domainHref(domainId)} className="hover:text-[#e8ecff] transition-colors">
          {fn.name.toLowerCase()}
        </a>
      </motion.nav>

      {/* header */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex items-center gap-3 mb-3">
          <span
            className="font-display text-2xl"
            style={{ color: hex, textShadow: `0 0 14px ${hex}66` }}
          >
            {kindGlyph[kind]}
          </span>
          <span className="font-mono text-[11px] text-[#6e7494] uppercase tracking-wider">
            {kindLabel[kind]}
          </span>
        </div>

        <h1 className="font-display text-4xl md:text-5xl font-semibold tracking-tight leading-[1.05] text-[#e8ecff] mb-8 capitalize">
          {name}
        </h1>
      </motion.div>

      {/* body */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.15 }}
      >
        {state.kind === 'loading' && (
          <p className="font-mono text-[11px] text-[#6e7494]">loading…</p>
        )}
        {state.kind === 'missing' && (
          <div className="rounded-xl border border-dashed border-[#6e749433] bg-[#0a0d20]/40 backdrop-blur-sm p-8">
            <div className="font-mono text-[10px] tracking-wider uppercase text-[#6e7494] mb-3">
              not written yet
            </div>
            <p className="text-[#9097b8] text-sm leading-relaxed mb-4">
              No file at <code className="font-mono text-[#c4cae8] bg-[#11152e] px-1.5 py-0.5 rounded">public/strategies/{domainId}/{resourceId}.md</code> yet.
            </p>
            <p className="text-[#9097b8] text-sm leading-relaxed">
              Drop a markdown file there with the same name and it'll render here automatically.
            </p>
          </div>
        )}
        {state.kind === 'ok' && (
          <div className="markdown-body">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>{state.content}</ReactMarkdown>
          </div>
        )}
      </motion.section>

      {/* footer */}
      <div className="mt-20 pt-8 border-t border-[#6e749422] flex items-center justify-between">
        <a
          href={domainHref(domainId)}
          className="font-mono text-[11px] text-[#6e7494] hover:text-[#e8ecff] transition-colors"
        >
          ← back to {fn.name.toLowerCase()}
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
