import Link from 'next/link';

export default function NotFound() {
  return (
    <html lang="fr">
      <body className="flex min-h-screen items-center justify-center bg-paper px-6 text-ink">
        <div className="text-center">
          <p className="label">404</p>
          <h1 className="mt-4 font-display text-5xl md:text-7xl">
            Cette page n’existe pas / Page not found
          </h1>
          <Link href="/fr" className="link label mt-8 inline-block text-ink">
            Retour à l’accueil / Back home
          </Link>
        </div>
      </body>
    </html>
  );
}
