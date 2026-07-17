import fs from 'node:fs';
import path from 'node:path';

/**
 * Lecture automatique des dossiers d'images.
 *
 * Principe : le site regarde ce qu'il y a dans /public/images au moment de la
 * construction, et s'en sert. Tu n'as donc jamais à écrire de chemin à la main.
 * Dépose tes fichiers dans le bon dossier, c'est tout.
 *
 * Conventions :
 *   - un fichier dont le nom commence par "cover" devient la vignette ;
 *   - un fichier dont le nom commence par "hero" devient la grande image d'ouverture ;
 *   - tous les autres forment la galerie, dans l'ordre alphabétique et numérique
 *     (01, 02, 03 ... 10, 11, 12), ce qui te laisse maîtriser l'ordre par le nom ;
 *   - sans "cover", la première image de la galerie sert de vignette.
 */

const IMAGE = /\.(jpe?g|png|webp|avif)$/i;
const VIDEO = /\.(mp4|webm)$/i;

const publicDir = (...parts: string[]) => path.join(process.cwd(), 'public', 'images', ...parts);

/** Liste triée des fichiers d'un dossier de /public/images. Dossier absent = liste vide. */
function list(dir: string, filter: RegExp): string[] {
  try {
    return fs
      .readdirSync(dir)
      .filter((file) => !file.startsWith('.') && filter.test(file))
      .sort((a, b) => a.localeCompare(b, 'fr', { numeric: true, sensitivity: 'base' }));
  } catch {
    return [];
  }
}

/** Transforme un nom de fichier en adresse web utilisable, espaces et accents compris. */
const toUrl = (folder: string, file: string) => `/images/${folder}/${encodeURIComponent(file)}`;

export type FoundImages = { cover: string | null; hero: string | null; gallery: string[] };

/** Images trouvées dans /public/images/projects/<slug>/ */
export function readProjectImages(slug: string): FoundImages {
  const files = list(publicDir('projects', slug), IMAGE);
  const folder = `projects/${slug}`;

  const coverFile = files.find((f) => /^cover/i.test(f));
  const heroFile = files.find((f) => /^hero/i.test(f));
  const gallery = files.filter((f) => f !== coverFile && f !== heroFile);

  return {
    cover: coverFile
      ? toUrl(folder, coverFile)
      : gallery[0]
        ? toUrl(folder, gallery[0])
        : null,
    hero: heroFile ? toUrl(folder, heroFile) : null,
    gallery: gallery.map((f) => toUrl(folder, f)),
  };
}

/** Couverture de catégorie : /public/images/categories/<slug>.jpg (n'importe quel nom commençant par le slug) */
export function readCategoryCover(slug: string): string | null {
  const file = list(publicDir('categories'), IMAGE).find((f) =>
    f.toLowerCase().startsWith(slug.toLowerCase()),
  );
  return file ? toUrl('categories', file) : null;
}

/** Média d'accueil : première image et première vidéo trouvées dans /public/images/home/ */
export function readHomeMedia(): { hero: string | null; video: string | null } {
  const image = list(publicDir('home'), IMAGE)[0];
  const video = list(publicDir('home'), VIDEO)[0];
  return {
    hero: image ? toUrl('home', image) : null,
    video: video ? toUrl('home', video) : null,
  };
}

/** Portrait de la page About : première image trouvée dans /public/images/about/ */
export function readPortrait(): string | null {
  const file = list(publicDir('about'), IMAGE)[0];
  return file ? toUrl('about', file) : null;
}
