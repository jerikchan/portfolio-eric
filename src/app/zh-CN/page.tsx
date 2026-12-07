import { HomeContent, getHomeMetadata } from '@/app/page';
import type { Metadata } from 'next';

export const metadata: Metadata = getHomeMetadata('zh-CN');
export default function Page() { return <HomeContent locale="zh-CN" />; }
