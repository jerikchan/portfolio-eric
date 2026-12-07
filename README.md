# Zhuoli Chen Portfolio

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

The static export is written to `out/`. The template includes a GitHub Pages Actions workflow. The generated static output can also be deployed to Cloudflare Pages.

## Project data

- `src/resources/resume-projects.ts` is the bilingual source of truth for the 21 resume-listed projects.
- `src/content/projects/` contains small MDX route entries that reuse the shared project data and render the project outline.
- `src/resources/resume.ts` and `src/resources/content.ts` hold the bilingual resume, profile, and page copy.
- Routes include the home page, project catalogue and project outlines, resume, consultant profile, and Signerlabs project portfolio.

The homepage features Klee, Brushmo, and UtilityMax in the order used by the GitHub profile's selected projects that also appear on the resume. Other projects outside the resume are omitted.

## Template attribution

The initial structure and design are based on [tony-97/portfolio](https://github.com/tony-97/portfolio), licensed under the MIT License. See [LICENSE.md](./LICENSE.md).
