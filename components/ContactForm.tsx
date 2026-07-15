'use client';

import { useRef, useState } from 'react';
import { projectTypes } from '@/content/site';
import type { Locale } from '@/content/types';
import { t } from '@/lib/i18n';

type Status = 'idle' | 'sending' | 'sent' | 'error';

const field =
  'w-full border-b border-hairline bg-transparent py-3 text-sm font-light outline-none transition-colors focus:border-ink placeholder:text-muted';

export default function ContactForm({ locale }: { locale: Locale }) {
  const d = t(locale).contactPage.form;
  const [status, setStatus] = useState<Status>('idle');
  const openedAt = useRef(Date.now());

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('sending');
    const data = Object.fromEntries(new FormData(e.currentTarget).entries());

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, elapsed: Date.now() - openedAt.current, locale }),
      });
      if (!res.ok) throw new Error('failed');
      setStatus('sent');
      e.currentTarget.reset();
    } catch {
      setStatus('error');
    }
  }

  if (status === 'sent') {
    return (
      <div className="rule pt-8">
        <p className="font-display text-2xl md:text-3xl">{d.sent}</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid grid-cols-1 gap-x-10 gap-y-6 md:grid-cols-2">
      {/* Anti-spam : champ invisible, un robot le remplit, un humain non. */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden
        className="hidden"
      />

      <label className="block">
        <span className="label">{d.name} *</span>
        <input name="name" required className={field} />
      </label>

      <label className="block">
        <span className="label">{d.company}</span>
        <input name="company" className={field} />
      </label>

      <label className="block">
        <span className="label">{d.email} *</span>
        <input type="email" name="email" required className={field} />
      </label>

      <label className="block">
        <span className="label">{d.phone}</span>
        <input type="tel" name="phone" className={field} />
      </label>

      <label className="block">
        <span className="label">{d.type} *</span>
        <select name="type" required defaultValue="" className={field}>
          <option value="" disabled>
            {d.typePlaceholder}
          </option>
          {projectTypes.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
      </label>

      <label className="block">
        <span className="label">{d.place}</span>
        <input name="place" className={field} />
      </label>

      <label className="block">
        <span className="label">{d.date}</span>
        <input type="date" name="date" className={field} />
      </label>

      <label className="block">
        <span className="label">{d.budget}</span>
        <input name="budget" className={field} />
      </label>

      <label className="block md:col-span-2">
        <span className="label">{d.message} *</span>
        <textarea name="message" required rows={5} className={`${field} resize-none`} />
      </label>

      <div className="flex items-center gap-6 md:col-span-2">
        <button
          type="submit"
          disabled={status === 'sending'}
          className="label border border-ink px-8 py-4 text-ink transition-colors duration-500 ease-soft hover:bg-ink hover:text-paper disabled:opacity-40"
        >
          {status === 'sending' ? d.sending : d.send}
        </button>
        {status === 'error' && <p className="text-sm font-light text-ember">{d.error}</p>}
      </div>
    </form>
  );
}
