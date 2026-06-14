import { useLayoutEffect, useRef, type ElementType } from 'react';
import { gsap } from '../lib/gsap';
import './reveal.css';

interface RevealTextProps {
  text: string;
  as?: ElementType;
  className?: string;
  /** Stagger delay between words (s). */
  stagger?: number;
}

/**
 * Splits a string into words wrapped in masks and reveals them one-by-one on
 * scroll. A lightweight, dependency-free alternative to GSAP SplitText: each
 * word slides up from behind a clip mask as the block enters the viewport.
 */
export function RevealText({
  text,
  as: Tag = 'p',
  className = '',
  stagger = 0.045,
}: RevealTextProps) {
  const ref = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      const words = el.querySelectorAll('.reveal__word > span');
      gsap.from(words, {
        yPercent: 120,
        duration: 1,
        ease: 'power4.out',
        stagger,
        scrollTrigger: {
          trigger: el,
          start: 'top 80%',
        },
      });
    }, el);

    return () => ctx.revert();
  }, [text, stagger]);

  return (
    <Tag ref={ref as never} className={`reveal ${className}`}>
      {text.split(' ').map((word, i) => (
        <span className="reveal__word" key={`${word}-${i}`}>
          <span>{word}</span>
          {' '}
        </span>
      ))}
    </Tag>
  );
}
