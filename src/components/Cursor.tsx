import { useEffect, useRef, useState } from 'react';
import { gsap } from '../lib/gsap';
import './cursor.css';

/**
 * Custom cursor: an instant dot + a lagging ring. The ring grows and tints
 * when hovering anything interactive (`a`, `button`, `[data-magnetic]`).
 * Driven by GSAP `quickTo` for buttery, frame-rate-independent follow.
 */
export function Cursor() {
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    // Skip entirely on touch / coarse pointers.
    if (window.matchMedia('(hover: none), (pointer: coarse)').matches) return;

    const ring = ringRef.current!;
    const dot = dotRef.current!;

    // Different durations → the ring trails the dot for that premium lag.
    const ringX = gsap.quickTo(ring, 'x', { duration: 0.5, ease: 'power3' });
    const ringY = gsap.quickTo(ring, 'y', { duration: 0.5, ease: 'power3' });
    const dotX = gsap.quickTo(dot, 'x', { duration: 0.12, ease: 'power3' });
    const dotY = gsap.quickTo(dot, 'y', { duration: 0.12, ease: 'power3' });

    const onMove = (e: MouseEvent) => {
      ringX(e.clientX);
      ringY(e.clientY);
      dotX(e.clientX);
      dotY(e.clientY);
    };

    // Delegate hover detection so dynamically added elements work too.
    const onOver = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      setActive(!!t.closest('a, button, [data-magnetic]'));
    };

    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseover', onOver);
    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseover', onOver);
    };
  }, []);

  return (
    <>
      <div ref={ringRef} className={`cursor ${active ? 'is-active' : ''}`}>
        <div className="cursor__ring" />
      </div>
      <div ref={dotRef} className="cursor">
        <div className="cursor__dot" />
      </div>
    </>
  );
}
