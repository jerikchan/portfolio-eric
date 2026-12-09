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

The static export is written to `out/`. To deploy from GitHub Actions, add repository secrets `CLOUDFLARE_API_TOKEN` (with Cloudflare Pages edit permission) and `CLOUDFLARE_ACCOUNT_ID`. The workflow deploys the `main` branch to the Cloudflare Pages project named `portfolio-eric`; create that project in Cloudflare first, or change the project name in `.github/workflows/deploy.yml` to match an existing Pages project. Set the repository variable `NEXT_PUBLIC_SITE_URL` to the canonical site URL when using a custom domain; it defaults to `https://portfolio-eric.pages.dev`.

## Project data

- `src/resources/resume-projects.ts` is the bilingual source of truth for the 22 resume-listed projects.
- `src/content/projects/` contains small MDX route entries that reuse the shared project data and render the project outline.
- `src/resources/resume.ts` and `src/resources/content.ts` hold the bilingual resume, profile, and page copy.
- Routes include the home page, project catalogue and project outlines, resume, and consultant profile.

The homepage features Klee, Brushmo, and UtilityMax in the order used by the GitHub profile's selected projects that also appear on the resume. Other projects outside the resume are omitted.

## AI Skill

The `eric-portfolio` Skill is generated from the same profile, resume, and project sources used by the website. Run `pnpm generate:skill` to regenerate it locally. `pnpm dev` and `pnpm build` run this step automatically.

The generated Skill is published at `/downloads/eric-portfolio-skill.zip`; its files are also available under `/skills/eric-portfolio/`. The generator only exports explicitly selected public fields and omits reference-person details.

## Template attribution

The initial structure and design are based on [tony-97/portfolio](https://github.com/tony-97/portfolio), licensed under the MIT License. See [LICENSE.md](./LICENSE.md).
