// ============================================================================
// THE CORE — fragment shader
// Dark obsidian body with an iridescent fresnel rim. The rim colour slides
// from accent-violet toward cyan as scroll energy rises (uShift), giving the
// "signal gaining power" narrative its visual payoff.
// ============================================================================

precision highp float;

uniform vec3  uColorA;   // accent violet
uniform vec3  uColorB;   // accent cyan
uniform vec3  uBase;     // near-black obsidian body
uniform float uShift;    // 0..1, scroll-driven hue slide
uniform float uTime;

varying float vDistort;
varying vec3  vNormalW;
varying vec3  vViewDir;

void main() {
  // Fresnel: bright where the surface faces away from the camera (grazing).
  float fresnel = pow(1.0 - clamp(dot(vNormalW, vViewDir), 0.0, 1.0), 2.4);

  // Iridescence: blend the two accent colours by view angle + scroll shift,
  // with a faint shimmer travelling across the surface over time.
  float shimmer = 0.5 + 0.5 * sin(vDistort * 8.0 + uTime * 0.8);
  float mixT = clamp(fresnel * 0.6 + uShift * 0.5 + shimmer * 0.15, 0.0, 1.0);
  vec3 rim = mix(uColorA, uColorB, mixT);

  // Compose: dark body, fresnel rim, and a subtle inner glow from displacement
  // so the deepest folds catch a little accent light.
  vec3 color = uBase;
  color += rim * fresnel * 1.6;
  color += uColorA * smoothstep(0.2, 0.9, vDistort) * 0.12;

  gl_FragColor = vec4(color, 1.0);
}
