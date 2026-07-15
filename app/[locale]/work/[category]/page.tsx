import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import ProjectCard from '@/components/ProjectCard';
import Reveal from '@/components/Reveal';
import { categories, getCategory, projectsByCategory } from '@/content/projects';
import { locales } from '@/content/site';
import type { Locale } from '@/content/types';
import { alternates, t } from '@/lib/i18n';

type Params = { locale: Locale; category: string };

export function generateStaticParams() {
  return locales.flatMap((locale) => categories.map((c) => ({ locale, category: c.slug })));
}

export function generateMetadata({ params }: { params: Params }): Metadata {
  const category = getCategory(params.category);
  if (!category) return {};
  const fr = params.locale === 'fr';
  return {
    title: `${category.title[fr ? 'fr' : 'en']} — Daguerzin`,
    description: category.description[fr ? 'fr' : 'en'],
    alternates: alternates(`/work/${category.slug}`),
  };
}

export default function CategoryPage({ params }: { params: Params }) {
  const category = getCategory(params.category);
  if (!category) notFound();

  const locale = params.locale;
  const d = t(locale);
  const list = projectsByCategory(category.slug);

  return (
    <section className="gutter pt-16 md:pt-24">
      <Reveal>
        <Link href={`/${locale}/work`} className="link label">
          ← {d.work.title}
        </Link>
        <h1 className="mt-6 font-display text-6xl md:text-8xl">{category.title[locale]}</h1>
        <p className="mt-5 max-w-prose text-base font-light leading-relaxed text-muted">
          {category.description[locale]}
        </p>
      </Reveal>

      <div className="mt-20 grid grid-cols-1 gap-x-10 gap-y-20 md:grid-cols-2 md:gap-y-28">
        {list.map((project, i) => (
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
  );
}
