import type { Locale } from '@/resources/resume-projects';

export const karatCopy = {
  en: {
    title: 'Karat interview questions and answers',
    quick: 'Quick answer (20–40 seconds)',
    full: 'Full answer (60–90 seconds)',
    star: 'STAR breakdown',
    talkingPoints: 'Key talking points',
    followUps: 'Follow-up questions',
    vocabulary: 'Technical vocabulary',
    confirmation: 'Needs Confirmation',
    sources: 'Project sources',
    starSteps: { situation: 'Situation', task: 'Task', action: 'Action', result: 'Result' },
  },
  'zh-CN': {
    title: 'Karat 英文面试问答',
    quick: '快速回答（20–40 秒）',
    full: '完整回答（60–90 秒）',
    star: 'STAR 拆解',
    talkingPoints: '回答要点',
    followUps: '追问题',
    vocabulary: '技术词汇',
    confirmation: '待确认（Needs Confirmation）',
    sources: '项目资料来源',
    starSteps: { situation: '背景', task: '任务', action: '行动', result: '结果' },
  },
} satisfies Record<Locale, object>;
