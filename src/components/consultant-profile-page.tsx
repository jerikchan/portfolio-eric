import Link from 'next/link';
import { contentByLocale } from '@/resources/content';
import type { Locale } from '@/resources/resume-projects';

export default function ConsultantProfilePage({ locale }: { locale: Locale }) {
  const copy = contentByLocale[locale].consultant;
  const prefix = locale === 'en' ? '' : '/zh-CN';
  return <main className="max-w-3xl mx-auto px-6 py-16 md:py-24" lang={locale}>
    <Link href={`${prefix}/resume`} className="text-sm text-muted-foreground hover:text-foreground">← {contentByLocale[locale].resume.title}</Link>
    <header className="mt-10 mb-12"><p className="text-xs font-mono tracking-widest text-muted-foreground mb-2">CONSULTANT PROFILE</p><h1 className="text-4xl font-bold">{copy.title}</h1><p className="mt-4 text-muted-foreground">Zhuoli Chen · {copy.role}</p></header>
    <div className="grid sm:grid-cols-2 gap-3 mb-12">{[copy.location, copy.status, copy.availability, copy.languages].map((item) => <p key={item} className="p-4 rounded-lg bg-surface border border-border text-sm">{item}</p>)}</div>
    <section className="mb-10"><h2 className="text-xs tracking-widest text-muted-foreground mb-3">{copy.summaryLabel}</h2><p className="leading-relaxed">{copy.summary}</p></section>
    <section><h2 className="text-xs tracking-widest text-muted-foreground mb-3">{copy.referencesLabel}</h2><p className="text-sm text-muted-foreground leading-relaxed">{copy.references}</p></section>
  </main>;
}
