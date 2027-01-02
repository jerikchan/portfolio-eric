import ScrollAnimation from "./scroll_animation";
import Link from "next/link";
import { contentByLocale } from "@/resources/content";
import { resumeByLocale } from "@/resources/resume";
import type { Locale } from "@/resources/resume-projects";

export default function AboutSection({ id, locale = "en" }: { id: string; locale?: Locale }) {
  const copy = contentByLocale[locale].about;
  const resume = resumeByLocale[locale];
  return (
    <ScrollAnimation id={id} className="bg-background">
      <div className="py-12">
        <p className="text-sm font-mono text-muted-foreground mb-2 tracking-wide">
          03
        </p>
        <h2 className="blackbox-section-title text-2xl sm:text-3xl font-bold text-foreground mb-8">
          {copy.title}
        </h2>
        <div className="max-w-xl space-y-5 text-muted-foreground leading-relaxed">
          {copy.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          <div className="mt-8 border-t border-border pt-6">
            <h3 className="font-semibold text-foreground mb-4">{copy.experience}</h3>
            <div className="space-y-4">
              {resume.roles.map((role) => <article key={role.company} className="border-l-2 border-border pl-4">
                <div className="flex flex-wrap justify-between gap-2"><strong className="text-foreground">{role.company}</strong><span className="text-xs font-mono">{role.dates}</span></div>
                <p className="text-sm mt-1">{role.title}</p>
              </article>)}
            </div>
            <p className="mt-6"><strong className="text-foreground">{copy.education}: </strong>{resume.education}</p>
            <Link className="inline-flex mt-5 text-sm font-medium underline underline-offset-4" href={locale === 'en' ? '/resume' : '/zh-CN/resume'}>{copy.resume}</Link>
          </div>
        </div>
      </div>
    </ScrollAnimation>
  );
}

