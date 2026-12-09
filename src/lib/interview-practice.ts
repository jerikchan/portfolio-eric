import type { ComponentType } from 'react';
import type { MDXComponents } from 'mdx/types';
import {
  getDimensionById,
  getTopicMeta,
  interviewTopics,
  type CompetencyDimension,
  type InterviewTopicMeta,
  type InterviewTopicSlug,
} from '@/resources/interview-practice';
import type { Locale } from '@/resources/resume-projects';

export interface InterviewTopicData {
  meta: InterviewTopicMeta;
  dimension: CompetencyDimension;
  Component: ComponentType<{ components?: MDXComponents }>;
}

type TopicImporter = () => Promise<{ default: ComponentType<{ components?: MDXComponents }> }>;

const topicImporters: Record<InterviewTopicSlug, Record<Locale, TopicImporter>> = {
  'react-rendering-state': {
    en: () => import('@/content/interview-practice/react-rendering-state.mdx'),
    'zh-CN': () => import('@/content/interview-practice/react-rendering-state.zh-CN.mdx'),
  },
  'frontend-architecture-typescript': {
    en: () => import('@/content/interview-practice/frontend-architecture-typescript.mdx'),
    'zh-CN': () => import('@/content/interview-practice/frontend-architecture-typescript.zh-CN.mdx'),
  },
  'api-idempotency-payments': {
    en: () => import('@/content/interview-practice/api-idempotency-payments.mdx'),
    'zh-CN': () => import('@/content/interview-practice/api-idempotency-payments.zh-CN.mdx'),
  },
  'database-modeling-transactions': {
    en: () => import('@/content/interview-practice/database-modeling-transactions.mdx'),
    'zh-CN': () => import('@/content/interview-practice/database-modeling-transactions.zh-CN.mdx'),
  },
  'fullstack-system-design': {
    en: () => import('@/content/interview-practice/fullstack-system-design.mdx'),
    'zh-CN': () => import('@/content/interview-practice/fullstack-system-design.zh-CN.mdx'),
  },
  'aws-lambda-serverless': {
    en: () => import('@/content/interview-practice/aws-lambda-serverless.mdx'),
    'zh-CN': () => import('@/content/interview-practice/aws-lambda-serverless.zh-CN.mdx'),
  },
  'cloudflare-edge-networking': {
    en: () => import('@/content/interview-practice/cloudflare-edge-networking.mdx'),
    'zh-CN': () => import('@/content/interview-practice/cloudflare-edge-networking.zh-CN.mdx'),
  },
  'docker-cicd-observability': {
    en: () => import('@/content/interview-practice/docker-cicd-observability.mdx'),
    'zh-CN': () => import('@/content/interview-practice/docker-cicd-observability.zh-CN.mdx'),
  },
  'self-intro-and-positioning': {
    en: () => import('@/content/interview-practice/self-intro-and-positioning.mdx'),
    'zh-CN': () => import('@/content/interview-practice/self-intro-and-positioning.zh-CN.mdx'),
  },
  'behavioral-collaboration': {
    en: () => import('@/content/interview-practice/behavioral-collaboration.mdx'),
    'zh-CN': () => import('@/content/interview-practice/behavioral-collaboration.zh-CN.mdx'),
  },
  'demonstrating-senior-value': {
    en: () => import('@/content/interview-practice/demonstrating-senior-value.mdx'),
    'zh-CN': () => import('@/content/interview-practice/demonstrating-senior-value.zh-CN.mdx'),
  },
  'english-corrections-routine': {
    en: () => import('@/content/interview-practice/english-corrections-routine.mdx'),
    'zh-CN': () => import('@/content/interview-practice/english-corrections-routine.zh-CN.mdx'),
  },
};

export function listInterviewTopics(): InterviewTopicMeta[] {
  return interviewTopics;
}

export async function getInterviewTopic(slug: string, locale: Locale = 'en'): Promise<InterviewTopicData | null> {
  const meta = getTopicMeta(slug);
  if (!meta) {
    return null;
  }
  const mod = await topicImporters[meta.slug][locale]();
  return {
    meta,
    dimension: getDimensionById(meta.dimensionId),
    Component: mod.default,
  };
}
