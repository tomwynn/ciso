import { motion } from 'framer-motion';
import type { Program } from '../programs';
import { accentHex } from '../colors';

type Props = { program: Program; delay?: number };

const statusLabel: Record<Program['status'], string> = {
  live: 'LIVE',
  demo: 'DEMO',
  internal: 'INTERNAL',
};

export function ProgramTile({ program, delay = 0 }: Props) {
  const hex = accentHex[program.accent];
  const isInternal = program.status === 'internal';

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.55, delay, ease: [0.2, 0.7, 0.3, 1] }}
      whileHover={{ y: -6 }}
      className="group relative rounded-2xl border bg-[#0a0d20]/70 backdrop-blur-md p-7 overflow-hidden flex flex-col"
      style={{
        borderColor: `${hex}33`,
        boxShadow: `0 0 0 1px ${hex}11, 0 20px 40px -20px ${hex}22`,
      }}
    >
      {/* corner glyph watermark */}
      <div
        aria-hidden
        className="absolute -top-6 -right-4 select-none pointer-events-none font-display"
        style={{
          color: hex,
          opacity: 0.1,
          fontSize: 180,
          lineHeight: 1,
          textShadow: `0 0 32px ${hex}`,
        }}
      >
        {program.glyph}
      </div>

      {/* on-hover accent line at the top */}
      <motion.div
        aria-hidden
        className="absolute top-0 left-0 right-0 h-px origin-left"
        style={{ background: `linear-gradient(90deg, transparent, ${hex}, transparent)` }}
        initial={{ scaleX: 0.3, opacity: 0.4 }}
        whileHover={{ scaleX: 1, opacity: 1 }}
        transition={{ duration: 0.4 }}
      />

      {/* status + domain row */}
      <div className="flex items-center justify-between mb-5 relative z-10">
        <span
          className="font-mono text-[9.5px] tracking-[0.28em] uppercase"
          style={{ color: hex }}
        >
          {program.domain}
        </span>
        <span
          className="font-mono text-[9px] tracking-[0.22em] px-2 py-0.5 rounded border"
          style={{
            color: isInternal ? '#6e7494' : hex,
            borderColor: isInternal ? '#6e749455' : `${hex}55`,
            background: isInternal ? 'transparent' : `${hex}10`,
          }}
        >
          {statusLabel[program.status]}
        </span>
      </div>

      {/* name */}
      <h3
        className="font-display text-4xl font-semibold tracking-tight mb-2 relative z-10"
        style={{ color: hex, textShadow: `0 0 24px ${hex}55` }}
      >
        {program.name}
      </h3>

      {/* tagline */}
      <p className="text-[#c4cae8] text-base leading-snug mb-5 relative z-10">
        {program.tagline}
      </p>

      {/* KPIs */}
      <div className="grid grid-cols-3 gap-4 mb-5 pt-4 border-t relative z-10" style={{ borderColor: `${hex}22` }}>
        {program.kpis.map((kpi) => (
          <div key={kpi.label}>
            <div className="font-display text-xl font-semibold text-[#e8ecff] leading-tight">
              {kpi.value}
            </div>
            <div className="font-mono text-[9px] tracking-[0.18em] uppercase text-[#6e7494] mt-1 leading-tight">
              {kpi.label}
            </div>
          </div>
        ))}
      </div>

      {/* thesis */}
      <p className="text-[#9097b8] text-[13.5px] leading-relaxed mb-6 relative z-10 flex-1">
        {program.thesis}
      </p>

      {/* links — render only what's present; absent fields → no button */}
      <div className="flex flex-wrap gap-2 relative z-10 min-h-[36px]">
        {program.liveUrl && (
          <TileLink href={program.liveUrl} accent={hex} label="Open demo ↗" primary />
        )}
        {program.sourceUrl && (
          <TileLink href={program.sourceUrl} accent={hex} label="Source ↗" />
        )}
        {!program.liveUrl && !program.sourceUrl && (
          <span
            className="font-mono text-[10px] tracking-[0.18em] uppercase px-3 py-2 text-[#6e7494]"
            style={{ opacity: 0.7 }}
          >
            {isInternal ? 'internal only' : 'not yet deployed'}
          </span>
        )}
      </div>
    </motion.article>
  );
}

function TileLink({ href, accent, label, primary }: { href: string; accent: string; label: string; primary?: boolean }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="font-mono text-[10px] tracking-[0.18em] uppercase px-3 py-2 rounded border transition-colors"
      style={{
        color: accent,
        borderColor: `${accent}${primary ? '88' : '55'}`,
        background: primary ? `${accent}10` : 'transparent',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.background = `${accent}22`;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.background = primary ? `${accent}10` : 'transparent';
      }}
    >
      {label}
    </a>
  );
}
