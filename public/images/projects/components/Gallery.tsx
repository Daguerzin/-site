import Frame from './Frame';
import Reveal from './Reveal';
import type { Locale, Shot } from '@/content/types';
import { t } from '@/lib/i18n';

type Item = { shot: Shot; index: number };
type Group = { layout: Shot['layout']; items: Item[] };

/** Regroupe les images consécutives : deux "duo" font une paire, trois "trio" une grille. */
function group(shots: Shot[]): Group[] {
  const groups: Group[] = [];
  const size = (l: Shot['layout']) => (l === 'duo' ? 2 : l === 'trio' ? 3 : 1);

  shots.forEach((shot, index) => {
    const last = groups[groups.length - 1];
    if (last && last.layout === shot.layout && last.items.length < size(shot.layout)) {
      last.items.push({ shot, index });
    } else {
      groups.push({ layout: shot.layout, items: [{ shot, index }] });
    }
  });
  return groups;
}

/** Feuille de contact : numéro discret sous chaque image. */
function Counter({ index, total }: { index: number; total: number }) {
  return (
    <p className="label mt-3 tabular-nums">
      {String(index + 1).padStart(2, '0')} <span className="text-hairline">/</span>{' '}
      {String(total).padStart(2, '0')}
    </p>
  );
}

export default function Gallery({
  shots,
  locale,
  title,
}: {
  shots: Shot[];
  locale: Locale;
  title: string;
}) {
  const d = t(locale);
  const total = shots.length;
  const alt = (item: Item) =>
    item.shot.alt?.[locale] ?? `${title} — ${locale === 'fr' ? 'photographie' : 'photograph'} ${item.index + 1}`;

  return (
    <div className="flex flex-col gap-20 md:gap-32">
      {group(shots).map((g, gi) => {
        /* Emplacement du projet : ajouter ici les photographies (content/projects.ts) */
        if (g.layout === 'full') {
          const item = g.items[0];
          return (
            <Reveal key={gi}>
              <figure>
                <Frame
                  src={item.shot.src}
                  alt={alt(item)}
                  ratio="aspect-[3/2] md:aspect-[16/9]"
                  placeholder={d.project.placeholder}
                  sizes="100vw"
                />
                <figcaption className="gutter">
                  <Counter index={item.index} total={total} />
                </figcaption>
              </figure>
            </Reveal>
          );
        }

        if (g.layout === 'wide') {
          const item = g.items[0];
          return (
            <Reveal key={gi} className="gutter">
              <figure className="mx-auto max-w-[1100px]">
                <Frame
                  src={item.shot.src}
                  alt={alt(item)}
                  ratio="aspect-[4/3]"
                  placeholder={d.project.placeholder}
                  sizes="(max-width: 1100px) 100vw, 1100px"
                />
                <figcaption>
                  <Counter index={item.index} total={total} />
                </figcaption>
              </figure>
            </Reveal>
          );
        }

        if (g.layout === 'solo') {
          const item = g.items[0];
          return (
            <Reveal key={gi} className="gutter">
              <figure className="mx-auto max-w-[560px]">
                <Frame
                  src={item.shot.src}
                  alt={alt(item)}
                  ratio="aspect-[4/5]"
                  placeholder={d.project.placeholder}
                  sizes="(max-width: 560px) 100vw, 560px"
                />
                <figcaption>
                  <Counter index={item.index} total={total} />
                </figcaption>
              </figure>
            </Reveal>
          );
        }

        const cols = g.layout === 'duo' ? 'md:grid-cols-2' : 'md:grid-cols-3';
        const ratio = g.layout === 'duo' ? 'aspect-[4/5]' : 'aspect-[3/4]';
        return (
          <Reveal key={gi} className="gutter">
            <div className={`grid grid-cols-1 gap-6 md:gap-8 ${cols}`}>
              {g.items.map((item) => (
                <figure key={item.index}>
                  <Frame
                    src={item.shot.src}
                    alt={alt(item)}
                    ratio={ratio}
                    placeholder={d.project.placeholder}
                    sizes={g.layout === 'duo' ? '(max-width: 768px) 100vw, 45vw' : '(max-width: 768px) 100vw, 30vw'}
                  />
                  <figcaption>
                    <Counter index={item.index} total={total} />
                  </figcaption>
                </figure>
              ))}
            </div>
          </Reveal>
        );
      })}
    </div>
  );
}
