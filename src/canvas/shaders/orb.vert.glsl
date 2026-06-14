// ============================================================================
// THE CORE — vertex shader
// Displaces a high-subdivision icosphere with layered simplex noise so the
// surface breathes and ripples. Distortion amount is driven by mouse proximity
// and scroll energy from the CPU side.
// ============================================================================

#include ./lib/simplex.glsl

uniform float uTime;        // seconds, eased on the CPU
uniform float uDistort;     // global distortion amount (mouse + scroll)
uniform float uFrequency;   // spatial frequency of the noise
uniform vec3  uMouse;       // mouse direction in object space (-1..1)

varying float vDistort;     // displacement amount → fragment (drives colour)
varying vec3  vNormalW;     // world-space normal for fresnel
varying vec3  vViewDir;     // view direction for fresnel

// Two-octave fbm-ish noise: a slow large swell + a faster fine ripple.
float fbm(vec3 p) {
  float n = snoise(p);
  n += 0.5 * snoise(p * 2.03 + 11.0);
  return n / 1.5;
}

void main() {
  // Animate the noise field through time; bias it toward the mouse so the
  // surface "leans" into the cursor.
  vec3 p = position * uFrequency + uTime * 0.25;
  p += uMouse * 0.6;

  float noise = fbm(p);

  // Push each vertex along its normal. The pulse term adds a subtle global
  // breathing so the orb feels alive even when idle.
  float pulse = 0.04 * sin(uTime * 1.2);
  float displacement = (noise * uDistort) + pulse;

  vec3 displaced = position + normal * displacement;

  // Pass data to the fragment stage.
  vDistort = noise;
  vNormalW = normalize(mat3(modelMatrix) * normal);

  vec4 worldPos = modelMatrix * vec4(displaced, 1.0);
  vViewDir = normalize(cameraPosition - worldPos.xyz);

  gl_Position = projectionMatrix * viewMatrix * worldPos;
}
