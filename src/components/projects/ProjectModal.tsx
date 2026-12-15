import { useEffect } from 'react';
import { CheckCircle2, ChevronLeft, ChevronRight, ExternalLink, Github, Sparkles } from 'lucide-react';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '../ui/dialog';
import type { Project } from '@/data/portfolio';
import ProjectArt from './ProjectArt';
import FlowDiagram from './FlowDiagram';

interface Props {
  project: Project | null;
  onClose: () => void;
  onStep: (dir: 1 | -1) => void;
  index: number;
  total: number;
}

/** Full project story: hero art, animated "how it works" pipeline, highlights and links. */
const ProjectModal = ({ project, onClose, onStep, index, total }: Props) => {
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') onStep(1);
      if (e.key === 'ArrowLeft') onStep(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [project, onStep]);

  return (
    <Dialog open={!!project} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-h-[92vh] w-[calc(100%-1.5rem)] max-w-3xl overflow-y-auto rounded-3xl border-border/80 p-0 sm:rounded-3xl" data-lenis-prevent>
        {project && (
          <div key={project.id}>
            <div className="ink-card relative overflow-hidden rounded-t-3xl px-6 pb-6 pt-7 text-white sm:px-8">
              <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(hsl(220_90%_70%/0.07)_1px,transparent_1px),linear-gradient(90deg,hsl(220_90%_70%/0.07)_1px,transparent_1px)] bg-[size:20px_20px]" />
              <div aria-hidden="true" className="absolute -right-6 -top-4 h-40 w-64 opacity-70 sm:h-48 sm:w-80">
                <ProjectArt kind={project.art} />
              </div>
              <div className="relative max-w-md">
                <p className="font-mono text-[11px] text-sky-200/80">
                  {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
                  {project.badge && (
                    <span className="ml-2 rounded-full border border-white/20 bg-white/10 px-2 py-0.5 font-sans font-semibold text-sky-100">
                      {project.badge}
                    </span>
                  )}
                </p>
                <DialogTitle className="mt-3 text-2xl font-extrabold tracking-tight sm:text-3xl">{project.title}</DialogTitle>
                <DialogDescription className="mt-1 text-sm text-sky-100/80">{project.subtitle}</DialogDescription>
              </div>
            </div>

            <div className="space-y-6 px-6 py-6 sm:px-8">
              <section>
                <h3 className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary">
                  <Sparkles size={13} /> How it works
                </h3>
                <FlowDiagram steps={project.flow} />
              </section>

              <section>
                <h3 className="mb-2 text-xs font-bold uppercase tracking-wider text-primary">What I built</h3>
                <ul className="space-y-2">
                  {project.highlights.map((h) => (
                    <li key={h} className="flex gap-2.5 text-sm leading-relaxed text-muted-foreground">
                      <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-primary" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <div className="flex flex-wrap gap-2">
                {project.facts.map((f) => (
                  <span key={f} className="rounded-full bg-gradient-to-r from-blue-500/10 to-violet-500/15 px-3 py-1 text-xs font-semibold text-primary">
                    {f}
                  </span>
                ))}
                {project.tags.map((t) => (
                  <span key={t} className="rounded-full border border-border px-3 py-1 font-mono text-[11px] text-muted-foreground">
                    {t}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-2 border-t border-border pt-5">
                <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn-outline">
                  <Github size={15} /> Source code
                </a>
                {project.live && (
                  <a href={project.live} target="_blank" rel="noopener noreferrer" className="btn-gradient px-5 py-2.5">
                    <ExternalLink size={14} /> Live demo
                  </a>
                )}
                <div className="ml-auto flex gap-1.5">
                  <button onClick={() => onStep(-1)} className="glass flex h-10 w-10 items-center justify-center rounded-full text-primary" aria-label="Previous project">
                    <ChevronLeft size={18} />
                  </button>
                  <button onClick={() => onStep(1)} className="glass flex h-10 w-10 items-center justify-center rounded-full text-primary" aria-label="Next project">
                    <ChevronRight size={18} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default ProjectModal;
