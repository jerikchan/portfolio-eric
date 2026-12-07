import type { Locale } from '@/resources/resume-projects';

export const resumeByLocale: Record<Locale, {
  roles: { company: string; projectCompany: string; title: string; dates: string; detail: string }[];
  education: string;
  skills: { label: string; value: string }[];
}> = {
  en: {
    roles: [
      { company: 'FunPlus', projectCompany: 'FunPlus', title: 'Full-Stack Engineer', dates: 'Oct 2025 — Feb 2026', detail: 'Playable asset management platform, Web Playable SDK, and Cocos Creator framework work.' },
      { company: 'Signerlabs', projectCompany: 'Signerlabs', title: 'Full-Stack Engineer', dates: 'Aug 2024 — Aug 2025', detail: 'Contributed to AI, SaaS, desktop, and mobile products, including Klee, Brushmo, and UtilityMax.' },
      { company: 'Allaihub', projectCompany: 'Yiruo', title: 'Frontend Developer', dates: 'Jun 2023 — Jul 2024', detail: 'Frontend work across AI Chat, AI Search, and AI creation and workflow applications.' },
      { company: 'Jiama', projectCompany: 'Jiama', title: 'Frontend Developer', dates: 'Oct 2022 — May 2023', detail: 'Frontend development for banquet and driving-school administration systems.' },
      { company: 'Faisco', projectCompany: 'Faisco', title: 'Frontend Developer', dates: 'Nov 2016 — Sep 2022', detail: 'Visual website-building products, frontend infrastructure, shared components, and a visual editor engine.' },
    ],
    education: 'Zhongkai University of Agriculture and Engineering',
    skills: [
      { label: 'Frontend', value: 'React, Next.js, Vue.js, Nuxt.js, TypeScript, JavaScript' },
      { label: 'Backend & APIs', value: 'Node.js, Python, FastAPI, Hono' },
      { label: 'Mobile & cross-platform', value: 'React Native, Expo, uni-app' },
      { label: 'Desktop', value: 'Electron' },
      { label: 'Cloud & DevOps', value: 'AWS, Cloudflare, Docker' },
      { label: 'Databases & backend services', value: 'PostgreSQL, Firebase, Supabase' },
    ],
  },
  'zh-CN': {
    roles: [
      { company: '北京趣加科技股份有限公司', projectCompany: 'FunPlus', title: '全栈工程师', dates: '2025年10月 — 2026年2月', detail: '参与 Playable 素材管理平台、Web Playable SDK 与 Cocos Creator 框架开发。' },
      { company: '北京赛纳莱博科技股份有限公司', projectCompany: 'Signerlabs', title: '全栈工程师', dates: '2024年8月 — 2025年8月', detail: '参与 AI、SaaS、桌面端和移动端产品，包括 Klee、Brushmo 和 UtilityMax。' },
      { company: '北京翼若科技咨询有限公司', projectCompany: 'Allaihub', title: '前端开发工程师', dates: '2023年6月 — 2024年7月', detail: '负责 AI Chat、AI Search 和 AI 创作与工作流等多个 Web 前端应用的开发。' },
      { company: '佛山加马科技股份有限公司', projectCompany: 'Jiama', title: '前端开发工程师', dates: '2022年10月 — 2023年5月', detail: '参与酒宴和驾校后台管理系统的前端开发。' },
      { company: '广州凡科互联网科技股份有限公司', projectCompany: 'Faisco', title: '前端开发工程师', dates: '2016年11月 — 2022年9月', detail: '参与可视化建站、前端基础设施、共享组件和可视化设计器引擎。' },
    ],
    education: '仲恺农业工程学院',
    skills: [
      { label: '前端', value: 'React、Next.js、Vue.js、Nuxt.js、TypeScript、JavaScript' },
      { label: '后端与 API', value: 'Node.js、Python、FastAPI、Hono' },
      { label: '移动端与跨端', value: 'React Native、Expo、uni-app' },
      { label: '桌面端', value: 'Electron' },
      { label: '云与 DevOps', value: 'AWS、Cloudflare、Docker' },
      { label: '数据库与后端服务', value: 'PostgreSQL、Firebase、Supabase' },
    ],
  },
};
