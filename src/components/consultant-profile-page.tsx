import Link from 'next/link';
import KaratPracticeSection from '@/components/karat-practice-section';
import { contentByLocale, person } from '@/resources/content';
import { profileCopy } from '@/resources/profile-copy';
import { resumeByLocale } from '@/resources/resume';
import { resumeProjectsByLocale, type Locale } from '@/resources/resume-projects';
import { getProjectExperience } from '@/resources/project-experience';

const sectionClassName = 'border-t border-border pt-8';
const blankClassName = 'mt-2 min-h-8 border-b border-dashed border-border-subtle';

function Blank({ label, className = '' }: { label: string; className?: string }) {
  return <div className={className}>
    <p className="text-xs font-medium tracking-wide text-muted-foreground">{label}</p>
    <div aria-hidden="true" className={blankClassName} />
  </div>;
}

function ProfileDetail({ label, value }: { label: string; value: string }) {
  return <div>
    <p className="text-xs font-medium tracking-wide text-muted-foreground">{label}</p>
    <p className="mt-2 min-h-8 border-b border-border-subtle pb-2 text-sm text-foreground">{value}</p>
  </div>;
}

export default function ConsultantProfilePage({ locale }: { locale: Locale }) {
  const prefix = locale === 'en' ? '' : '/zh-CN';
  const resumeTitle = contentByLocale[locale].resume.title;
  const profile = profileCopy[locale];
  const resume = resumeByLocale[locale];
  const labels = locale === 'en' ? {
    candidate: 'Candidate Profile', name: 'Name', roleTitle: 'Position', basics: 'Basic Information',
    location: 'Location', status: 'Employment Status', languages: 'Languages', availability: 'Availability',
    summary: 'Professional Summary', skills: 'Technical Skills', education: 'Education', references: 'Reference',
    company: 'Company', referenceName: 'Name', referenceRole: 'Position', phone: 'Phone', experience: 'Experience',
    description: 'Description',
    responsibilities: 'Responsibilities and achievements',
  } : {
    candidate: '候选人资料', name: '姓名', roleTitle: '职位名称', basics: '基本资料',
    location: '所在地', status: '工作状态', languages: '语言及熟练程度', availability: '可到岗时间',
    summary: '顾问简介', skills: '技术技能', education: '教育经历', references: '推荐人信息',
    company: '公司名称', referenceName: '推荐人姓名', referenceRole: '职位', phone: '联系电话', experience: '工作经历',
    description: '项目描述',
    responsibilities: '主要职责与成果',
  };

  return <main className="mx-auto max-w-3xl px-6 py-16 md:py-24" lang={locale}>
    <Link href={`${prefix}/resume`} className="text-sm text-muted-foreground hover:text-foreground">← {resumeTitle}</Link>

    <header className="mb-10 mt-10 border-b border-border pb-8">
      <p className="mb-3 font-mono text-xs tracking-widest text-muted-foreground">{labels.candidate}</p>
      <div className="grid gap-6 sm:grid-cols-2">
        <ProfileDetail label={labels.name} value={person.name} />
        <ProfileDetail label={labels.roleTitle} value={profile.roleTitle} />
      </div>
    </header>

    <div className="space-y-10">
      <KaratPracticeSection locale={locale} />

      <section>
        <h2 className="mb-4 text-sm font-semibold tracking-widest">{labels.basics}</h2>
        <div className="grid gap-5 sm:grid-cols-2">
          <ProfileDetail label={labels.location} value={profile.location} />
          <ProfileDetail label={labels.status} value={profile.status} />
          <ProfileDetail label={labels.languages} value={profile.languages} />
          <ProfileDetail label={labels.availability} value={profile.availability} />
        </div>
      </section>

      <section className={sectionClassName}>
        <h2 className="mb-4 text-sm font-semibold tracking-widest">{labels.summary}</h2>
        <p className="leading-relaxed text-muted-foreground">{contentByLocale[locale].consultant.summary}</p>
      </section>

      <section className={sectionClassName}>
        <h2 className="mb-4 text-sm font-semibold tracking-widest">{labels.skills}</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {resume.skills.map((skill) => <div key={skill.label} className="rounded-xl border border-border bg-surface p-4">
            <h3 className="text-sm font-semibold">{skill.label}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{skill.value}</p>
          </div>)}
        </div>
      </section>

      <section className={sectionClassName}>
        <h2 className="mb-4 text-sm font-semibold tracking-widest">{labels.education}</h2>
        <div className="space-y-6">
          <article className="border-t border-border pt-5">
            <h3 className="font-semibold">{resume.education}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{contentByLocale[locale].resume.degree}</p>
          </article>
        </div>
      </section>

      <section className={sectionClassName}>
        <h2 className="mb-4 text-sm font-semibold tracking-widest">{labels.references}</h2>
        <div className="grid gap-5 border-t border-border pt-5 sm:grid-cols-2">
          <ProfileDetail label={labels.company} value={profile.reference.company} />
          <ProfileDetail label={labels.referenceName} value={profile.reference.name} />
          <ProfileDetail label={labels.referenceRole} value={profile.reference.role} />
          <Blank label={labels.phone} />
        </div>
      </section>

      <section className={sectionClassName}>
        <h2 className="mb-4 text-sm font-semibold tracking-widest">{labels.experience}</h2>
        <div className="space-y-8">
          {resume.roles.map((role) => {
            const projects = resumeProjectsByLocale[locale].filter((project) => project.company === role.projectCompany);

            return <article key={role.company} className="space-y-5 border-t border-border pt-5">
              <div>
                <h3 className="text-base font-semibold">{role.company}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{role.title} <span aria-hidden="true">·</span> {role.dates}</p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{role.detail}</p>
              </div>
              <div className="space-y-4">
                {projects.map((project) => {
                  const experience = getProjectExperience(locale, project.slug);

                  return <section key={project.slug} className="rounded-xl border border-border p-4 sm:p-5">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                      <h4 className="text-sm font-semibold">{project.title}</h4>
                      <p className="text-xs text-muted-foreground">{project.period}</p>
                    </div>
                    <div className="mt-4 space-y-4">
                      <div>
                        <p className="text-xs font-medium tracking-wide text-muted-foreground">{labels.description}</p>
                        <p className="mt-2 text-sm leading-relaxed text-foreground">{experience.description}</p>
                      </div>
                      <div>
                        <p className="text-xs font-medium tracking-wide text-muted-foreground">{labels.responsibilities}</p>
                        <ul className="mt-2 list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted-foreground">
                          {experience.responsibilities.map((responsibility, index) => <li key={`${project.slug}-${index}`}>{responsibility}</li>)}
                        </ul>
                      </div>
                    </div>
                  </section>;
                })}
              </div>
            </article>;
          })}
        </div>
      </section>
    </div>
  </main>;
}
