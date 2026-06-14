import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { useProgress } from '@react-three/drei';
import './preloader.css';

interface PreloaderProps {
  onComplete: () => void;
}

/**
 * Boot screen: an eased 0→100 counter wired to the real asset-loading progress
 * (drei's useProgress reads THREE's global LoadingManager). Once everything is
 * loaded — and a minimum on-screen time has elapsed so it never just flashes —
 * it reveals the scene with a curtain wipe.
 */
export function Preloader({ onComplete }: PreloaderProps) {
  const { progress, active } = useProgress();
  const [count, setCount] = useState(0);
  const [done, setDone] = useState(false);
  const mountedAt = useRef(performance.now());

  // Ease the displayed counter toward the true progress every frame.
  useEffect(() => {
    let raf = 0;
    const tick = () => {
      setCount((c) => {
        const next = c + (progress - c) * 0.08;
        return progress - next < 0.4 ? progress : next;
      });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [progress]);

  // Trigger the reveal once loaded, counter caught up, and min-time elapsed.
  useEffect(() => {
    const MIN_MS = 1800;
    if (!active && progress >= 100 && count >= 99) {
      const wait = Math.max(0, MIN_MS - (performance.now() - mountedAt.current));
      const t = setTimeout(() => setDone(true), wait);
      return () => clearTimeout(t);
    }
  }, [active, progress, count]);

  return (
    <motion.div
      className="preloader"
      initial={{ y: 0 }}
      animate={done ? { y: '-100%' } : { y: 0 }}
      transition={{ duration: 1.1, ease: [0.76, 0, 0.24, 1] }}
      onAnimationComplete={() => done && onComplete()}
    >
      <div className="preloader__count">
        <span>{String(Math.round(count)).padStart(3, '0')}</span>
        <sup>%</sup>
      </div>

      <div className="preloader__row">
        <span className="label">Ludovic — LuvviX</span>
        <span className="label">Initialisation du signal</span>
      </div>

      <motion.div
        className="preloader__bar"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: count / 100 }}
        transition={{ ease: 'linear', duration: 0.1 }}
        style={{ width: '100%' }}
      />
    </motion.div>
  );
}
