import { AppWindow, Blocks, Braces, Brackets, Code2, Database, Github, Layout, Network, Package, Server, TerminalSquare, Wind } from '@/lib/icons';
import type { JSX } from 'react';
import dynamic from 'next/dynamic';
import type { Locale } from '@/resources/resume-projects';

const HeroSection = dynamic(() => import('@/components/hero'), { ssr: true });
const AboutSection = dynamic(() => import('@/components/about'), { ssr: true });
const ContactSection = dynamic(() => import('@/components/contact'), { ssr: true });
const ProjectsSection = dynamic(() => import('@/components/projects'), { ssr: true });
const SkillsSection = dynamic(() => import('@/components/skills'), { ssr: true });

export type SectionBase = { id: string; label: string; path?: string };
export type Section<T extends React.ElementType> = SectionBase & { component: T; props?: Partial<React.ComponentProps<T>> };

function defineSections<T extends React.ElementType[]>(sections: [...{ [K in keyof T]: Section<T[K]> }]) {
  return sections;
}

export type SkillGroup = { category: string; icon: JSX.Element; items: { name: string; icon: JSX.Element }[] };

export const skillsByLocale: Record<Locale, SkillGroup[]> = {
  en: [
    { category: 'Frontend', icon: <Layout className="w-5 h-5" />, items: [
      { name: 'React', icon: <Blocks className="w-3.5 h-3.5" /> }, { name: 'Next.js', icon: <AppWindow className="w-3.5 h-3.5" /> }, { name: 'Vue.js', icon: <Code2 className="w-3.5 h-3.5" /> }, { name: 'TypeScript', icon: <Brackets className="w-3.5 h-3.5" /> }, { name: 'JavaScript', icon: <Braces className="w-3.5 h-3.5" /> }, { name: 'Tailwind CSS', icon: <Wind className="w-3.5 h-3.5" /> },
    ] },
    { category: 'Backend & Data', icon: <Server className="w-5 h-5" />, items: [
      { name: 'Node.js', icon: <Server className="w-3.5 h-3.5" /> }, { name: 'Python', icon: <TerminalSquare className="w-3.5 h-3.5" /> }, { name: 'Hono / FastAPI', icon: <Network className="w-3.5 h-3.5" /> }, { name: 'PostgreSQL', icon: <Database className="w-3.5 h-3.5" /> }, { name: 'Firebase', icon: <Database className="w-3.5 h-3.5" /> },
    ] },
    { category: 'Cross-platform & Delivery', icon: <Package className="w-5 h-5" />, items: [
      { name: 'React Native / Expo', icon: <Blocks className="w-3.5 h-3.5" /> }, { name: 'Electron', icon: <AppWindow className="w-3.5 h-3.5" /> }, { name: 'uni-app', icon: <Code2 className="w-3.5 h-3.5" /> }, { name: 'AWS', icon: <Network className="w-3.5 h-3.5" /> }, { name: 'Docker', icon: <Package className="w-3.5 h-3.5" /> }, { name: 'GitHub', icon: <Github className="w-3.5 h-3.5" /> },
    ] },
  ],
  'zh-CN': [
    { category: '前端开发', icon: <Layout className="w-5 h-5" />, items: [
      { name: 'React', icon: <Blocks className="w-3.5 h-3.5" /> }, { name: 'Next.js', icon: <AppWindow className="w-3.5 h-3.5" /> }, { name: 'Vue.js', icon: <Code2 className="w-3.5 h-3.5" /> }, { name: 'TypeScript', icon: <Brackets className="w-3.5 h-3.5" /> }, { name: 'JavaScript', icon: <Braces className="w-3.5 h-3.5" /> }, { name: 'Tailwind CSS', icon: <Wind className="w-3.5 h-3.5" /> },
    ] },
    { category: '服务端与数据', icon: <Server className="w-5 h-5" />, items: [
      { name: 'Node.js', icon: <Server className="w-3.5 h-3.5" /> }, { name: 'Python', icon: <TerminalSquare className="w-3.5 h-3.5" /> }, { name: 'Hono / FastAPI', icon: <Network className="w-3.5 h-3.5" /> }, { name: 'PostgreSQL', icon: <Database className="w-3.5 h-3.5" /> }, { name: 'Firebase', icon: <Database className="w-3.5 h-3.5" /> },
    ] },
    { category: '跨端开发与交付', icon: <Package className="w-5 h-5" />, items: [
      { name: 'React Native / Expo', icon: <Blocks className="w-3.5 h-3.5" /> }, { name: 'Electron', icon: <AppWindow className="w-3.5 h-3.5" /> }, { name: 'uni-app', icon: <Code2 className="w-3.5 h-3.5" /> }, { name: 'AWS', icon: <Network className="w-3.5 h-3.5" /> }, { name: 'Docker', icon: <Package className="w-3.5 h-3.5" /> }, { name: 'GitHub', icon: <Github className="w-3.5 h-3.5" /> },
    ] },
  ],
};

export function getSections(locale: Locale) {
  const labels = locale === 'en'
    ? ['Home', 'Skills', 'Projects', 'About', 'Contact']
    : ['首页', '技术栈', '项目', '关于', '联系'];
  return defineSections([
    { id: 'hero', label: labels[0], component: HeroSection, props: { locale } },
    { id: 'skills', label: labels[1], component: SkillsSection, props: { skills: skillsByLocale[locale] } },
    { id: 'projects', label: labels[2], path: locale === 'en' ? '/projects' : '/zh-CN/projects', component: ProjectsSection, props: { locale } },
    { id: 'about', label: labels[3], component: AboutSection, props: { locale } },
    { id: 'contact', label: labels[4], component: ContactSection, props: { locale } },
  ]);
}
