import type { Metadata } from 'next';
import { getDictionary, type Locale } from './i18n';

// Share cards (Facebook, Messenger, X) are PNG files made before every build by `npm run og`
// (scripts/og/build.tsx) and served as static files from public/og. They used to be drawn on every
// request, which cost server CPU; static files cost nothing on Cloudflare.

export type OgKind = 'guides' | 'calculators' | 'tables' | 'holidays';

/** Path of a page's share card; without a kind, the default AyudaWatch card. */
export function ogImagePath(lang: Locale, kind?: OgKind, slug?: string): string {
  return kind && slug ? `/og/${lang}/${kind}/${slug}.png` : `/og/${lang}/home.png`;
}

/**
 * openGraph + twitter metadata with a share card. A page's openGraph replaces the layout's whole
 * openGraph object, so the shared fields are repeated here.
 */
export function shareMeta(
  lang: Locale,
  image: string,
  og: NonNullable<Metadata['openGraph']> = {},
): Pick<Metadata, 'openGraph' | 'twitter'> {
  return {
    openGraph: {
      siteName: getDictionary(lang).siteName,
      locale: lang === 'fil' ? 'fil_PH' : 'en_PH',
      type: 'website',
      ...og,
      images: [{ url: image, width: 1200, height: 630 }],
    },
    twitter: { card: 'summary_large_image', images: [image] },
  };
}
