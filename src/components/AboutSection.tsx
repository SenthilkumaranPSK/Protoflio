import { useEffect, useRef, useState } from 'react';
import { animate, motion, useInView, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { ArrowRight, FileText, GraduationCap, MapPin } from 'lucide-react';
import { fadeInUp, staggerContainer, viewport } from '@/lib/motion';
import { profile } from '@/data/portfolio';
import { prefersReduced } from '@/hooks/use-fx';

/*
 * About: a statement that lights up word by word as you scroll through it,
 * beside an arched portrait with gentle scroll parallax.
 */

// `*` marks a highlighted phrase (rendered in gradient once lit)
const statement =
  "I'm Senthilkumaran — an AI & software engineer from Salem who builds *AI that actually works.* Retrieval that earns its accuracy, agents that call *real tools,* and software that runs *in production* every day. I *measure before I claim* — then I ship.";

type Token = { word: string; hl: boolean };
const tokens: Token[] = (() => {
  const out: Token[] = [];
  let hl = false;
  for (const raw of statement.split(' ')) {
    let w = raw;
    if (w.startsWith('*')) {
      hl = true;
      w = w.slice(1);
    }
    const closes = w.includes('*');
    w = w.replace('*', '');
    out.push({ word: w, hl });
    if (closes) hl = false;
  }
  return out;
})();

const Word = ({ t, i, n, progress }: { t: Token; i: number; n: number; progress: MotionValue<number> }) => {
  const start = i / n;
  const opacity = useTransform(progress, [start, start + 1.5 / n], [0.14, 1]);
  return (
    <motion.span style={{ opacity }} className={t.hl ? 'text-primary' : 'text-foreground'}>
      {t.word}{' '}
    </motion.span>
  );
};

const Stat = ({ to, suffix = '', label, delay }: { to: number; suffix?: string; label: string; delay: number }) => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -15% 0px' });
  const [v, setV] = useState(prefersReduced() ? to : 0);
  useEffect(() => {
    if (!inView || prefersReduced()) return;
    const c = animate(0, to, { duration: 1.4, delay, ease: [0.16, 1, 0.3, 1], onUpdate: setV });
    return () => c.stop();
  }, [inView, to, delay]);
  return (
    <div ref={ref} className="min-w-0">
      <p className="text-3xl font-bold tabular-nums tracking-tight text-foreground sm:text-4xl">
        {Math.round(v)}
        <span className="text-primary">{suffix}</span>
      </p>
      <p className="mt-1 text-xs font-medium leading-snug text-muted-foreground">{label}</p>
    </div>
  );
};

const badges = [
  { icon: MapPin, text: profile.location, pos: '-left-3 top-[60%] sm:-left-8' },
  { icon: GraduationCap, text: 'B.Tech AI & DS · 2026', pos: '-right-3 top-[76%] sm:-right-10' },
];

const stats = [
  { to: 7, suffix: '+', label: 'projects shipped' },
  { to: 4, label: 'industry roles' },
  { to: 18, label: 'migrations, zero data lost' },
  { to: 1, suffix: 'st', label: 'author, IJIRT paper' },
];

/** Caveat signature that types itself out, holds, erases and repeats while visible. */
const Signature = ({ text }: { text: string }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { margin: '-10% 0px' });
  const [n, setN] = useState(prefersReduced() ? text.length : 0);

  useEffect(() => {
    if (!inView || prefersReduced()) return;
    let i = 0;
    let dir = 1;
    let t: ReturnType<typeof setTimeout>;
    const step = () => {
      i += dir;
      setN(i);
      let wait = dir > 0 ? 140 : 70; // write slower than erase
      if (i >= text.length) {
        dir = -1;
        wait = 2600; // hold the full signature
      } else if (i <= 0) {
        dir = 1;
        wait = 600;
      }
      t = setTimeout(step, wait);
    };
    t = setTimeout(step, 500);
    return () => {
      clearTimeout(t);
    };
  }, [inView, text]);

  return (
    <span ref={ref} aria-hidden="true" className="relative inline-block">
      {/* reserves the full width so the typing doesn't shift the centering */}
      <span className="invisible">{text}</span>
      <span className="absolute inset-y-0 left-0 flex items-center">
        {text.slice(0, n)}
        <span className="ml-1 inline-block h-[0.7em] w-[3px] animate-[caret_1s_steps(1)_infinite] rounded-full bg-primary" />
      </span>
    </span>
  );
};

const AboutSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);
  const reduced = prefersReduced();

  // word-by-word light-up, driven by the statement's position in the viewport
  const { scrollYProgress: textProgress } = useScroll({ target: textRef, offset: ['start 85%', 'end 68%'] });
  // portrait parallax across the whole section
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start end', 'end start'] });
  const photoY = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [-24, 24]);
  const photoScale = useTransform(scrollYProgress, [0, 0.5, 1], reduced ? [1, 1, 1] : [1.12, 1.03, 1.12]);
  const frameY = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [36, -36]);

  return (
    <section id="about" ref={sectionRef} className="relative overflow-x-clip py-16 lg:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        {/* portrait */}
        <motion.div style={{ y: frameY }} className="relative mx-auto w-full max-w-[15rem] sm:max-w-xs lg:max-w-sm">
          <div aria-hidden="true" className="absolute inset-[-12%] rounded-full bg-[conic-gradient(from_180deg,hsl(222_95%_65%/0.45),hsl(276_85%_65%/0.35),hsl(190_90%_60%/0.3),hsl(222_95%_65%/0.45))] blur-3xl" />
          <motion.div
            initial={{ clipPath: 'inset(100% 0% 0% 0%)' }}
            whileInView={{ clipPath: 'inset(0% 0% 0% 0%)' }}
            viewport={{ once: true, margin: '-10% 0px' }}
            transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
            className="relative rounded-b-[28px] rounded-t-full bg-gradient-to-b from-blue-500 via-violet-500 to-cyan-400 p-[3px] shadow-[0_40px_80px_-30px_hsl(233_88%_40%/0.7)]"
          >
            <div className="relative overflow-hidden rounded-b-[25px] rounded-t-full bg-[hsl(234_50%_8%)]">
              <motion.img
                style={{ y: photoY, scale: photoScale }}
                src={profile.photo}
                alt={`Portrait of ${profile.name}`}
                loading="lazy"
                className="aspect-[3/4] w-full object-cover object-[50%_18%]"
              />
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[hsl(234_60%_10%/0.55)] via-transparent to-transparent" />
            </div>
          </motion.div>

          {/* signature: written, held, erased, written again */}
          <p
            aria-label={profile.name}
            className="absolute -bottom-7 left-1/2 -translate-x-1/2 -rotate-6 whitespace-nowrap font-['Caveat'] text-5xl font-bold text-primary"
          >
            <Signature text="Senthil" />
          </p>

          {/* fact badges */}
          {badges.map((b, i) => (
            <motion.span
              key={b.text}
              initial={{ opacity: 0, scale: 0.6 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 + i * 0.2, type: 'spring', stiffness: 300, damping: 18 }}
              className={`glass absolute flex items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1.5 text-[11px] font-bold text-foreground shadow-lg ${b.pos}`}
            >
              <b.icon size={12} className="text-primary" /> {b.text}
            </motion.span>
          ))}
          <motion.span
            initial={{ opacity: 0, scale: 0.6 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.9, type: 'spring', stiffness: 300, damping: 18 }}
            className="absolute -right-2 top-6 flex items-center gap-1.5 rounded-full bg-[hsl(234_60%_12%/0.92)] px-3 py-1.5 text-[11px] font-bold text-white shadow-lg"
          >
            <span className="relative flex h-2 w-2">
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            Open to work
          </motion.span>
        </motion.div>

        {/* statement */}
        <div className="pt-4 lg:pt-0">
          <motion.span initial="hidden" whileInView="visible" viewport={viewport} variants={fadeInUp} className="eyebrow">
            About Me
          </motion.span>
          <p ref={textRef} className="mt-4 text-[1.5rem] font-bold leading-[1.32] tracking-tight sm:text-3xl lg:text-[2.1rem]">
            {reduced
              ? tokens.map((t, i) => (
                  <span key={i} className={t.hl ? 'text-primary' : 'text-foreground'}>
                    {t.word}{' '}
                  </span>
                ))
              : tokens.map((t, i) => <Word key={i} t={t} i={i} n={tokens.length} progress={textProgress} />)}
          </p>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            variants={staggerContainer(0.08)}
            className="mt-10 grid grid-cols-2 gap-6 border-t border-border pt-8 sm:grid-cols-4"
          >
            {stats.map((s, i) => (
              <motion.div key={s.label} variants={fadeInUp}>
                <Stat {...s} delay={i * 0.12} />
              </motion.div>
            ))}
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={viewport} variants={fadeInUp} className="mt-8 flex flex-wrap gap-3">
            <a href="#contact" className="btn-gradient">
              Let's talk <ArrowRight size={15} />
            </a>
            <a href="/resume" className="btn-outline">
              <FileText size={15} /> Résumé
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
