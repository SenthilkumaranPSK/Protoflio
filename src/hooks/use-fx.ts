import { useEffect, useState } from 'react';

/** Coarse-pointer / small screens: heavy per-frame effects are reduced there. */
export const isTouch = () =>
  typeof window !== 'undefined' && window.matchMedia('(max-width: 720px), (hover: none) and (pointer: coarse)').matches;

export const prefersReduced = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Index that advances every `ms` (static on reduced motion). */
export const useRotate = (length: number, ms = 2600) => {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (prefersReduced()) return;
    const id = window.setInterval(() => setI((n) => (n + 1) % length), ms);
    return () => window.clearInterval(id);
  }, [length, ms]);
  return i;
};
