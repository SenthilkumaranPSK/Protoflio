import { useEffect, useRef } from 'react';
import { isTouch, prefersReduced } from '@/hooks/use-fx';

/**
 * Drifting "neural network" of nodes that link up when close and lean toward the
 * pointer. Pauses off-screen and when the tab is hidden; static on reduced motion.
 */
const NeuralField = ({ className = '' }: { className?: string }) => {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const touch = isTouch();
    const reduced = prefersReduced();
    const dpr = Math.min(window.devicePixelRatio || 1, touch ? 1.5 : 2);
    let W = 0;
    let H = 0;
    let lastW = -1;
    type P = { x: number; y: number; vx: number; vy: number; r: number; hue: number };
    let pts: P[] = [];
    const mouse = { x: -9999, y: -9999 };
    let raf = 0;
    let visible = true;

    const size = () => {
      const rect = canvas.getBoundingClientRect();
      W = rect.width;
      H = rect.height;
      if (Math.abs(W - lastW) < 2 && pts.length) return; // ignore mobile URL-bar height jitter
      lastW = W;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.round(Math.min(touch ? 34 : 90, (W * H) / (touch ? 20000 : 14000)));
      pts = Array.from({ length: n }, () => ({
        x: Math.random() * W,
        y: Math.random() * H,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        r: Math.random() * 1.6 + 0.8,
        hue: 220 + Math.random() * 60,
      }));
    };

    const dark = () => document.documentElement.classList.contains('dark');
    const LINK = touch ? 110 : 140;

    const frame = () => {
      ctx.clearRect(0, 0, W, H);
      const isDark = dark();
      for (const p of pts) {
        if (!reduced) {
          const dx = mouse.x - p.x;
          const dy = mouse.y - p.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < 180 * 180) {
            p.vx += dx * 0.00004;
            p.vy += dy * 0.00004;
          }
          p.vx *= 0.995;
          p.vy *= 0.995;
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0 || p.x > W) p.vx *= -1;
          if (p.y < 0 || p.y > H) p.vy *= -1;
        }
      }
      for (let i = 0; i < pts.length; i++) {
        const a = pts[i];
        for (let j = i + 1; j < pts.length; j++) {
          const b = pts[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d = Math.hypot(dx, dy);
          if (d < LINK) {
            ctx.strokeStyle = `hsla(${a.hue}, 90%, ${isDark ? 70 : 58}%, ${(1 - d / LINK) * (isDark ? 0.35 : 0.28)})`;
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
        const near = Math.hypot(mouse.x - a.x, mouse.y - a.y) < 120;
        ctx.fillStyle = `hsla(${a.hue}, 95%, ${isDark ? 72 : 56}%, ${near ? 0.95 : 0.6})`;
        ctx.beginPath();
        ctx.arc(a.x, a.y, near ? a.r + 1.2 : a.r, 0, Math.PI * 2);
        ctx.fill();
      }
      if (!reduced && visible) raf = requestAnimationFrame(frame);
    };

    const start = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(frame);
    };

    size();
    start();

    const ro = new ResizeObserver(() => {
      size();
      if (reduced) frame();
    });
    ro.observe(canvas);

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting && !document.hidden;
      if (visible) start();
    });
    io.observe(canvas);

    const onVis = () => {
      visible = !document.hidden;
      if (visible) start();
    };
    document.addEventListener('visibilitychange', onVis);

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
    };
    const onLeave = () => {
      mouse.x = mouse.y = -9999;
    };
    if (!touch) {
      window.addEventListener('pointermove', onMove, { passive: true });
      document.addEventListener('pointerleave', onLeave);
    }

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener('visibilitychange', onVis);
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className={`pointer-events-none ${className}`} />;
};

export default NeuralField;
