import { motion } from 'framer-motion';
import { ArrowRight, BadgeCheck, Sparkles, Trophy } from 'lucide-react';
import { fadeInLeft, fadeInUp, staggerContainer, viewport } from '@/lib/motion';
import { achievements, certifications, profile, type Achievement } from '@/data/portfolio';

const TrophyArt = () => (
  <svg viewBox="0 0 200 200" className="h-full w-full" aria-hidden="true">
    <defs>
      <linearGradient id="gold" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#ffe08a" />
        <stop offset="0.45" stopColor="#f6b73c" />
        <stop offset="1" stopColor="#b8741a" />
      </linearGradient>
      <radialGradient id="halo" cx="50%" cy="45%" r="50%">
        <stop offset="0" stopColor="#ffd36b" stopOpacity="0.55" />
        <stop offset="1" stopColor="#ffd36b" stopOpacity="0" />
      </radialGradient>
    </defs>
    <circle cx="100" cy="88" r="88" fill="url(#halo)" />
    <ellipse cx="100" cy="92" rx="78" ry="22" fill="none" stroke="#ffcf5c" strokeOpacity="0.6" strokeWidth="1.5" transform="rotate(-12 100 92)">
      <animateTransform attributeName="transform" type="rotate" from="-12 100 92" to="348 100 92" dur="14s" repeatCount="indefinite" />
    </ellipse>
    <path d="M62 34 h76 v28 c0 26 -17 44 -38 44 s-38 -18 -38 -44z" fill="url(#gold)" />
    <path d="M62 42 c-22 0 -26 30 4 40" stroke="url(#gold)" strokeWidth="8" fill="none" strokeLinecap="round" />
    <path d="M138 42 c22 0 26 30 -4 40" stroke="url(#gold)" strokeWidth="8" fill="none" strokeLinecap="round" />
    <path d="M78 40 v18 c0 10 4 18 10 24" stroke="#fff6d6" strokeOpacity="0.7" strokeWidth="5" fill="none" strokeLinecap="round" />
    <rect x="92" y="104" width="16" height="22" fill="url(#gold)" />
    <rect x="72" y="124" width="56" height="10" rx="3" fill="url(#gold)" />
    <rect x="62" y="134" width="76" height="30" rx="5" fill="#1b1f3a" />
    <rect x="82" y="142" width="36" height="12" rx="2" fill="url(#gold)" opacity="0.85" />
    <ellipse cx="100" cy="172" rx="60" ry="8" fill="#5b6cff" opacity="0.25" />
  </svg>
);

const Mark = ({ icon }: { icon: Achievement['icon'] }) => {
  if (icon === 'trophy') return <Trophy size={30} className="text-amber-500" />;
  if (icon === 'aws')
    return <span className="text-xl font-black tracking-tight text-[#ff9900]">aws</span>;
  if (icon === 'paper') return <BadgeCheck size={30} className="text-primary" />;
  return (
    <span className="text-3xl font-black">
      <span className="text-[#4285f4]">G</span>
    </span>
  );
};

const AchievementsSection = () => (
  <section id="achievements" className="relative py-16 lg:py-24">
    <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-[0.7fr_0.9fr_1.6fr]">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        variants={fadeInLeft}
        className="mx-auto w-48 sm:w-56"
      >
        <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}>
          <TrophyArt />
        </motion.div>
      </motion.div>

      <motion.div initial="hidden" whileInView="visible" viewport={viewport} variants={staggerContainer(0.1)}>
        <motion.span variants={fadeInUp} className="eyebrow">
          <Sparkles size={14} className="-ml-1" /> Achievements
        </motion.span>
        <motion.h2 variants={fadeInUp} className="section-title">Recognition &amp; Impact</motion.h2>
        <motion.p variants={fadeInUp} className="mt-3 text-muted-foreground">
          Hackathon results, research and certifications that reflect how I build.
        </motion.p>
        <motion.a
          variants={fadeInUp}
          href={profile.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-outline mt-6"
        >
          View All Achievements <ArrowRight size={15} />
        </motion.a>
      </motion.div>

      <div>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          variants={staggerContainer(0.1)}
          className="grid gap-4 sm:grid-cols-3"
        >
          {achievements.map((a) => (
            <motion.article
              key={a.title}
              variants={fadeInUp}
              onPointerMove={(e) => {
                const r = e.currentTarget.getBoundingClientRect();
                e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
                e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
              }}
              className="glass group relative flex flex-col items-center overflow-hidden rounded-3xl px-4 pb-4 pt-6 text-center [@media(hover:hover)]:h-64 [@media(hover:hover)]:pb-0"
            >
              {/* pointer spotlight */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                style={{ background: 'radial-gradient(220px circle at var(--mx, 50%) var(--my, 30%), hsl(var(--primary) / 0.16), transparent 70%)' }}
              />
              <span className="relative flex h-16 w-16 items-center justify-center rounded-full bg-card shadow-[0_10px_30px_-10px_hsl(var(--primary)/0.5)] transition-transform duration-500 group-hover:-translate-y-1 group-hover:scale-90">
                <Mark icon={a.icon} />
              </span>
              <h3 className="relative mt-4 text-sm font-bold leading-snug text-foreground">{a.title}</h3>
              <p className="relative mt-1 text-[11px] text-muted-foreground">{a.detail}</p>
              <span className="relative mt-3 rounded-full bg-gradient-to-r from-blue-500/15 to-violet-500/15 px-3 py-1 text-[11px] font-bold text-primary">
                {a.tag}
              </span>
              {/* story drawer */}
              <p className="mt-4 rounded-2xl [@media(hover:hover)]:absolute [@media(hover:hover)]:inset-x-2 [@media(hover:hover)]:bottom-2 [@media(hover:hover)]:mt-0 bg-gradient-to-br from-blue-600 to-violet-700 px-3 py-3 text-left text-[12px] font-medium leading-relaxed text-white shadow-lg transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] [@media(hover:hover)]:translate-y-[125%] [@media(hover:hover)]:group-hover:translate-y-0">
                {a.story}
              </p>
            </motion.article>
          ))}
        </motion.div>

        <motion.ul
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          variants={staggerContainer(0.05)}
          className="mt-4 flex flex-wrap gap-2"
        >
          {certifications.map((c) => (
            <motion.li
              key={c}
              variants={fadeInUp}
              className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card/60 px-3 py-1.5 text-[11px] font-medium text-muted-foreground"
            >
              <BadgeCheck size={13} className="text-primary" /> {c}
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </div>
  </section>
);

export default AchievementsSection;
