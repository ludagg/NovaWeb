import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import glsl from 'vite-plugin-glsl';

// https://vitejs.dev/config/
export default defineConfig({
  // `glsl()` lets us import .glsl / .vert / .frag files as strings and use
  // `#include` directives to share noise/utility chunks between shaders.
  plugins: [react(), glsl()],
  build: {
    target: 'esnext',
    // Split the heavy three.js / r3f graph into its own chunk so the rest of
    // the app (and the preloader) can paint as early as possible.
    rollupOptions: {
      output: {
        manualChunks: {
          three: ['three'],
          r3f: ['@react-three/fiber', '@react-three/drei', '@react-three/postprocessing'],
        },
      },
    },
  },
});
