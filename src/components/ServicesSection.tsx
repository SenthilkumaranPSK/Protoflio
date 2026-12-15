import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Bot, Check, Globe, LayoutDashboard, MessagesSquare, Receipt, ScanEye, type LucideIcon } from 'lucide-react';
import { fadeInUp, staggerContainer, viewport } from '@/lib/motion';
import { projects, techByName } from '@/data/portfolio';
import { openProject } from '@/lib/events';
import TechIcon from './TechIcon';

/*
 * "Work With Me": the visitor picks what they need and a blueprint assembles —
 * what they get, the stack, a 4-phase plan, and the shipped project that proves it.
 * Everything maps to work on the resume; no prices, no invented clients.
 */

interface Need {
  id: string;
  icon: LucideIcon;
  title: string;
  short: string;
  get: string[];
  stack: string[];
  plan: [string, string, string, string];
  proof: { id?: string; text: string }[];
}

const needs: Need[] = [
  {
    id: 'docs',
    icon: MessagesSquare,
    title: 'An AI assistant for your documents',
    short: 'Chat with your docs',
    get: [
      'Answers grounded in your own documents — every answer cites its source',
      'Hybrid search (dense + BM25) with cross-encoder reranking',
      'A test set of real questions, so accuracy is measured, not guessed',
      'Web interface + API, deployed',
    ],
    stack: ['Gemini', 'Ollama', 'Chroma', 'Hugging Face', 'FastAPI', 'Streamlit'],
    plan: ['collect docs & real questions', 'retrieval + rerank prototype', 'score answers on a test set', 'web UI + API, deployed'],
    proof: [{ id: 'rag', text: '' }],
  },
  {
    id: 'agent',
    icon: Bot,
    title: 'An agent that works with your tools',
    short: 'Agents + MCP',
    get: [
      'An agent that calls your APIs, data and tools — not just a chatbot',
      'Tools exposed over the Model Context Protocol (MCP)',
      'Specialised agents coordinated by an orchestrator',
      'Logs of every tool call, so you can see what it did and why',
    ],
    stack: ['Google ADK', 'MCP', 'Gemini', 'Ollama', 'FastAPI'],
    plan: ['map your tools & tasks', 'agent + MCP tools', 'test on real scenarios', 'deploy with logging'],
    proof: [{ id: 'fi-mcp', text: '' }, { id: 'aurexis', text: '' }],
  },
  {
    id: 'ml',
    icon: ScanEye,
    title: 'An ML or computer-vision model',
    short: 'ML & vision',
    get: [
      'A classical baseline and a learned model, benchmarked side by side',
      'Honest metrics (Dice, IoU, F1) with strict train/validation splits',
      'A versioned model behind an inference API',
      'A short report you can actually act on',
    ],
    stack: ['PyTorch', 'scikit-learn', 'OpenCV', 'pandas', 'FastAPI'],
    plan: ['understand data & goal', 'baseline vs model', 'benchmark honestly', 'serve via API'],
    proof: [{ id: 'nuclei', text: '' }, { id: 'forecast', text: '' }],
  },
  {
    id: 'web',
    icon: LayoutDashboard,
    title: 'A web app or dashboard',
    short: 'Web apps',
    get: [
      'A fast React front end with a typed FastAPI or Fastify back end',
      'Authentication, rate limits and structured logs',
      'A database designed for your data, with migrations',
      'CI and deployment, so updates ship safely',
    ],
    stack: ['React', 'TypeScript', 'FastAPI', 'Node.js', 'PostgreSQL', 'Vercel'],
    plan: ['scope screens & data', 'clickable first version', 'test with real users', 'deploy with CI'],
    proof: [{ id: 'travel', text: '' }, { id: 'forecast', text: '' }],
  },
  {
    id: 'biz',
    icon: Receipt,
    title: 'Software that runs your business',
    short: 'Billing & ops',
    get: [
      'GST-compliant billing with CGST/SGST reconciliation',
      'Money stored as integer paise and an append-only audit log',
      'PDF invoices, thermal receipts and WhatsApp delivery',
      'Schema migrations without losing a single record',
    ],
    stack: ['React', 'Fastify', 'Prisma', 'SQLite', 'PostgreSQL'],
    plan: ['learn your workflow', 'core billing flow', 'reconcile against real data', 'go live & support'],
    proof: [{ id: 'maestro', text: '' }],
  },
  {
    id: 'site',
    icon: Globe,
    title: 'A website for your company',
    short: 'Websites',
    get: [
      'A responsive, fast website that works on every screen',
      'Clean structure and SEO basics',
      'A contact flow that reaches you',
      'Deployed and handed over',
    ],
    stack: ['React', 'TypeScript', 'Tailwind', 'Vercel'],
    plan: ['content & structure', 'design + build', 'review on real devices', 'launch'],
    proof: [{ text: 'Company website for an IT services client (freelance)' }],
  },
];

const PHASES = ['Discover', 'Prototype', 'Evaluate', 'Ship'];

const ServicesSection = () => {
  const [sel, setSel] = useState(0);
  const n = needs[sel];

  return (
    <section id="services" className="relative overflow-hidden py-16 lg:py-24">
      <div aria-hidden="true" className="pointer-events-none absolute -right-40 top-20 h-[30rem] w-[30rem] rounded-full bg-[hsl(250_90%_70%/0.15)] blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <motion.div initial="hidden" whileInView="visible" viewport={viewport} variants={staggerContainer(0.1)} className="max-w-2xl">
          <motion.span variants={fadeInUp} className="eyebrow">
            Work With Me
          </motion.span>
          <motion.h2 variants={fadeInUp} className="section-title">
            What Can I Build <span className="text-gradient">for You?</span>
          </motion.h2>
          <motion.p variants={fadeInUp} className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
            Pick what you need — I'll draw up how I'd build it, and show the shipped work that proves I can.
          </motion.p>
        </motion.div>

        <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-8">
          {/* needs */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            variants={staggerContainer(0.06)}
            role="tablist"
            aria-label="What do you need?"
            className="grid auto-rows-fr grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-2"
          >
            {needs.map((x, i) => {
              const on = i === sel;
              return (
                <motion.button
                  key={x.id}
                  variants={fadeInUp}
                  role="tab"
                  aria-selected={on}
                  aria-controls="blueprint"
                  onClick={() => setSel(i)}
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.97 }}
                  className={`relative flex h-full min-h-[7.5rem] flex-col items-start gap-3 overflow-hidden rounded-2xl border p-4 text-left transition-colors ${
                    on ? 'border-transparent text-white' : 'glass border-border text-foreground hover:border-primary/40'
                  }`}
                >
                  {on && (
                    <motion.span
                      layoutId="need-bg"
                      className="absolute inset-0 bg-gradient-to-br from-blue-600 via-indigo-600 to-violet-600"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className={`relative flex h-10 w-10 items-center justify-center rounded-xl ${on ? 'bg-white/15' : 'bg-primary/10 text-primary'}`}>
                    <x.icon size={20} />
                  </span>
                  <span className="relative text-sm font-bold leading-snug">{x.title}</span>
                  <span className={`relative mt-auto hidden items-center gap-1 font-mono text-[10px] uppercase tracking-[0.14em] lg:flex ${on ? 'text-sky-100' : 'text-muted-foreground'}`}>
                    {x.short} <ArrowRight size={11} className={on ? 'translate-x-0.5' : ''} />
                  </span>
                </motion.button>
              );
            })}
          </motion.div>

          {/* blueprint */}
          <motion.div initial="hidden" whileInView="visible" viewport={viewport} variants={fadeInUp} className="min-w-0">
            <div
              id="blueprint"
              role="tabpanel"
              className="relative min-h-[55rem] overflow-hidden rounded-3xl border border-white/10 bg-[hsl(228_70%_14%)] p-5 sm:min-h-[40rem] lg:min-h-[38rem] text-white shadow-[0_40px_90px_-40px_hsl(233_88%_30%/0.9)] sm:p-7"
            >
              {/* blueprint grid + corner marks */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-60 [background-image:linear-gradient(rgba(147,197,253,0.10)_1px,transparent_1px),linear-gradient(90deg,rgba(147,197,253,0.10)_1px,transparent_1px),linear-gradient(rgba(147,197,253,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(147,197,253,0.05)_1px,transparent_1px)] [background-size:60px_60px,60px_60px,12px_12px,12px_12px]"
              />
              <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-violet-500/25 blur-3xl" />
              {['left-3 top-3 border-l border-t', 'right-3 top-3 border-r border-t', 'bottom-3 left-3 border-b border-l', 'bottom-3 right-3 border-b border-r'].map((c) => (
                <span key={c} aria-hidden="true" className={`absolute h-4 w-4 border-sky-300/60 ${c}`} />
              ))}

              <AnimatePresence mode="wait">
                <motion.div
                  key={n.id}
                  initial="hidden"
                  animate="visible"
                  exit={{ opacity: 0, y: -10, filter: 'blur(6px)', transition: { duration: 0.2 } }}
                  variants={staggerContainer(0.07)}
                  className="relative"
                >
                  <motion.div variants={fadeInUp} className="flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-sky-300/80">
                    <span>Blueprint</span>
                    <span className="text-sky-300/40">/</span>
                    <span>No. {String(sel + 1).padStart(2, '0')}</span>
                    <span className="ml-auto rounded border border-sky-300/30 px-1.5 py-0.5 tracking-normal text-sky-200">{n.short}</span>
                  </motion.div>
                  <motion.h3 variants={fadeInUp} className="mt-3 text-2xl font-extrabold leading-tight sm:text-[1.75rem]">
                    {n.title}
                  </motion.h3>

                  {/* deliverables */}
                  <motion.p variants={fadeInUp} className="mt-5 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-sky-300">
                    You get
                  </motion.p>
                  <ul className="mt-2 grid gap-2 sm:grid-cols-2">
                    {n.get.map((g) => (
                      <motion.li key={g} variants={fadeInUp} className="flex gap-2 rounded-xl border border-white/10 bg-white/[0.04] p-2.5 text-[13px] leading-snug text-slate-200">
                        <Check size={15} strokeWidth={3} className="mt-0.5 shrink-0 text-emerald-400" />
                        {g}
                      </motion.li>
                    ))}
                  </ul>

                  {/* plan */}
                  <motion.p variants={fadeInUp} className="mt-6 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-sky-300">
                    The plan
                  </motion.p>
                  <motion.div variants={fadeInUp} className="relative mt-3">
                    <div aria-hidden="true" className="absolute left-[12.5%] right-[12.5%] top-[11px] h-[2px] bg-white/10" />
                    <motion.div
                      aria-hidden="true"
                      className="absolute left-[12.5%] top-[11px] h-[2px] bg-gradient-to-r from-sky-400 via-violet-400 to-emerald-400"
                      initial={{ width: '0%' }}
                      animate={{ width: '75%' }}
                      transition={{ duration: 1.4, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    />
                    <ol className="relative grid grid-cols-4 gap-2">
                      {PHASES.map((ph, i) => (
                        <li key={ph} className="flex flex-col items-center text-center">
                          <motion.span
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ delay: 0.35 + i * 0.32, type: 'spring', stiffness: 400, damping: 18 }}
                            className="flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-sky-400 to-violet-500 font-mono text-[10px] font-bold text-white ring-4 ring-[hsl(228_70%_14%)]"
                          >
                            {i + 1}
                          </motion.span>
                          <span className="mt-2 text-xs font-bold">{ph}</span>
                          <span className="mt-0.5 text-[10.5px] leading-snug text-slate-400">{n.plan[i]}</span>
                        </li>
                      ))}
                    </ol>
                  </motion.div>

                  {/* stack + proof */}
                  <motion.div variants={fadeInUp} className="mt-6 grid gap-5 border-t border-white/10 pt-5 sm:grid-cols-2">
                    <div>
                      <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-sky-300">Built with</p>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {n.stack.map((name) => {
                          const tech = techByName(name);
                          return (
                            <span key={name} className="flex items-center gap-1.5 rounded-lg bg-white/90 px-2 py-1 text-[11px] font-semibold text-slate-800">
                              {tech && <TechIcon tech={tech} className="h-3.5 w-3.5" />}
                              {name}
                            </span>
                          );
                        })}
                      </div>
                    </div>
                    <div>
                      <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-sky-300">Proof — already shipped</p>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {n.proof.map((pr) => {
                          const p = pr.id ? projects.find((x) => x.id === pr.id) : undefined;
                          return p ? (
                            <button
                              key={p.id}
                              onClick={() => openProject(p.id)}
                              className="group inline-flex items-center gap-1 rounded-lg border border-sky-300/30 bg-sky-300/10 px-2.5 py-1 text-[11px] font-bold text-sky-100 transition-colors hover:bg-sky-300/20"
                            >
                              {p.title}
                              <ArrowUpRight size={12} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                            </button>
                          ) : (
                            <span key={pr.text} className="rounded-lg border border-sky-300/30 bg-sky-300/10 px-2.5 py-1 text-[11px] font-bold text-sky-100">
                              {pr.text}
                            </span>
                          );
                        })}
                      </div>
                    </div>
                  </motion.div>

                  <motion.div variants={fadeInUp} className="mt-6 flex flex-wrap items-center gap-3">
                    <a href="#contact" className="btn-gradient">
                      Start this project <ArrowRight size={15} />
                    </a>
                    <span className="text-xs text-slate-400">Freelance · remote · based in Salem, Tamil Nadu</span>
                  </motion.div>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
