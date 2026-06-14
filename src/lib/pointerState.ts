import { useEffect } from 'react';

/**
 * Global, normalised pointer position (-1..1, y up). The WebGL canvas sits
 * behind the DOM with `pointer-events: none`, so it can't receive its own
 * pointer events — we track them on `window` and let the scene read this.
 */
export const pointerState = { x: 0, y: 0 };

/** Attach the window-level pointer listener once, near the app root. */
export function usePointerTracking() {
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      pointerState.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerState.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);
}
