import { motion } from 'framer-motion';

const links = [
  { href: '#coverage', label: 'Topics' },
  { href: '#operating-model', label: 'Principles' },
];

export function Nav() {
  return (
    <motion.nav
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="sticky top-0 z-50 backdrop-blur-md bg-[#050714]/70 border-b border-[#6e749422]"
    >
      <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
        <a href="#top" className="font-display text-base text-[#e8ecff]">
          Tan Nguyen
        </a>
        <div className="hidden md:flex items-center gap-7">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="font-mono text-[11px] text-[#9097b8] hover:text-[#e8ecff] transition-colors"
            >
              {l.label}
            </a>
          ))}
        </div>
      </div>
    </motion.nav>
  );
}
