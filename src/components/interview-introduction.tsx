import { profileCopy } from '@/resources/profile-copy';
import type { Locale } from '@/resources/resume-projects';

export default function InterviewIntroduction({ locale, summary = false }: { locale: Locale; summary?: boolean }) {
  const paragraphs = summary ? [profileCopy[locale].introductionSummary] : profileCopy[locale].introduction;
  return <>{paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</>;
}
