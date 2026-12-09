import { ZipArchive } from 'archiver';
import { createWriteStream } from 'node:fs';
import { mkdir, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { profileCopy } from '../src/resources/profile-copy.ts';
import { resumeByLocale } from '../src/resources/resume.ts';
import { resumeProjectsByLocale } from '../src/resources/resume-projects.ts';
import { baseURL } from '../src/resources/config.ts';

const scriptDirectory = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(scriptDirectory, '..');
const skillDirectory = path.join(projectRoot, 'public/skills/eric-portfolio');
const archiveDirectory = path.join(projectRoot, 'public/downloads');
const archivePath = path.join(archiveDirectory, 'eric-portfolio-skill.zip');
const siteURL = baseURL.replace(/\/$/, '');

const locales = ['en', 'zh-CN'];
const localeLabels = {
  en: {
    profile: 'Profile',
    summary: 'Summary',
    introduction: 'Introduction',
    career: 'Career, education, and skills',
    experience: 'Experience',
    education: 'Education',
    skills: 'Technical skills',
    projects: 'Projects',
    company: 'Company',
    period: 'Period',
    role: 'Role',
    category: 'Category',
    stack: 'Technology stack',
    projectSummary: 'Project summary',
    architecture: 'Architecture and technical scope',
    directory: 'Repository directory map',
    website: 'Portfolio page',
    external: 'Project link',
  },
  'zh-CN': {
    profile: '个人资料',
    summary: '个人简介',
    introduction: '自我介绍',
    career: '工作经历、教育与技术能力',
    experience: '工作经历',
    education: '教育经历',
    skills: '技术能力',
    projects: '项目',
    company: '公司',
    period: '时间',
    role: '参与角色',
    category: '类别',
    stack: '技术栈',
    projectSummary: '项目简介',
    architecture: '架构与技术范围',
    directory: '仓库目录概览',
    website: '网站项目页',
    external: '项目链接',
  },
};

const skillInstructions = `---
name: eric-portfolio
description: Use when answering questions about Eric Chan's profile, work history, education, skills, availability, or projects. Use the references as the source of truth.
---

# Eric Chan portfolio assistant

## Choose language
- Reply in the language used by the user.
- Read the matching locale files under \`references/en/\` or \`references/zh-CN/\`.
- Keep company, product, and technology names as written in the references.

## Find information
- Read \`profile.md\` for a short bio, location, languages, or availability.
- Read \`career.md\` for work history, education, or skills.
- Read \`projects-index.md\` for the project list or project comparisons.
- For a question about one project, read its matching file under \`projects/\`.

## Answer accurately
- Use only facts stated in the reference files. Do not invent metrics, team size, dates, business results, or responsibilities.
- Distinguish Eric's individual role from work contributed by the wider product team. Do not imply ownership unless the reference says so.
- If a requested detail is missing, say that it is not specified in the available information.
- Do not disclose private reference-person details. Only use information included in these public reference files.
- When useful, include the portfolio page or project link listed in the reference file. Never invent a URL.

## Interview answers
- When drafting an interview answer, write in first person as Eric and use a natural spoken style.
- Treat examples as practice material, not verified personal events, unless a reference explicitly identifies them as Eric's experience.
- Keep a short spoken introduction to about 60–90 seconds.
`;

function localizedPath(locale, pathname) {
  return locale === 'en' ? pathname : `/zh-CN${pathname}`;
}

function portfolioURL(locale, pathname) {
  return `${siteURL}${localizedPath(locale, pathname)}`;
}

function projectFileName(slug) {
  return `${slug}.md`;
}

function renderProfile(locale) {
  const copy = profileCopy[locale];
  const labels = localeLabels[locale];
  const lines = [
    `# ${labels.profile}: Eric Chan`,
    '',
    `- **${labels.role}:** ${copy.roleTitle}`,
    `- **Location:** ${copy.location}`,
    `- **Status:** ${copy.status}`,
    `- **Availability:** ${copy.availability}`,
    `- **Languages:** ${copy.languages}`,
    '',
    `## ${labels.summary}`,
    '',
    copy.summary,
    '',
    `## ${labels.introduction}`,
    '',
    ...copy.introduction.map((paragraph) => `- ${paragraph}`),
    '',
    `- **Portfolio:** ${portfolioURL(locale, '')}`,
    `- **Resume:** ${portfolioURL(locale, '/resume')}`,
    '',
  ];

  return lines.join('\n');
}

function renderCareer(locale) {
  const resume = resumeByLocale[locale];
  const labels = localeLabels[locale];
  const lines = [
    `# ${labels.career}`,
    '',
    `## ${labels.experience}`,
    '',
    ...resume.roles.flatMap((role) => [
      `### ${role.company} — ${role.title}`,
      `- **${labels.period}:** ${role.dates}`,
      `- **${labels.projects}:** ${role.detail}`,
      '',
    ]),
    `## ${labels.education}`,
    '',
    resume.education,
    '',
    `## ${labels.skills}`,
    '',
    ...resume.skills.map((skill) => `- **${skill.label}:** ${skill.value}`),
    '',
    `- **Resume:** ${portfolioURL(locale, '/resume')}`,
    '',
  ];

  return lines.join('\n');
}

function renderProjectIndex(locale) {
  const labels = localeLabels[locale];
  const projects = resumeProjectsByLocale[locale];
  const lines = [
    `# ${labels.projects}`,
    '',
    `Source: ${portfolioURL(locale, '/projects')}`,
    '',
    ...projects.flatMap((project) => [
      `- [${project.title}](projects/${projectFileName(project.slug)}) — ${project.company}, ${project.period}`,
    ]),
    '',
  ];

  return lines.join('\n');
}

function renderProject(locale, project) {
  const labels = localeLabels[locale];
  const lines = [
    `# ${project.title}`,
    '',
    `- **${labels.company}:** ${project.company}`,
    `- **${labels.category}:** ${project.category}`,
    `- **${labels.period}:** ${project.period}`,
    `- **${labels.role}:** ${project.role ?? 'Product team contributor'}`,
    `- **${labels.stack}:** ${project.stack.join(', ')}`,
    '',
    `## ${labels.projectSummary}`,
    '',
    project.summary,
    '',
    `## ${labels.architecture}`,
    '',
    project.architecture,
    ...(project.architectureDirectory
      ? ['', `## ${labels.directory}`, '', '```text', project.architectureDirectory, '```']
      : []),
    '',
    `- **${labels.website}:** ${portfolioURL(locale, `/projects/${project.slug}`)}`,
    ...(project.url ? [`- **${labels.external}:** ${project.url}`] : []),
    '',
  ];

  return lines.join('\n');
}

async function writeSkillFiles() {
  await rm(skillDirectory, { recursive: true, force: true });

  for (const locale of locales) {
    const localeDirectory = path.join(skillDirectory, 'references', locale);
    const projectsDirectory = path.join(localeDirectory, 'projects');
    await mkdir(projectsDirectory, { recursive: true });

    await Promise.all([
      writeFile(path.join(localeDirectory, 'profile.md'), renderProfile(locale)),
      writeFile(path.join(localeDirectory, 'career.md'), renderCareer(locale)),
      writeFile(path.join(localeDirectory, 'projects-index.md'), renderProjectIndex(locale)),
      ...resumeProjectsByLocale[locale].map((project) =>
        writeFile(
          path.join(projectsDirectory, projectFileName(project.slug)),
          renderProject(locale, project),
        ),
      ),
    ]);
  }

  await writeFile(path.join(skillDirectory, 'SKILL.md'), skillInstructions);
}

async function writeSkillArchive() {
  await mkdir(archiveDirectory, { recursive: true });
  await rm(archivePath, { force: true });

  const output = createWriteStream(archivePath);
  const archive = new ZipArchive({ zlib: { level: 9 } });
  const archiveClosed = new Promise((resolve, reject) => {
    output.once('close', resolve);
    output.once('error', reject);
    archive.once('error', reject);
  });

  archive.pipe(output);
  archive.directory(skillDirectory, false);
  await archive.finalize();
  await archiveClosed;
}

await writeSkillFiles();
await writeSkillArchive();

console.log(`Generated Skill files at ${path.relative(projectRoot, skillDirectory)}`);
console.log(`Generated Skill archive at ${path.relative(projectRoot, archivePath)}`);
