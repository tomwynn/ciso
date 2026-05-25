import { motion } from 'framer-motion';

const principles: { num: string; rule: string; gloss: string; accent: string }[] = [
  {
    num: '01',
    rule: 'Scenario over inventory.',
    gloss:
      'Scoring by what an attacker would actually chain beats counting findings by severity. Triage should flow from impact.',
    accent: '#5cf3ff',
  },
  {
    num: '02',
    rule: 'Map controls once.',
    gloss:
      'One control library, every auditor. Quality grades on every mapping so vague answers can’t slide past.',
    accent: '#ffce5c',
  },
  {
    num: '03',
    rule: 'Patterns retire findings.',
    gloss:
      'Fix the class, ship the rule. The next pentest finds fewer of the same things. Security gets cheaper to run.',
    accent: '#ff5cf2',
  },
  {
    num: '04',
    rule: 'Working software beats slides.',
    gloss:
      'If I can’t click into it, I haven’t really done it. That’s the bar I try to hold my own work to.',
    accent: '#9d6cff',
  },
];

export function OperatingModel() {
  return (
    <section id="operating-model" className="relative max-w-6xl mx-auto px-6 py-20 scroll-mt-16">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="font-mono text-[11px] text-[#6e7494] mb-3"
      >
        principles
      </motion.div>
      <motion.h2
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="font-display text-4xl md:text-5xl font-semibold tracking-tight leading-tight mb-4 text-[#e8ecff]"
      >
        How I think.
      </motion.h2>
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.15 }}
        className="text-[#9097b8] text-base max-w-2xl leading-relaxed mb-12"
      >
        A few rules I keep coming back to.
      </motion.p>

      <div className="grid md:grid-cols-2 gap-px bg-[#6e749422] rounded-2xl overflow-hidden border border-[#6e749422]">
        {principles.map((p, i) => (
          <motion.div
            key={p.num}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="bg-[#0a0d20]/80 backdrop-blur-sm p-8 group hover:bg-[#11152e]/80 transition-colors"
          >
            <div
              className="font-mono text-[11px] mb-3"
              style={{ color: p.accent }}
            >
              {p.num}
            </div>
            <div className="font-display text-2xl md:text-3xl font-semibold leading-tight text-[#e8ecff] mb-2">
              {p.rule}
            </div>
            <div className="text-[#9097b8] text-sm leading-relaxed">{p.gloss}</div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
