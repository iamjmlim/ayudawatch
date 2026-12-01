import { Suspense } from 'react';
import type { Metadata } from 'next';
import { connection } from 'next/server';
import { notFound } from 'next/navigation';
import { hreflang } from '@/lib/seo';
import { getDictionary, isLocale } from '@/lib/i18n';
import { getLatestStories } from '@/lib/news';
import { StoryList, StoryListSkeleton } from '@/components/site/story-list';

type Params = Promise<{ lang: string }>;

const WINDOW_HOURS = 36;
const RECENT_DAYS = 14; // shown when nothing is current, so the page is never empty between events
// Class or work suspension announcements, in English or Filipino. "Suspend" only counts next to
// class/work/pasok words, so unrelated suspensions (number coding, guarantee letters) are left out.
const SUSPENSION =
  /walang pasok|(class|klase|work|trabaho|pasok|school|paaralan)[^.!?]{0,60}(uspen|uspind)|(uspen|uspind)[a-z]*[^.!?]{0,60}(class|klase|work|trabaho|pasok|school|paaralan)|no (face-to-face )?classes|class(es)? (are |were )?(called off|cancelled)/i;

// Traffic-scheme stories (number coding) mention holidays but are not suspensions.
const NOT_SUSPENSION = /number coding/i;

const RECENT_COPY = {
  en: { heading: `Recent suspension announcements (last ${RECENT_DAYS} days)`, note: 'These have already passed. Check the date of each one.' },
  fil: { heading: `Mga kamakailang anunsyo ng suspensyon (nakaraang ${RECENT_DAYS} araw)`, note: 'Lumipas na ang mga ito. Tingnan ang petsa ng bawat isa.' },
};

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const t = getDictionary(lang);
  return {
    title: t.suspensionsTitle,
    description: t.suspensionsIntro,
    alternates: { canonical: `/${lang}/walang-pasok`, languages: hreflang({ en: '/en/walang-pasok', fil: '/fil/walang-pasok' }) },
  };
}

async function Suspensions({ params }: { params: Params }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getDictionary(lang);
  const stories = await getLatestStories(lang, undefined, 80);
  await connection(); // the time window depends on the current time
  const now = Date.now();
  const matches = stories.filter(
    (s) =>
      (s.category === 'eskwela' || s.category === 'holiday' || s.category === 'trabaho') &&
      SUSPENSION.test(`${s.headline} ${s.summary}`) &&
      !NOT_SUSPENSION.test(s.headline) &&
      Date.parse(s.publishedAt) >= now - RECENT_DAYS * 86_400_000,
  );
  const current = matches.filter((s) => Date.parse(s.publishedAt) >= now - WINDOW_HOURS * 3_600_000);
  if (current.length > 0) return <StoryList stories={current} locale={lang} lead={false} />;

  const c = RECENT_COPY[lang];
  return (
    <>
      <p className="mt-8 rounded-lg border border-border px-5 py-4 text-muted-foreground">{t.suspensionsNone}</p>
      {matches.length > 0 && (
        <section className="mt-10">
          <h2 className="font-serif text-xl font-semibold tracking-tight">{c.heading}</h2>
          <p className="mt-1 text-sm text-muted-foreground">{c.note}</p>
          <StoryList stories={matches} locale={lang} lead={false} />
        </section>
      )}
    </>
  );
}

async function Heading({ params }: { params: Params }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getDictionary(lang);
  return (
    <>
      <h1 className="border-b border-border pt-7 pb-4 font-serif text-2xl font-semibold tracking-tight sm:text-3xl">{t.suspensionsTitle}</h1>
      <p className="mt-4 max-w-2xl leading-relaxed text-pretty text-muted-foreground">{t.suspensionsIntro}</p>
    </>
  );
}

export default function WalangPasokPage({ params }: { params: Params }) {
  return (
    <>
      <Suspense fallback={null}>
        <Heading params={params} />
      </Suspense>
      <Suspense fallback={<StoryListSkeleton />}>
        <Suspensions params={params} />
      </Suspense>
    </>
  );
}
