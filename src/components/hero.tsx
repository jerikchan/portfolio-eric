import { ArrowDown, ArrowRight } from "@/lib/icons";
import Link from "next/link";
import ScrollAnimation from "./scroll_animation";
import { contentByLocale, person } from "@/resources/content";
import type { Locale } from "@/resources/resume-projects";

export default function HeroSection({ id, locale = "en" }: { id: string; locale?: Locale }) {
  const copy = contentByLocale[locale].hero;
  const zh = locale === "zh-CN";
  const prefix = zh ? "/zh-CN" : "";
  const directory = [
    { number: "01", label: zh ? "项目档案" : "Project archive", description: zh ? "项目案例与技术实现" : "Case studies & technical scope", href: `${prefix}/projects` },
    { number: "02", label: zh ? "个人简历" : "Resume", description: zh ? "职业经历与技术能力" : "Experience & technical skills", href: `${prefix}/resume` },
    { number: "03", label: "GitHub", description: zh ? "开源项目与代码" : "Code & open-source work", href: person.socials.github },
  ];
  return (
    <ScrollAnimation id={id} className="blackbox-hero" innerClassName="blackbox-hero-inner">
      <div className="blackbox-hero-grid">
        <div className="blackbox-intro">
          <p className="blackbox-kicker"><span className="blackbox-indicator"/> {zh ? "个人作品集 / 工程档案" : "PORTFOLIO / ENGINEERING RECORD"}</p>
          <h1>{person.name}</h1>
          <h2 className="blackbox-role">{zh ? "前端及全栈工程师" : person.role}</h2>
          <p className="blackbox-description">{copy.tagline}</p>
          <div className="flex flex-wrap items-center gap-3">
            <Link href="#projects" className="blackbox-button blackbox-primary">{copy.projects}<ArrowDown className="w-4 h-4"/></Link>
            <Link href="#contact" className="blackbox-button blackbox-secondary">{copy.contact}<ArrowRight className="w-4 h-4"/></Link>
          </div>
        </div>
        <nav aria-label={zh ? "作品集快速导航" : "Portfolio quick navigation"} className="blackbox-directory">
          <div className="blackbox-directory-header"><span>{"// "}{zh ? "工程档案索引" : "ENGINEERING INDEX"}</span><span className="blackbox-directory-id" aria-hidden="true">EC / 01</span></div>
          <ul>
            {directory.map(({number,label,description,href}) => (
              <li key={number}>
                <Link href={href} className="blackbox-directory-row">
                  <span className="blackbox-directory-number" aria-hidden="true">{number}</span>
                  <span className="blackbox-directory-copy"><strong>{label}</strong><small>{description}</small></span>
                  <ArrowRight className="blackbox-directory-arrow w-4 h-4" aria-hidden="true"/>
                </Link>
              </li>
            ))}
          </ul>
          <div className="blackbox-directory-footer"><span>{zh ? "开发 · 构建 · 交付" : "DEVELOP / BUILD / SHIP"}</span><span className="blackbox-hazard" aria-hidden="true"/></div>
        </nav>
      </div>
      <div className="blackbox-tech-strip"><strong>{zh ? "核心技术" : "CORE STACK"}</strong>{["React", "TypeScript", "Next.js", "Node.js", "Electron"].map(tech => <span key={tech}><i aria-hidden="true"/>{tech}</span>)}</div>
    </ScrollAnimation>
  );
}
