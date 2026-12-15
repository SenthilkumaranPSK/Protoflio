import { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight, ExternalLink, Github, ScanSearch } from 'lucide-react';
import { fadeInUp, staggerContainer, viewport } from '@/lib/motion';
import { profile, projects, type Project } from '@/data/portfolio';
import ProjectArt from './projects/ProjectArt';
import ProjectModal from './projects/ProjectModal';
import { OPEN_PROJECT } from '@/lib/events';

const Card = ({ p, onOpen }: { p: Project; onOpen: () => void }) => (
  <motion.article
    data-card
    variants={fadeInUp}
    whileHover={{ y: -3 }}
    className="ink-card group relative flex w-[78%] shrink-0 snap-start flex-col overflow-hidden rounded-3xl p-4 text-white sm:w-[46%] md:w-[31%] lg:w-[calc((100%-80px)/5)]"
  >
    {p.badge && (
      <span className="absolute right-3 top-3 z-20 rounded-full border border-white/20 bg-white/10 px-2 py-0.5 text-[10px] font-semibold text-sky-100 backdrop-blur">
        {p.badge}
      </span>
    )}

    <button
      onClick={onOpen}
      className="relative -mx-1 mb-3 aspect-[5/3] overflow-hidden rounded-2xl bg-[radial-gradient(circle_at_50%_40%,hsl(225_90%_40%/0.45),transparent_70%)] p-3 text-left outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
      aria-label={`Open the ${p.title} case study`}
    >
      <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(hsl(220_90%_70%/0.07)_1px,transparent_1px),linear-gradient(90deg,hsl(220_90%_70%/0.07)_1px,transparent_1px)] bg-[size:16px_16px]" />
      <div className="relative h-full transition-transform duration-700 group-hover:scale-[1.03]">
        <ProjectArt kind={p.art} />
      </div>
      {/* scan beam sweeps the illustration on hover */}
      <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-cyan-300/35 to-transparent opacity-0 transition-none group-hover:left-[110%] group-hover:opacity-100 group-hover:transition-[transform,opacity] group-hover:duration-1000" />
      <span className="absolute inset-x-3 bottom-3 flex translate-y-2 items-center justify-center gap-1.5 rounded-full bg-white/90 py-1.5 text-[11px] font-bold text-slate-900 opacity-0 shadow-lg transition-[transform,opacity] duration-300 group-hover:translate-y-0 group-hover:opacity-100">
        <ScanSearch size={13} /> Open case study
      </span>
    </button>

    <h3 className="text-base font-bold">{p.title}</h3>
    <p className="text-[11px] font-medium text-sky-200/80">{p.subtitle}</p>
    <p className="mt-2 flex-1 text-xs leading-relaxed text-slate-300">{p.description}</p>

    <div className="mt-3 flex flex-wrap gap-1">
      {p.tags.map((t) => (
        <span key={t} className="rounded-md bg-white/5 px-1.5 py-0.5 font-mono text-[9px] text-sky-100/80">
          {t}
        </span>
      ))}
    </div>

    <div className="mt-4 flex items-center gap-2">
      <button
        onClick={onOpen}
        className="inline-flex items-center gap-1.5 rounded-full border border-white/25 px-3 py-1.5 text-[11px] font-semibold transition-colors hover:border-sky-300 hover:bg-white/10"
      >
        View Project <ArrowRight size={12} className="transition-transform group-hover:translate-x-0.5" />
      </button>
      <a
        href={p.github}
        target="_blank"
        rel="noopener noreferrer"
        className="ml-auto rounded-full p-1.5 text-slate-300 transition-colors hover:text-white"
        aria-label={`${p.title} source on GitHub`}
      >
        <Github size={15} />
      </a>
      {p.live && (
        <a
          href={p.live}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full p-1.5 text-slate-300 transition-colors hover:text-white"
          aria-label={`${p.title} live demo`}
        >
          <ExternalLink size={14} />
        </a>
      )}
    </div>
  </motion.article>
);

const ProjectsSection = () => {
  const track = useRef<HTMLDivElement>(null);
  const [openId, setOpenId] = useState<string | null>(null);

  // "Used in" links elsewhere on the page open a project here.
  useEffect(() => {
    const onOpen = (e: Event) => {
      const id = (e as CustomEvent<string>).detail;
      setOpenId(id);
    };
    window.addEventListener(OPEN_PROJECT, onOpen);
    return () => window.removeEventListener(OPEN_PROJECT, onOpen);
  }, []);

  const list = projects;
  const openIndex = list.findIndex((p) => p.id === openId);

  const step = useCallback(
    (dir: 1 | -1) => {
      if (openIndex < 0) return;
      setOpenId(list[(openIndex + dir + list.length) % list.length].id);
    },
    [openIndex, list],
  );

  const scroll = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>('[data-card]');
    el.scrollBy({ left: dir * ((card?.offsetWidth ?? 240) + 20), behavior: 'smooth' });
  };

  return (
    <section id="projects" className="relative py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          variants={fadeInUp}
          className="flex flex-wrap items-end justify-between gap-4"
        >
          <div>
            <span className="eyebrow">My Projects</span>
            <h2 className="section-title">
              Built, Shipped <span className="text-primary">and Measured</span>
            </h2>
            <p className="mt-2 max-w-xl text-sm text-muted-foreground">
              Open any card for its case study — an animated architecture flow, what I built, and the code.
            </p>
          </div>
          <a
            href={`${profile.github}?tab=repositories`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-foreground transition-colors hover:text-primary"
          >
            View All Projects <ArrowRight size={15} />
          </a>
        </motion.div>

        <div className="relative mt-6">
          <button
            onClick={() => scroll(-1)}
            className="glass absolute -left-4 top-1/2 z-10 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full text-primary md:flex xl:-left-14"
            aria-label="Previous projects"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            onClick={() => scroll(1)}
            className="glass absolute -right-4 top-1/2 z-10 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full text-primary md:flex xl:-right-14"
            aria-label="Next projects"
          >
            <ChevronRight size={18} />
          </button>

          <motion.div
            ref={track}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            variants={staggerContainer(0.07)}
            className="no-scrollbar -mx-4 -mb-8 flex snap-x snap-mandatory scroll-px-4 gap-5 overflow-x-auto px-4 pb-14 pt-3 sm:-mx-6 sm:scroll-px-6 sm:px-6"
          >
            {list.map((p) => (
              <Card key={p.id} p={p} onOpen={() => setOpenId(p.id)} />
            ))}
          </motion.div>
        </div>
      </div>

      <ProjectModal
        project={openIndex >= 0 ? list[openIndex] : null}
        index={Math.max(openIndex, 0)}
        total={list.length}
        onClose={() => setOpenId(null)}
        onStep={step}
      />
    </section>
  );
};

export default ProjectsSection;
