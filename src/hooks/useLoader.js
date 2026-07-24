import { useState, useEffect, useRef } from 'react';

export function useLoader(onComplete) {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState('loading'); // loading | fading | done
  const startRef = useRef(null);
  const rafRef = useRef(null);

  useEffect(() => {
    const DURATION = 1600; // ms to reach 100% — fast & snappy
    startRef.current = performance.now();

    function tick(now) {
      const elapsed = now - startRef.current;
      // ease-out curve: fast start, smooth finish
      const t = Math.min(1, elapsed / DURATION);
      const p = Math.min(100, Math.round((1 - Math.pow(1 - t, 2)) * 100));
      setProgress(p);
      if (p < 100) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        setPhase('fading');
        setTimeout(() => {
          setPhase('done');
          onComplete();
        }, 300);
      }
    }

    rafRef.current = requestAnimationFrame(tick);

    // Hard timeout guard at 2200ms
    const guard = setTimeout(() => {
      cancelAnimationFrame(rafRef.current);
      setProgress(100);
      setPhase('fading');
      setTimeout(() => { setPhase('done'); onComplete(); }, 300);
    }, 2200);

    return () => {
      cancelAnimationFrame(rafRef.current);
      clearTimeout(guard);
    };
  }, [onComplete]);

  return { progress, phase };
}
