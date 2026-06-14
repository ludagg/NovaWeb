# SIGNAL — Portfolio immersif de Ludovic

Portfolio 3D immersif (calibre Awwwards) pour **Ludovic**, software engineer et
fondateur de **LuvviX**, basé à Douala. Concept : _« Un signal émis depuis
Douala vers le monde »_ — un noyau d'énergie sombre et liquide (**The Core**)
qui se déforme sous le curseur et gagne en puissance au fil du scroll.

## Stack

- **React + Vite + TypeScript**
- **React Three Fiber + drei** — scène 3D
- **GSAP + ScrollTrigger** — orchestration des animations
- **Lenis** — smooth scroll inertiel (piloté par le ticker GSAP)
- **Shaders GLSL custom** — vertex + fragment (`src/canvas/shaders/`)
- **@react-three/postprocessing** — bloom, aberration chromatique, depth of field
- **Framer Motion** — transitions DOM

## Direction artistique

| Rôle | Couleur | Hex |
|------|---------|-----|
| Ink (base) | Obsidienne | `#08080B` |
| Bone (contraste) | Blanc cassé | `#EDEAE3` |
| Accent | Violet → cyan iridescent | `#6E56F8` → `#37E5C9` |

Typo : **Clash Display** (titres) + **Space Grotesk** (texte/labels).

## Lancer

```bash
npm install
npm run dev      # serveur de dev
npm run build    # build de production typé
npm run preview  # prévisualiser le build
```

## Architecture

```
src/
├─ App.tsx                  Orchestration (preloader → scène → sections)
├─ canvas/
│  ├─ Scene.tsx             Canvas R3F + post-processing
│  ├─ SignatureOrb.tsx      The Core (mesh + shader, réactif souris/scroll)
│  ├─ Particles.tsx         Champ de particules ambiant
│  ├─ ProjectVisual.tsx     Visuel WebGL par carte (distorsion au survol)
│  └─ shaders/              GLSL custom (vertex + fragment + lib bruit simplex)
├─ components/              Preloader, Cursor magnétique, Grain, Navbar, RevealText
├─ sections/               Hero, About, Projects, Skills, Contact
├─ lib/                    Lenis, GSAP, pointer/scroll state, magnetic, media query
└─ styles/                 Tokens & layout
```

## Performance & dégradé mobile

- DPR plafonné + `AdaptiveDpr` ; subdivisions et particules réduites sur mobile.
- Depth of field désactivé sur mobile (passe la plus coûteuse).
- Canvas projets en `frameloop="demand"` + lazy-mount via `IntersectionObserver`.
- `useFrame` à delta clampé, lerps frame-rate-independent, dispose auto via R3F.
- `prefers-reduced-motion` respecté.
