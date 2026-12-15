import { useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { ChevronDown, GitBranch, GitCommitHorizontal, GitMerge, Tag } from 'lucide-react';
import { fadeInUp, viewport } from '@/lib/motion';
import { timeline, type TimelineItem } from '@/data/portfolio';

/*
 * Career as a commit history: newest first, like `git log --graph`.
 * Roles are tagged releases on `main`; the degree ran on its own `education`
 * branch alongside the internships and merges back in at graduation.
 */

const Cap = () => (
  <svg viewBox="0 0 160 120" className="h-28 w-36 drop-shadow-[0_18px_24px_rgba(70,80,200,0.35)]" aria-hidden="true">
    <defs>
      <linearGradient id="cap-top" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#3a3f5c" />
        <stop offset="1" stopColor="#14172b" />
      </linearGradient>
      <linearGradient id="scroll" x1="0" x2="1">
        <stop offset="0" stopColor="#fff4e0" />
        <stop offset="1" stopColor="#f1d9b0" />
      </linearGradient>
    </defs>
    <rect x="18" y="84" width="124" height="14" rx="3" fill="#e9ecff" stroke="#c9cff5" />
    <rect x="26" y="72" width="108" height="13" rx="3" fill="#6b5bff" />
    <rect x="34" y="96" width="100" height="14" rx="7" fill="url(#scroll)" stroke="#e2c690" />
    <rect x="80" y="96" width="8" height="14" fill="#7a5cff" />
    <path d="M52 50 v16 c0 6 56 6 56 0 v-16" fill="#1e2238" />
    <path d="M80 18 L140 40 L80 62 L20 40 Z" fill="url(#cap-top)" />
    <path d="M80 40 L126 46 v20" stroke="#f5b93a" strokeWidth="2.5" fill="none" />
    <circle cx="126" cy="70" r="4" fill="#f5b93a" />
    <circle cx="80" cy="40" r="3" fill="#f5b93a" />
  </svg>
);

interface Commit extends TimelineItem {
  hash: string;
  ref: string;
  lane: 0 | 1;
}

// Newest first. Work items become releases v0.1 … v1.0; education is the merge commit.
const work = timeline.filter((t) => t.kind === 'work');
const releaseOf = (t: TimelineItem) => {
  const idx = work.indexOf(t);
  return idx === work.length - 1 ? 'v1.0' : `v0.${idx + 1}`;
};
const hashes = ['9f3c2ad', '4be81d0', 'c71a9e5', '2d6f0b8', 'e08b4c1'];
const commits: Commit[] = [...timeline].reverse().map((t, i) => ({
  ...t,
  hash: hashes[i % hashes.length],
  ref: t.kind === 'education' ? "merge 'education'" : releaseOf(t),
  lane: t.kind === 'education' ? 1 : 0,
}));
const mergeRow = commits.findIndex((c) => c.lane === 1);

const LANE_X = [18, 46]; // px centres inside the 64px graph gutter

const GraphCell = ({ i, c, lit }: { i: number; c: Commit; lit: boolean }) => {
  const last = i === commits.length - 1;
  const branchActive = i >= mergeRow; // education lane runs from the merge row to the bottom
  return (
    <div className="relative w-16 shrink-0" aria-hidden="true">
      {/* main lane */}
      <span className="absolute bottom-0 top-0 w-[3px] -translate-x-1/2 rounded-full bg-primary/15" style={{ left: LANE_X[0] }} />
      {/* education lane */}
      {branchActive && (
        <span
          className="absolute bottom-0 w-[3px] -translate-x-1/2 rounded-full bg-violet-400/40"
          style={{ left: LANE_X[1], top: i === mergeRow ? 28 : 0 }}
        />
      )}
      {/* merge curve: education → main */}
      {i === mergeRow && (
        <svg className="absolute left-0 top-0 h-8 w-16 overflow-visible" viewBox="0 0 64 32">
          <path d={`M${LANE_X[1]} 30 C ${LANE_X[1]} 6, ${LANE_X[0]} 18, ${LANE_X[0]} -6`} fill="none" stroke="#a78bfa" strokeWidth="3" strokeLinecap="round" opacity="0.7" />
        </svg>
      )}
      {/* fork curve at the root */}
      {last && (
        <svg className="absolute bottom-[-28px] left-0 h-8 w-16 overflow-visible" viewBox="0 0 64 32">
          <path d={`M${LANE_X[0]} 0 V 22 M${LANE_X[0]} 22 C ${LANE_X[0]} 30, ${LANE_X[1]} 14, ${LANE_X[1]} 0`} fill="none" stroke="#a78bfa" strokeWidth="3" strokeLinecap="round" opacity="0.7" />
        </svg>
      )}
      {/* commit dot */}
      <motion.span
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, margin: '-15% 0px' }}
        transition={{ type: 'spring', stiffness: 400, damping: 16 }}
        className={`absolute top-7 z-10 flex h-5 w-5 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-[3px] border-background ${
          c.lane === 1 ? 'bg-violet-500' : 'bg-gradient-to-br from-blue-500 to-indigo-600'
        } ${lit ? 'shadow-[0_0_0_5px_hsl(var(--primary)/0.18)]' : ''}`}
        style={{ left: LANE_X[c.lane] }}
      />
    </div>
  );
};

const ExperienceSection = () => {
  const [open, setOpen] = useState<Set<number>>(() => new Set([0]));
  const listRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ['start 75%', 'end 60%'] });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 26 });

  const toggle = (i: number) =>
    setOpen((s) => {
      const n = new Set(s);
      if (n.has(i)) n.delete(i);
      else n.add(i);
      return n;
    });

  return (
    <section id="experience" className="relative py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <motion.div initial="hidden" whileInView="visible" viewport={viewport} variants={fadeInUp} className="flex items-end justify-between gap-6">
          <div>
            <span className="eyebrow">My Journey</span>
            <h2 className="section-title">Experience &amp; Education</h2>
            <p className="mt-2 max-w-xl text-sm text-muted-foreground">
              My career as a commit history — each role a tagged release on <code className="font-mono text-primary">main</code>, the degree on its own
              branch, merged at graduation. Open a commit to read its diff.
            </p>
          </div>
          <motion.div animate={{ y: [0, -8, 0] }} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }} className="hidden md:block">
            <Cap />
          </motion.div>
        </motion.div>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_16rem]">
          <div className="glass relative overflow-hidden rounded-3xl p-3 sm:p-5">
            <div className="mb-2 flex flex-wrap items-center gap-2 px-1 font-mono text-[11px] text-muted-foreground">
              <span className="rounded-md bg-[hsl(var(--navy))] px-2 py-0.5 text-white dark:bg-white dark:text-slate-900">$ git log --graph --decorate</span>
              <span className="flex items-center gap-1">
                <GitBranch size={12} className="text-primary" /> main
              </span>
              <span className="flex items-center gap-1">
                <GitBranch size={12} className="text-violet-500" /> education
              </span>
            </div>

            <ol ref={listRef} className="relative pb-8">
              {/* scroll-driven progress along main */}
              <motion.span
                aria-hidden="true"
                className="absolute top-0 z-[1] h-full w-[3px] origin-top -translate-x-1/2 rounded-full bg-gradient-to-b from-blue-500 via-indigo-500 to-violet-500"
                style={{ left: LANE_X[0], scaleY: fill }}
              />
              {commits.map((c, i) => {
                const expanded = open.has(i);
                const Icon = c.lane === 1 ? GitMerge : GitCommitHorizontal;
                return (
                  <li key={c.hash} className="relative flex">
                    <GraphCell i={i} c={c} lit={expanded} />
                    <div className="min-w-0 flex-1 py-2">
                      <button
                        onClick={() => toggle(i)}
                        aria-expanded={expanded}
                        className={`w-full rounded-2xl border px-4 py-3 text-left transition-colors ${
                          expanded ? 'border-primary/30 bg-card shadow-[0_18px_40px_-24px_hsl(var(--primary)/0.7)]' : 'border-transparent hover:bg-card/60'
                        }`}
                      >
                        <span className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[11px]">
                          <span className="text-amber-600 dark:text-amber-400">{c.hash}</span>
                          {i === 0 && <span className="rounded-md bg-sky-500/15 px-1.5 font-bold text-sky-700 dark:text-sky-300">HEAD → main</span>}
                          <span className={`flex items-center gap-1 rounded-md px-1.5 font-bold ${c.lane === 1 ? 'bg-violet-500/15 text-violet-700 dark:text-violet-300' : 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'}`}>
                            {c.lane === 1 ? <GitMerge size={11} /> : <Tag size={11} />} {c.ref}
                          </span>
                          <span className="text-muted-foreground">{c.period}</span>
                        </span>
                        <span className="mt-1.5 flex items-start gap-2">
                          <Icon size={16} className="mt-0.5 shrink-0 text-primary" />
                          <span className="min-w-0 flex-1">
                            <span className="block font-bold text-foreground">
                              {c.role} <span className="font-medium text-muted-foreground">@ {c.org}</span>
                            </span>
                          </span>
                          <ChevronDown size={16} className={`mt-0.5 shrink-0 text-muted-foreground transition-transform ${expanded ? 'rotate-180' : ''}`} />
                        </span>
                      </button>

                      <AnimatePresence initial={false}>
                        {expanded && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                            className="overflow-hidden"
                          >
                            <div className="mx-1 mt-2 overflow-hidden rounded-xl border border-border/80 bg-[hsl(234_55%_9%)] font-mono text-[12px] leading-relaxed">
                              <p className="border-b border-white/10 px-3 py-1.5 text-[10px] text-slate-400">
                                diff --{c.kind === 'education' ? 'degree' : 'role'} a/{c.org.toLowerCase().replace(/[^a-z]+/g, '-')}
                              </p>
                              <ul className="px-3 py-2">
                                {c.points.map((pt, k) => (
                                  <motion.li
                                    key={pt}
                                    initial={{ opacity: 0, x: -6 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.08 * k }}
                                    className="flex gap-2 text-emerald-300"
                                  >
                                    <span className="select-none">+</span>
                                    <span className="text-slate-200">{pt}</span>
                                  </motion.li>
                                ))}
                              </ul>
                              <p className="flex flex-wrap gap-1.5 border-t border-white/10 px-3 py-2 text-[10px] text-slate-400">
                                {c.stack.length} files changed:
                                {c.stack.map((s) => (
                                  <span key={s} className="rounded bg-white/10 px-1.5 text-sky-200">
                                    {s}
                                  </span>
                                ))}
                              </p>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>

          {/* release summary */}
          <aside className="space-y-3 lg:sticky lg:top-24 lg:self-start">
            <div className="glass hidden rounded-2xl p-4 lg:block">
              <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-primary">releases</p>
              <ul className="mt-2 space-y-1.5 text-sm">
                {commits.map((c, i) => (
                  <li key={c.hash}>
                    <button onClick={() => toggle(i)} className="flex w-full items-center gap-2 rounded-lg px-1 py-0.5 text-left hover:bg-primary/5">
                      <span className={`w-16 shrink-0 font-mono text-[11px] font-bold ${c.lane === 1 ? 'text-violet-600 dark:text-violet-300' : 'text-emerald-600 dark:text-emerald-400'}`}>
                        {c.lane === 1 ? 'merge' : c.ref}
                      </span>
                      <span className="truncate text-foreground">{c.org}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
            <a href="#contact" className="group block rounded-2xl border border-dashed border-primary/40 p-4 transition-colors hover:bg-primary/5">
              <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-primary">next release</p>
              <p className="mt-1 text-sm font-bold text-foreground">
                v2.0 — your team? <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
              </p>
            </a>
          </aside>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
