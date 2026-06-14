import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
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

        <SignatureOrb detail={isMobile ? 24 : 64} />
        <Particles count={isMobile ? 250 : 600} />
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
