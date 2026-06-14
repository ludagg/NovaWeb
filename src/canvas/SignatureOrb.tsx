import { useMemo, useRef } from 'react';
import { useFrame, extend, type ReactThreeFiber } from '@react-three/fiber';
import { shaderMaterial } from '@react-three/drei';
import * as THREE from 'three';
import { scrollState } from '../lib/scrollState';
import { pointerState } from '../lib/pointerState';
import { orbState } from '../lib/orbState';
import vertexShader from './shaders/orb.vert.glsl';
import fragmentShader from './shaders/orb.frag.glsl';

// --- Custom shader material -------------------------------------------------
// drei's shaderMaterial bakes uniforms + GLSL into a reusable THREE material
// and gives us a typed, declarative <orbMaterial /> JSX element.
const OrbMaterial = shaderMaterial(
  {
    uTime: 0,
    uDistort: 0.32,
    uFrequency: 1.05,
    uShift: 0,
    uMouse: new THREE.Vector3(0, 0, 0),
    uColorA: new THREE.Color('#6e56f8'),
    uColorB: new THREE.Color('#37e5c9'),
    uBase: new THREE.Color('#0a0a10'),
  },
  vertexShader,
  fragmentShader,
);

extend({ OrbMaterial });

// Make the <orbMaterial /> JSX element type-safe (R3F v8 augments JSX).
declare global {
  namespace JSX {
    interface IntrinsicElements {
      orbMaterial: ReactThreeFiber.MaterialNode<THREE.ShaderMaterial, typeof OrbMaterial>;
    }
  }
}

type OrbMaterialImpl = THREE.ShaderMaterial & {
  uTime: number;
  uDistort: number;
  uFrequency: number;
  uShift: number;
  uMouse: THREE.Vector3;
};

interface SignatureOrbProps {
  /** Lower geometry detail on mobile for a graceful, 60fps-friendly degrade. */
  detail?: number;
}

export function SignatureOrb({ detail = 64 }: SignatureOrbProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const matRef = useRef<OrbMaterialImpl>(null);

  // Smoothed mouse target in object space; lerped each frame for soft follow.
  const mouseTarget = useMemo(() => new THREE.Vector3(), []);

  useFrame((_, delta) => {
    const mat = matRef.current;
    const mesh = meshRef.current;
    if (!mat || !mesh) return;

    // Clamp delta so a dropped frame can't make the animation jump.
    const dt = Math.min(delta, 1 / 30);

    // Time advances faster in higher-energy sections (orbState.speed).
    mat.uTime += dt * orbState.speed;

    // --- Mouse reactivity -------------------------------------------------
    // pointerState is the global normalised cursor (-1..1). Ease the material's
    // mouse vector toward it so distortion "leans" gently into the cursor.
    mouseTarget.set(pointerState.x, pointerState.y, 0.5);
    mat.uMouse.lerp(mouseTarget, 1 - Math.pow(0.0015, dt));

    // The whole orb also turns slowly toward the cursor.
    mesh.rotation.y += dt * 0.12;
    mesh.rotation.x = THREE.MathUtils.lerp(mesh.rotation.x, pointerState.y * 0.25, 1 - Math.pow(0.002, dt));
    mesh.rotation.z = THREE.MathUtils.lerp(mesh.rotation.z, -pointerState.x * 0.2, 1 - Math.pow(0.002, dt));

    // --- Section-driven identity + scroll kick ----------------------------
    // orbState is tweened per-section by useOrbDirector; a velocity kick adds
    // a momentary surge of energy while scrolling fast.
    const kick = Math.min(Math.abs(scrollState.velocity) * 0.05, 0.35);
    mat.uDistort = THREE.MathUtils.lerp(mat.uDistort, orbState.distort + kick, 1 - Math.pow(0.01, dt));
    mat.uFrequency = THREE.MathUtils.lerp(mat.uFrequency, orbState.frequency, 1 - Math.pow(0.05, dt));
    mat.uShift = THREE.MathUtils.lerp(mat.uShift, orbState.shift, 1 - Math.pow(0.02, dt));
  });

  return (
    <mesh ref={meshRef} scale={1.55}>
      {/* High-subdivision icosphere = smooth organic displacement.
          `dispose` happens automatically via R3F's reconciler on unmount. */}
      <icosahedronGeometry args={[1, detail]} />
      <orbMaterial ref={matRef as never} />
    </mesh>
  );
}
