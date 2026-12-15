import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView } from 'framer-motion';
import { ArrowUpRight, Bot, ChevronLeft, ChevronRight, Database, FlaskConical, ScanEye, Search, Server, ShieldCheck, type LucideIcon } from 'lucide-react';
import { fadeInUp, viewport } from '@/lib/motion';
import { projects, techByName } from '@/data/portfolio';
import { openProject } from '@/lib/events';
import { isTouch, prefersReduced } from '@/hooks/use-fx';
import TechIcon from './TechIcon';
import { AgentDemo, ApiDemo, CiDemo, DataDemo, RetrievalDemo, VisionDemo } from './skills/Demos';

/*
 * Skills as a 3D deck of experiments. The front card runs a miniature of the skill
 * with its hypothesis, instruments and evidence; the others wait at an angle on
 * either side. Click a side card, use the arrows/keys, or swipe to rotate the deck.
 */
interface Experiment {
  id: string;
  name: string;
  file: string;
  hypothesis: string;
  demo: () => JSX.Element;
  icon: LucideIcon;
  tools: string[];
  shippedIn: string[];
}

const experiments: Experiment[] = [
  {
    id: 'retrieval',
    name: 'LLMs & Retrieval',
    file: 'retrieval.eval',
    hypothesis: 'Rewriting the query, blending dense and BM25 search, then reranking with a cross-encoder beats any single retriever — and every answer can cite its source.',
    demo: RetrievalDemo,
    icon: Search,
    tools: ['Gemini', 'Ollama', 'Hugging Face', 'Chroma', 'Streamlit'],
    shippedIn: ['rag', 'aurexis'],
  },
  {
    id: 'agents',
    name: 'Agents & MCP',
    file: 'agent.trace',
    hypothesis: 'An agent is only as good as its tools: Google ADK agents calling live data over the Model Context Protocol answer with facts, not guesses.',
    demo: AgentDemo,
    icon: Bot,
    tools: ['Google ADK', 'MCP', 'Gemini'],
    shippedIn: ['fi-mcp', 'aurexis'],
  },
  {
    id: 'vision',
    name: 'ML & Vision',
    file: 'segmentation.bench',
    hypothesis: 'Pixel accuracy lies under class imbalance — judge U-Net and classical watershed on Dice, IoU and instance-level F1 with a strict train/val split.',
    demo: VisionDemo,
    icon: ScanEye,
    tools: ['PyTorch', 'OpenCV', 'scikit-learn', 'NumPy'],
    shippedIn: ['nuclei'],
  },
  {
    id: 'apis',
    name: 'Backend & APIs',
    file: 'gateway.log',
    hypothesis: 'An API is a contract: typed with Pydantic, guarded by keys and per-client rate limits, observable through structured logs.',
    demo: ApiDemo,
    icon: Server,
    tools: ['FastAPI', 'Fastify', 'Node.js', 'React'],
    shippedIn: ['forecast', 'maestro'],
  },
  {
    id: 'data',
    name: 'Data & Storage',
    file: 'migrate.status',
    hypothesis: 'Money is an integer and history is append-only — 18 migrations later, not a single row lost.',
    demo: DataDemo,
    icon: Database,
    tools: ['PostgreSQL', 'SQLAlchemy', 'Prisma', 'AWS S3'],
    shippedIn: ['maestro', 'forecast'],
  },
  {
    id: 'infra',
    name: 'Infra & Quality',
    file: 'ci.pipeline',
    hypothesis: 'Property-based tests find the bugs examples miss; nothing ships until the pipeline is green.',
    demo: CiDemo,
    icon: ShieldCheck,
    tools: ['Docker', 'GitHub Actions', 'pytest', 'Vercel'],
    shippedIn: ['aurexis', 'forecast'],
  },
];

const CYCLE_MS = 9000;
const N = experiments.length;

/** Signed distance from the active card, wrapped so the deck feels circular. */
const offsetOf = (i: number, active: number) => {
  let d = (i - active + N) % N;
  if (d > N / 2) d -= N;
  return d;
};

/** The angled face a waiting experiment shows at the side of the deck. */
const SideCard = ({ e, i, d, onPick }: { e: Experiment; i: number; d: number; onPick: () => void }) => {
  const Icon = e.icon;
  const abs = Math.abs(d);
  const hidden = abs > 2 || (abs === 3 && d < 0);
  return (
    <motion.button
      tabIndex={-1}
      aria-hidden="true"
      onClick={onPick}
      initial={false}
      animate={{
        x: `calc(-50% + ${d * (abs === 1 ? 470 : 360)}px)`,
        rotateY: d * -32,
        scale: abs === 1 ? 0.86 : 0.72,
        opacity: hidden ? 0 : abs === 1 ? 0.95 : 0.55,
        z: -abs * 120,
      }}
      transition={{ type: 'spring', stiffness: 140, damping: 22 }}
      style={{ zIndex: 10 - abs, pointerEvents: hidden ? 'none' : 'auto' }}
      className="absolute left-1/2 top-8 hidden h-[calc(100%-4rem)] w-[20rem] flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[hsl(232_70%_22%)] via-[hsl(250_60%_20%)] to-[hsl(234_60%_10%)] p-6 text-left text-white shadow-[0_30px_60px_-25px_hsl(233_88%_30%/0.8)] lg:flex"
    >
      <span aria-hidden="true" className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-violet-500/30 blur-3xl" />
      <span className="relative font-mono text-[11px] font-bold text-sky-300">EXP-{String(i + 1).padStart(2, '0')}</span>
      <span className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-white/10 ring-1 ring-white/20">
        <Icon size={30} className="text-sky-200" />
      </span>
      <span className="relative">
        <span className="block text-xl font-extrabold">{e.name}</span>
        <span className="mt-2 flex gap-1.5">
          {e.tools.slice(0, 4).map((name) => {
            const tech = techByName(name);
            return tech ? (
              <span key={name} className="flex h-7 w-7 items-center justify-center rounded-lg bg-white/90">
                <TechIcon tech={tech} className="h-4 w-4" />
              </span>
            ) : null;
          })}
        </span>
      </span>
    </motion.button>
  );
};

const SkillsSection = () => {
  const [[active, dir], setState] = useState<[number, number]>([0, 1]);
  const [pinned, setPinned] = useState(false);
  const deckRef = useRef<HTMLDivElement>(null);
  const inView = useInView(deckRef, { margin: '-20% 0px' });

  const go = (to: number, d: number, pin = true) => {
    if (pin) setPinned(true);
    setState([(to + N) % N, d]);
  };

  useEffect(() => {
    if (pinned || !inView || prefersReduced()) return;
    const id = window.setTimeout(() => go(active + 1, 1, false), CYCLE_MS);
    return () => window.clearTimeout(id);
  }, [active, pinned, inView]);

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') go(active + 1, 1);
    if (e.key === 'ArrowLeft') go(active - 1, -1);
  };

  const exp = experiments[active];
  const Demo = exp.demo;

  return (
    <section id="skills" className="relative overflow-hidden py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <motion.div initial="hidden" whileInView="visible" viewport={viewport} variants={fadeInUp} className="text-center">
          <span className="eyebrow justify-center">My Tech Stack</span>
          <h2 className="section-title">Technologies I Work With</h2>
          <p className="mx-auto mt-2 max-w-2xl text-sm text-muted-foreground">
            I treat skills like experiments — each has a hypothesis and evidence from a shipped project. Turn the deck to run one.
          </p>
        </motion.div>

        <motion.div
          ref={deckRef}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          variants={fadeInUp}
          onKeyDown={onKey}
          className="relative mt-10 [perspective:1600px]"
          role="region"
          aria-roledescription="carousel"
          aria-label="Skill experiments"
        >
          {/* waiting experiments, angled at the sides */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 [transform-style:preserve-3d] [&>*]:pointer-events-auto">
            {experiments.map((e, i) => {
              const d = offsetOf(i, active);
              return d === 0 ? null : <SideCard key={e.id} e={e} i={i} d={d} onPick={() => go(i, d > 0 ? 1 : -1)} />;
            })}
          </div>

          {/* the front card */}
          <div className="relative z-20 mx-auto max-w-[52rem]">
            <AnimatePresence mode="popLayout" initial={false} custom={dir}>
              <motion.article
                key={exp.id}
                custom={dir}
                variants={{
                  enter: (d: number) => ({ opacity: 0, x: d * 160, rotateY: d * -30, scale: 0.9 }),
                  center: { opacity: 1, x: 0, rotateY: 0, scale: 1 },
                  exit: (d: number) => ({ opacity: 0, x: d * -160, rotateY: d * 30, scale: 0.9 }),
                }}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ type: 'spring', stiffness: 160, damping: 24 }}
                drag={isTouch() ? 'x' : false}
                dragSnapToOrigin
                dragElastic={0.25}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -60) go(active + 1, 1);
                  else if (info.offset.x > 60) go(active - 1, -1);
                }}
                aria-roledescription="slide"
                aria-label={`${active + 1} of ${N}: ${exp.name}`}
                className="relative overflow-hidden rounded-3xl border border-border/80 bg-card p-5 shadow-[0_40px_90px_-40px_hsl(233_88%_40%/0.65)] sm:p-6"
              >
                {!pinned && (
                  <motion.span
                    key={`bar-${active}-${inView}`}
                    aria-hidden="true"
                    className="absolute left-0 top-0 h-[3px] bg-gradient-to-r from-blue-500 to-violet-500"
                    initial={{ width: '0%' }}
                    animate={{ width: inView ? '100%' : '0%' }}
                    transition={{ duration: CYCLE_MS / 1000, ease: 'linear' }}
                  />
                )}
                <div className="mb-4 flex items-center gap-2">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-violet-600 text-white">
                    <exp.icon size={18} />
                  </span>
                  <div className="leading-tight">
                    <p className="font-mono text-[10px] font-bold text-primary">EXP-{String(active + 1).padStart(2, '0')} · {exp.file}</p>
                    <h3 className="text-lg font-extrabold text-foreground">{exp.name}</h3>
                  </div>
                  <span className="ml-auto hidden items-center gap-1.5 font-mono text-[11px] text-muted-foreground sm:flex">
                    <FlaskConical size={13} className="text-primary" /> running
                  </span>
                </div>

                <div className="grid grid-cols-[minmax(0,1fr)] gap-6 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
                  <Demo />
                  <div className="flex min-h-[22rem] flex-col md:min-h-[19rem]">
                    <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-primary">hypothesis</p>
                    <p className="mt-1.5 text-[15px] leading-relaxed text-foreground">{exp.hypothesis}</p>

                    <p className="mt-5 font-mono text-[10px] font-bold uppercase tracking-widest text-primary">instruments</p>
                    <ul className="mt-2 flex flex-wrap gap-2">
                      {exp.tools.map((name) => {
                        const tech = techByName(name);
                        return (
                          <li key={name} className="flex items-center gap-2 rounded-xl border border-border/80 bg-card px-2.5 py-1.5 text-xs font-semibold text-foreground">
                            {tech && <TechIcon tech={tech} className="h-4 w-4" />}
                            {name}
                          </li>
                        );
                      })}
                    </ul>

                    <p className="mt-5 font-mono text-[10px] font-bold uppercase tracking-widest text-primary">evidence</p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {exp.shippedIn.map((id) => {
                        const p = projects.find((x) => x.id === id);
                        if (!p) return null;
                        return (
                          <button
                            key={id}
                            onClick={() => openProject(id)}
                            className="group inline-flex items-center gap-1 rounded-xl bg-gradient-to-r from-blue-500/10 to-violet-500/15 px-3 py-1.5 text-xs font-bold text-primary transition-colors hover:from-blue-500/20 hover:to-violet-500/25"
                          >
                            {p.title}
                            <ArrowUpRight size={13} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </motion.article>
            </AnimatePresence>
          </div>

          {/* controls */}
          <div className="relative z-20 mt-6 flex items-center justify-center gap-4">
            <button onClick={() => go(active - 1, -1)} aria-label="Previous experiment" className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-foreground shadow-sm transition-colors hover:bg-primary hover:text-white">
              <ChevronLeft size={18} />
            </button>
            <div className="flex items-center gap-2">
              {experiments.map((e, i) => (
                <button
                  key={e.id}
                  onClick={() => go(i, i > active ? 1 : -1)}
                  aria-label={e.name}
                  aria-current={i === active}
                  className={`h-2.5 rounded-full transition-all duration-300 ${i === active ? 'w-8 bg-gradient-to-r from-blue-500 to-violet-500' : 'w-2.5 bg-primary/25 hover:bg-primary/50'}`}
                />
              ))}
            </div>
            <button onClick={() => go(active + 1, 1)} aria-label="Next experiment" className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-foreground shadow-sm transition-colors hover:bg-primary hover:text-white">
              <ChevronRight size={18} />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default SkillsSection;
