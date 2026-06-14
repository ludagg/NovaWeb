import { Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { AdaptiveDpr, Environment } from '@react-three/drei';
import {
  EffectComposer,
  Bloom,
  ChromaticAberration,
  DepthOfField,
  Vignette,
  Noise,
} from '@react-three/postprocessing';
import { BlendFunction } from 'postprocessing';
import * as THREE from 'three';
import { SignatureOrb } from './SignatureOrb';
import { Particles } from './Particles';
import { useIsMobile } from '../lib/useMediaQuery';
import { scrollState } from '../lib/scrollState';
import { pointerState } from '../lib/pointerState';

/**
 * Scrubbed camera: a gentle dolly-out across the page plus a subtle parallax
 * toward the cursor. Always looks at the orb, so the framing stays composed.
 */
function CameraRig() {
  useFrame((state, delta) => {
    const dt = Math.min(delta, 1 / 30);
    const p = scrollState.progress;
    // Dolly back and drift down a touch as the page scrolls.
    const targetZ = 4.2 + p * 1.4;
    const targetY = pointerState.y * 0.25 - p * 0.3;
    const targetX = pointerState.x * 0.35;
    const k = 1 - Math.pow(0.015, dt);
    state.camera.position.x += (targetX - state.camera.position.x) * k;
    state.camera.position.y += (targetY - state.camera.position.y) * k;
    state.camera.position.z += (targetZ - state.camera.position.z) * k;
    state.camera.lookAt(0, 0, 0);
  });
  return null;
}

/**
 * The persistent WebGL layer. Fixed behind the DOM; the orb floats centre-stage
 * and reacts to mouse + scroll across every section.
 */
export function Scene() {
  const isMobile = useIsMobile();

  return (
    <Canvas
      // Cap DPR so retina/mobile don't melt the GPU; AdaptiveDpr drops it
      // further under load to defend 60fps.
      dpr={isMobile ? [1, 1.5] : [1, 2]}
      camera={{ position: [0, 0, 4.2], fov: 38 }}
      gl={{
        antialias: true,
        powerPreference: 'high-performance',
        toneMapping: THREE.ACESFilmicToneMapping,
      }}
    >
      <color attach="background" args={['#08080b']} />
      <AdaptiveDpr pixelated />

      {/* Suspense boundary = drei's useProgress can drive the preloader. */}
      <Suspense fallback={null}>
        <ambientLight intensity={0.4} />
        <directionalLight position={[3, 4, 5]} intensity={1.2} color="#bfb6ff" />
        <directionalLight position={[-4, -2, -3]} intensity={0.5} color="#37e5c9" />
        {/* Subtle environment reflections refine the obsidian look. */}
        <Environment preset="night" />

        <CameraRig />
        <SignatureOrb detail={isMobile ? 24 : 64} />
        <Particles count={isMobile ? 700 : 2000} />
      </Suspense>

      {/* ---- Post-processing ---- */}
      <EffectComposer multisampling={isMobile ? 0 : 4} enableNormalPass={false}>
        <Bloom
          intensity={0.9}
          luminanceThreshold={0.25}
          luminanceSmoothing={0.4}
          mipmapBlur
        />
        {/* DOF is the most expensive pass — drop it entirely on mobile. */}
        {isMobile ? (
          <></>
        ) : (
          <DepthOfField focusDistance={0.012} focalLength={0.04} bokehScale={3.2} />
        )}
        {/* Light chromatic aberration for that lens-real, premium edge. */}
        <ChromaticAberration
          blendFunction={BlendFunction.NORMAL}
          offset={new THREE.Vector2(0.0007, 0.0007)}
          radialModulation={false}
          modulationOffset={0}
        />
        <Noise premultiply blendFunction={BlendFunction.SOFT_LIGHT} opacity={0.18} />
        <Vignette eskil={false} offset={0.25} darkness={0.85} />
      </EffectComposer>
    </Canvas>
  );
}
