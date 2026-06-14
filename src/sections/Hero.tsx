import { motion } from 'framer-motion';

const ease = [0.16, 1, 0.3, 1] as const;

/** Animated reveal once the preloader hands over (`ready`). */
const lineVariants = {
  hidden: { y: '110%' },
  show: (i: number) => ({
    y: '0%',
    transition: { duration: 1.2, ease, delay: 0.1 + i * 0.12 },
  }),
};

export function Hero({ ready }: { ready: boolean }) {
  return (
    <section id="hero" className="hero">
      <div className="hero__top">
        <motion.span
          className="label"
          initial={{ opacity: 0 }}
          animate={ready ? { opacity: 1 } : {}}
          transition={{ duration: 1, ease, delay: 0.4 }}
        >
          Software Engineer · Founder of LuvviX
        </motion.span>
        <motion.span
          className="label"
          initial={{ opacity: 0 }}
          animate={ready ? { opacity: 1 } : {}}
          transition={{ duration: 1, ease, delay: 0.5 }}
        >
          Douala → World
        </motion.span>
      </div>

      <h1 className="hero__title display">
        <span className="hero__line">
          <motion.span variants={lineVariants} initial="hidden" animate={ready ? 'show' : 'hidden'} custom={0}>
            LUDOVIC
          </motion.span>
        </span>
        <span className="hero__line hero__line--accent">
          <motion.span variants={lineVariants} initial="hidden" animate={ready ? 'show' : 'hidden'} custom={1}>
            BUILDS
          </motion.span>
        </span>
        <span className="hero__line">
          <motion.span variants={lineVariants} initial="hidden" animate={ready ? 'show' : 'hidden'} custom={2}>
            SIGNAL
          </motion.span>
        </span>
      </h1>

      <div className="hero__bottom">
        <motion.p
          className="hero__tagline"
          initial={{ opacity: 0, y: 20 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease, delay: 0.9 }}
        >
          Je conçois des plateformes qui transforment des idées en infrastructure —
          de la génération de backend à l’intelligence urbaine temps réel.
        </motion.p>
        <motion.div
          className="hero__scroll"
          initial={{ opacity: 0 }}
          animate={ready ? { opacity: 1 } : {}}
          transition={{ duration: 1, ease, delay: 1.1 }}
        >
          <span className="label">Scroll</span>
          <span className="hero__scroll-line" />
        </motion.div>
      </div>
    </section>
  );
}
