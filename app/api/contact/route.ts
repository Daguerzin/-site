import { NextResponse } from 'next/server';

export const runtime = 'nodejs';

type Payload = Record<string, string | number | undefined>;

export async function POST(request: Request) {
  const body = (await request.json()) as Payload;

  // Anti-spam 1 : le champ caché doit rester vide.
  if (body.website) return NextResponse.json({ ok: true });
  // Anti-spam 2 : un formulaire rempli en moins de 3 secondes n'est pas humain.
  if (typeof body.elapsed === 'number' && body.elapsed < 3000) {
    return NextResponse.json({ ok: true });
  }

  if (!body.name || !body.email || !body.message) {
    return NextResponse.json({ error: 'missing fields' }, { status: 400 });
  }

  const to = process.env.CONTACT_TO_EMAIL ?? 'daguerzin@gmail.com';
  const key = process.env.RESEND_API_KEY;

  // Sans clé d'envoi, le message est écrit dans les logs Vercel : le site
  // fonctionne dès le premier déploiement. Voir README pour brancher Resend.
  if (!key) {
    console.log('[contact]', JSON.stringify(body, null, 2));
    return NextResponse.json({ ok: true, delivered: false });
  }

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: 'Daguerzin <site@daguerzin.com>',
      to: [to],
      reply_to: String(body.email),
      subject: `Nouveau message — ${body.name} (${body.type ?? '—'})`,
      text: Object.entries(body)
        .filter(([k]) => !['website', 'elapsed'].includes(k))
        .map(([k, v]) => `${k}: ${v ?? ''}`)
        .join('\n'),
    }),
  });

  if (!res.ok) return NextResponse.json({ error: 'send failed' }, { status: 502 });
  return NextResponse.json({ ok: true, delivered: true });
}
