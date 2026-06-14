import { useMemo, useRef, useState, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import cardVert from './shaders/card.vert.glsl';
import cardFrag from './shaders/card.frag.glsl';

interface ProjectVisualProps {
  tint: [string, string];
  /** Shared refs written by the parent card on pointer move/enter/leave. */
  hoverRef: React.MutableRefObject<number>; // 0 = idle, 1 = hovered
  mouseRef: React.MutableRefObject<THREE.Vector2>;
}

/** The shader plane that fills the card; eased uniforms drive the distortion. */
function CardPlane({ tint, hoverRef, mouseRef }: ProjectVisualProps) {
  const matRef = useRef<THREE.ShaderMaterial>(null);
  const { viewport, invalidate } = useThree();

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uHover: { value: 0 },
      uMouse: { value: new THREE.Vector2(0, 0) },
      uTintA: { value: new THREE.Color(tint[0]) },
      uTintB: { value: new THREE.Color(tint[1]) },
    }),
    [tint],
  );

  useFrame((_, delta) => {
    const mat = matRef.current;
    if (!mat) return;
    const dt = Math.min(delta, 1 / 30);

    mat.uniforms.uTime.value += dt;
    // Ease hover + mouse for silky transitions.
    const h = mat.uniforms.uHover.value as number;
    mat.uniforms.uHover.value = THREE.MathUtils.lerp(h, hoverRef.current, 1 - Math.pow(0.005, dt));
    (mat.uniforms.uMouse.value as THREE.Vector2).lerp(mouseRef.current, 1 - Math.pow(0.01, dt));

    // frameloop="demand": keep rendering only while there's something moving.
    if (hoverRef.current > 0.001 || mat.uniforms.uHover.value > 0.001) invalidate();
  });

  return (
    <mesh scale={[viewport.width, viewport.height, 1]}>
      <planeGeometry args={[1, 1, 32, 32]} />
      <shaderMaterial
        ref={matRef}
        vertexShader={cardVert}
        fragmentShader={cardFrag}
        uniforms={uniforms}
      />
    </mesh>
  );
}

/**
 * Per-card WebGL layer. Mounted only once the card scrolls near the viewport
 * (IntersectionObserver) to keep the number of live GL contexts minimal, and
 * runs on-demand so idle cards cost nothing.
 */
export function ProjectVisual(props: ProjectVisualProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setVisible(true),
      { rootMargin: '200px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={wrapRef} className="card__visual">
      {visible && (
        <Canvas
          frameloop="demand"
          dpr={[1, 1.5]}
          gl={{ antialias: true, alpha: false }}
          camera={{ position: [0, 0, 1.4], fov: 50 }}
        >
          <CardPlane {...props} />
        </Canvas>
      )}
    </div>
  );
}
