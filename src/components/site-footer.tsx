'use client';

import { usePathname } from 'next/navigation';
import { contentByLocale } from '@/resources/content';

export default function SiteFooter() {
  const pathname = usePathname();
  const locale = pathname === '/zh-CN' || pathname.startsWith('/zh-CN/') ? 'zh-CN' : 'en';
  return <footer className="py-3 text-center text-sm text-muted-foreground mt-auto bg-surface border-t border-border"><p>{contentByLocale[locale].footer}</p></footer>;
}
