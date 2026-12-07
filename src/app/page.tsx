import JSONLd from '@/components/jsonld';
import { getSections } from '@/lib/constants';
import buildPageMetadata from '@/lib/seo';
import { baseURL } from '@/resources/config';
import { contentByLocale, home, person, siteName } from '@/resources/content';
import type { Locale } from '@/resources/resume-projects';
import type { Metadata } from 'next';

export function getHomeMetadata(locale: Locale): Metadata {
  const path = locale === 'en' ? '/' : '/zh-CN';
  return buildPageMetadata({
    title: locale === 'en' ? home.fullTitle : 'Eric Chan — 前端及全栈工程师',
    fullTitle: locale === 'en' ? home.fullTitle : 'Eric Chan — 前端及全栈工程师',
    description: contentByLocale[locale].hero.tagline,
    path,
    openGraph: { type: 'profile', firstName: person.firstName, lastName: person.lastName, locale: locale === 'en' ? 'en_US' : 'zh_CN' },
  });
}

export const metadata: Metadata = getHomeMetadata('en');

export async function HomeContent({ locale = 'en' }: { locale?: Locale }) {
  const sections = getSections(locale);
  const homePath = locale === 'en' ? '/' : '/zh-CN';
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebSite', '@id': `${baseURL}${homePath}#website`, url: `${baseURL}${homePath}`, name: siteName, description: contentByLocale[locale].hero.tagline },
      { '@type': 'Person', '@id': `${baseURL}/#person`, name: person.name, url: baseURL, jobTitle: person.role, sameAs: Object.values(person.socials) },
    ],
  };
  return <main><JSONLd json={jsonLd} />{sections.map((section) => {
    const Component = section.component as React.ElementType;
    return <Component key={section.id} id={section.id} locale={locale} {...(section.props ?? {})} />;
  })}</main>;
}

export default function Home() { return <HomeContent locale="en" />; }
