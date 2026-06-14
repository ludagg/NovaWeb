/**
 * Module-level scroll state shared between the DOM and the WebGL scene.
 *
 * The 3D scene reads `scrollState.progress` inside `useFrame` every tick.
 * Routing this through React state would trigger a re-render per frame, so we
 * keep it as a plain mutable object — written by Lenis, read by the renderer.
 */
export const scrollState = {
  /** Normalised scroll progress of the whole page, 0 → 1. */
  progress: 0,
  /** Instantaneous, normalised scroll velocity (eases the orb's energy). */
  velocity: 0,
};
