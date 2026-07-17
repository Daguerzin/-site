import type { Metadata } from 'next';
import Link from 'next/link';
import Frame from '@/components/Frame';
import Reveal from '@/components/Reveal';
import { categories } from '@/content/projects';
import { showBackground } from '@/content/site';
import type { Locale } from '@/content/types';
import { alternates, t } from '@/lib/i18n';
import { readPortrait } from '@/lib/images';

export function generateMetadata({ params }: { params: { locale: string } }): Metadata {
  const fr = params.locale === 'fr';
  return {
    title: fr ? 'About — Daguerzin, photographe à Paris' : 'About — Daguerzin, Paris photographer',
    description: fr
      ? 'Daguerzin, nom de travail de Louis Pezin. Photographe basé à Paris, disponible à l’international.'
      : 'Daguerzin is the working name of Louis Pezin. Photographer based in Paris, available worldwide.',
    alternates: alternates('/about'),
  };
}

export default function AboutPage({ params }: { params: { locale: Locale } }) {
  const locale = params.locale;
  const d = t(locale);

  return (
    <section className="gutter pt-16 md:pt-24">
      <Reveal>
        <p className="label">{d.about.eyebrow}</p>
        <h1 className="mt-4 font-display text-6xl md:text-8xl">{d.about.title}</h1>
      </Reveal>

      <div className="mt-16 grid grid-cols-1 gap-12 md:mt-24 md:grid-cols-12 md:gap-16">
        <Reveal className="md:col-span-6 lg:col-span-5">
          {/* Portrait : dépose simplement ton fichier dans /public/images/about/ */}
          <Frame
            src={readPortrait()}
            alt={locale === 'fr' ? 'Portrait de Daguerzin' : 'Portrait of Daguerzin'}
            ratio="aspect-[4/5]"
            sizes="(max-width: 768px) 100vw, 40vw"
            priority
            placeholder={d.project.placeholder}
          />
        </Reveal>

        <div className="md:col-span-6 md:col-start-8">
          <Reveal>
            <div className="flex max-w-prose flex-col gap-6 text-base font-light leading-relaxed md:text-lg">
              {d.about.body.map((paragraph) => (
                <p key={paragraph.slice(0, 24)}>{paragraph}</p>
              ))}
            </div>
          </Reveal>

          <Reveal className="mt-16">
            <p className="label">{d.about.fields}</p>
            <ul className="rule mt-4 pt-4">
              {categories.map((category) => (
                <li key={category.slug} className="border-b border-hairline last:border-0">
                  <Link
                    href={`/${locale}/work/${category.slug}`}
                    className="link block py-4 font-display text-2xl md:text-3xl"
                  >
                    {category.title[locale]}
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>

          {/* Section facultative : passer showBackground à false dans content/site.ts pour la retirer */}
          {showBackground && (
            <Reveal className="mt-16">
              <p className="label">{d.about.background}</p>
              <p className="mt-3 max-w-prose text-base font-light leading-relaxed text-muted">
                {d.about.backgroundBody}
              </p>
            </Reveal>
          )}

          <Reveal className="mt-16">
            <Link
              href={`/${locale}/contact`}
              className="label inline-block border border-ink px-8 py-4 text-ink transition-colors duration-500 ease-soft hover:bg-ink hover:text-paper"
            >
              {d.about.cta}
            </Link>
          </Reveal>
        </div>
      </div>

      <Reveal className="mt-32">
        <p className="mx-auto max-w-3xl text-center font-display text-2xl italic md:text-4xl">
          {d.quote.text}
        </p>
        <p className="label mt-6 text-center">{d.quote.author}</p>
      </Reveal>
    </section>
  );
}
