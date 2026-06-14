import { motion } from 'framer-motion';

const stack = [
  { group: 'Backend', level: 0.95, items: 'Node · Python · Go · PostgreSQL · GraphQL' },
  { group: 'Realtime & Data', level: 0.9, items: 'WebSockets · Kafka · Time-series · Geospatial' },
  { group: 'Frontend', level: 0.88, items: 'React · TypeScript · WebGL · Three.js' },
  { group: 'Infra & Cloud', level: 0.85, items: 'Docker · Kubernetes · CI/CD · Edge' },
  { group: 'Product & AI', level: 0.82, items: 'LLM apps · System design · DX · Scaling' },
];

const marquee = 'ZEROAPI · URBANOS · ONBUCH · LUVVIX · DOUALA · GLOBAL TECH · ';

export function Skills() {
  return (
    <section id="stack" className="section skills">
      <div className="eyebrow">
        <span className="label">03 — Stack & compétences</span>
      </div>

      <div className="skills__list">
        {stack.map((s, i) => (
          <motion.div
            key={s.group}
            className="skills__row"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-10%' }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: i * 0.08 }}
          >
            <h3 className="skills__group display">{s.group}</h3>
            <span className="skills__items">{s.items}</span>
            {/* The accent line draws to the proficiency level on scroll. */}
            <div className="skills__track">
              <motion.span
                className="skills__fill"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: s.level }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.2 + i * 0.08 }}
              />
            </div>
          </motion.div>
        ))}
      </div>

      {/* Infinite editorial marquee for texture & rhythm. */}
      <div className="skills__marquee" aria-hidden="true">
        <motion.div
          className="skills__marquee-track display"
          animate={{ x: ['0%', '-50%'] }}
          transition={{ duration: 22, ease: 'linear', repeat: Infinity }}
        >
          <span>{marquee.repeat(4)}</span>
          <span>{marquee.repeat(4)}</span>
        </motion.div>
      </div>
    </section>
  );
}
