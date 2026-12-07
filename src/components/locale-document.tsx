'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

export default function LocaleDocument() {
  const pathname = usePathname();
  useEffect(() => {
    document.documentElement.lang = pathname === '/zh-CN' || pathname.startsWith('/zh-CN/') ? 'zh-CN' : 'en';
  }, [pathname]);
  return null;
}
