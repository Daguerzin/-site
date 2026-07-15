import type { Category, Layout, Project, Shot } from './types';

/* ------------------------------------------------------------------ */
/*  CATÉGORIES                                                         */
/* ------------------------------------------------------------------ */

export const categories: Category[] = [
  {
    slug: 'fashion-brands',
    title: { fr: 'Fashion & Brands', en: 'Fashion & Brands' },
    description: {
      fr: 'Photographie de mode, campagnes, éditoriaux, lookbooks et contenus visuels pour marques indépendantes et établies.',
      en: 'Fashion photography, campaigns, editorials, lookbooks and visual content for independent and established brands.',
    },
    // Remplacer par la couverture de la catégorie Fashion & Brands
    cover: null, // ex : '/images/categories/fashion-brands.jpg'
  },
  {
    slug: 'nightlife',
    title: { fr: 'Nightlife', en: 'Nightlife' },
    description: {
      fr: 'Reportages de soirées, clubs, DJ sets, concerts, coulisses et événements nocturnes.',
      en: 'Nightlife photography covering clubs, DJ sets, concerts, backstage moments and night events.',
    },
    cover: null, // ex : '/images/categories/nightlife.jpg'
  },
  {
    slug: 'corporate-events',
    title: { fr: 'Corporate Events', en: 'Corporate Events' },
    description: {
      fr: "Reportages d'entreprise, conférences, séminaires, lancements, soirées professionnelles et événements institutionnels.",
      en: 'Corporate photography for conferences, seminars, launches, professional gatherings and institutional events.',
    },
    cover: null, // ex : '/images/categories/corporate-events.jpg'
  },
  {
    slug: 'sport',
    title: { fr: 'Sport', en: 'Sport' },
    description: {
      fr: "Photographie sportive centrée sur le mouvement, l'intensité, l'effort et les émotions.",
      en: 'Sports photography focused on movement, intensity, effort and emotion.',
    },
    cover: null, // ex : '/images/categories/sport.jpg'
  },
  {
    slug: 'hospitality-interiors',
    title: { fr: 'Hospitality & Interiors', en: 'Hospitality & Interiors' },
    description: {
      fr: "Photographie pour hôtels, restaurants, architectes, décorateurs, lieux de vie et projets d'aménagement intérieur.",
      en: 'Photography for hotels, restaurants, architects, interior designers, lifestyle venues and interior projects.',
    },
    cover: null, // ex : '/images/categories/hospitality-interiors.jpg'
  },
  {
    slug: 'personal-work',
    title: { fr: 'Personal Work', en: 'Personal Work' },
    description: {
      fr: 'Une sélection de photographies personnelles autour de la rue, du portrait, du voyage, du mouvement et de la lumière.',
      en: 'A personal selection exploring street photography, portraiture, travel, movement and light.',
    },
    cover: null, // ex : '/images/categories/personal-work.jpg'
  },
];

/* ------------------------------------------------------------------ */
/*  RYTHME DES PAGES PROJET                                            */
/* ------------------------------------------------------------------ */

/**
 * Séquence de mise en page appliquée aux 12 emplacements d'un projet.
 * Modifie librement cet ordre, ou surcharge image par image dans un projet.
 */
const RHYTHM: Layout[] = [
  'full', 'duo', 'duo', 'solo', 'trio', 'trio',
  'trio', 'wide', 'duo', 'duo', 'solo', 'full',
];

/**
 * Crée les emplacements d'images d'un projet.
 * `src: null` affiche un cadre gris « Ajouter une photographie ici ».
 * Pour publier une photo : dépose le fichier dans
 * /public/images/projects/<slug>/01.jpg puis remplace null par le chemin.
 */
function shots(slug: string, count = 12): Shot[] {
  return Array.from({ length: count }, (_, i) => ({
    src: null, // `/images/projects/${slug}/${String(i + 1).padStart(2, '0')}.jpg`
    layout: RHYTHM[i % RHYTHM.length],
  }));
}

type Draft = Omit<Project, 'shots'> & { shots?: Shot[] };
const project = (p: Draft): Project => ({ ...p, shots: p.shots ?? shots(p.slug) });

/* ------------------------------------------------------------------ */
/*  PROJETS                                                            */
/* ------------------------------------------------------------------ */

export const projects: Project[] = [
  /* ---------- Fashion & Brands ---------- */
  project({
    slug: 'rama-harmony',
    category: 'fashion-brands',
    title: 'Rama Harmony',
    client: { fr: 'Rama Harmony', en: 'Rama Harmony' },
    city: 'Paris',
    country: { fr: 'France', en: 'France' },
    year: 2025,
    featured: true,
    description: {
      fr: "Série réalisée pour la marque Rama Harmony, entre lumière naturelle et matières. Les images cherchent le geste juste plutôt que la pose.",
      en: 'A series made for Rama Harmony, built on natural light and material. The images look for the right gesture rather than the pose.',
    },
    credits: { fr: 'Photographie : Daguerzin', en: 'Photography: Daguerzin' },
    cover: null, // '/images/projects/rama-harmony/cover.jpg'
    hero: null, // '/images/projects/rama-harmony/hero.jpg'
  }),
  project({
    slug: '3ein-studio',
    category: 'fashion-brands',
    title: '3EIN Studio',
    client: { fr: '3EIN Studio', en: '3EIN Studio' },
    city: 'Paris',
    country: { fr: 'France', en: 'France' },
    year: 2025,
    featured: true,
    description: {
      fr: 'Lookbook studio pour 3EIN. Fonds neutres, cadrages serrés, une garde-robe racontée pièce par pièce.',
      en: 'Studio lookbook for 3EIN. Neutral backdrops, tight framing, a wardrobe told piece by piece.',
    },
    cover: null,
    hero: null,
  }),
  project({
    slug: 'imprevu',
    category: 'fashion-brands',
    title: 'Imprévu',
    client: { fr: 'Imprévu', en: 'Imprévu' },
    city: 'Paris',
    country: { fr: 'France', en: 'France' },
    year: 2024,
    description: {
      fr: "Campagne tournée en extérieur, au fil de la journée. Une série sur le mouvement et l'imprévu, comme son nom l'indique.",
      en: 'An outdoor campaign shot across a single day. A series about movement and the unplanned, as the name suggests.',
    },
    cover: null,
    hero: null,
  }),
  project({
    slug: 'future-brand-project-01',
    category: 'fashion-brands',
    title: 'Future Brand Project 01',
    city: 'Paris',
    country: { fr: 'France', en: 'France' },
    year: 2026,
    draft: true,
    description: { fr: 'Projet à venir.', en: 'Upcoming project.' },
    cover: null,
    hero: null,
  }),
  project({
    slug: 'future-brand-project-02',
    category: 'fashion-brands',
    title: 'Future Brand Project 02',
    city: 'Paris',
    country: { fr: 'France', en: 'France' },
    year: 2026,
    draft: true,
    description: { fr: 'Projet à venir.', en: 'Upcoming project.' },
    cover: null,
    hero: null,
  }),
  project({
    slug: 'future-brand-project-03',
    category: 'fashion-brands',
    title: 'Future Brand Project 03',
    city: 'Paris',
    country: { fr: 'France', en: 'France' },
    year: 2026,
    draft: true,
    description: { fr: 'Projet à venir.', en: 'Upcoming project.' },
    cover: null,
    hero: null,
  }),

  /* ---------- Nightlife ---------- */
  project({
    slug: 'nightlife-project-01',
    category: 'nightlife',
    title: 'Nightlife Project 01',
    city: 'Paris',
    country: { fr: 'France', en: 'France' },
    year: 2025,
    featured: true,
    description: {
      fr: 'Une nuit complète, du soundcheck à la sortie. Reportage à la lumière du lieu, sans flash direct.',
      en: 'A full night, from soundcheck to closing. Reportage shot on the room’s own light, no direct flash.',
    },
    cover: null, // '/images/projects/nightlife-project-01/cover.jpg'
    hero: null,
  }),
  project({
    slug: 'nightlife-project-02',
    category: 'nightlife',
    title: 'Nightlife Project 02',
    city: 'Paris',
    country: { fr: 'France', en: 'France' },
    year: 2025,
    description: { fr: 'Texte à écrire.', en: 'Copy to be written.' },
    cover: null,
    hero: null,
  }),
  project({
    slug: 'nightlife-project-03',
    category: 'nightlife',
    title: 'Nightlife Project 03',
    city: 'Paris',
    country: { fr: 'France', en: 'France' },
    year: 2025,
    description: { fr: 'Texte à écrire.', en: 'Copy to be written.' },
    cover: null,
    hero: null,
  }),
  project({
    slug: 'nightlife-project-04',
    category: 'nightlife',
    title: 'Nightlife Project 04',
    city: 'Paris',
    country: { fr: 'France', en: 'France' },
    year: 2026,
    draft: true,
    description: { fr: 'Projet à venir.', en: 'Upcoming project.' },
    cover: null,
    hero: null,
  }),

  /* ---------- Corporate Events ---------- */
  project({
    slug: 'corporate-event-01',
    category: 'corporate-events',
    title: 'Corporate Event 01',
    city: 'Paris',
    country: { fr: 'France', en: 'France' },
    year: 2025,
    description: { fr: 'Texte à écrire.', en: 'Copy to be written.' },
    cover: null,
    hero: null,
  }),
  project({
    slug: 'corporate-event-02',
    category: 'corporate-events',
    title: 'Corporate Event 02',
    city: 'Paris',
    country: { fr: 'France', en: 'France' },
    year: 2025,
    description: { fr: 'Texte à écrire.', en: 'Copy to be written.' },
    cover: null,
    hero: null,
  }),
  project({
    slug: 'corporate-event-03',
    category: 'corporate-events',
    title: 'Corporate Event 03',
    city: 'Paris',
    country: { fr: 'France', en: 'France' },
    year: 2026,
    draft: true,
    description: { fr: 'Projet à venir.', en: 'Upcoming project.' },
    cover: null,
    hero: null,
  }),

  /* ---------- Sport ---------- */
  project({
    slug: 'football',
    category: 'sport',
    title: 'Football',
    city: 'Paris',
    country: { fr: 'France', en: 'France' },
    year: 2025,
    featured: true,
    description: {
      fr: "Le jeu vu depuis la touche : la vitesse, la boue, l'attente et les quelques secondes qui décident d'un match.",
      en: 'The game from the touchline: speed, mud, waiting, and the few seconds that decide a match.',
    },
    cover: null,
    hero: null,
  }),
  project({
    slug: 'surf',
    category: 'sport',
    title: 'Surf',
    city: 'Hossegor',
    country: { fr: 'France', en: 'France' },
    year: 2025,
    description: {
      fr: "Sessions de lever du jour, à l'eau et depuis la plage.",
      en: 'Dawn sessions, shot from the water and from the beach.',
    },
    cover: null,
    hero: null,
  }),
  project({
    slug: 'training',
    category: 'sport',
    title: 'Training',
    city: 'Paris',
    country: { fr: 'France', en: 'France' },
    year: 2026,
    draft: true,
    description: { fr: 'Projet à venir.', en: 'Upcoming project.' },
    cover: null,
    hero: null,
  }),
  project({
    slug: 'sports-portraits',
    category: 'sport',
    title: 'Sports Portraits',
    city: 'Paris',
    country: { fr: 'France', en: 'France' },
    year: 2025,
    description: {
      fr: "Portraits d'athlètes, avant et après l'effort.",
      en: 'Portraits of athletes, before and after the effort.',
    },
    cover: null,
    hero: null,
  }),

  /* ---------- Hospitality & Interiors ---------- */
  project({
    slug: 'totoco-eco-lodge',
    category: 'hospitality-interiors',
    title: 'Totoco Eco-Lodge',
    client: { fr: 'Totoco Eco-Lodge', en: 'Totoco Eco-Lodge' },
    city: 'Ometepe',
    country: { fr: 'Nicaragua', en: 'Nicaragua' },
    year: 2024,
    featured: true,
    description: {
      fr: "Reportage sur un lodge posé au-dessus du lac. Lumière du lieu, matières brutes, vie quotidienne du site.",
      en: 'A reportage on a lodge set above the lake. Ambient light, raw materials, the daily life of the place.',
    },
    cover: null,
    hero: null,
  }),
  project({
    slug: 'solta-studio',
    category: 'hospitality-interiors',
    title: 'Solta Studio',
    client: { fr: 'Solta Studio', en: 'Solta Studio' },
    city: 'Paris',
    country: { fr: 'France', en: 'France' },
    year: 2025,
    featured: true,
    description: {
      fr: "Un intérieur photographié au fil des heures, pour montrer comment l'espace change avec la lumière.",
      en: 'An interior photographed hour by hour, to show how the space changes with the light.',
    },
    cover: null,
    hero: null,
  }),
  project({
    slug: 'hospitality-project-03',
    category: 'hospitality-interiors',
    title: 'Hospitality Project 03',
    city: 'Paris',
    country: { fr: 'France', en: 'France' },
    year: 2026,
    draft: true,
    description: { fr: 'Projet à venir.', en: 'Upcoming project.' },
    cover: null,
    hero: null,
  }),
  project({
    slug: 'interior-project-04',
    category: 'hospitality-interiors',
    title: 'Interior Project 04',
    city: 'Paris',
    country: { fr: 'France', en: 'France' },
    year: 2026,
    draft: true,
    description: { fr: 'Projet à venir.', en: 'Upcoming project.' },
    cover: null,
    hero: null,
  }),

  /* ---------- Personal Work ---------- */
  project({
    slug: 'street-photography',
    category: 'personal-work',
    title: 'Street Photography',
    city: 'Paris',
    country: { fr: 'France', en: 'France' },
    year: 2025,
    description: {
      fr: 'Une série continue, sans commande, faite au fil des trajets.',
      en: 'An ongoing series, unassigned, made along the way.',
    },
    cover: null,
    hero: null,
  }),
  project({
    slug: 'portraits',
    category: 'personal-work',
    title: 'Portraits',
    city: 'Paris',
    country: { fr: 'France', en: 'France' },
    year: 2025,
    description: {
      fr: 'Portraits réalisés en lumière naturelle, souvent en une seule prise.',
      en: 'Portraits made in natural light, often in a single take.',
    },
    cover: null,
    hero: null,
  }),
  project({
    slug: 'long-exposure',
    category: 'personal-work',
    title: 'Long Exposure',
    city: 'Paris',
    country: { fr: 'France', en: 'France' },
    year: 2024,
    description: {
      fr: 'Poses longues : ce que le temps laisse sur le capteur quand tout bouge.',
      en: 'Long exposures: what time leaves on the sensor when everything moves.',
    },
    cover: null,
    hero: null,
  }),
  project({
    slug: 'travel',
    category: 'personal-work',
    title: 'Travel',
    city: 'Various',
    country: { fr: 'International', en: 'Worldwide' },
    year: 2025,
    description: {
      fr: 'Carnet de voyage, tenu au boîtier.',
      en: 'A travel notebook, kept with a camera.',
    },
    cover: null,
    hero: null,
  }),
];

/* ------------------------------------------------------------------ */
/*  SÉLECTEURS                                                         */
/* ------------------------------------------------------------------ */

export const publishedProjects = () => projects.filter((p) => !p.draft);

export const projectsByCategory = (slug: string) =>
  publishedProjects().filter((p) => p.category === slug);

export const getProject = (category: string, slug: string) =>
  publishedProjects().find((p) => p.category === category && p.slug === slug);

export const getCategory = (slug: string) => categories.find((c) => c.slug === slug);

/** Projets mis en avant sur la page d'accueil (mettre featured: true). */
export const featuredProjects = () => publishedProjects().filter((p) => p.featured);

/** Projet précédent / suivant à l'intérieur d'une même catégorie. */
export function siblings(category: string, slug: string) {
  const list = projectsByCategory(category);
  const i = list.findIndex((p) => p.slug === slug);
  return {
    prev: i > 0 ? list[i - 1] : list[list.length - 1],
    next: i < list.length - 1 ? list[i + 1] : list[0],
  };
}
