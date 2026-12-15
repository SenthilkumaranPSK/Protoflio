import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Award, FileText, Github, Linkedin, Mail, Play } from 'lucide-react';
import { EASE_BUTTER, fadeInUp, staggerContainer } from '@/lib/motion';
import { profile, projects } from '@/data/portfolio';
import HeroScene from './hero/HeroScene';
import NeuralField from './hero/NeuralField';
import { useRotate } from '@/hooks/use-fx';

const building = [
  { what: 'Hybrid RAG', how: 'dense + BM25 → cross-encoder' },
  { what: 'MCP agents', how: 'Google ADK · tool calling' },
  { what: 'Multi-agent systems', how: 'local LLMs on Ollama' },
  { what: 'Production billing', how: 'GST in integer paise' },
  { what: 'Vision benchmarks', how: 'U-Net vs watershed' },
];

const Swoosh = () => (
  <svg viewBox="0 0 220 24" className="absolute -bottom-3 left-[52%] hidden h-5 w-40 sm:block" aria-hidden="true">
    <defs>
      <linearGradient id="swoosh" x1="0" x2="1">
        <stop offset="0" stopColor="#3b6bff" />
        <stop offset="1" stopColor="#a24bff" />
      </linearGradient>
    </defs>
    <path d="M4 16 C 60 4, 140 2, 216 10" stroke="url(#swoosh)" strokeWidth="5" fill="none" strokeLinecap="round" />
    <path d="M30 21 C 80 12, 150 11, 200 16" stroke="url(#swoosh)" strokeWidth="2.5" fill="none" strokeLinecap="round" opacity="0.6" />
  </svg>
);

const HeroSection = () => {
  const demo = projects.find((p) => p.live);
  const now = useRotate(building.length);
  const [wide, setWide] = useState(() => window.matchMedia('(min-width: 1024px)').matches);
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const on = () => setWide(mq.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);

  return (
    <section id="home" className="relative overflow-hidden pb-12 pt-28 sm:pt-32 lg:pb-14">
      <NeuralField className="absolute inset-0 h-full w-full" />
      <div className="relative lg:flex lg:min-h-[640px] lg:items-center">
      {/* soft ambient light */}
      <div aria-hidden="true" className="pointer-events-none absolute -left-40 top-10 h-[28rem] w-[28rem] rounded-full bg-[hsl(222_95%_70%/0.25)] blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-20 top-40 h-[30rem] w-[30rem] rounded-full bg-[hsl(276_85%_70%/0.2)] blur-3xl" />
      {/* fade the hero glow into the page so it never ends in a hard line */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-48 bg-gradient-to-b from-transparent to-background" />

      <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6">
        <motion.div initial="hidden" animate="visible" variants={staggerContainer(0.1)} className="relative z-10 lg:max-w-[40rem]">
          <motion.span variants={fadeInUp} className="glass inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold text-foreground">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            Available for exciting opportunities
          </motion.span>

          <motion.h1
            variants={fadeInUp}
            className="mt-6 text-[2.6rem] font-extrabold leading-[1.05] tracking-tight text-foreground sm:text-6xl lg:text-[3.4rem] xl:text-[4rem]"
          >
            <span className="block text-[0.62em] font-bold text-muted-foreground">Hi, I'm</span>
            <span className="flex items-center gap-3">
              <span className="text-gradient">Senthil</span>
              <motion.span
                aria-hidden="true"
                className="inline-block origin-[70%_80%] text-[0.8em]"
                animate={{ rotate: [0, 18, -8, 18, -4, 12, 0, 0] }}
                transition={{ duration: 2.4, repeat: Infinity, repeatDelay: 1.6, ease: 'easeInOut' }}
              >
                👋
              </motion.span>
            </span>
            <span className="relative mt-2 inline-block text-[0.55em] font-bold leading-tight">
              AI &amp; Software Engineer
              <Swoosh />
            </span>
          </motion.h1>

          <motion.p variants={fadeInUp} className="mt-7 max-w-lg text-base leading-relaxed text-muted-foreground sm:text-lg">
            I'm {profile.name} — I build AI that's measured, not guessed: retrieval that earns its accuracy,
            MCP-connected agents, and software that runs in production.
          </motion.p>

          <motion.div variants={fadeInUp} className="mt-5 flex items-center gap-3">
            <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-muted-foreground">Now shipping</span>
            <span className="h-px w-6 bg-gradient-to-r from-primary to-transparent" />
            <span className="relative h-11 flex-1 overflow-hidden" aria-live="polite">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                  key={now}
                  initial={{ y: '100%', opacity: 0, filter: 'blur(4px)' }}
                  animate={{ y: '0%', opacity: 1, filter: 'blur(0px)' }}
                  exit={{ y: '-100%', opacity: 0, filter: 'blur(4px)' }}
                  transition={{ duration: 0.55, ease: EASE_BUTTER }}
                  className="absolute inset-0 flex flex-col justify-center"
                >
                  <span className="text-base font-bold leading-tight text-foreground">{building[now].what}</span>
                  <span className="font-mono text-[11px] leading-tight text-primary">{building[now].how}</span>
                </motion.span>
              </AnimatePresence>
            </span>
          </motion.div>

          <motion.div variants={fadeInUp} className="mt-7 flex flex-wrap items-center gap-3">
            <a href="#projects" className="btn-gradient">
              Explore My Projects <ArrowRight size={16} />
            </a>
            {demo?.live && (
              <a href={demo.live} target="_blank" rel="noopener noreferrer" className="btn-outline">
                <Play size={14} className="fill-current" /> Watch Demo
              </a>
            )}
            <a href="/resume" className="btn-outline">
              <FileText size={14} /> Resume
            </a>
          </motion.div>

          <motion.div variants={fadeInUp} className="mt-8 flex items-center gap-3">
            <div className="flex -space-x-2">
              {['G', 'AWS', 'IIT'].map((t, i) => (
                <span
                  key={t}
                  className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-background text-[9px] font-bold text-white"
                  style={{ background: ['#4285f4', '#ff9900', '#6a4bff'][i] }}
                >
                  {t}
                </span>
              ))}
            </div>
            <p className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
              <Award size={14} className="text-primary" />
              National shortlist · Google Agentic AI Day 2025
            </p>
          </motion.div>

          <motion.div variants={fadeInUp} className="mt-5 flex items-center gap-2">
            <span className="mr-1 text-xs font-medium text-muted-foreground">Find me on</span>
            {[
              { icon: Github, href: profile.github, label: 'GitHub' },
              { icon: Linkedin, href: profile.linkedin, label: 'LinkedIn' },
              { icon: Mail, href: `mailto:${profile.email}`, label: 'Email' },
            ].map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel="noopener noreferrer"
                aria-label={label}
                className="glass flex h-9 w-9 items-center justify-center rounded-xl text-foreground transition-all hover:-translate-y-0.5 hover:text-primary"
              >
                <Icon size={16} />
              </a>
            ))}
          </motion.div>
        </motion.div>

      </div>

      {/* the workspace scene is desktop-only: on phones/tablets it would just stack under the text */}
      {wide && (
        <motion.div
          initial={{ opacity: 0, scale: 1.03 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: EASE_BUTTER, delay: 0.1 }}
          className="absolute -top-32 bottom-0 right-0 w-[62%]"
        >
          <HeroScene />
        </motion.div>
      )}
      </div>

    </section>
  );
};

export default HeroSection;
