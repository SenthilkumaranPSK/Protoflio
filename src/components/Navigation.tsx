import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from 'framer-motion';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { EASE_BUTTER } from '@/lib/motion';
import { useLenis } from '@/hooks/use-lenis';
import { useTheme } from '@/hooks/use-theme';
import { profile } from '@/data/portfolio';

const navItems = [
  { name: 'Home', id: 'home' },
  { name: 'About', id: 'about' },
  { name: 'Projects', id: 'projects' },
  { name: 'Skills', id: 'skills' },
  { name: 'Experience', id: 'experience' },
  { name: 'Achievements', id: 'achievements' },
  { name: 'Contact', id: 'contact' },
];

const Navigation = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('home');
  const [hidden, setHidden] = useState(false);
  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 220, damping: 32, restDelta: 0.001 });
  const lenis = useLenis();
  const { theme, toggle } = useTheme();
  const location = useLocation();
  const isHome = location.pathname === '/';

  // Hide while reading downwards, peek back on any upward scroll or when the pointer nears the top.
  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 24);
    if (y < 400) setHidden(false);
    else if (y > prev + 6) setHidden(true);
    else if (y < prev - 6) setHidden(false);
  });

  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const onMove = (e: MouseEvent) => {
      if (e.clientY < 72) setHidden(false);
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  useEffect(() => {
    if (!isHome) return;
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    );
    navItems.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [isHome]);

  const go = (id: string) => (e: React.MouseEvent) => {
    setOpen(false);
    if (!isHome) return; // let the router navigate to /#id
    e.preventDefault();
    const el = document.getElementById(id);
    if (!el) return;
    if (lenis) lenis.scrollTo(id === 'home' ? 0 : el, { offset: -80 });
    else el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: hidden && !open ? -96 : 0, opacity: 1 }}
      transition={{ duration: hidden ? 0.35 : 0.5, ease: EASE_BUTTER }}
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300 ${
        scrolled ? 'border-b border-border/70 bg-background/75 backdrop-blur-xl' : 'bg-transparent'
      }`}
    >
      <motion.div
        aria-hidden="true"
        style={{ scaleX: progress }}
        className="absolute inset-x-0 bottom-0 h-[2px] origin-left bg-gradient-to-r from-blue-500 via-indigo-500 to-violet-500"
      />
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:h-[72px]">
        <Link to="/#home" onClick={go('home')} className="flex items-center gap-3" aria-label="Home">
          <span className="block leading-tight">
            <span className="block text-base font-extrabold tracking-tight text-foreground sm:text-sm sm:font-bold">{profile.name}</span>
            <span className="hidden text-[11px] font-medium text-muted-foreground sm:block">{profile.title}</span>
          </span>
        </Link>

        <div className="glass hidden items-center gap-1 rounded-full p-1 lg:flex">
          {navItems.map((item) => {
            const isActive = isHome && active === item.id;
            return (
              <Link
                key={item.id}
                to={`/#${item.id}`}
                onClick={go(item.id)}
                className={`relative rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-colors ${
                  isActive ? 'text-primary' : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-full border border-primary/40 bg-card shadow-sm"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative">{item.name}</span>
              </Link>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={toggle}
            className="inline-flex items-center gap-2 rounded-full bg-[hsl(var(--navy))] px-4 py-2 text-xs font-semibold text-white shadow-lg shadow-primary/20 transition-transform hover:-translate-y-0.5 dark:bg-white dark:text-slate-900"
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          >
            {theme === 'dark' ? <Sun size={14} /> : <Moon size={14} />}
            <span className="hidden sm:inline">{theme === 'dark' ? 'Light Mode' : 'Dark Mode'}</span>
          </button>
          <button
            onClick={() => setOpen((o) => !o)}
            className="glass inline-flex h-10 w-10 items-center justify-center rounded-full lg:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="mx-4 mb-3 rounded-3xl border border-border bg-card/95 p-3 shadow-2xl backdrop-blur-xl lg:hidden"
          >
            {navItems.map((item) => (
              <Link
                key={item.id}
                to={`/#${item.id}`}
                onClick={go(item.id)}
                className={`block rounded-2xl px-4 py-3 text-sm font-semibold ${
                  isHome && active === item.id ? 'bg-primary/10 text-primary' : 'text-foreground'
                }`}
              >
                {item.name}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Navigation;
