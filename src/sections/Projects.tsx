import { useRef } from 'react';
import { motion } from 'framer-motion';
import * as THREE from 'three';
import { projects, type Project } from '../data/projects';
import { ProjectVisual } from '../canvas/ProjectVisual';
import { gsap } from '../lib/gsap';

function ProjectCard({ project, i }: { project: Project; i: number }) {
  const cardRef = useRef<HTMLElement>(null);
  // Shared, render-loop-friendly refs read by the card's WebGL layer.
  const hoverRef = useRef(0);
  const mouseRef = useRef(new THREE.Vector2(0, 0));

  // Quick setters for a snappy, GPU-composited tilt.
  const rotX = useRef<gsap.QuickToFunc | null>(null);
  const rotY = useRef<gsap.QuickToFunc | null>(null);

  const ensureQuick = () => {
    const inner = cardRef.current?.querySelector('.card__inner');
    if (inner && !rotX.current) {
      rotX.current = gsap.quickTo(inner, 'rotationX', { duration: 0.6, ease: 'power3' });
      rotY.current = gsap.quickTo(inner, 'rotationY', { duration: 0.6, ease: 'power3' });
    }
  };

  const onMove = (e: React.PointerEvent) => {
    const el = cardRef.current;
    if (!el) return;
    ensureQuick();
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width; // 0..1
    const py = (e.clientY - r.top) / r.height; // 0..1
    // Tilt: invert so the card leans toward the cursor.
    rotY.current?.((px - 0.5) * 12);
    rotX.current?.(-(py - 0.5) * 12);
    // Feed normalised cursor to the shader (-1..1).
    mouseRef.current.set(px * 2 - 1, -(py * 2 - 1));
  };

  const onEnter = () => {
    hoverRef.current = 1;
  };
  const onLeave = () => {
    hoverRef.current = 0;
    rotX.current?.(0);
    rotY.current?.(0);
    mouseRef.current.set(0, 0);
  };

  return (
    <motion.article
      ref={cardRef as never}
      className="card"
      data-magnetic
      onPointerMove={onMove}
      onPointerEnter={onEnter}
      onPointerLeave={onLeave}
      initial={{ opacity: 0, y: 80 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-15%' }}
      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: (i % 2) * 0.1 }}
    >
      <div className="card__inner">
        <div className="card__media">
          <ProjectVisual
            tint={project.tint}
            image={project.image}
            hoverRef={hoverRef}
            mouseRef={mouseRef}
          />
          <span className="card__index display">{project.index}</span>
        </div>

        <div className="card__meta">
          <div className="card__row">
            <h3 className="card__title display">{project.title}</h3>
            <span className="card__year label">{project.year}</span>
          </div>
          <span className="card__category label">{project.category}</span>
          <p className="card__desc">{project.description}</p>
          <span className="card__metric">{project.metric}</span>
        </div>
      </div>
    </motion.article>
  );
}

export function Projects() {
  return (
    <section id="work" className="section projects">
      <div className="eyebrow">
        <span className="label">02 — Projets phares</span>
      </div>
      <h2 className="projects__heading display">Selected Work</h2>

      <div className="projects__list">
        {projects.map((p, i) => (
          <ProjectCard key={p.id} project={p} i={i} />
        ))}
      </div>
    </section>
  );
}
