// ============================================================================
// Card visual — fragment shader
// Self-contained procedural artwork (no image asset needed): a flowing gradient
// between the project's two tints, warped by simplex noise. On hover the UVs
// are dragged toward the cursor and an RGB split kicks in for that "liquid
// glass" Awwwards feel.
// ============================================================================

#include ./lib/simplex.glsl

uniform float uTime;
uniform float uHover;     // 0..1 eased hover amount
uniform vec2  uMouse;     // -1..1 cursor within the card
uniform vec3  uTintA;
uniform vec3  uTintB;
uniform sampler2D uMap;   // real project image (when provided)
uniform float uHasMap;    // 1.0 = sample uMap, 0.0 = procedural fallback

varying vec2 vUv;

// Sample the card artwork at a given uv (called 3x for the RGB split).
// Uses the real image when one is supplied, else a procedural gradient.
vec3 artwork(vec2 uv) {
  if (uHasMap > 0.5) {
    return texture2D(uMap, clamp(uv, 0.0, 1.0)).rgb;
  }

  // --- Procedural fallback --------------------------------------------------
  // Animated flow field warps the gradient axis.
  float flow = snoise(vec3(uv * 2.2, uTime * 0.15));
  float g = uv.x + uv.y * 0.4 + flow * 0.35;
  vec3 base = mix(uTintA, uTintB, smoothstep(0.0, 1.4, g));

  // Fine grain of brighter veins.
  float veins = smoothstep(0.55, 0.95, snoise(vec3(uv * 6.0, uTime * 0.2)));
  base += veins * 0.12;

  // Faint "UI" scanlines so the surface reads like a product screen.
  float lines = 0.04 * sin(uv.y * 220.0);
  return base + lines;
}

void main() {
  // Drag the UVs toward the cursor on hover → the image "distorts".
  vec2 dir = uMouse * 0.5 + 0.5 - vUv;
  vec2 uv = vUv + dir * uHover * 0.18;

  // Chromatic split scales with hover.
  float split = uHover * 0.012;
  float r = artwork(uv + vec2(split, 0.0)).r;
  float g = artwork(uv).g;
  float b = artwork(uv - vec2(split, 0.0)).b;
  vec3 color = vec3(r, g, b);

  // Darken toward the edges and dim when idle so it sits back into the page.
  float vig = smoothstep(1.1, 0.2, distance(vUv, vec2(0.5)));
  color *= 0.55 + 0.45 * uHover;
  color *= 0.4 + 0.6 * vig;

  gl_FragColor = vec4(color, 1.0);
}
