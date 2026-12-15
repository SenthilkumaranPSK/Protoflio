import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView } from 'framer-motion';
import { prefersReduced } from '@/hooks/use-fx';

/** Ticks 0..steps-1 forever while the element is on screen (frozen at the last step on reduced motion). */
const useLoop = (steps: number, ms: number) => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: '-10% 0px' });
  const [tick, setTick] = useState(0);
  useEffect(() => {
    if (prefersReduced()) {
      setTick(steps - 1);
      return;
    }
    if (!inView) return;
    const id = window.setInterval(() => setTick((t) => (t + 1) % steps), ms);
    return () => window.clearInterval(id);
  }, [inView, steps, ms]);
  return { ref, tick };
};

const Screen = ({ children, className = '' }: { children: React.ReactNode; className?: string }) => (
  <div className={`relative flex h-[18rem] flex-col justify-center overflow-hidden rounded-2xl border border-border/70 bg-gradient-to-br from-secondary/80 to-card p-4 sm:h-[19rem] ${className}`}>
    <div>{children}</div>
  </div>
);

/* 1 ─ Hybrid retrieval: dense + BM25 candidates merge, reranker reorders, top-3 get citations. */
const chunks = [
  { id: 'a', text: 'Savings rate = income − spend', src: 'dense', score: 0.91 },
  { id: 'b', text: 'Goal: ₹ target by 2030', src: 'bm25', score: 0.84 },
  { id: 'c', text: 'EPF passbook summary', src: 'dense', score: 0.62 },
  { id: 'd', text: 'Monthly SIP schedule', src: 'bm25', score: 0.77 },
  { id: 'e', text: 'Credit card statement', src: 'bm25', score: 0.31 },
];
export const RetrievalDemo = () => {
  const { ref, tick } = useLoop(5, 1500); // 0 query · 1 candidates · 2 merged · 3 reranked · 4 cited
  const query = 'am I saving enough for my goal?';
  const ordered = tick >= 3 ? [...chunks].sort((x, y) => y.score - x.score) : chunks;
  return (
    <div ref={ref}>
      <Screen>
        <div className="flex items-center gap-2 rounded-xl border border-border bg-card px-3 py-2 font-mono text-[11px] shadow-sm">
          <span className="text-primary">?</span>
          <span className="truncate text-foreground">{query}</span>
          {tick >= 1 && <span className="ml-auto shrink-0 rounded-md bg-primary/10 px-1.5 text-[9px] font-bold text-primary">rewritten</span>}
        </div>
        <div className="mt-3 flex gap-2 font-mono text-[9px] font-bold uppercase tracking-wider">
          <span className={`rounded-md px-2 py-0.5 transition-colors ${tick >= 1 ? 'bg-sky-500/15 text-sky-600 dark:text-sky-300' : 'text-muted-foreground'}`}>dense · chroma</span>
          <span className={`rounded-md px-2 py-0.5 transition-colors ${tick >= 1 ? 'bg-amber-500/15 text-amber-600 dark:text-amber-300' : 'text-muted-foreground'}`}>sparse · bm25</span>
          <span className={`ml-auto rounded-md px-2 py-0.5 transition-colors ${tick >= 3 ? 'bg-violet-500/15 text-violet-600 dark:text-violet-300' : 'text-muted-foreground'}`}>cross-encoder</span>
        </div>
        <motion.ul layout className="mt-2 space-y-1.5">
          <AnimatePresence>
            {tick >= 1 &&
              ordered.map((c, i) => {
                const top = tick >= 3 && i < 3;
                const dim = tick >= 3 && i >= 3;
                return (
                  <motion.li
                    layout
                    key={c.id}
                    initial={{ opacity: 0, x: c.src === 'dense' ? -30 : 30 }}
                    animate={{ opacity: dim ? 0.35 : 1, x: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ type: 'spring', stiffness: 260, damping: 26, delay: tick === 1 ? i * 0.08 : 0 }}
                    className={`flex items-center gap-2 rounded-lg border px-2.5 py-1.5 text-[11px] ${
                      top ? 'border-primary/40 bg-card shadow-sm' : 'border-border/70 bg-card/60'
                    }`}
                  >
                    <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${c.src === 'dense' ? 'bg-sky-500' : 'bg-amber-500'}`} />
                    <span className="truncate text-foreground">{c.text}</span>
                    {tick >= 3 && <span className="ml-auto shrink-0 font-mono text-[10px] text-muted-foreground">{c.score.toFixed(2)}</span>}
                    {tick >= 4 && top && (
                      <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} className="shrink-0 rounded bg-gradient-to-r from-blue-500 to-violet-500 px-1 font-mono text-[9px] font-bold text-white">
                        [{i + 1}]
                      </motion.span>
                    )}
                  </motion.li>
                );
              })}
          </AnimatePresence>
        </motion.ul>
        {tick >= 4 && (
          <motion.p initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="mt-3 rounded-lg bg-emerald-500/10 px-3 py-1.5 text-[11px] font-medium text-emerald-700 dark:text-emerald-300">
            ✓ answer grounded in sources [1][2][3]
          </motion.p>
        )}
      </Screen>
    </div>
  );
};

/* 2 ─ Agent tool-calling over MCP. */
const tools = ['net_worth()', 'epf_balance()', 'credit_report()'];
export const AgentDemo = () => {
  const { ref, tick } = useLoop(6, 1000); // 0 ask · 1-3 tools · 4 answer · 5 hold
  return (
    <div ref={ref}>
      <Screen>
        <div className="max-w-[80%] rounded-2xl rounded-bl-sm bg-card px-3 py-2 text-[11px] text-foreground shadow-sm">Am I on track to retire at 50?</div>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {tools.map((t, i) => (
            <motion.span
              key={t}
              animate={{ opacity: tick >= i + 1 ? 1 : 0.3, scale: tick === i + 1 ? 1.08 : 1 }}
              className={`rounded-md border px-1.5 py-0.5 font-mono text-[10px] ${
                tick >= i + 1 ? 'border-violet-400/50 bg-violet-500/10 text-violet-700 dark:text-violet-300' : 'border-border text-muted-foreground'
              }`}
            >
              {tick > i + 1 ? '✓ ' : tick === i + 1 ? '⟳ ' : ''}
              {t}
            </motion.span>
          ))}
        </div>
        <AnimatePresence>
          {tick >= 4 && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="ml-auto mt-2 max-w-[85%] rounded-2xl rounded-br-sm bg-gradient-to-r from-blue-600 to-violet-600 px-3 py-2 text-[11px] text-white"
            >
              Based on your live data, you’re ahead on EPF — boost SIPs to close the gap.
            </motion.div>
          )}
        </AnimatePresence>
      </Screen>
    </div>
  );
};

/* 3 ─ Instance segmentation: a scan line assigns each nucleus its own mask colour. */
const cells = [
  [22, 30, 11], [44, 24, 9], [62, 40, 12], [34, 58, 10], [54, 66, 9], [78, 26, 8], [80, 60, 11], [16, 72, 8],
];
const palette = ['#3b82f6', '#8b5cf6', '#06b6d4', '#ec4899', '#10b981', '#f59e0b', '#6366f1', '#14b8a6'];
export const VisionDemo = () => {
  const { ref, tick } = useLoop(10, 300);
  const scan = (tick / 9) * 100;
  return (
    <div ref={ref}>
      <Screen>
        <svg viewBox="0 0 100 90" className="h-36 w-full" aria-hidden="true">
          <rect width="100" height="90" rx="6" className="fill-slate-900" />
          {cells.map(([x, y, r], i) => {
            const lit = x < scan;
            return (
              <g key={i}>
                <circle cx={x} cy={y} r={r} fill={lit ? palette[i] : '#64748b'} opacity={lit ? 0.55 : 0.35} style={{ transition: 'all .35s' }} />
                <circle cx={x} cy={y} r={r} fill="none" stroke={lit ? '#fff' : 'transparent'} strokeWidth="0.8" style={{ transition: 'all .35s' }} />
              </g>
            );
          })}
          <line x1={scan} x2={scan} y1="0" y2="90" stroke="#22d3ee" strokeWidth="0.8" style={{ filter: 'drop-shadow(0 0 2px #22d3ee)', transition: 'x1 .3s linear, x2 .3s linear' }} />
        </svg>
        <p className="mt-2 font-mono text-[10px] text-muted-foreground">
          watershed seeds → <span className="text-foreground">{cells.filter(([x]) => x < scan).length}</span> instances · Dice · IoU · F1
        </p>
      </Screen>
    </div>
  );
};

/* 4 ─ API traffic with auth + rate limiting. */
const reqs = [
  { m: 'POST', p: '/v1/forecast', s: 200 },
  { m: 'GET', p: '/v1/models/latest', s: 200 },
  { m: 'POST', p: '/v1/forecast', s: 401 },
  { m: 'POST', p: '/v1/forecast', s: 200 },
  { m: 'POST', p: '/v1/forecast', s: 429 },
  { m: 'GET', p: '/healthz', s: 200 },
];
export const ApiDemo = () => {
  const { ref, tick } = useLoop(reqs.length * 3, 700);
  const shown = Array.from({ length: 4 }, (_, k) => reqs[(tick - k + reqs.length * 3) % reqs.length]).reverse();
  return (
    <div ref={ref}>
      <Screen className="bg-none !bg-[hsl(234_55%_9%)]">
        <ul className="space-y-1.5 font-mono text-[10px]">
          {shown.map((r, i) => (
            <motion.li key={`${tick}-${i}`} initial={i === 3 ? { opacity: 0, y: 6 } : false} animate={{ opacity: 1, y: 0 }} className="flex gap-2 text-slate-300">
              <span className="w-8 text-sky-300">{r.m}</span>
              <span className="flex-1 truncate">{r.p}</span>
              <span className={r.s === 200 ? 'text-emerald-300' : r.s === 429 ? 'text-amber-300' : 'text-rose-300'}>{r.s}</span>
            </motion.li>
          ))}
        </ul>
        <div className="mt-3 flex gap-2 font-mono text-[9px]">
          <span className="rounded bg-emerald-400/15 px-1.5 py-0.5 text-emerald-300">x-api-key ✓</span>
          <span className="rounded bg-amber-400/15 px-1.5 py-0.5 text-amber-300">rate-limit / client</span>
          <span className="rounded bg-sky-400/15 px-1.5 py-0.5 text-sky-300">pydantic v2</span>
        </div>
      </Screen>
    </div>
  );
};

/* 5 ─ Schema migrations ticking to 018 with zero data loss. */
export const DataDemo = () => {
  const { ref, tick } = useLoop(19, 260);
  const n = Math.max(1, tick);
  return (
    <div ref={ref}>
      <Screen>
        <div className="flex items-end justify-between">
          <div>
            <p className="font-mono text-[10px] text-muted-foreground">prisma migrate deploy</p>
            <p className="text-3xl font-extrabold tabular-nums text-foreground">{String(n).padStart(3, '0')}</p>
          </div>
          <p className="rounded-md bg-emerald-500/10 px-2 py-1 font-mono text-[10px] font-bold text-emerald-700 dark:text-emerald-300">rows lost: 0</p>
        </div>
        <div className="mt-3 grid grid-cols-9 gap-1">
          {Array.from({ length: 18 }, (_, i) => (
            <span key={i} className={`h-3 rounded-sm transition-colors duration-200 ${i < n ? 'bg-gradient-to-r from-blue-500 to-violet-500' : 'bg-muted'}`} />
          ))}
        </div>
        <p className="mt-3 font-mono text-[10px] text-muted-foreground">paise integers · append-only audit log · daily backups</p>
      </Screen>
    </div>
  );
};

/* 6 ─ CI pipeline. */
const ci = ['lint', 'pytest', 'hypothesis', 'docker build', 'deploy'];
export const CiDemo = () => {
  const { ref, tick } = useLoop(ci.length + 2, 750);
  return (
    <div ref={ref}>
      <Screen>
        <p className="font-mono text-[10px] text-muted-foreground">github-actions · main</p>
        <ol className="mt-3 space-y-2">
          {ci.map((s, i) => {
            const done = tick > i;
            const run = tick === i;
            return (
              <li key={s} className="flex items-center gap-2 text-[11px]">
                <span
                  className={`flex h-4 w-4 items-center justify-center rounded-full text-[9px] font-bold text-white transition-colors ${
                    done ? 'bg-emerald-500' : run ? 'animate-pulse bg-amber-400' : 'bg-muted'
                  }`}
                >
                  {done ? '✓' : ''}
                </span>
                <span className={done || run ? 'font-semibold text-foreground' : 'text-muted-foreground'}>{s}</span>
                <span className="ml-auto h-1 w-16 overflow-hidden rounded-full bg-muted">
                  <span className={`block h-full rounded-full bg-emerald-500 transition-all duration-700 ${done ? 'w-full' : run ? 'w-1/2' : 'w-0'}`} />
                </span>
              </li>
            );
          })}
        </ol>
      </Screen>
    </div>
  );
};
