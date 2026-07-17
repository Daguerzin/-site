import type { Metadata } from 'next';
import CategoryTile from '@/components/CategoryTile';
import Reveal from '@/components/Reveal';
import { categories } from '@/content/projects';
import type { Locale } from '@/content/types';
import { alternates, t } from '@/lib/i18n';

export function generateMetadata({ params }: { params: { locale: string } }): Metadata {
  const fr = params.locale === 'fr';
  return {
    title: fr ? 'Work — Daguerzin, photographe à Paris' : 'Work — Daguerzin, Paris photographer',
    description: fr
      ? 'Projets de photographie : mode et marques, nightlife, événements corporate, sport, hospitality et intérieurs, travail personnel.'
      : 'Photography projects: fashion and brands, nightlife, corporate events, sport, hospitality and interiors, personal work.',
    alternates: alternates('/work'),
  };
}

export default function WorkPage({ params }: { params: { locale: Locale } }) {
  const locale = params.locale;
  const d = t(locale);

  return (
    <section className="gutter pt-16 md:pt-24">
      <Reveal>
        <h1 className="font-display text-6xl md:text-8xl">{d.work.title}</h1>
        <p className="mt-4 max-w-prose font-display text-xl text-muted md:text-2xl">
          {d.work.intro}
        </p>
      </Reveal>

      <div className="mt-20 grid grid-cols-1 gap-x-8 gap-y-20 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((category) => (
          <CategoryTile key={category.slug} category={category} locale={locale} withDescription />
        ))}
      </div>
    </section>
  );
}
