import { useEffect, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { Scene } from './canvas/Scene';
import { Preloader } from './components/Preloader';
import { Cursor } from './components/Cursor';
import { Grain } from './components/Grain';
import { Navbar } from './components/Navbar';
import { Hero } from './sections/Hero';
import { About } from './sections/About';
import { Projects } from './sections/Projects';
import { Skills } from './sections/Skills';
import { Contact } from './sections/Contact';
import { useSmoothScroll } from './lib/useSmoothScroll';
import { useOrbDirector } from './lib/useOrbDirector';
import { usePointerTracking } from './lib/pointerState';
import './styles/app.css';
import './sections/sections.css';

export default function App() {
  // `ready` flips once the preloader hands over: it unlocks scrolling, starts
  // Lenis, and triggers the hero's entrance animation.
  const [ready, setReady] = useState(false);
  const [showPreloader, setShowPreloader] = useState(true);

  usePointerTracking();
  useSmoothScroll(ready);
  useOrbDirector(ready);

  // Lock the page while the preloader is on screen.
  useEffect(() => {
    document.documentElement.classList.toggle('is-locked', !ready);
  }, [ready]);

  return (
    <>
      {/* Persistent 3D scene — mounted from the start so assets load behind
          the preloader and drive its progress counter. */}
      <div className="scene-layer">
        <Scene />
      </div>

      <Cursor />
      <Grain />

      <AnimatePresence>
        {showPreloader && (
          <Preloader
            key="preloader"
            onComplete={() => {
              setReady(true);
              setShowPreloader(false);
            }}
          />
        )}
      </AnimatePresence>

      <Navbar />

      <main className="content">
        <Hero ready={ready} />
        <About />
        <Projects />
        <Skills />
        <Contact />
      </main>
    </>
  );
}
