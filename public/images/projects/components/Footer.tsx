import Link from 'next/link';
import { contact } from '@/content/site';
import type { Locale } from '@/content/types';
import { t } from '@/lib/i18n';

export default function Footer({ locale }: { locale: Locale }) {
  const d = t(locale);
  return (
    <footer className="rule mt-32">
      <div className="gutter flex flex-col gap-6 py-10 md:flex-row md:items-center md:justify-between">
        <Link
          href={`/${locale}`}
          className="font-sans text-[12px] font-medium uppercase tracking-wordmark"
        >
          Daguerzin
        </Link>
        <div className="flex flex-wrap items-center gap-x-8 gap-y-2">
          <a href={`mailto:${contact.email}`} className="link label">
            {contact.email}
          </a>
          <a
            href={contact.instagramUrl}
            target="_blank"
            rel="noreferrer noopener"
            className="link label"
          >
            @{contact.instagram}
          </a>
          <span className="label">{d.footer.based}</span>
        </div>
        <p className="label">{d.footer.rights}</p>
      </div>
    </footer>
  );
}
