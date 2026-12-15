import type { Tech } from '@/data/portfolio';

/** Renders a tech logo: colour SVG, CSS-mask-tinted mono SVG, or a gradient letter mark. */
const TechIcon = ({ tech, className = 'h-7 w-7' }: { tech: Tech; className?: string }) => {
  if (tech.icon)
    return (
      <img
        src={tech.icon}
        alt=""
        loading="lazy"
        decoding="async"
        className={`${className} object-contain ${tech.darkInvert ? 'dark:invert' : ''}`}
      />
    );
  if (tech.mono)
    return (
      <span
        aria-hidden="true"
        className={`${className} inline-block text-foreground`}
        style={{
          backgroundColor: tech.mono.color,
          WebkitMask: `url(${tech.mono.src}) center / contain no-repeat`,
          mask: `url(${tech.mono.src}) center / contain no-repeat`,
        }}
      />
    );
  return (
    <span
      aria-hidden="true"
      className={`${className} inline-flex items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 to-violet-500 text-[9px] font-extrabold text-white`}
    >
      {tech.mark}
    </span>
  );
};

export default TechIcon;
