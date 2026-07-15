# DAGUERZIN — Portfolio

Site portfolio bilingue (FR / EN) construit avec Next.js 14, TypeScript, Tailwind CSS et Framer Motion. Déploiement prévu sur Vercel.

---

## 1. Lancer le site sur ton ordinateur

Il faut Node.js 18 ou plus récent (https://nodejs.org).

```bash
npm install
npm run dev
```

Le site tourne sur http://localhost:3000. Il redirige automatiquement vers `/fr` ou `/en` selon la langue du navigateur.

Pour vérifier la version de production avant de déployer :

```bash
npm run build
npm run start
```

---

## 2. Où se trouve quoi

```
/app
  layout.tsx                  layout racine (ne pas toucher)
  not-found.tsx               page 404
  robots.ts, sitemap.ts       SEO automatique
  /api/contact/route.ts       réception du formulaire
  /[locale]                   toutes les pages, en FR et EN
    page.tsx                  accueil
    /about, /contact, /services
    /work                     liste des catégories
      /[category]            galerie d'une catégorie
        /[project]           page projet
/components                   Header, Footer, Frame, Gallery, ProjectCard, CategoryTile, ContactForm, Reveal
/content
  projects.ts                 LES CATÉGORIES ET LES PROJETS  ← tu passes 90 % du temps ici
  site.ts                     tous les textes du site, en FR et EN
  types.ts                    forme des données
/lib/i18n.ts                  helpers de langue
/public/images
  /home                       photo ou vidéo d'accueil
  /about                      portrait
  /categories                 couvertures des six catégories
  /og                         image de partage
  /projects/<slug>            les photos de chaque projet
```

Deux fichiers suffisent pour vivre au quotidien : `content/projects.ts` (les projets) et `content/site.ts` (les textes). Pas de base de données, pas de CMS à administrer : c'est la solution la plus simple à maintenir, et l'historique des modifications est celui de Git.

---

## 3. Remplacer une photographie temporaire

Chaque emplacement vide s'affiche comme un cadre gris avec la mention « Ajouter une photographie ici ». Pour le remplir :

1. dépose le fichier dans `/public/images/projects/rama-harmony/01.jpg` ;
2. ouvre `content/projects.ts` ;
3. dans le projet concerné, remplace `src: null` par `src: '/images/projects/rama-harmony/01.jpg'`.

Par défaut les 12 emplacements d'un projet sont générés automatiquement par la fonction `shots()`. Dès que tu veux choisir tes images une par une, remplace l'appel par un tableau explicite :

```ts
project({
  slug: 'rama-harmony',
  // ...
  cover: '/images/projects/rama-harmony/cover.jpg',
  hero: '/images/projects/rama-harmony/hero.jpg',
  shots: [
    { src: '/images/projects/rama-harmony/01.jpg', layout: 'full' },
    { src: '/images/projects/rama-harmony/02.jpg', layout: 'duo' },
    { src: '/images/projects/rama-harmony/03.jpg', layout: 'duo' },
    { src: '/images/projects/rama-harmony/04.jpg', layout: 'solo' },
    // ...
  ],
});
```

Les mises en page disponibles, qui donnent le rythme de magazine :

| `layout` | rendu |
|---|---|
| `full` | image pleine largeur, bord à bord |
| `wide` | grande image avec des marges généreuses |
| `solo` | image verticale centrée, beaucoup d'air autour |
| `duo` | deux images côte à côte (deux `duo` qui se suivent forment la paire) |
| `trio` | grille de trois images (trois `trio` qui se suivent) |

L'ordre des images est simplement l'ordre du tableau `shots`.

La photo d'accueil et le portrait :

- accueil : `content/site.ts` → `homeMedia.hero` (ou `homeMedia.video` pour une vidéo plein écran) ;
- portrait About : `app/[locale]/about/page.tsx`, ligne `src={null}` → `src="/images/about/daguerzin-portrait.jpg"` ;
- couverture de catégorie : `content/projects.ts` → champ `cover` de la catégorie.

---

## 4. Ajouter un projet

Dans `content/projects.ts`, copie un bloc `project({ ... })` et adapte-le :

```ts
project({
  slug: 'nom-du-projet',          // sert d'URL, en minuscules, sans accent ni espace
  category: 'fashion-brands',     // slug d'une des six catégories
  title: 'Nom du projet',
  client: { fr: 'Client', en: 'Client' },
  city: 'Paris',
  country: { fr: 'France', en: 'France' },
  year: 2026,
  description: { fr: 'Deux phrases.', en: 'Two sentences.' },
  cover: null,
  hero: null,
  featured: true,                 // le projet remonte dans "Selected Work" sur l'accueil
  draft: false,                   // true = invisible sur le site publié
}),
```

Crée le dossier `/public/images/projects/nom-du-projet/` et dépose tes fichiers dedans. La page projet, la navigation précédent / suivant, le sitemap et les balises hreflang se mettent à jour tout seuls.

- **Passer un projet en brouillon** : `draft: true`. Il disparaît des galeries, du sitemap et des liens.
- **Choisir les projets de l'accueil** : `featured: true`. L'accueil affiche les quatre premiers.
- **Changer l'ordre** : c'est l'ordre du tableau `projects`.

---

## 5. Modifier les textes et les traductions

Tout est dans `content/site.ts`, avec un bloc `fr` et un bloc `en` qui se répondent clé pour clé. Les textes des projets sont dans `content/projects.ts`, sous la forme `{ fr: '...', en: '...' }`.

Règle unique : chaque texte existe dans les deux langues. Si tu ajoutes une clé dans `fr`, ajoute-la dans `en`, sinon TypeScript te le signale au build.

Deux interrupteurs en haut de `content/site.ts` :

- `showServices = false` retire la page Services du menu et du site ;
- `showBackground = false` retire la section « Parcours » de la page About.

---

## 6. Publier les changements

```bash
git add .
git commit -m "Ajout du projet Rama Harmony"
git push
```

Vercel reconstruit et met en ligne automatiquement, en une ou deux minutes.

---

## 7. Déployer sur Vercel

1. crée un dépôt sur GitHub et pousse ce dossier ;
2. va sur vercel.com, connecte-toi avec GitHub, clique « Add New… › Project » ;
3. sélectionne le dépôt. Vercel reconnaît Next.js seul : ne change aucun réglage ;
4. clique « Deploy ». Le site est en ligne sur une adresse `.vercel.app`.

Avant la mise en ligne définitive, ouvre `content/site.ts` et remplace `siteUrl` par ton vrai domaine : cette valeur alimente le sitemap, les balises canoniques et hreflang.

### Brancher un nom de domaine

1. achète le domaine (OVH, Gandi, Namecheap…) ;
2. dans Vercel : projet › Settings › Domains › Add, saisis `daguerzin.com` ;
3. Vercel affiche les enregistrements à créer chez ton hébergeur de domaine :
   - `A` sur `@` vers `76.76.21.21`
   - `CNAME` sur `www` vers `cname.vercel-dns.com`
   (vérifie toujours les valeurs exactes affichées par Vercel, elles font foi) ;
4. la propagation prend de quelques minutes à quelques heures. Le certificat HTTPS est créé automatiquement.

### Formulaire de contact

Sans configuration, les messages arrivent dans les logs Vercel (Project › Logs) : le site fonctionne dès le premier déploiement, mais tu ne reçois pas d'e-mail.

Pour recevoir les messages par e-mail : crée un compte sur resend.com, vérifie ton domaine, puis dans Vercel › Settings › Environment Variables ajoute `RESEND_API_KEY` et `CONTACT_TO_EMAIL`. Le code s'en sert automatiquement (`app/api/contact/route.ts`), et adapte l'adresse `from:` à ton domaine vérifié.

---

## 8. Préparer les images avant de les importer

Le poids des photos est le seul vrai risque de lenteur.

- format : WebP ou AVIF de préférence, sinon JPEG. Next.js convertit et redimensionne à la volée, mais un fichier source raisonnable accélère tout ;
- largeur : 2500 px sur le grand côté suffit largement. N'importe jamais un fichier pleine résolution : le web n'en a pas besoin, et une image affichée est une image téléchargeable ;
- poids visé : moins de 500 Ko par image, idéalement 200 à 350 Ko ;
- qualité JPEG : 80 % est indiscernable de 100 % à l'écran ;
- profil couleur : sRGB, sinon les couleurs virent sur certains écrans ;
- métadonnées : garde ton copyright IPTC, retire la géolocalisation ;
- nommage : `01.jpg`, `02.jpg`… pour garder l'ordre lisible ;
- outils : Squoosh (squoosh.app), ImageOptim (macOS), ou en ligne de commande `cwebp -q 82 01.jpg -o 01.webp`.

Le chargement progressif, les tailles adaptées à chaque écran et le format moderne sont déjà gérés par le composant `Frame`, qui s'appuie sur `next/image`.

---

## 9. Protection des images

Empêcher totalement le téléchargement est impossible. Ce qui est en place :

- glisser-déposer désactivé sur toutes les images ;
- clic droit désactivé sur les photographies ;
- aucun fichier pleine résolution servi ;
- copyright dans le footer et dans les métadonnées.

Pour ajouter un filigrane, applique-le à l'export depuis Lightroom ou Photoshop : c'est plus propre et plus robuste que côté navigateur.

---

## 10. Accessibilité et performance

- textes alternatifs sur toutes les images (champ `alt` d'un `Shot`, sinon un texte est construit à partir du titre du projet) ;
- navigation au clavier avec un lien d'évitement et un focus visible ;
- animations désactivées si le système demande « réduire les animations » ;
- une seule police de titre et une seule police de texte, chargées via `next/font` (pas de requête vers Google au chargement).
