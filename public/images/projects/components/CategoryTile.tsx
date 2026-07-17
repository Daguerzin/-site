import Link from 'next/link';
import Frame from './Frame';
import Reveal from './Reveal';
import { projectsByCategory } from '@/content/projects';
import type { Category, Locale } from '@/content/types';
import { t } from '@/lib/i18n';

export default function CategoryTile({
  category,
  locale,
  withDescription = false,
}: {
  category: Category;
  locale: Locale;
  withDescription?: boolean;
}) {
  const d = t(locale);
  const count = projectsByCategory(category.slug).length;

  return (
    <Reveal>
      <Link href={`/${locale}/work/${category.slug}`} className="project-link group block">
        <div className="overflow-hidden">
          {/* Remplacer cette image par la couverture de la catégorie (champ `cover` dans content/projects.ts) */}
          <Frame
            src={category.cover}
            alt={category.title[locale]}
            ratio="aspect-[4/5] md:aspect-[3/4]"
            sizes="(max-width: 768px) 100vw, 33vw"
            placeholder={d.project.placeholder}
            className="transition-transform duration-[1200ms] ease-soft group-hover:scale-[1.02]"
          />
        </div>
        <div className="mt-4 flex items-baseline justify-between gap-4">
          <h3 className="font-display text-2xl md:text-3xl">{category.title[locale]}</h3>
          <p className="label tabular-nums">
            {count} {count > 1 ? d.work.projects : d.work.project}
          </p>
        </div>
        {withDescription && (
          <p className="mt-2 max-w-prose text-sm font-light leading-relaxed text-muted">
            {category.description[locale]}
          </p>
        )}
        <p className="link label mt-3 inline-block text-ink">{d.work.view}</p>
      </Link>
    </Reveal>
  );
}
