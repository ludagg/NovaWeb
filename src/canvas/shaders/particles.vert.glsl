// ============================================================================
// Ambient dust — vertex shader
// Each point flows through a curl-like simplex field, the motion amplifying
// with the orb's energy. Size attenuates with depth for a real volumetric feel.
// ============================================================================

#include ./lib/simplex.glsl

uniform float uTime;
uniform float uEnergy;  // 0..~1, from the orb's distortion / scroll
uniform float uSize;

attribute float aScale; // per-point size variation

varying float vMix;     // 0..1 colour mix (by radius)
varying float vAlpha;

void main() {
  vec3 p = position;

  // Three offset noise samples → a swirling, divergence-free-ish flow.
  float t = uTime * 0.15;
  vec3 flow;
  flow.x = snoise(p * 0.6 + vec3(0.0, t, 0.0));
  flow.y = snoise(p * 0.6 + vec3(t, 0.0, 5.2));
  flow.z = snoise(p * 0.6 + vec3(5.2, t, 0.0));
  p += flow * (0.25 + uEnergy * 0.7);

  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;

  // Perspective size attenuation.
  gl_PointSize = uSize * aScale * (300.0 / -mv.z);

  float r = length(p);
  vMix = clamp(r / 6.0, 0.0, 1.0);
  vAlpha = smoothstep(7.5, 2.0, r); // fade the far dust out
}
