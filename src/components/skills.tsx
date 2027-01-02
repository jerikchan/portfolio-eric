import ScrollAnimation from "./scroll_animation";

import { JSX } from "react";
import { contentByLocale } from "@/resources/content";
import type { Locale } from "@/resources/resume-projects";

export default function SkillsSection({
  skills,
  id,
  locale = "en",
}: {
  skills: {
    category: string;
    icon: JSX.Element;
    items: {
      name: string;
      icon: JSX.Element;
    }[];
  }[];
  id: string;
  locale?: Locale;
}) {
  const copy = contentByLocale[locale].skills;
  return (
    /* White / dark stone-950 — clean contrast after the hero gradient */
    <ScrollAnimation id={id} className="bg-background">
      <div className="py-12">
        <p className="text-sm font-mono text-muted-foreground mb-2 tracking-wide">
          01
        </p>
        <h2 className="blackbox-section-title text-2xl sm:text-3xl font-bold text-foreground mb-3">
          {copy.title}
        </h2>
        <p className="text-muted-foreground mb-12 max-w-xl leading-relaxed">
          {copy.intro}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {skills.map((skill, index) => (
            <div key={index} className="blackbox-card space-y-4 p-5">
              {/* Category Header */}
              <div className="flex items-center gap-3">
                <div className="p-2 bg-surface-raised rounded-none border border-border text-muted-foreground">
                  {skill.icon}
                </div>
                <h3 className="text-sm font-semibold text-foreground uppercase tracking-wider">
                  {skill.category}
                </h3>
              </div>

              {/* Skill Items */}
              <ul className="flex flex-wrap gap-2">
                {skill.items.map((item, i) => (
                  <li
                    key={i}
                    className="inline-flex items-center gap-2 px-3 py-1.5 bg-surface rounded-none text-sm text-muted-foreground border border-border hover:border-border-subtle hover:text-foreground transition-colors cursor-default"
                  >
                    <span className="text-muted">{item.icon}</span>
                    {item.name}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </ScrollAnimation>
  );
}

