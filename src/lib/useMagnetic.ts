import { useEffect, useRef } from 'react';
import { gsap } from './gsap';

/**
 * Magnetic hover: the element is gently pulled toward the cursor while hovered
 * and springs back on leave. Attach the returned ref to any element.
 *
 * @param strength  How far the element follows the cursor (0–1).
 */
export function useMagnetic<T extends HTMLElement = HTMLElement>(strength = 0.35) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // No magnetism on touch devices.
    if (window.matchMedia('(hover: none), (pointer: coarse)').matches) return;

    const xTo = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'power3' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'power3' });

    const onMove = (e: MouseEvent) => {
      const r = el.getBoundingClientRect();
      // Offset from element centre, scaled by strength.
      const x = (e.clientX - (r.left + r.width / 2)) * strength;
      const y = (e.clientY - (r.top + r.height / 2)) * strength;
      xTo(x);
      yTo(y);
    };

    const onLeave = () => {
      xTo(0);
      yTo(0);
    };

    el.addEventListener('mousemove', onMove);
    el.addEventListener('mouseleave', onLeave);
    return () => {
      el.removeEventListener('mousemove', onMove);
      el.removeEventListener('mouseleave', onLeave);
    };
  }, [strength]);

  return ref;
}
