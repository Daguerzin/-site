import Link from 'next/link';
import Frame from './Frame';
import Reveal from './Reveal';
import { getCategory } from '@/content/projects';
import type { Locale, Project } from '@/content/types';
import { t } from '@/lib/i18n';

export default function ProjectCard({
  project,
  locale,
  ratio = 'aspect-[3/2]',
  sizes = '(max-width: 768px) 100vw, 50vw',
  priority = false,
}: {
  project: Project;
  locale: Locale;
  ratio?: string;
  sizes?: string;
  priority?: boolean;
}) {
  const d = t(locale);
  const category = getCategory(project.category);

  return (
    <Reveal>
      <Link
        href={`/${locale}/work/${project.category}/${project.slug}`}
        className="project-link group block"
      >
        <div className="overflow-hidden">
          {/* Remplacer cette image par la couverture du projet (champ `cover` dans content/projects.ts) */}
          <Frame
            src={project.cover}
            alt={`${project.title} — ${category?.title[locale] ?? ''}`}
            ratio={ratio}
            sizes={sizes}
            priority={priority}
            placeholder={d.project.placeholder}
            className="transition-transform duration-[1200ms] ease-soft group-hover:scale-[1.02]"
          />
        </div>
        <div className="mt-4 flex items-baseline justify-between gap-6">
          <h3 className="font-display text-2xl md:text-3xl">{project.title}</h3>
          <p className="label whitespace-nowrap">{project.year}</p>
        </div>
        <p className="label mt-1">
          {category?.title[locale]} <span className="text-hairline">—</span> {project.city},{' '}
          {project.country[locale]}
        </p>
      </Link>
    </Reveal>
  );
}
