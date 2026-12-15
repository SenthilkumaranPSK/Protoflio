import { useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { motion } from 'framer-motion';

/*
 * The hero photo, brought to life. The image is drawn "object-cover" by hand so we know exactly
 * where every object lands, and animated overlays are pinned to the photo's own pixel coordinates
 * (source image is 1240×1269): the monitor thinks, the laptop pulses, the headphones play, the mug
 * steams, the desk LEDs run, and the robot (cut out of the photo into its own sprites) waves hello
 * and shuffles on the spot. Transform/opacity only.
 */

const IW = 1240;
const IH = 1269;
const FOCUS = { x: 0.62, y: 0.42 };

/** absolute box in image pixels → % of the stage */
const box = (x: number, y: number, w: number, h: number): CSSProperties => ({
  position: 'absolute',
  left: `${(x / IW) * 100}%`,
  top: `${(y / IH) * 100}%`,
  width: `${(w / IW) * 100}%`,
  height: `${(h / IH) * 100}%`,
});

const Glow = ({ style, color = '103 232 249', duration = 3, delay = 0, children }: { style: CSSProperties; color?: string; duration?: number; delay?: number; children?: ReactNode }) => (
  <motion.div
    style={{ ...style, background: `radial-gradient(closest-side, rgb(${color} / 0.75), rgb(${color} / 0.25) 55%, transparent)` }}
    className="mix-blend-screen"
    animate={{ opacity: [0.25, 0.9, 0.25], scale: [0.92, 1.06, 0.92] }}
    transition={{ duration, repeat: Infinity, ease: 'easeInOut', delay }}
  >
    {children}
  </motion.div>
);

/* ── robot ─────────────────────────────────────────────────────────── */

// sprite boxes in image pixels (see public/images/robot-*.webp)
const BODY = { x: 1061, y: 551, w: 68, h: 137 };
const ARM = { x: 1116, y: 603, w: 28, h: 53 };
const R = { x: 1040, y: 520, w: 120, h: 172 }; // the robot's own frame
const rel = (x: number, y: number, w: number, h: number): CSSProperties => ({
  position: 'absolute',
  left: `${((x - R.x) / R.w) * 100}%`,
  top: `${((y - R.y) / R.h) * 100}%`,
  width: `${(w / R.w) * 100}%`,
  height: `${(h / R.h) * 100}%`,
});

const LOOP = 9; // seconds per routine
// 0–.08 idle · .08–.14 raise arm · .14–.46 wave · .46–.54 lower · .58–.9 shuffle · rest
const Robot = () => (
  <div style={box(R.x, R.y, R.w, R.h)}>
    {/* speech bubble */}
    <motion.div
      className="absolute bottom-[80%] right-[66%] origin-bottom-right whitespace-nowrap rounded-xl rounded-br-sm bg-white px-[0.5em] py-[0.2em] text-[clamp(8px,0.9vw,12px)] font-bold text-slate-800 shadow-lg shadow-blue-900/20"
      animate={{ opacity: [0, 0, 1, 1, 0, 0], scale: [0.6, 0.6, 1, 1, 0.8, 0.8], y: [4, 4, 0, 0, -4, -4] }}
      transition={{ duration: LOOP, repeat: Infinity, times: [0, 0.08, 0.13, 0.48, 0.54, 1] }}
    >
      Hi there! 👋
    </motion.div>

    {/* body + arm move together: breathe, then shuffle left/right */}
    <motion.div
      className="absolute inset-0"
      animate={{
        x: ['0%', '0%', '0%', '-3%', '-3%', '3%', '3%', '0%', '0%'],
        y: ['0%', '-0.8%', '0%', '-2.2%', '0%', '-2.2%', '0%', '-0.8%', '0%'],
        rotate: [0, 0, 0, -3, 0, 3, 0, 0, 0],
      }}
      transition={{ duration: LOOP, repeat: Infinity, ease: 'easeInOut', times: [0, 0.3, 0.58, 0.64, 0.7, 0.76, 0.82, 0.9, 1] }}
      style={{ originX: 0.5, originY: 1 }}
    >
      {/* soft contact shadow */}
      <div className="absolute bottom-[2%] left-[22%] h-[5%] w-[50%] rounded-[50%] bg-slate-900/25 blur-[2px]" />
      <img src="/images/robot-body.webp" alt="" draggable={false} style={rel(BODY.x, BODY.y, BODY.w, BODY.h)} />
      {/* eyes: blink + glow */}
      {[1078, 1097].map((ex) => (
        <motion.span
          key={ex}
          className="absolute rounded-full bg-cyan-300 mix-blend-screen blur-[1.5px]"
          style={rel(ex - 6, 567, 12, 11)}
          animate={{ opacity: [0.35, 0.9, 0.35, 0.35, 0, 0.35], scaleY: [1, 1, 1, 1, 0.1, 1] }}
          transition={{ duration: 4.5, repeat: Infinity, times: [0, 0.3, 0.6, 0.9, 0.94, 1] }}
        />
      ))}
      {/* chest light */}
      <motion.span
        className="absolute rounded-full bg-cyan-300 mix-blend-screen blur-[2px]"
        style={rel(1074, 603, 11, 11)}
        animate={{ opacity: [0.2, 0.85, 0.2] }}
        transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
      />
      {/* waving arm, pivots at the shoulder */}
      <motion.img
        src="/images/robot-arm.webp"
        alt=""
        draggable={false}
        style={{ ...rel(ARM.x, ARM.y, ARM.w, ARM.h), originX: 0.18, originY: 0.09 }}
        animate={{ rotate: [0, 0, -140, -115, -155, -115, -155, -120, -140, 0, 0] }}
        transition={{ duration: LOOP, repeat: Infinity, ease: 'easeInOut', times: [0, 0.08, 0.14, 0.2, 0.26, 0.32, 0.38, 0.42, 0.46, 0.54, 1] }}
      />
    </motion.div>
  </div>
);

/* ── the rest of the desk ──────────────────────────────────────────── */

/** scrolling "code" lines for the monitor's side panels */
const CODE = [62, 88, 45, 74, 30, 92, 58, 80, 40, 70, 52, 86, 36, 66, 78, 48];
const CodeColumn = ({ style, duration }: { style: CSSProperties; duration: number }) => (
  <div
    style={style}
    className="overflow-hidden rounded-[2px] bg-[rgb(3_38_110)] [mask-image:linear-gradient(to_bottom,transparent,black_12%,black_88%,transparent)]"
  >
    <motion.div className="px-[8%]" animate={{ y: ['0%', '-50%'] }} transition={{ duration, repeat: Infinity, ease: 'linear' }}>
      {[...CODE, ...CODE].map((w, i) => (
        <div key={i} className="flex h-[5.5%] min-h-[3px] items-center gap-[6%] py-[1.5%]">
          <span className="h-[2px] w-[8%] shrink-0 rounded-full bg-sky-300/60" />
          <span
            className={`h-[2px] rounded-full ${i % 5 === 0 ? 'bg-violet-300' : i % 3 === 0 ? 'bg-emerald-300' : 'bg-cyan-200'}`}
            style={{ width: `${w * 0.8}%`, opacity: 0.85 }}
          />
        </div>
      ))}
    </motion.div>
    {/* blinking caret */}
    <motion.span
      className="absolute bottom-[14%] left-[12%] h-[3px] w-[14%] bg-white"
      animate={{ opacity: [1, 0, 1] }}
      transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
    />
  </div>
);

const Monitor = () => (
  <>
    {/* the brain, cut out of the screen and spun as a hologram */}
    <div style={{ ...box(727, 476, 140, 124), perspective: '420px' }} className="mix-blend-screen">
      <motion.div
        className="relative h-full w-full [transform-style:preserve-3d]"
        animate={{ rotateY: [0, 360] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
      >
        {[0, 90].map((deg) => (
          <img
            key={deg}
            src="/images/brain.webp"
            alt=""
            draggable={false}
            className="absolute inset-0 h-full w-full [mask-image:radial-gradient(closest-side,black_72%,transparent)]"
            style={{ transform: `rotateY(${deg}deg)`, opacity: deg ? 0.7 : 1 }}
          />
        ))}
      </motion.div>
    </div>
    <div style={box(668, 455, 257, 156)} className="pointer-events-none overflow-hidden mix-blend-screen">
      {/* brain glow + neurons firing */}
      <Glow style={{ position: 'absolute', left: '30%', top: '8%', width: '40%', height: '70%' }} duration={2.6} />
      {[
        [42, 22], [55, 18], [60, 38], [47, 45], [37, 34], [52, 30],
      ].map(([x, y], i) => (
        <motion.span
          key={i}
          className="absolute h-[4%] w-[2.5%] rounded-full bg-white shadow-[0_0_6px_2px_rgb(103_232_249)]"
          style={{ left: `${x}%`, top: `${y}%` }}
          animate={{ opacity: [0, 1, 0], scale: [0.4, 1.3, 0.4] }}
          transition={{ duration: 1.4, repeat: Infinity, delay: i * 0.37, repeatDelay: 0.9 }}
        />
      ))}
      {/* scanline */}
      <motion.div
        className="absolute inset-x-0 top-0 h-[14%] bg-gradient-to-b from-transparent via-cyan-200/35 to-transparent"
        animate={{ y: ['-100%', '720%'] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: 'linear', repeatDelay: 0.6 }}
      />
    </div>
    {/* code running in the side panels */}
    <CodeColumn style={{ ...box(676, 500, 31, 95), position: 'absolute' }} duration={7} />
    <CodeColumn style={{ ...box(881, 480, 35, 115), position: 'absolute' }} duration={9} />
  </>
);

const Laptop = () => (
  <div style={box(950, 605, 70, 52)} className="mix-blend-screen">
    <Glow style={{ position: 'absolute', inset: '10% 22%' }} duration={1.8} />
    <motion.div
      className="absolute left-1/2 top-1/2 h-[70%] w-[48%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-cyan-200/80"
      animate={{ rotate: 360 }}
      transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
    />
    <motion.div
      className="absolute left-1/2 top-1/2 h-[40%] w-[28%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-100"
      animate={{ scale: [0.6, 1.8], opacity: [0.9, 0] }}
      transition={{ duration: 1.8, repeat: Infinity, ease: 'easeOut' }}
    />
  </div>
);

const Headphones = () => (
  <div style={box(540, 560, 115, 90)}>
    {/* sound waves from each ear cup */}
    {[
      { left: '-6%', origin: '100% 50%', sign: -1 },
      { left: '82%', origin: '0% 50%', sign: 1 },
    ].map(({ left, origin, sign }) =>
      [0, 0.5, 1].map((d) => (
        <motion.span
          key={`${left}${d}`}
          className={`absolute top-[30%] h-[46%] w-[22%] rounded-full border-cyan-400 drop-shadow-[0_0_4px_rgb(103_232_249)] ${sign < 0 ? 'border-l-[3px]' : 'border-r-[3px]'}`}
          style={{ left, originX: origin === '0% 50%' ? 0 : 1, originY: 0.5 }}
          animate={{ x: [0, sign * 10], opacity: [0.9, 0], scale: [0.7, 1.25] }}
          transition={{ duration: 1.5, repeat: Infinity, delay: d, ease: 'easeOut' }}
        />
      )),
    )}
    {/* notes */}
    {['♪', '♫', '♪'].map((n, i) => (
      <motion.span
        key={i}
        className="absolute top-[6%] text-[clamp(9px,1vw,14px)] font-bold text-cyan-300 drop-shadow-[0_0_4px_rgb(103_232_249)]"
        style={{ left: `${30 + i * 18}%` }}
        animate={{ y: [0, -26], x: [0, (i - 1) * 6], opacity: [0, 1, 0], rotate: [-10, 10] }}
        transition={{ duration: 2.4, repeat: Infinity, delay: i * 0.8, ease: 'easeOut' }}
      >
        {n}
      </motion.span>
    ))}
  </div>
);

const Steam = () => (
  <div style={box(530, 610, 30, 45)}>
    {[0, 1, 2].map((i) => (
      <motion.span
        key={i}
        className="absolute bottom-0 h-[55%] w-[22%] rounded-full bg-white/70 blur-[2px]"
        style={{ left: `${20 + i * 22}%` }}
        animate={{ y: ['10%', '-70%'], opacity: [0, 0.7, 0], scaleX: [0.6, 1.2, 0.8] }}
        transition={{ duration: 2.6, repeat: Infinity, delay: i * 0.85, ease: 'easeOut' }}
      />
    ))}
  </div>
);

/** a light pulse running along a straight neon edge (start → end, in image px) */
const Runner = ({ from, to, thick = 5, duration = 3.5, delay = 0 }: { from: [number, number]; to: [number, number]; thick?: number; duration?: number; delay?: number }) => {
  const len = Math.hypot(to[0] - from[0], to[1] - from[1]);
  const deg = (Math.atan2(to[1] - from[1], to[0] - from[0]) * 180) / Math.PI;
  return (
    <div
      className="overflow-hidden mix-blend-screen"
      style={{ ...box(from[0], from[1] - thick / 2, len, thick), transform: `rotate(${deg}deg)`, transformOrigin: '0 50%' }}
    >
      <motion.div
        className="h-full w-[22%] rounded-full bg-gradient-to-r from-transparent via-cyan-200 to-transparent"
        animate={{ x: ['-100%', '460%'] }}
        transition={{ duration, repeat: Infinity, ease: 'easeInOut', delay, repeatDelay: 1.2 }}
      />
    </div>
  );
};

const Globe = () => (
  <div style={box(170, 555, 112, 112)} className="mix-blend-screen">
    <Glow style={{ position: 'absolute', inset: '8%' }} duration={3.4} />
    <motion.div className="absolute inset-[6%]" animate={{ rotate: 360 }} transition={{ duration: 7, repeat: Infinity, ease: 'linear' }}>
      <span className="absolute left-1/2 top-0 h-[7%] w-[7%] -translate-x-1/2 rounded-full bg-white shadow-[0_0_8px_3px_rgb(103_232_249)]" />
    </motion.div>
  </div>
);

/* ── stage ─────────────────────────────────────────────────────────── */

const LiveDesk = ({ className = '' }: { className?: string }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [rect, setRect] = useState<CSSProperties>({ inset: 0 });

  // replicate object-fit: cover with the same focus point, so overlays stay pinned
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fit = () => {
      const { width: W, height: H } = el.getBoundingClientRect();
      const s = Math.max(W / IW, H / IH);
      const w = IW * s;
      const h = IH * s;
      setRect({ left: (W - w) * FOCUS.x, top: (H - h) * FOCUS.y, width: w, height: h });
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div ref={ref} className={`absolute inset-0 overflow-hidden ${className}`}>
      <div className="absolute" style={rect}>
        <img
          src="/images/hero-workspace.webp"
          srcSet="/images/hero-workspace-720.webp 720w, /images/hero-workspace.webp 1240w"
          sizes="(min-width: 1024px) 60vw, 100vw"
          alt=""
          draggable={false}
          {...{ fetchpriority: 'high' }}
          className="absolute inset-0 h-full w-full"
        />
        <Globe />
        <Monitor />
        <Laptop />
        <Headphones />
        <Steam />
        {/* desk LEDs: front edge, the leg's neon, the drawer strips */}
        <Runner from={[340, 694]} to={[1240, 737]} thick={4} duration={4.2} />
        <Runner from={[522, 722]} to={[503, 832]} thick={5} duration={2.6} delay={0.8} />
        <Runner from={[1058, 773]} to={[1152, 776]} thick={5} duration={2.2} delay={0.4} />
        <Runner from={[1058, 869]} to={[1152, 872]} thick={5} duration={2.2} delay={1.4} />
        <Robot />
      </div>
    </div>
  );
};

export default LiveDesk;
