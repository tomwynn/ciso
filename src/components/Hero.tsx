import { motion } from 'framer-motion';
import { Constellation } from './Constellation';

export function Hero() {
  return (
    <header className="relative max-w-6xl mx-auto px-6 pt-20 pb-20 md:pt-28 md:pb-24">
      <div className="grid md:grid-cols-[1fr_auto] gap-10 md:gap-14 items-center">
        <div>
          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="font-display text-5xl md:text-7xl font-semibold tracking-tight leading-[1.05] text-[#e8ecff] mb-5"
          >
            Tan Nguyen
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-[#9097b8] text-lg md:text-xl leading-relaxed max-w-md mb-6"
          >
            Notes and working software on running security.
          </motion.p>

          <motion.a
            href="https://linkedin.com/in/tannguyen281"
            target="_blank"
            rel="noreferrer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="inline-flex items-center gap-2 font-mono text-xs text-[#6e7494] hover:text-[#9097b8] transition-colors"
          >
            <span>linkedin.com/in/tannguyen281</span>
            <span className="text-[10px]">↗</span>
          </motion.a>
        </div>

        <Constellation />
      </div>
    </header>
  );
}
