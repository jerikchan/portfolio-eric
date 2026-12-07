import type { ComponentType } from 'react';
import type { ProjectMetadata } from '@/interfaces/project';

declare module '*.mdx' {
  const MDXContent: ComponentType;
  export default MDXContent;
  export const metadata: ProjectMetadata;
}
