import './globals.css';

/**
 * Layout racine minimal : les balises <html> et <body> sont posées par
 * app/[locale]/layout.tsx, qui connaît la langue de la page.
 */
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return children;
}
