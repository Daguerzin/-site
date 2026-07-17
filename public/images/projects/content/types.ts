export type Locale = 'fr' | 'en';

/** Texte bilingue. Toujours renseigner les deux langues. */
export type T = { fr: string; en: string };

/**
 * Rythme éditorial d'une image dans une page projet.
 * full     : pleine largeur, format paysage large
 * wide     : large mais avec marges, beaucoup d'air autour
 * solo     : image verticale centrée, petite colonne
 * duo      : deux images côte à côte (les "duo" consécutifs sont groupés)
 * trio     : grille de trois images (les "trio" consécutifs sont groupés)
 */
export type Layout = 'full' | 'wide' | 'solo' | 'duo' | 'trio';

export type Shot = {
  /** Chemin depuis /public, ex : "/images/projects/rama-harmony/01.jpg".
   *  null = emplacement vide, un cadre gris s'affiche à la place. */
  src: string | null;
  layout: Layout;
  alt?: T;
};

export type Project = {
  slug: string;
  category: string;
  title: string;
  client?: T;
  city: string;
  country: T;
  year: number;
  description: T;
  credits?: T;
  cover: string | null;
  hero: string | null;
  shots: Shot[];
  /** true = le projet n'apparaît nulle part sur le site publié */
  draft?: boolean;
  /** true = le projet remonte dans "Selected Work" sur la page d'accueil */
  featured?: boolean;
};

export type Category = {
  slug: string;
  title: T;
  description: T;
  cover: string | null;
};
