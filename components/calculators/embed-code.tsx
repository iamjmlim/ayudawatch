'use client';

import { useId, useState } from 'react';
import { Check, Code2, Copy } from 'lucide-react';
import type { Locale } from '@/lib/i18n';

const T = {
  en: {
    heading: 'Add this calculator to your website',
    intro: 'Free to use on blogs, company pages and real estate listings. Copy the code and paste it into your page’s HTML. When we update the rates on AyudaWatch, your embedded calculator updates too.',
    label: 'Embed code',
    copy: 'Copy code',
    copied: 'Copied',
  },
  fil: {
    heading: 'Ilagay ang calculator na ito sa website mo',
    intro: 'Libreng gamitin sa blog, company page at real estate listing. Kopyahin ang code at i-paste sa HTML ng pahina mo. Kapag in-update namin ang rate sa AyudaWatch, mag-a-update din ang calculator sa website mo.',
    label: 'Embed code',
    copy: 'Kopyahin ang code',
    copied: 'Nakopya na',
  },
};

export function EmbedCode({ locale, slug, title }: { locale: Locale; slug: string; title: string }) {
  const t = T[locale];
  const id = useId();
  const [copied, setCopied] = useState(false);
  const src = `https://ayudawatch.com/embed/${locale}/${slug}`;
  const page = `https://ayudawatch.com/${locale}/calculators/${slug}`;
  const frameId = `ayudawatch-${slug}`;
  // The link sits on the host page itself (outside the iframe), so it credits AyudaWatch there.
  const code = [
    `<iframe id="${frameId}" src="${src}" title="${title}" style="width:100%;max-width:640px;height:760px;border:1px solid #ddd;border-radius:8px" loading="lazy"></iframe>`,
    `<p style="font-size:13px"><a href="${page}">${title}</a> ${locale === 'fil' ? 'mula sa' : 'by'} AyudaWatch</p>`,
    `<script>addEventListener("message",function(e){if(e.origin==="https://ayudawatch.com"&&e.data&&e.data.ayudawatch==="resize"){document.getElementById("${frameId}").style.height=e.data.height+"px"}})</script>`,
  ].join('\n');

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard can be blocked; the code is still selectable in the box.
    }
  };

  return (
    <section className="mt-10 rounded-lg border border-border px-5 py-4" aria-labelledby={`${id}-h`}>
      <h2 id={`${id}-h`} className="flex items-center gap-2 font-serif text-xl font-semibold tracking-tight">
        <Code2 className="size-5 text-primary" aria-hidden />
        {t.heading}
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{t.intro}</p>
      <label htmlFor={`${id}-c`} className="sr-only">
        {t.label}
      </label>
      <textarea
        id={`${id}-c`}
        readOnly
        value={code}
        rows={5}
        onFocus={(e) => e.currentTarget.select()}
        className="mt-3 w-full resize-none rounded-md border border-input bg-muted/40 p-3 font-mono text-xs leading-relaxed"
      />
      <button
        type="button"
        onClick={copy}
        className="mt-2 inline-flex min-h-11 items-center gap-2 rounded-lg border border-primary/40 px-4 font-medium text-primary hover:bg-paper"
      >
        {copied ? <Check className="size-4" aria-hidden /> : <Copy className="size-4" aria-hidden />}
        {copied ? t.copied : t.copy}
      </button>
    </section>
  );
}
