# Eric Chan Portfolio

A bilingual software developer portfolio built with Next.js 16, TypeScript, Tailwind CSS 4, and MDX. The site is statically exported and supports English and Simplified Chinese.

## Start locally

```bash
pnpm install
pnpm dev
```

Open `http://localhost:3000` for English or `http://localhost:3000/zh-CN` for Chinese.

## Build

```bash
pnpm build
```

The static export is written to `out/`. Cloudflare Pages Git integration builds and deploys `main` (and preview branches) directly from `out/`. Set `NEXT_PUBLIC_SITE_URL` in Cloudflare Pages environment variables when using a custom domain; it defaults to `https://portfolio-eric.pages.dev` on `main` production builds.

## Project data

- `src/resources/resume-projects.ts` is the bilingual source of truth for the 22 resume-listed projects.
- `src/content/projects/` contains small MDX route entries that reuse the shared project data and render the project outline.
- `src/resources/resume.ts` and `src/resources/content.ts` hold the bilingual resume, profile, and page copy.
- Routes include the home page, project catalogue and project outlines, resume, and consultant profile.

The homepage features Klee, Brushmo, and UtilityMax in the order used by the GitHub profile's selected projects that also appear on the resume. Other projects outside the resume are omitted.

## Karat interview practice

Read the questions and answers below the case study on each project detail page. For example, open `/projects/faisco-visual-editor-engine#karat-practice`. Use the `/zh-CN` prefix to read the Chinese translations alongside the original English questions and answers.

The answers are paced for rehearsal at approximately 95 words per minute. Edit the typed bank in `src/content/karat-practice/`. Use the listed sources to check personal contributions and outcomes. Keep unresolved details in **Needs Confirmation**. The production export includes the question bank.

## AI Skill

The `eric-portfolio` Skill is generated from the same profile, resume, and project sources used by the website. Run `pnpm generate:skill` to regenerate it locally. `pnpm dev` and `pnpm build` run this step automatically.

The generated Skill is published at `/downloads/eric-portfolio-skill.zip`; its files are also available under `/skills/eric-portfolio/`. The generator only exports explicitly selected public fields and omits reference-person details.

## Template attribution

The initial structure and design are based on [tony-97/portfolio](https://github.com/tony-97/portfolio), licensed under the MIT License. See [LICENSE.md](./LICENSE.md).
