import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { scrollState } from '../lib/scrollState';
import { orbState } from '../lib/orbState';
import vertexShader from './shaders/particles.vert.glsl';
import fragmentShader from './shaders/particles.frag.glsl';

interface ParticlesProps {
  count?: number;
}

/**
 * Morphing dust field around The Core. A single additive Points draw call; all
 * motion happens on the GPU (curl-like simplex flow), so even a few thousand
 * points stay cheap and 60fps-friendly.
 */
export function Particles({ count = 2000 }: ParticlesProps) {
  const ref = useRef<THREE.Points>(null);
  const matRef = useRef<THREE.ShaderMaterial>(null);

  // Static base positions (spherical shell) + per-point size variation.
  const { positions, scales } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const scales = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      const r = 2.4 + Math.random() * 3.6;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);
      scales[i] = 0.5 + Math.random() * 1.5;
    }
    return { positions, scales };
  }, [count]);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uEnergy: { value: 0 },
      uSize: { value: 14 },
      uColorA: { value: new THREE.Color('#6e56f8') },
      uColorB: { value: new THREE.Color('#37e5c9') },
    }),
    [],
  );

  useFrame((_, delta) => {
    const mat = matRef.current;
    if (!mat || !ref.current) return;
    const dt = Math.min(delta, 1 / 30);

    mat.uniforms.uTime.value += dt;
    // Energy follows the orb plus a kick from scroll velocity.
    const target = orbState.distort + Math.min(Math.abs(scrollState.velocity) * 0.05, 0.4);
    mat.uniforms.uEnergy.value = THREE.MathUtils.lerp(mat.uniforms.uEnergy.value, target, 1 - Math.pow(0.02, dt));

    ref.current.rotation.y += dt * (0.02 + Math.abs(scrollState.velocity) * 0.01);
    ref.current.rotation.x += dt * 0.006;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-aScale" args={[scales, 1]} />
      </bufferGeometry>
      <shaderMaterial
        ref={matRef}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}
