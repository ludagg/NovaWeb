export interface Project {
  id: string;
  index: string;
  title: string;
  category: string;
  year: string;
  description: string;
  metric: string;
  /** Accent gradient used by the card's distortion shader fallback. */
  tint: [string, string];
  /**
   * Real project screenshot, distorted by the hover shader. Drop files in
   * `public/projects/` and set e.g. `image: '/projects/zeroapi.jpg'`.
   * When omitted, a procedural gradient is rendered instead.
   */
  image?: string;
}

export const projects: Project[] = [
  {
    id: 'zeroapi',
    index: '01',
    title: 'ZeroAPI',
    category: 'Backend Generation Platform',
    year: '2024',
    description:
      'Décris ton modèle de données, obtiens un backend production-ready — API REST/GraphQL, auth, base et déploiement générés en secondes.',
    metric: 'From schema to production in seconds',
    tint: ['#6e56f8', '#37e5c9'],
  },
  {
    id: 'urbanos',
    index: '02',
    title: 'UrbanOS',
    category: 'Real-time Urban Intelligence',
    year: '2024',
    description:
      "Un système d'exploitation pour la ville : capteurs, mobilité et énergie agrégés en temps réel pour piloter des décisions urbaines à grande échelle.",
    metric: 'City-scale, real-time telemetry',
    tint: ['#37e5c9', '#6e56f8'],
  },
  {
    id: 'onbuch',
    index: '03',
    title: 'OnBuch',
    category: 'Consumer Product',
    year: '2023',
    description:
      'Produit grand public conçu, expédié et opéré jusqu’à une communauté active — la preuve qu’un produit local peut scaler.',
    metric: '~6 000 utilisateurs actifs',
    tint: ['#8b7bff', '#37e5c9'],
  },
];
