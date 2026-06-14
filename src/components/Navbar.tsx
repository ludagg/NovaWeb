import { motion } from 'framer-motion';
import { useMagnetic } from '../lib/useMagnetic';
import './navbar.css';

function MagneticLink({ href, children }: { href: string; children: React.ReactNode }) {
  const ref = useMagnetic<HTMLAnchorElement>(0.4);
  return (
    <a ref={ref} href={href} data-magnetic className="nav__link">
      {children}
    </a>
  );
}

export function Navbar() {
  return (
    <motion.nav
      className="nav"
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
    >
      <a href="#hero" className="nav__brand display" data-magnetic>
        LV<span>/</span>
      </a>
      <div className="nav__links">
        <MagneticLink href="#about">À propos</MagneticLink>
        <MagneticLink href="#work">Projets</MagneticLink>
        <MagneticLink href="#stack">Stack</MagneticLink>
        <MagneticLink href="#contact">Contact</MagneticLink>
      </div>
    </motion.nav>
  );
}
