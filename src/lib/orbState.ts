/**
 * Shared "creative direction" state for The Core, tweened by ScrollTrigger as
 * each section enters (see useOrbDirector). The renderer reads these targets
 * every frame — GSAP eases the values, so the orb transitions between distinct
 * per-section identities instead of reacting linearly to raw scroll.
 */
export const orbState = {
  distort: 0.3,   // displacement amount
  frequency: 1.0, // spatial noise frequency
  shift: 0.0,     // violet → cyan hue slide (0..1)
  speed: 1.0,     // pulsation / time multiplier
};

export interface OrbPreset {
  distort: number;
  frequency: number;
  shift: number;
  speed: number;
}

/** One identity per section — the narrative "gaining signal" arc. */
export const ORB_PRESETS: Record<string, OrbPreset> = {
  hero: { distort: 0.3, frequency: 1.0, shift: 0.0, speed: 1.0 },
  about: { distort: 0.42, frequency: 1.35, shift: 0.25, speed: 1.2 },
  work: { distort: 0.56, frequency: 1.9, shift: 0.5, speed: 1.5 },
  stack: { distort: 0.4, frequency: 2.5, shift: 0.72, speed: 2.0 },
  contact: { distort: 0.72, frequency: 1.2, shift: 1.0, speed: 1.3 },
};
