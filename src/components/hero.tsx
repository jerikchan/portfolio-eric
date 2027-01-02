import { ArrowDown, ArrowRight } from "@/lib/icons";
import Link from "next/link";
import ScrollAnimation from "./scroll_animation";
import { contentByLocale, person } from "@/resources/content";
import type { Locale } from "@/resources/resume-projects";

function BlackboxSchematic() {
  return (
    <svg viewBox="0 0 560 400" role="presentation" aria-hidden="true" className="blackbox-schematic">
      <defs>
        <pattern id="blackbox-dots" width="16" height="16" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r=".8" fill="currentColor" opacity=".26"/></pattern>
        <linearGradient id="blackbox-metal" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#26343b"/><stop offset="1" stopColor="#10181d"/></linearGradient>
      </defs>
      <rect x="20" y="18" width="520" height="360" fill="url(#blackbox-dots)" className="schematic-grid"/>
      <g fill="none" stroke="var(--muted)" strokeWidth="1"><path d="M20 40V18h22M518 18h22v22M20 356v22h22M518 378h22v-22"/><path strokeDasharray="4 6" d="M121 85v226M368 60v231M247 122v230M426 110v225"/></g>
      <g stroke="var(--foreground)" strokeWidth="1.15" strokeLinejoin="round">
        <path fill="url(#blackbox-metal)" d="M82 293l165 61 202-82v30l-202 84-165-62z"/>
        <path fill="#141e23" d="M82 293l199-79 168 58-202 82z"/>
        <path fill="none" d="M101 292l180-69 145 50-179 72zM101 315l26 10v-13l-26-10zM136 328l25 10v-13l-25-10zM311 337l6 20M327 330l6 20M343 324l6 20M359 317l6 20M375 311l6 20M391 304l6 20"/>
        <g fill="#324047"><path d="M115 252v39l10 4 10-4v-39zM371 237v39l10 4 10-4v-39zM235 302v37l10 4 10-4v-37z"/></g>
        <path fill="#233236" d="M105 244l176-66 142 49-177 70z"/>
        <path fill="none" stroke="var(--cyan)" d="M105 244l141 53 177-70"/>
        <path fill="#132124" d="M158 242l70-25 54 19-70 27zM280 211l40-16 50 18-41 17z"/>
        <path fill="none" d="M175 242l53-18 35 12-52 20zM285 253l45-17 31 11-45 17zM120 248l14 5m7 3 14 5m7 3 14 5"/>
        <path fill="#183034" d="M91 163l190-72 166 58-189 75z"/>
        <path fill="none" stroke="var(--cyan)" strokeWidth="2" d="M91 163l167 61 189-75"/>
        <g fill="none" stroke="var(--cyan)" opacity=".78"><path d="M117 163l43 16 35-14 31 11M153 150l45 16M269 188l52-20 26 9 67-27M279 117l-28 11 26 9M324 132l40 14-31 13M224 189l24 9 46-18M194 138l36-14"/><circle cx="118" cy="163" r="3"/><circle cx="414" cy="150" r="3"/><circle cx="248" cy="198" r="3"/></g>
        <path fill="#25323b" d="M198 159l76-28 64 23-76 29zM198 159v8l64 23 76-28v-8l-76 29z"/>
        <path fill="#0d171c" d="M214 158l60-22 48 17-60 23z"/>
        <g fill="url(#blackbox-metal)"><path d="M88 75l195-73 166 61v16l-195 75-166-62z"/><path d="M88 75L283 2l166 61-195 75z"/></g>
        <g fill="none" stroke="#82969b"><path d="M118 76l165-61 137 49-166 61zM179 79l111-42 12 5-111 42zM193 86l111-42 12 5-111 42zM207 93l111-42 12 5-111 42zM221 100l111-42 12 5-111 42z"/><ellipse cx="120" cy="75" rx="6" ry="2.5"/><ellipse cx="283" cy="15" rx="6" ry="2.5"/><ellipse cx="417" cy="64" rx="6" ry="2.5"/><ellipse cx="254" cy="124" rx="6" ry="2.5"/></g>
      </g>
      <g className="schematic-labels" fill="var(--muted-fg)" stroke="none" fontSize="11" fontFamily="monospace">
        <g fill="none" stroke="var(--muted-fg)" strokeWidth=".9"><path d="M441 70l29-16h61M440 148l30-16h61M419 227l51-16h61M448 280l22-11h61"/></g>
        <text x="473" y="48">01 / COVER</text><text x="473" y="126">02 / BOARD</text><text x="473" y="205">03 / MODULE</text><text x="473" y="263">04 / FRAME</text>
      </g>
    </svg>
  );
}

export default function HeroSection({ id, locale = "en" }: { id: string; locale?: Locale }) {
  const copy = contentByLocale[locale].hero;
  const zh = locale === "zh-CN";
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
        <div className="blackbox-figure"><BlackboxSchematic/><span className="blackbox-caption">{zh ? "示意图 / 分层工程结构" : "FIG. 01 / EXPLODED SYSTEM VIEW"}</span></div>
        <aside className="blackbox-panel">
          <h2>{"// "}{zh ? "工程档案" : "PROFILE"}</h2>
          <dl><div><dt>{zh ? "类型" : "MODE"}</dt><dd>{zh ? "个人作品集" : "PORTFOLIO"}</dd></div><div><dt>{zh ? "方向" : "FOCUS"}</dt><dd>{zh ? "产品工程" : "PRODUCT ENG."}</dd></div></dl>
          <h2>{"// "}{zh ? "技术模块" : "MODULES"}</h2>
          <ul>{(zh ? ["前端", "后端", "桌面端", "移动端"] : ["FRONTEND", "BACKEND", "DESKTOP", "MOBILE"]).map(label => <li key={label}><span aria-hidden="true">[▪]</span> {label}</li>)}</ul>
          <div className="blackbox-hazard" aria-hidden="true"/>
        </aside>
      </div>
      <div className="blackbox-tech-strip"><strong>{zh ? "核心技术" : "CORE STACK"}</strong>{["React", "TypeScript", "Next.js", "Node.js", "Electron"].map(tech => <span key={tech}><i aria-hidden="true"/>{tech}</span>)}</div>
    </ScrollAnimation>
  );
}
