import { Suspense, useMemo, useRef, useState, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useTexture } from '@react-three/drei';
import * as THREE from 'three';
import cardVert from './shaders/card.vert.glsl';
import cardFrag from './shaders/card.frag.glsl';

interface SharedRefs {
  /** 0 = idle, 1 = hovered. Written by the parent card on pointer events. */
  hoverRef: React.MutableRefObject<number>;
  mouseRef: React.MutableRefObject<THREE.Vector2>;
}

interface ProjectVisualProps extends SharedRefs {
  tint: [string, string];
  /** Optional real project image (e.g. "/projects/zeroapi.jpg"). */
  image?: string;
}

// 1×1 black texture so the sampler is always bound, even with no image.
const DUMMY = new THREE.DataTexture(new Uint8Array([0, 0, 0, 255]), 1, 1);
DUMMY.needsUpdate = true;

/** The shader plane that fills the card; eased uniforms drive the distortion. */
function CardPlane({
  tint,
  map,
  hoverRef,
  mouseRef,
}: SharedRefs & { tint: [string, string]; map: THREE.Texture | null }) {
  const matRef = useRef<THREE.ShaderMaterial>(null);
  const { viewport, invalidate } = useThree();

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uHover: { value: 0 },
      uMouse: { value: new THREE.Vector2(0, 0) },
      uTintA: { value: new THREE.Color(tint[0]) },
      uTintB: { value: new THREE.Color(tint[1]) },
      uMap: { value: map ?? DUMMY },
      uHasMap: { value: map ? 1 : 0 },
    }),
    [tint, map],
  );

  useFrame((_, delta) => {
    const mat = matRef.current;
    if (!mat) return;
    const dt = Math.min(delta, 1 / 30);

    mat.uniforms.uTime.value += dt;
    const h = mat.uniforms.uHover.value as number;
    mat.uniforms.uHover.value = THREE.MathUtils.lerp(h, hoverRef.current, 1 - Math.pow(0.005, dt));
    (mat.uniforms.uMouse.value as THREE.Vector2).lerp(mouseRef.current, 1 - Math.pow(0.01, dt));

    // frameloop="demand": keep rendering only while there's motion.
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

/** Loads the project image (suspends) then hands it to the plane. */
function TexturedCard({ image, ...rest }: ProjectVisualProps) {
  const map = useTexture(image!);
  map.colorSpace = THREE.SRGBColorSpace;
  return <CardPlane {...rest} map={map} />;
}

/**
 * Per-card WebGL layer. Mounted only once the card nears the viewport
 * (IntersectionObserver) to keep live GL contexts minimal, and runs on-demand
 * so idle cards cost nothing. Uses a real image when provided, else procedural.
 */
export function ProjectVisual({ image, ...rest }: ProjectVisualProps) {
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
          <Suspense fallback={null}>
            {image ? (
              <TexturedCard image={image} {...rest} />
            ) : (
              <CardPlane {...rest} map={null} />
            )}
          </Suspense>
        </Canvas>
      )}
    </div>
  );
}
