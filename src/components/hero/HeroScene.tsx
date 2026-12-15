import { motion } from 'framer-motion';
import LiveDesk from './LiveDesk';

/* Hero visual: the photographic AI workspace, brought to life by LiveDesk, with floating glass panels on top. aria-hidden. */

const float = (delay: number, distance = 10) => ({
  animate: { y: [0, -distance, 0] },
  transition: { duration: 6, repeat: Infinity, ease: 'easeInOut' as const, delay },
});

const CodePanel = () => (
  <div className="space-y-1.5 font-mono text-[8px] leading-none text-sky-100/90">
    <div><span className="text-violet-300">async def</span> retrieve(q):</div>
    <div className="pl-3">dense = <span className="text-sky-300">chroma</span>.query(q)</div>
    <div className="pl-3">sparse = <span className="text-sky-300">bm25</span>.top_k(q)</div>
    <div className="pl-3"><span className="text-violet-300">return</span> rerank(dense, sparse)</div>
  </div>
);

const BarsPanel = () => (
  <div className="flex h-10 items-end gap-1">
    {[40, 65, 50, 80, 62, 92, 74].map((h, i) => (
      <motion.span
        key={i}
        className="w-2 rounded-sm bg-gradient-to-t from-blue-500 to-cyan-300"
        initial={{ height: '10%' }}
        animate={{ height: [`${h * 0.6}%`, `${h}%`, `${h * 0.6}%`] }}
        transition={{ duration: 3, repeat: Infinity, delay: i * 0.2, ease: 'easeInOut' }}
      />
    ))}
  </div>
);

const HeroScene = () => (
  <div aria-hidden="true" className="relative h-full min-h-[340px] w-full select-none sm:min-h-[460px]">
    {/* photographic workspace, faded into the page on the left and bottom */}
    <div className="absolute inset-0 [mask-image:linear-gradient(to_bottom,transparent,black_16%,black_70%,transparent),linear-gradient(to_right,transparent,black_10%,black_90%,transparent)] [mask-composite:intersect] [-webkit-mask-composite:source-in] lg:[mask-image:linear-gradient(to_bottom,black_70%,transparent),linear-gradient(to_right,transparent,black_28%)]">
      <LiveDesk className="transition-[filter] duration-500 dark:brightness-[0.55] dark:saturate-[1.2]" />
      <div className="absolute inset-0 bg-gradient-to-r from-background/70 via-transparent to-transparent dark:from-background/80 dark:via-background/20" />
    </div>

    {/* neon sign */}
    <motion.div
      {...float(0.4, 6)}
      className="absolute right-[5%] top-[16%] w-[clamp(7.5rem,16vw,11rem)] rounded-2xl border border-white/10 bg-[hsl(234_60%_10%/0.92)] px-3 py-3 shadow-2xl shadow-indigo-900/40"
    >
      <p
        className="text-center font-['Caveat',cursive] text-[clamp(1.1rem,2.2vw,1.75rem)] font-bold leading-[1.05] text-sky-200"
        style={{ textShadow: '0 0 6px #5ab8ff, 0 0 16px #3d7bff, 0 0 28px #6a4bff' }}
      >
        Dream
        <br />
        Build
        <br />
        Innovate
      </p>
    </motion.div>

    {/* floating glass data panels */}
    <motion.div {...float(0)} className="absolute left-[14%] top-[20%] hidden w-[clamp(11rem,18vw,14rem)] rounded-2xl border border-sky-200/40 bg-[hsl(230_80%_25%/0.72)] p-3 shadow-xl shadow-blue-900/25 backdrop-blur-md sm:block">
      <p className="mb-2 text-[8px] font-semibold uppercase tracking-wider text-sky-200/90">hybrid_retrieval.py</p>
      <CodePanel />
    </motion.div>
    <motion.div {...float(1.2)} className="absolute bottom-[22%] left-[20%] hidden w-[clamp(7rem,10vw,8.5rem)] rounded-2xl border border-sky-200/40 bg-[hsl(230_80%_25%/0.72)] p-3 shadow-xl shadow-blue-900/25 backdrop-blur-md sm:block">
      <p className="mb-1 text-[8px] font-semibold uppercase tracking-wider text-sky-200/90">Recall@k</p>
      <BarsPanel />
    </motion.div>
    <motion.div {...float(0.8, 8)} className="absolute bottom-[30%] right-[6%] hidden w-[clamp(7.5rem,11vw,9.5rem)] rounded-2xl border border-sky-200/40 bg-[hsl(230_80%_25%/0.72)] p-3 shadow-xl shadow-blue-900/25 backdrop-blur-md sm:block">
      <p className="text-[8px] font-semibold uppercase tracking-wider text-sky-200/90">Agents online</p>
      <p className="mt-1 text-lg font-extrabold text-white">
        6<span className="text-xs font-semibold text-emerald-300"> ● live</span>
      </p>
      <div className="mt-1 h-1 w-full overflow-hidden rounded-full bg-white/10">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-cyan-300 to-violet-400"
          animate={{ width: ['30%', '92%', '30%'] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>
    </motion.div>
  </div>
);

export default HeroScene;
