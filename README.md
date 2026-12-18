# Ajay Mekala | Software, data and AI

[Portfolio](https://mekala27-45.github.io/) · [Resume](https://mekala27-45.github.io/resume) · [Technical notes](https://mekala27-45.github.io/writing)

The site pairs public engineering projects with their test results, demos and source code. Employer experience is separate from project measurements. Four case studies cover experiments, forecasting, a data platform and coding agent evaluation.

## Development

Use Node 22 and the committed lockfile.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). Run `npm run typecheck`, `npm run lint`, `npm run format:check` and `npm run build` before release. Use `npx playwright install chromium` and `npm test` for browser and accessibility checks. GitHub Pages uses `npm run export` to generate the static site.

## Content

- The [project index](src/content/projects.ts) maps demos to public evidence. The [case studies](src/content/case-studies.ts) retain existing URLs so shared links keep working.
- The [profile](src/content/site.ts) includes the open source links. The counts in [metrics](src/content/metrics.ts) are snapshots. Recheck them against the linked GitHub search before updating.
- The [employment history](src/content/experience.ts) supplies the experience section and the [web resume](src/app/resume/page.tsx). The public PDF retains its original URL to preserve existing links. Check its contents and pagination whenever the resume changes.
- The [posts](content/posts) use MDX frontmatter. The homepage, index and article pages use the same titles and summaries.
- The [review exercise](src/content/evaluation.ts) uses original illustrations. The separate model study links directly to its dataset and limitations.

See [deployment notes](DEPLOY.md) for hosting details.
