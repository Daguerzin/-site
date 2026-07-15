'use client';

import Image from 'next/image';

type Props = {
  src: string | null;
  alt: string;
  /** Classe Tailwind de ratio, ex : 'aspect-[3/2]' */
  ratio?: string;
  /** Texte affiché quand l'emplacement est vide */
  placeholder: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
};

/**
 * Affiche une photographie, ou un emplacement gris clair quand `src` vaut null.
 * Clic droit et glisser-déposer sont désactivés sur les images.
 */
export default function Frame({
  src,
  alt,
  ratio = 'aspect-[3/2]',
  placeholder,
  sizes = '100vw',
  priority = false,
  className = '',
}: Props) {
  if (!src) {
    return (
      <div
        className={`${ratio} ${className} relative flex items-center justify-center overflow-hidden bg-stone`}
        role="img"
        aria-label={placeholder}
      >
        <span className="absolute inset-3 border border-hairline" aria-hidden />
        <span className="label relative">{placeholder}</span>
      </div>
    );
  }

  return (
    <div className={`${ratio} ${className} relative overflow-hidden bg-stone`}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        draggable={false}
        onContextMenu={(e) => e.preventDefault()}
        onDragStart={(e) => e.preventDefault()}
        className="object-cover"
      />
    </div>
  );
}
