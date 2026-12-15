import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import type { FlowStep } from '@/data/portfolio';
import { prefersReduced } from '@/hooks/use-fx';

/**
 * Animated pipeline: each stage lights up in turn while a data packet travels the
 * connector to the next one. Horizontal from `sm`, vertical on phones.
 */
const FlowDiagram = ({ steps, tone = 'light', interval = 1300 }: { steps: FlowStep[]; tone?: 'light' | 'dark'; interval?: number }) => {
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (prefersReduced()) return;
    const id = window.setInterval(() => setActive((a) => (a + 1) % (steps.length + 1)), interval);
    return () => window.clearInterval(id);
  }, [steps.length, interval]);

  const dark = tone === 'dark';

  return (
    <ol className="relative flex flex-col gap-3 sm:flex-row sm:items-stretch sm:gap-0">
      {steps.map((s, i) => {
        const on = i <= active; // `active === steps.length` holds the fully-lit state for one beat
        const current = i === active;
        return (
          <li key={s.label} className="relative flex flex-1 items-center sm:flex-col">
            <motion.div
              animate={{ scale: current ? 1.05 : 1 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              className={`relative z-10 flex w-full items-center gap-3 rounded-2xl border px-3 py-2.5 transition-colors duration-500 sm:w-[92%] sm:flex-col sm:gap-1 sm:px-2 sm:py-3 sm:text-center ${
                on
                  ? dark
                    ? 'border-sky-300/60 bg-white/10 shadow-[0_0_24px_-4px_rgba(96,165,250,0.7)]'
                    : 'border-primary/50 bg-card shadow-[0_10px_30px_-12px_hsl(var(--primary)/0.6)]'
                  : dark
                    ? 'border-white/10 bg-white/[0.03]'
                    : 'border-border bg-card/60'
              }`}
            >
              <span
                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-[11px] font-extrabold transition-colors duration-500 ${
                  on ? 'bg-gradient-to-br from-blue-500 to-violet-500 text-white' : dark ? 'bg-white/10 text-sky-200' : 'bg-primary/10 text-primary'
                }`}
              >
                {i + 1}
              </span>
              <span className="min-w-0">
                <span className={`block text-[13px] font-bold leading-tight ${dark ? 'text-white' : 'text-foreground'}`}>{s.label}</span>
                <span className={`block text-[11px] leading-tight ${dark ? 'text-sky-200/70' : 'text-muted-foreground'}`}>{s.sub}</span>
              </span>
            </motion.div>

            {i < steps.length - 1 && (
              <>
                {/* horizontal connector */}
                <span aria-hidden="true" className={`absolute left-[96%] top-1/2 hidden h-[2px] w-[8%] -translate-y-1/2 sm:block ${dark ? 'bg-white/15' : 'bg-primary/15'}`}>
                  {current && (
                    <motion.span
                      className="absolute top-1/2 h-2 w-2 -translate-y-1/2 rounded-full bg-cyan-400 shadow-[0_0_10px_2px_rgba(34,211,238,0.8)]"
                      initial={{ left: '0%' }}
                      animate={{ left: '100%' }}
                      transition={{ duration: interval / 1000, ease: 'easeInOut' }}
                    />
                  )}
                </span>
                {/* vertical connector */}
                <span aria-hidden="true" className={`absolute left-[1.55rem] top-full h-3 w-[2px] sm:hidden ${dark ? 'bg-white/15' : 'bg-primary/20'}`} />
              </>
            )}
          </li>
        );
      })}
    </ol>
  );
};

export default FlowDiagram;
