# Ajay Mekala | Software, data and AI

[Portfolio](https://mekala27-45.github.io/) · [Merged contributions](https://mekala27-45.github.io/contributions) · [Case studies](https://mekala27-45.github.io/writing)

Review 120 coding agent runs from two angles, explore four featured projects or [try an experiment](https://mekala27-45.github.io/#experiments) in your browser. The interactive run chart groups outcomes by count. It does not imply a chronological sequence.

## Project screenshots

The previews come from the public demo recordings and test captures. The Trajectory still shows a fixture replay. It is separate from the model study in the chart.

- [hardcase](https://github.com/mekala27-45/hardcase/blob/7550122bc062cf080e99339abfca9c61c76a8fe0/evidence/frontend/search-1440-dark.png)
- [frontdesk](https://github.com/mekala27-45/frontdesk/blob/e13e880d19d075f48359574d871411da55502365/docs/evidence-explorer.png)
- [northstar](https://github.com/mekala27-45/northstar/blob/f54c80a79a9d74f023b0a2a7e9b37075f782f53b/web/artifacts/hosted-demo/01-overview.png)
- [trajectory, first populated frame](https://github.com/mekala27-45/trajectory/blob/4fb4ca77844aa62b6121f76631d6fed60b5a2be6/docs/demo.gif)

## Development

Use Node 22 and the committed lockfile.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). Run `npm run typecheck`, `npm run lint`, `npm run format:check` and `npm run build` before release. Use `npx playwright install chromium` and `npm test` for browser and accessibility checks. GitHub Pages uses `npm run export` to generate the static site.

## Content

- The [project index](src/content/projects.ts) maps demos to public evidence. The [case studies](src/content/case-studies.ts) retain existing URLs so shared links keep working.
- The [open source index](src/content/merged.json) records each merged change. The [profile](src/content/site.ts) highlights four of them. The homepage and contributions page count entries and distinct repositories from the same index. Verify each addition against the linked GitHub search.
- The [background summary](src/content/experience.ts) supplies the work and education section.
- The [posts](content/posts) use MDX frontmatter. The homepage, index and article pages use the same titles and summaries.
- The [review exercise](src/content/evaluation.ts) uses original illustrations. The separate model study links directly to its dataset and limitations.

See [deployment notes](DEPLOY.md) for hosting details.
