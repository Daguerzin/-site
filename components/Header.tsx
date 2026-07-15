'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { showServices } from '@/content/site';
import type { Locale } from '@/content/types';
import { other, t } from '@/lib/i18n';

export default function Header({ locale }: { locale: Locale }) {
  const d = t(locale);
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  // Même page, autre langue : /fr/work/sport -> /en/work/sport
  const swapped = `/${other(locale)}${pathname.replace(/^\/(fr|en)/, '')}`;

  const links = [
    { href: `/${locale}/work`, label: d.nav.work },
    { href: `/${locale}/about`, label: d.nav.about },
    ...(showServices ? [{ href: `/${locale}/services`, label: d.nav.services }] : []),
    { href: `/${locale}/contact`, label: d.nav.contact },
  ];

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-500 ease-soft ${
        scrolled ? 'bg-paper/90 backdrop-blur-sm border-b border-hairline' : 'bg-transparent'
      }`}
    >
      <div className="gutter flex h-16 items-center justify-between md:h-20">
        <Link
          href={`/${locale}`}
          className="font-sans text-[13px] font-medium uppercase tracking-wordmark md:text-[15px]"
          aria-label="Daguerzin"
        >
          Daguerzin
        </Link>

        <nav className="hidden items-center gap-10 md:flex" aria-label={d.nav.work}>
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`link label ${isActive(l.href) ? 'text-ink' : ''}`}
            >
              {l.label}
            </Link>
          ))}
          <span aria-hidden className="h-3 w-px bg-hairline" />
          <Link href={swapped} className="label text-ink" title={d.langLabel}>
            <span className={locale === 'fr' ? 'text-ink' : 'text-muted'}>FR</span>
            <span className="mx-1 text-muted">/</span>
            <span className={locale === 'en' ? 'text-ink' : 'text-muted'}>EN</span>
          </Link>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="label text-ink md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
        >
          {open ? d.menu.close : d.menu.open}
        </button>
      </div>

      {open && (
        <div
          id="mobile-menu"
          className="fixed inset-0 top-16 z-40 flex flex-col justify-between bg-paper px-6 pb-10 pt-8 md:hidden"
        >
          <nav className="flex flex-col gap-6">
            {links.map((l) => (
              <Link key={l.href} href={l.href} className="font-display text-4xl">
                {l.label}
              </Link>
            ))}
          </nav>
          <Link href={swapped} className="label text-ink">
            {d.langLabel}
          </Link>
        </div>
      )}
    </header>
  );
}
