import type { ComponentType } from 'react';
import type { MDXComponents } from 'mdx/types';
import {
  getDimensionById,
  getTopicMeta,
  interviewTopics,
  type CompetencyDimension,
  type InterviewTopicMeta,
} from '@/resources/interview-practice';

export interface InterviewTopicData {
  meta: InterviewTopicMeta;
  dimension: CompetencyDimension;
  Component: ComponentType<{ components?: MDXComponents }>;
}

const topicImporters: Record<string, () => Promise<{ default: ComponentType<{ components?: MDXComponents }> }>> = {
  'react-rendering-state': () => import('@/content/interview-practice/react-rendering-state.mdx'),
  'frontend-architecture-typescript': () => import('@/content/interview-practice/frontend-architecture-typescript.mdx'),
  'api-idempotency-payments': () => import('@/content/interview-practice/api-idempotency-payments.mdx'),
  'database-modeling-transactions': () => import('@/content/interview-practice/database-modeling-transactions.mdx'),
  'fullstack-system-design': () => import('@/content/interview-practice/fullstack-system-design.mdx'),
  'aws-lambda-serverless': () => import('@/content/interview-practice/aws-lambda-serverless.mdx'),
  'cloudflare-edge-networking': () => import('@/content/interview-practice/cloudflare-edge-networking.mdx'),
  'docker-cicd-observability': () => import('@/content/interview-practice/docker-cicd-observability.mdx'),
  'self-intro-and-positioning': () => import('@/content/interview-practice/self-intro-and-positioning.mdx'),
  'behavioral-collaboration': () => import('@/content/interview-practice/behavioral-collaboration.mdx'),
  'demonstrating-senior-value': () => import('@/content/interview-practice/demonstrating-senior-value.mdx'),
  'english-corrections-routine': () => import('@/content/interview-practice/english-corrections-routine.mdx'),
};

export function listInterviewTopics(): InterviewTopicMeta[] {
  return interviewTopics;
}

export async function getInterviewTopic(slug: string): Promise<InterviewTopicData | null> {
  const meta = getTopicMeta(slug);
  const importer = topicImporters[slug];
  if (!meta || !importer) {
    return null;
  }
  const mod = await importer();
  return {
    meta,
    dimension: getDimensionById(meta.dimensionId),
    Component: mod.default,
  };
}
