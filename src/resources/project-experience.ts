import type { Locale } from '@/resources/resume-projects';
import { getBrushmoProjectExperience } from '@/components/brushmo-case-study';
import { getFaiscoProjectExperience } from '@/components/faisco-case-study';
import { getFrontendProjectExperience } from '@/components/frontend-project-case-study';
import { getFunPlusProjectExperience } from '@/components/funplus-case-study';
import { getJiamaProjectExperience } from '@/components/jiama-case-study';
import { getKleeProjectExperience } from '@/components/klee-case-study';
import { getMunchProjectExperience } from '@/components/munch-case-study';
import { getSumreyProjectExperience } from '@/components/sumrey-case-study';
import { getTwindlyProjectExperience } from '@/components/twindly-case-study';
import { getUtilityMaxProjectExperience } from '@/components/utilitymax-case-study';
import { getYepiProjectExperience } from '@/components/yepi-case-study';
import { getYiruoProjectExperience } from '@/components/yiruo-case-study';

export type ProjectExperienceContent = {
  description: string;
  responsibilities: string[];
};

type Reader = (locale: Locale) => ProjectExperienceContent;

const projectExperienceReaders: Record<string, Reader> = {
  'klee': (locale) => getKleeProjectExperience(locale),
  'brushmo': (locale) => getBrushmoProjectExperience(locale),
  'utilitymax': (locale) => getUtilityMaxProjectExperience(locale),
  'faisco-website-builder': (locale) => getFaiscoProjectExperience(locale, 'faisco-website-builder'),
  'faisco-frontend-platform': (locale) => getFaiscoProjectExperience(locale, 'faisco-frontend-platform'),
  'faisco-visual-editor-engine': (locale) => getFaiscoProjectExperience(locale, 'faisco-visual-editor-engine'),
  'jiama-banquet-admin': (locale) => getJiamaProjectExperience(locale, 'jiama-banquet-admin'),
  'jiama-driving-school-admin': (locale) => getJiamaProjectExperience(locale, 'jiama-driving-school-admin'),
  'yiruo-ai-chat': (locale) => getYiruoProjectExperience(locale, 'yiruo-ai-chat'),
  'yiruo-ai-search': (locale) => getYiruoProjectExperience(locale, 'yiruo-ai-search'),
  'yiruo-ai-painting': (locale) => getYiruoProjectExperience(locale, 'yiruo-ai-painting'),
  'munch': (locale) => getMunchProjectExperience(locale),
  'twindly': (locale) => getTwindlyProjectExperience(locale),
  'sumrey': (locale) => getSumreyProjectExperience(locale),
  'yepi': (locale) => getYepiProjectExperience(locale),
  'ai-innox': (locale) => getFrontendProjectExperience(locale, 'ai-innox'),
  'robokok': (locale) => getFrontendProjectExperience(locale, 'robokok'),
  'artivex': (locale) => getFrontendProjectExperience(locale, 'artivex'),
  'seefood': (locale) => getFrontendProjectExperience(locale, 'seefood'),
  'playable-creative-platform': (locale) => getFunPlusProjectExperience(locale, 'playable-creative-platform'),
  'web-playable-sdk': (locale) => getFunPlusProjectExperience(locale, 'web-playable-sdk'),
  'cocos-playable-framework': (locale) => getFunPlusProjectExperience(locale, 'cocos-playable-framework'),
};

export function getProjectExperience(locale: Locale, slug: string): ProjectExperienceContent {
  const reader = projectExperienceReaders[slug];
  if (!reader) throw new Error(`Missing project experience content: ${slug}`);
  return reader(locale);
}
