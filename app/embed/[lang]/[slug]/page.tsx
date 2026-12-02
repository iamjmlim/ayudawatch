import { Suspense } from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { isLocale, LOCALES } from '@/lib/i18n';
import { CALCULATORS, getCalculator } from '@/lib/calculators';
import { CalculatorView } from '@/components/calculators/calculator-view';
import { EmbedResize } from '@/components/calculators/embed-resize';

type Params = Promise<{ lang: string; slug: string }>;

export async function generateStaticParams() {
  return LOCALES.flatMap((lang) => CALCULATORS.map((c) => ({ lang, slug: c.slug })));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { lang, slug } = await params;
  const calc = getCalculator(slug);
  if (!isLocale(lang) || !calc) return {};
  return {
    title: `${calc[lang].title} | AyudaWatch`,
    alternates: { canonical: `/${lang}/calculators/${slug}` },
  };
}

async function Body({ params }: { params: Params }) {
  const { lang, slug } = await params;
  const calc = getCalculator(slug);
  if (!isLocale(lang) || !calc) notFound();
  const full = `https://ayudawatch.com/${lang}/calculators/${slug}`;
  return (
    <main className="p-4 sm:p-5">
      <h1 className="font-serif text-2xl font-semibold tracking-tight text-balance">{calc[lang].title}</h1>
      <div className="mt-5">
        <CalculatorView slug={calc.slug} locale={lang} />
      </div>
      <p className="mt-6 border-t border-border pt-3 text-xs text-muted-foreground">
        {lang === 'fil' ? 'Calculator mula sa ' : 'Calculator by '}
        <a href={full} target="_blank" rel="noopener" className="font-medium text-primary underline underline-offset-4">
          AyudaWatch
        </a>
        {lang === 'fil' ? '. Hindi ito website ng gobyerno; kumpirmahin sa opisyal na ahensya.' : '. Not a government website; confirm with the official agency.'}
      </p>
      <EmbedResize />
    </main>
  );
}

export default function EmbedPage({ params }: { params: Params }) {
  return (
    <Suspense fallback={null}>
      <Body params={params} />
    </Suspense>
  );
}
