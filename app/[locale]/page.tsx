import type { Metadata } from 'next';
import Link from 'next/link';
import Frame from '@/components/Frame';
import Reveal from '@/components/Reveal';
import ProjectCard from '@/components/ProjectCard';
import CategoryTile from '@/components/CategoryTile';
import { categories, featuredProjects } from '@/content/projects';
import { homeMedia } from '@/content/site';
import { readHomeMedia } from '@/lib/images';
import type { Locale } from '@/content/types';
import { alternates, t } from '@/lib/i18n';

export function generateMetadata({ params }: { params: { locale: string } }): Metadata {
  const fr = params.locale === 'fr';
  return {
    title: fr
      ? 'Daguerzin — Photographe à Paris | Mode, événements, sport et hospitality'
      : 'Daguerzin — Paris Photographer | Fashion, Events, Sports and Hospitality',
    description: fr
      ? 'Portfolio de Daguerzin, photographe basé à Paris et disponible à l’international. Mode et marques, nightlife, événements corporate, sport, hospitality et intérieurs.'
      : 'Portfolio of Daguerzin, photographer based in Paris and available worldwide. Fashion and brands, nightlife, corporate events, sport, hospitality and interiors.',
    alternates: alternates('/'),
    openGraph: {
      title: 'Daguerzin',
      description: fr
        ? 'Photographe basé à Paris, disponible à l’international.'
        : 'Photographer based in Paris, available worldwide.',
      url: `/${params.locale}`,
      siteName: 'Daguerzin',
      images: ['/images/og/daguerzin-og.jpg'],
      locale: fr ? 'fr_FR' : 'en_US',
      type: 'website',
    },
  };
}

export default function Home({ params }: { params: { locale: Locale } }) {
  const locale = params.locale;
  const d = t(locale);
  const selected = featuredProjects().slice(0, 4);

  // Média d'accueil : ce qui est posé dans /public/images/home/ est utilisé
  // automatiquement. homeMedia (content/site.ts) permet de forcer un choix.
  const found = readHomeMedia();
  const media = { hero: homeMedia.hero ?? found.hero, video: homeMedia.video ?? found.video };

  return (
    <>
      {/* ---------------- HERO ---------------- */}
      <section className="relative -mt-16 h-[92svh] min-h-[560px] w-full md:-mt-20">
        {/* Remplacer ce média par la photographie ou la vidéo d'accueil (content/site.ts → homeMedia) */}
        {media.video ? (
          <video
            className="absolute inset-0 h-full w-full object-cover"
            src={media.video}
            autoPlay
            muted
            loop
            playsInline
            poster={media.hero ?? undefined}
          />
        ) : (
          <Frame
            src={media.hero}
            alt={locale === 'fr' ? 'Photographie d’accueil' : 'Home photograph'}
            ratio="h-full w-full"
            sizes="100vw"
            priority
            placeholder={d.project.placeholder}
          />
        )}

        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-t from-ink/55 via-ink/10 to-ink/15"
        />

        <div className="gutter relative flex h-full flex-col justify-end pb-14 md:pb-20">
          <h1 className="font-sans text-[13vw] font-light uppercase leading-none tracking-wordmark text-paper md:text-[7vw]">
            Daguerzin
          </h1>
          <div className="mt-6 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <p className="max-w-md font-display text-xl text-paper md:text-2xl">{d.home.role}</p>
            <Link
              href={`/${locale}/work`}
              className="label border border-paper/60 px-7 py-4 text-paper transition-colors duration-500 ease-soft hover:bg-paper hover:text-ink"
            >
              {d.home.cta}
            </Link>
          </div>
        </div>
      </section>

      {/* ---------------- SELECTED WORK ---------------- */}
      <section className="gutter pt-24 md:pt-32">
        <Reveal className="rule flex items-baseline justify-between gap-6 pt-6">
          <h2 className="font-display text-4xl md:text-5xl">{d.home.selected}</h2>
          <p className="label">{d.home.selectedNote}</p>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-x-10 gap-y-20 md:grid-cols-2 md:gap-y-28">
          {selected.map((project, i) => (
            <div key={project.slug} className={i % 2 === 1 ? 'md:mt-24' : ''}>
              <ProjectCard
                project={project}
                locale={locale}
                ratio={i % 2 === 1 ? 'aspect-[4/5]' : 'aspect-[3/4]'}
                sizes="(max-width: 768px) 100vw, 45vw"
                priority={i === 0}
              />
            </div>
          ))}
        </div>
      </section>

      {/* ---------------- CITATION ---------------- */}
      <section className="gutter py-32 md:py-44">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="font-display text-2xl italic leading-snug md:text-4xl">{d.quote.text}</p>
          <p className="label mt-6">{d.quote.author}</p>
        </Reveal>
      </section>

      {/* ---------------- CATÉGORIES ---------------- */}
      <section className="gutter">
        <Reveal className="rule pt-6">
          <h2 className="font-display text-4xl md:text-5xl">{d.home.categories}</h2>
        </Reveal>
        <div className="mt-14 grid grid-cols-1 gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => (
            <CategoryTile key={category.slug} category={category} locale={locale} />
          ))}
        </div>
      </section>

      {/* ---------------- CONTACT ---------------- */}
      <section className="gutter pt-32 md:pt-44">
        <Reveal className="mx-auto max-w-4xl text-center">
          <p className="font-display text-3xl leading-tight md:text-6xl">{d.home.outroTitle}</p>
          <Link
            href={`/${locale}/contact`}
            className="label mt-10 inline-block border border-ink px-8 py-4 text-ink transition-colors duration-500 ease-soft hover:bg-ink hover:text-paper"
          >
            {d.home.outroCta}
          </Link>
        </Reveal>
      </section>
    </>
  );
}
