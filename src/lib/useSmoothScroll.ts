import { useEffect } from 'react';
import Lenis from 'lenis';
import { gsap, ScrollTrigger } from './gsap';
import { scrollState } from './scrollState';

/**
 * Boots Lenis inertial smooth-scroll and wires it to GSAP's ticker so that
 * ScrollTrigger and Lenis share a single RAF loop (no double rAF, no jank).
 *
 * Also keeps `scrollState` up to date for the WebGL scene to consume.
 *
 * @param enabled  Pass false (e.g. while the preloader runs) to keep the page
 *                 locked; Lenis only starts once the scene is revealed.
 */
export function useSmoothScroll(enabled: boolean) {
  useEffect(() => {
    if (!enabled) return;

    const lenis = new Lenis({
      duration: 1.15,
      // Custom expo-out easing — inertial but settles fast, never "floaty".
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.5,
    });

    lenis.on('scroll', (e: { progress: number; velocity: number }) => {
      scrollState.progress = e.progress;
      scrollState.velocity = e.velocity;
      ScrollTrigger.update();
    });

    // Drive Lenis from GSAP's ticker (one loop to rule them all).
    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(raf);
      lenis.destroy();
    };
  }, [enabled]);
}
