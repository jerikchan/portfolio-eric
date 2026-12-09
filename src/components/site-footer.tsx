'use client';

import { usePathname } from 'next/navigation';
import { contentByLocale } from '@/resources/content';

export default function SiteFooter() {
  const pathname = usePathname();
  const locale = pathname === '/zh-CN' || pathname.startsWith('/zh-CN/') ? 'zh-CN' : 'en';
  const skillLabel = locale === 'zh-CN' ? '下载 AI Skill' : 'Download AI Skill';

  return <footer className="py-3 text-center text-sm text-muted-foreground mt-auto bg-surface border-t border-border"><p>{contentByLocale[locale].footer}<span className="mx-2" aria-hidden="true">·</span><a className="underline underline-offset-4 hover:text-foreground" href="/downloads/eric-portfolio-skill.zip" download>{skillLabel}</a></p></footer>;
}
