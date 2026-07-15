import { dict, locales, siteUrl } from '@/content/site';
import type { Locale } from '@/content/types';

export function isLocale(value: string): value is Locale {
  return (locales as string[]).includes(value);
}

/** Dictionnaire de la langue demandée, avec repli sur le français. */
export function t(locale: string) {
  return isLocale(locale) ? dict[locale] : dict.fr;
}

export function other(locale: Locale): Locale {
  return locale === 'fr' ? 'en' : 'fr';
}

/** Métadonnées hreflang communes à toutes les pages. */
export function alternates(path: string) {
  const clean = path.startsWith('/') ? path : `/${path}`;
  return {
    canonical: `${siteUrl}/fr${clean === '/' ? '' : clean}`,
    languages: {
      fr: `${siteUrl}/fr${clean === '/' ? '' : clean}`,
      en: `${siteUrl}/en${clean === '/' ? '' : clean}`,
      'x-default': `${siteUrl}/fr${clean === '/' ? '' : clean}`,
    },
  };
}
