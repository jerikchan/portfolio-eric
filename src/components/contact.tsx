import { Github, Mail } from "@/lib/icons";
import { person } from "../resources/content";
import ScrollAnimation from "./scroll_animation";
import { contentByLocale } from "@/resources/content";
import type { Locale } from "@/resources/resume-projects";

export default function ContactSection({ id, locale = "en" }: { id: string; locale?: Locale }) {
  const copy = contentByLocale[locale].contact;
  return (
    <ScrollAnimation id={id} className="bg-surface">
      <div className="py-12 text-center">
        <p className="text-sm font-mono text-muted-foreground mb-2 tracking-wide">
          04
        </p>
        <h2 className="blackbox-section-title text-2xl sm:text-3xl font-bold text-foreground mb-4">
          {copy.title}
        </h2>
        <p className="text-muted-foreground max-w-md mx-auto mb-8 leading-relaxed">
          {copy.intro}
        </p>
        <a
          href={`mailto:${person.email}`}
          className="inline-flex items-center gap-2 px-6 py-2.5 bg-foreground text-background text-sm font-medium rounded-none hover:opacity-90"
        >
          <Mail className="w-4 h-4" />
          {copy.button}
        </a>

        <div className="flex justify-center gap-5 mt-10">
          <a
            href={`${person.socials.github}`}
            className="text-muted hover:text-foreground transition-colors"
            aria-label="GitHub"
          >
            <Github className="w-5 h-5" />
          </a>
        </div>
      </div>
    </ScrollAnimation>
  );
}

