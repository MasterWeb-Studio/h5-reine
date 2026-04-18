import type { Metadata } from 'next';
import './globals.css';
import { headingFont, bodyFont, presetFonts } from '../lib/fonts';
import { content } from '../lib/content';

// Minimal root layout — yalnızca <html> + <body>.
// Site chrome'u (site)/layout.tsx'te, admin chrome'u admin/layout.tsx'te.
//
// H5 preset havuzu:
//   - Legacy fontlar (headingFont, bodyFont) scaffolder v1 taraf. expose
//   - 5 preset fontu (Playfair, Inter, DM Sans, Fraunces, JetBrains Mono)
//     her zaman <html>'e className olarak eklenir. CSS preset blokları
//     (app/presets/*.css) data-* attribute ile aktive olduğunda bu var'lar
//     kullanılır; şu an dormant.
//   - Gün 2+'da scaffolder <html>'e data-typography/-palette/... ekleyecek.

export const metadata: Metadata = {
  title: {
    default: `${content.meta.companyName} | ${content.meta.tagline}`,
    template: `%s | ${content.meta.companyName}`,
  },
  description: content.meta.description,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const fontClassName = [
    headingFont.variable,
    bodyFont.variable,
    ...presetFonts.map((f) => f.variable),
  ].join(' ');

  return (
    <html
      lang={content.meta.language} className={fontClassName}
      data-typography="type-editorial"
      data-grid="grid-airy"
      data-spacing="space-generous"
      data-radius="radius-soft"
      data-density="density-minimal"
      data-palette="palette-beauty-peach"
    >
      <body>{children}</body>
    </html>
  );
}
