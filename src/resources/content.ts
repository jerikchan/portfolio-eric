import { baseURL } from '@/resources/config';

export const siteName = 'Zhuoli Chen — Frontend & Full-Stack Engineer';

export const person = {
  firstName: 'Zhuoli',
  lastName: 'Chen',
  name: 'Zhuoli Chen',
  role: 'Frontend & Full-Stack Engineer',
  email: 'jerikchan@gmail.com',
  description: 'Frontend and full-stack engineer based in Guangzhou, building thoughtful web, AI, desktop, and mobile products.',
  socials: {
    github: 'https://github.com/jerikchan',
  },
};

export const contentByLocale = {
  en: {
    nav: { home: 'Home', skills: 'Skills', projects: 'Projects', about: 'About', contact: 'Contact', resume: 'Resume' },
    hero: {
      eyebrow: '> Hello — I’m', name: 'Zhuoli Chen.',
      tagline: 'Frontend and full-stack engineer building useful digital products across web, AI, desktop, and mobile.',
      projects: 'Explore projects', contact: 'Contact me',
    },
    skills: { title: 'Technical Toolkit', intro: 'A practical toolkit shaped by years of product development across frontend platforms and full-stack applications.' },
    projects: {
      featuredLabel: 'SELECTED PROJECTS / 01', featuredTitle: 'Selected work.',
      featuredIntro: 'GitHub profile selections that also appear in my resume.',
      indexLabel: 'RESUME PROJECTS', indexTitle: 'Work across my career.',
      indexIntro: 'The project list follows my resume. Repository structure and dependencies add implementation context where available.',
      goal: 'Product outline', architecture: 'Architecture and technical scope', role: 'Role', period: 'Period', company: 'Company',
      all: 'All projects', read: 'View project outline',
    },
    about: {
      title: 'Engineering with a product mindset.',
      paragraphs: [
        'I have worked on visual website builders, frontend infrastructure, AI products, SaaS, desktop applications, and mobile apps.',
        'My experience spans frontend architecture and full-stack delivery, from shared component systems and visual editors to AI-powered web and cross-platform products.',
      ],
      experience: 'Work experience', education: 'Education', resume: 'View full resume',
    },
    contact: { title: 'Let’s build something useful.', intro: 'I’m available for frontend and full-stack engineering opportunities in Guangzhou or remote teams.', button: 'Email me' },
    footer: 'Designed and built with care.',
    resume: {
      title: 'Resume', role: 'Frontend & Full-Stack Engineer · Guangzhou, China', summaryLabel: 'SUMMARY',
      summary: 'Engineer with 9+ years of product development experience across visual website builders, frontend platforms, AI products, SaaS, desktop, and mobile applications.',
      experience: 'EXPERIENCE', projects: 'SELECTED PROJECTS', skills: 'TECHNICAL SKILLS', education: 'EDUCATION',
      degree: 'Bachelor of Engineering, Internet of Things · 2013 — 2017', back: 'Back home', consultant: 'Consultant profile',
    },
    consultant: {
      title: 'Consultant Profile', role: 'Frontend Engineer', location: 'Location: Guangzhou, China',
      status: 'Status: Available for work', availability: 'Availability: Immediate',
      languages: 'Languages: Cantonese (Native) · Mandarin (Fluent) · English (Fluent)',
      summaryLabel: 'CONSULTANT SUMMARY', summary: 'Frontend and full-stack engineer with 9+ years of product development experience across visual website builders, AI products, SaaS, desktop, and mobile applications. Experienced in React, TypeScript, frontend architecture, and cross-functional delivery, with additional backend experience in Python and TypeScript services.',
      referencesLabel: 'RECOMMENDATION LETTER INFORMATION', references: 'References are not listed here. Please confirm with the recruitment consultant whether reference details are required; if needed, provide a former manager or colleague’s details with their permission.',
    },
    signerlabs: { title: 'Signerlabs project portfolio', intro: 'Products I contributed to during my time at Signerlabs. The project outlines and technology stacks are shared with the homepage catalogue.', utilitymax: 'I owned backend development for UtilityMax, building its financial analysis API and integrating its database and AWS services.' },
  },
  'zh-CN': {
    nav: { home: '首页', skills: '技术栈', projects: '项目', about: '关于', contact: '联系', resume: '简历' },
    hero: {
      eyebrow: '> 你好，我是', name: '陈卓力。',
      tagline: '前端及全栈工程师，专注于 Web、AI、桌面端和移动端产品开发。',
      projects: '查看项目', contact: '联系我',
    },
    skills: { title: '技术能力', intro: '多年产品开发实践中形成的技术工具集，涵盖前端平台和全栈应用。' },
    projects: {
      featuredLabel: '精选项目 / 01', featuredTitle: '代表项目。',
      featuredIntro: 'GitHub 个人主页精选且同时列入简历的项目。',
      indexLabel: '简历项目一览', indexTitle: '职业经历中的项目。',
      indexIntro: '项目清单以简历为准；有对应仓库时，结合代码结构和依赖补充实现线索。',
      goal: '项目简介', architecture: '架构与技术范围', role: '参与角色', period: '时间', company: '公司',
      all: '全部项目', read: '查看项目大纲',
    },
    about: {
      title: '以产品思维做好工程实现。',
      paragraphs: [
        '我参与过可视化建站、前端基础设施、AI 产品、SaaS、桌面应用和移动端产品开发。',
        '我的经验涵盖前端架构与全栈交付，从共享组件系统和可视化编辑器，到 AI Web 与跨端产品。',
      ],
      experience: '工作经历', education: '教育经历', resume: '查看完整简历',
    },
    contact: { title: '一起做实用的产品。', intro: '目前可考虑广州或远程团队的前端及全栈开发机会。', button: '发送邮件' },
    footer: '用心设计与开发。',
    resume: {
      title: '简历', role: '前端及全栈工程师 · 中国广州', summaryLabel: '个人简介',
      summary: '拥有 9 年以上产品开发经验，经历涵盖可视化建站、前端平台、AI 产品、SaaS、桌面端和移动应用。',
      experience: '工作经历', projects: '精选项目', skills: '技术能力', education: '教育经历',
      degree: '物联网工程学士 · 2013 — 2017', back: '返回首页', consultant: '顾问资料',
    },
    consultant: {
      title: '顾问资料', role: '前端工程师', location: '所在地：中国广州',
      status: '状态：离职，可立即到岗', availability: '到岗时间：随时',
      languages: '语言：粤语（母语）· 普通话（流利）· 英语（流利）',
      summaryLabel: '个人简介', summary: '拥有 9 年以上产品开发经验的前端及全栈工程师，经历涵盖可视化建站、AI 产品、SaaS、桌面端和移动应用。熟悉 React、TypeScript、前端架构与跨职能协作交付，也有 Python 和 TypeScript 后端服务开发经验。',
      referencesLabel: '推荐人信息', references: '此处暂不列出推荐人信息。请先向招聘顾问确认当前阶段是否需要；如需提供，可征得前主管或同事同意后填写。',
    },
    signerlabs: { title: 'Signerlabs 项目一览', intro: '我在 Signerlabs 期间参与的产品。项目大纲与技术栈复用首页项目清单。', utilitymax: '我负责 UtilityMax 后端开发，构建财务分析 API，并接入数据库和 AWS 服务。' },
  },
} as const;

export const home = {
  fullTitle: 'Zhuoli Chen — Frontend & Full-Stack Engineer',
  description: person.description,
  path: baseURL,
};

export const projects = {
  title: 'Projects',
  fullTitle: 'Projects | Zhuoli Chen',
  description: 'Project outlines from Zhuoli Chen’s professional experience across frontend, full-stack, AI, SaaS, and cross-platform products.',
  path: '/projects',
};
