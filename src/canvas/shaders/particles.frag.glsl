// Ambient dust — fragment shader. Soft round sprite, violet→cyan by radius.
precision mediump float;

uniform vec3 uColorA;
uniform vec3 uColorB;

varying float vMix;
varying float vAlpha;

void main() {
  // Round, feathered point sprite.
  float d = length(gl_PointCoord - 0.5);
  float a = smoothstep(0.5, 0.0, d) * vAlpha;
  if (a < 0.01) discard;

  vec3 color = mix(uColorA, uColorB, vMix);
  gl_FragColor = vec4(color, a);
}
