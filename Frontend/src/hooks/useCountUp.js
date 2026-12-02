import { useEffect, useState } from 'react';
import { useReducedMotion } from './useReducedMotion';

/**
 * Smoothly counts from 0 to a target number when active, respecting reduced motion.
 * @param {number} target - Final numeric value.
 * @param {boolean} [start=true] - Whether to start counting.
 * @param {number} [duration=900] - Animation duration in ms.
 * @param {number} [decimals=0] - Decimal places to preserve.
 * @returns {number} Current animated value.
 */
export function useCountUp(target, start = true, duration = 900, decimals = 0) {
  const prefersReducedMotion = useReducedMotion();
  const [value, setValue] = useState(() => (prefersReducedMotion ? target : 0));

  useEffect(() => {
    if (!start || prefersReducedMotion) return undefined;

    let rafId = 0;
    const startTime = performance.now();

    const step = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = target * eased;
      const factor = Math.pow(10, decimals);
      setValue(Math.round(current * factor) / factor);

      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        setValue(target);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [target, start, duration, decimals, prefersReducedMotion]);

  return prefersReducedMotion ? target : value;
}
