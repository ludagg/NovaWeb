// Card visual — vertex shader. Standard full-quad plus a faint hover bulge so
// the surface feels like it's being pulled toward the cursor.
uniform float uHover;
uniform vec2  uMouse;
varying vec2  vUv;

void main() {
  vUv = uv;
  vec3 p = position;
  // Distance from cursor (in plane space) → localised bulge on hover.
  float d = distance(uv, uMouse * 0.5 + 0.5);
  p.z += uHover * 0.12 * smoothstep(0.6, 0.0, d);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
}
