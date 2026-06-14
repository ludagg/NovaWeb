import { useEffect } from 'react';
import { gsap, ScrollTrigger } from './gsap';
import { orbState, ORB_PRESETS } from './orbState';

/**
 * Wires each section to an orb preset. As a section scrolls into view, GSAP
 * tweens `orbState` toward that section's identity, giving The Core a distinct
 * look per section (the "signal gaining power" narrative). The renderer simply
 * reads the eased values.
 *
 * @param enabled  Start only once the preloader has handed over.
 */
export function useOrbDirector(enabled: boolean) {
  useEffect(() => {
    if (!enabled) return;

    const triggers = Object.entries(ORB_PRESETS).map(([id, preset]) => {
      const el = document.getElementById(id);
      if (!el) return null;

      const apply = () =>
        gsap.to(orbState, {
          ...preset,
          duration: 1.4,
          ease: 'power2.inOut',
          overwrite: true,
        });

      return ScrollTrigger.create({
        trigger: el,
        start: 'top 60%',
        end: 'bottom 40%',
        onEnter: apply,
        onEnterBack: apply,
      });
    });

    // Ensure positions are correct after fonts/layout settle.
    ScrollTrigger.refresh();

    return () => triggers.forEach((t) => t?.kill());
  }, [enabled]);
}
