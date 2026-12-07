export type ProjectMetadata = {
  slug: string;
  title: string;
  category: string;
  company: string;
  period: string;
  role: string;
  description: string;
  goal: string;
  stack: string[];
  challenge: string;
  featuredRank?: number;
  github?: string;
  demo?: string;
  publishedAt: Date;
  lastModified: Date;
  image?: string;
};

export type ProjectData = {
  slug: string;
  metadata: ProjectMetadata;
  component: React.FC;
};

