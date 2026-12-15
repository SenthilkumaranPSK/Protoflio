import { Heart } from 'lucide-react';
import { profile } from '@/data/portfolio';

const Footer = () => (
  <footer className="border-t border-white/10 bg-[hsl(var(--navy))] text-white">
    <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 pb-24 pt-7 sm:flex-row sm:px-6 sm:pb-7">
      <div className="flex items-center gap-3 text-sm">
        <span className="flex flex-col leading-tight sm:flex-row sm:items-center sm:gap-3">
          <span className="whitespace-nowrap font-bold">{profile.name}</span>
          <span className="hidden h-4 w-px bg-white/25 sm:block" />
          <span className="text-xs text-slate-300 sm:text-sm">{profile.title}</span>
        </span>
      </div>
      <p className="flex items-center gap-1.5 text-sm text-slate-300">
        <Heart size={14} className="fill-violet-400 text-violet-400" /> Dream Bigger. Build Better.
        <span className="ml-2 text-slate-500">© {new Date().getFullYear()}</span>
      </p>
    </div>
  </footer>
);

export default Footer;
