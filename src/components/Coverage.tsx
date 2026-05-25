import { motion } from 'framer-motion';
import { securityFunctions } from '../functions';
import { programs } from '../programs';
import { accentHex } from '../colors';
import { domainHref } from '../useRoute';

export function Coverage() {
  return (
    <section id="coverage" className="relative max-w-6xl mx-auto px-6 py-20 scroll-mt-16">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="font-mono text-[11px] text-[#6e7494] mb-3"
      >
        topics
      </motion.div>
      <motion.h2
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="font-display text-4xl md:text-5xl font-semibold tracking-tight leading-tight mb-4 text-[#e8ecff]"
      >
        What I think about.
      </motion.h2>
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.15 }}
        className="text-[#9097b8] text-base max-w-2xl leading-relaxed mb-3"
      >
        Six domains every modern security leader has to own. Click any to read the strategies, download the templates, and adapt them for your own org.
      </motion.p>
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.25 }}
        className="flex items-center gap-5 font-mono text-[10px] text-[#6e7494] mb-12"
      >
        <span className="flex items-center gap-2">
          <span className="inline-block w-1.5 h-1.5 rounded-full" style={{ background: '#5cf3ff', boxShadow: '0 0 6px #5cf3ff' }} />
          shipped tool inside
        </span>
        <span className="flex items-center gap-2">
          <span className="inline-block w-1.5 h-1.5 rounded-full border border-[#6e7494]" />
          strategy notes
        </span>
      </motion.div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {securityFunctions.map((fn, i) => (
          <FunctionCell key={fn.id} fn={fn} delay={i * 0.05} />
        ))}
      </div>
    </section>
  );
}

type CellProps = {
  fn: typeof securityFunctions[number];
  delay: number;
};

function FunctionCell({ fn, delay }: CellProps) {
  const isShipped = fn.status === 'shipped';
  const isActive = fn.active !== false;
  const hex = accentHex[fn.accent];
  const program = fn.programId ? programs.find((p) => p.id === fn.programId) : undefined;

  const Wrapper: React.ElementType = isActive ? motion.a : motion.div;
  const wrapperProps = isActive ? { href: domainHref(fn.id) } : {};

  return (
    <Wrapper
      {...wrapperProps}
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, delay, ease: [0.2, 0.7, 0.3, 1] }}
      whileHover={isActive ? { y: -2 } : {}}
      className={`group relative rounded-xl p-5 overflow-hidden flex flex-col min-h-[180px] transition-colors text-left border ${
        isActive
          ? 'bg-[#0a0d20]/80 backdrop-blur-sm cursor-pointer'
          : 'bg-[#0a0d20]/30 backdrop-blur-sm cursor-default'
      }`}
      style={{
        borderColor: !isActive ? '#6e749422' : isShipped ? `${hex}55` : '#6e749433',
        boxShadow: isActive && isShipped ? `0 0 0 1px ${hex}22, 0 12px 32px -16px ${hex}33` : 'none',
        opacity: isActive ? 1 : 0.4,
      }}
    >
      <div
        aria-hidden
        className="absolute -top-3 -right-2 select-none pointer-events-none font-display"
        style={{
          color: hex,
          opacity: isShipped ? 0.12 : 0.06,
          fontSize: 110,
          lineHeight: 1,
          textShadow: isShipped ? `0 0 24px ${hex}` : undefined,
        }}
      >
        {fn.glyph}
      </div>

      <div className="flex items-start justify-between mb-3 relative z-10">
        <span
          className="font-display text-xl"
          style={{
            color: isShipped ? hex : '#9097b8',
            textShadow: isShipped ? `0 0 12px ${hex}` : 'none',
          }}
        >
          {fn.glyph}
        </span>
        <span
          className="inline-block w-2 h-2 rounded-full mt-1.5"
          style={{
            background: isShipped ? hex : 'transparent',
            border: isShipped ? 'none' : '1px solid #6e749466',
            boxShadow: isShipped ? `0 0 8px ${hex}` : 'none',
          }}
        />
      </div>

      <h3
        className="font-display text-base md:text-lg font-semibold leading-tight mb-2 relative z-10"
        style={{ color: '#e8ecff' }}
      >
        {fn.name}
      </h3>

      <p className="text-[#9097b8] text-[12.5px] leading-relaxed relative z-10 flex-1">
        {fn.thesis}
      </p>

      <div
        className="mt-3 pt-3 border-t flex items-center justify-between relative z-10"
        style={{ borderColor: isShipped ? `${hex}22` : '#6e749422' }}
      >
        <span className="font-mono text-[10px] lowercase" style={{ color: isShipped && isActive ? hex : '#6e7494' }}>
          {isActive ? (program ? program.name.toLowerCase() : 'notes') : 'in progress'}
        </span>
        <span
          className="font-mono text-[10px] lowercase opacity-60 group-hover:opacity-100 transition-opacity"
          style={{ color: isActive ? (isShipped ? hex : '#9097b8') : '#6e7494' }}
        >
          {isActive ? 'open →' : 'coming'}
        </span>
      </div>
    </Wrapper>
  );
}
