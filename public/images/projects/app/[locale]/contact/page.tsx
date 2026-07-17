import type { Metadata } from 'next';
import ContactForm from '@/components/ContactForm';
import Reveal from '@/components/Reveal';
import { contact } from '@/content/site';
import type { Locale } from '@/content/types';
import { alternates, t } from '@/lib/i18n';

export function generateMetadata({ params }: { params: { locale: string } }): Metadata {
  const fr = params.locale === 'fr';
  return {
    title: fr ? 'Contact — Daguerzin, photographe à Paris' : 'Contact — Daguerzin, Paris photographer',
    description: fr
      ? 'Shooting, couverture d’événement ou campagne visuelle : présentez votre projet, vos dates et votre localisation.'
      : 'Shoot, event coverage or visual campaign: tell me about your project, your dates and your location.',
    alternates: alternates('/contact'),
  };
}

export default function ContactPage({ params }: { params: { locale: Locale } }) {
  const locale = params.locale;
  const d = t(locale).contactPage;

  const rows = [
    { label: d.email, value: contact.email, href: `mailto:${contact.email}` },
    { label: d.instagram, value: `@${contact.instagram}`, href: contact.instagramUrl },
    { label: d.location, value: d.locationValue },
    { label: d.mobility, value: d.mobilityValue },
  ];

  return (
    <section className="gutter pt-16 md:pt-24">
      <Reveal>
        <h1 className="font-display text-6xl md:text-8xl">{d.title}</h1>
        <p className="mt-6 max-w-prose text-base font-light leading-relaxed md:text-lg">{d.intro}</p>
      </Reveal>

      <div className="mt-16 grid grid-cols-1 gap-16 md:mt-24 md:grid-cols-12 md:gap-12">
        <Reveal className="md:col-span-4">
          <dl className="rule pt-6">
            {rows.map((row) => (
              <div key={row.label} className="border-b border-hairline py-4">
                <dt className="label">{row.label}</dt>
                <dd className="mt-1 text-base font-light">
                  {row.href ? (
                    <a
                      href={row.href}
                      target={row.href.startsWith('http') ? '_blank' : undefined}
                      rel="noreferrer noopener"
                      className="link"
                    >
                      {row.value}
                    </a>
                  ) : (
                    row.value
                  )}
                </dd>
              </div>
            ))}
          </dl>

          <a
            href={contact.instagramUrl}
            target="_blank"
            rel="noreferrer noopener"
            className="label mt-8 inline-block border border-ink px-8 py-4 text-ink transition-colors duration-500 ease-soft hover:bg-ink hover:text-paper"
          >
            {d.instagramCta}
          </a>
        </Reveal>

        <Reveal className="md:col-span-7 md:col-start-6">
          <ContactForm locale={locale} />
        </Reveal>
      </div>
    </section>
  );
}
