import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Reveal from '@/components/Reveal';
import { showServices } from '@/content/site';
import type { Locale } from '@/content/types';
import { alternates, t } from '@/lib/i18n';

export function generateMetadata({ params }: { params: { locale: string } }): Metadata {
  const fr = params.locale === 'fr';
  return {
    title: fr ? 'Services — Daguerzin' : 'Services — Daguerzin',
    description: fr
      ? 'Formats de prestation : shooting de deux heures, demi-journée, journée complète, couverture nightlife, projet sur mesure. Sur devis.'
      : 'Booking formats: two-hour shoot, half day, full day, nightlife coverage, custom project. Available on request.',
    alternates: alternates('/services'),
  };
}

export default function ServicesPage({ params }: { params: { locale: Locale } }) {
  if (!showServices) notFound();

  const locale = params.locale;
  const d = t(locale);

  return (
    <section className="gutter pt-16 md:pt-24">
      <Reveal>
        <h1 className="font-display text-6xl md:text-8xl">{d.services.title}</h1>
        <p className="mt-6 max-w-prose text-base font-light leading-relaxed md:text-lg">
          {d.services.intro}
        </p>
      </Reveal>

      <Reveal className="mt-16 md:mt-24">
        <ul className="rule pt-2">
          {d.services.items.map((item) => (
            <li
              key={item.name}
              className="flex flex-col gap-2 border-b border-hairline py-8 md:flex-row md:items-baseline md:justify-between md:gap-12"
            >
              <div>
                <h2 className="font-display text-3xl md:text-4xl">{item.name}</h2>
                <p className="mt-2 max-w-prose text-sm font-light text-muted">{item.desc}</p>
              </div>
              <p className="label whitespace-nowrap">{d.services.onRequest}</p>
            </li>
          ))}
        </ul>
      </Reveal>

      <Reveal className="mt-16">
        <Link
          href={`/${locale}/contact`}
          className="label inline-block border border-ink px-8 py-4 text-ink transition-colors duration-500 ease-soft hover:bg-ink hover:text-paper"
        >
          {d.home.outroCta}
        </Link>
      </Reveal>
    </section>
  );
}
