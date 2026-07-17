import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Frame from '@/components/Frame';
import Gallery from '@/components/Gallery';
import Reveal from '@/components/Reveal';
import { getCategory, getProject, publishedProjects, siblings } from '@/content/projects';
import { locales } from '@/content/site';
import type { Locale } from '@/content/types';
import { alternates, t } from '@/lib/i18n';

type Params = { locale: Locale; category: string; project: string };

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    publishedProjects().map((p) => ({ locale, category: p.category, project: p.slug })),
  );
}

export function generateMetadata({ params }: { params: Params }): Metadata {
  const project = getProject(params.category, params.project);
  if (!project) return {};
  const locale = params.locale === 'en' ? 'en' : 'fr';
  return {
    title: `${project.title} — Daguerzin`,
    description: project.description[locale],
    alternates: alternates(`/work/${project.category}/${project.slug}`),
    openGraph: {
      title: `${project.title} — Daguerzin`,
      description: project.description[locale],
      images: [project.cover ?? '/images/og/daguerzin-og.jpg'],
    },
  };
}

export default function ProjectPage({ params }: { params: Params }) {
  const project = getProject(params.category, params.project);
  const category = getCategory(params.category);
  if (!project || !category) notFound();

  const locale = params.locale;
  const d = t(locale);
  const { prev, next } = siblings(project.category, project.slug);

  const meta = [
    project.client && { label: d.project.client, value: project.client[locale] },
    { label: d.project.category, value: category.title[locale] },
    { label: d.project.location, value: `${project.city}, ${project.country[locale]}` },
    { label: d.project.year, value: String(project.year) },
    project.credits && { label: d.project.credits, value: project.credits[locale] },
  ].filter(Boolean) as { label: string; value: string }[];

  return (
    <article className="pt-16 md:pt-24">
      {/* ---------------- EN-TÊTE ---------------- */}
      <header className="gutter">
        <Reveal>
          <Link href={`/${locale}/work/${category.slug}`} className="link label">
            ← {category.title[locale]}
          </Link>
          <h1 className="mt-6 font-display text-6xl md:text-8xl">{project.title}</h1>
          <p className="mt-6 max-w-prose text-base font-light leading-relaxed text-muted">
            {project.description[locale]}
          </p>
          <dl className="rule mt-10 grid grid-cols-2 gap-6 pt-6 md:grid-cols-5">
            {meta.map((m) => (
              <div key={m.label}>
                <dt className="label">{m.label}</dt>
                <dd className="mt-1 text-sm font-light">{m.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </header>

      {/* ---------------- COUVERTURE ---------------- */}
      {/* Remplacer cette image par la couverture plein écran du projet (champ `hero`) */}
      <div className="mt-14 md:mt-20">
        <Frame
          src={project.hero ?? project.cover}
          alt={`${project.title} — ${category.title[locale]}`}
          ratio="aspect-[4/5] md:aspect-[16/9]"
          sizes="100vw"
          priority
          placeholder={d.project.placeholder}
        />
      </div>

      {/* ---------------- GALERIE ---------------- */}
      {/* Ajouter ici les photographies du projet : content/projects.ts, tableau `shots` */}
      <div className="mt-24 md:mt-32">
        <Gallery shots={project.shots} locale={locale} title={project.title} />
      </div>

      {/* ---------------- NAVIGATION ---------------- */}
      <nav className="gutter mt-32">
        <div className="rule flex flex-col gap-6 pt-8 md:flex-row md:items-center md:justify-between">
          <Link
            href={`/${locale}/work/${prev.category}/${prev.slug}`}
            className="group block max-w-xs"
          >
            <p className="label">{d.project.prev}</p>
            <p className="link font-display text-2xl md:text-3xl">{prev.title}</p>
          </Link>

          <div className="flex gap-8">
            <Link href={`/${locale}/work/${category.slug}`} className="link label">
              {d.project.backCategory}
            </Link>
            <Link href={`/${locale}/work`} className="link label">
              {d.project.backAll}
            </Link>
          </div>

          <Link
            href={`/${locale}/work/${next.category}/${next.slug}`}
            className="group block max-w-xs md:text-right"
          >
            <p className="label">{d.project.next}</p>
            <p className="link font-display text-2xl md:text-3xl">{next.title}</p>
          </Link>
        </div>
      </nav>
    </article>
  );
}
