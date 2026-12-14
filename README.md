# ziyulab.github.io

Minimalist academic homepage built with [Astro](https://astro.build) and deployed to GitHub Pages (`https://ziyulab.github.io`).

## Structure

- `src/data/site.ts` — Personal profile, bio, research interests, social links, news, education, and academic service.
- `src/content/papers/` — Publications and dedicated paper homepages (Markdown / MDX + BibTeX).
- `src/content/projects/` — Open-source codebases and project documentation (Markdown / MDX).
- `src/content/blog/` — Blog posts, notes, and guides (Markdown / MDX).
- `public/avatar.svg` — Placeholder avatar (replace with your own photo and update `SITE.avatar` in `src/data/site.ts`).
- `.github/workflows/deploy.yml` — Automated build & deployment workflow for GitHub Pages.

## Local Development

```bash
npm install
npm run dev
```

Build and preview production output:

```bash
npm run check
npm run build
npm run preview
```

## GitHub Pages Deployment

1. Push changes to `https://github.com/ZiYuLab/ziyulab.github.io` on the `main` branch.
2. GitHub Actions automatically builds `dist/` and publishes it to the `website` branch, which GitHub Pages serves at `https://ziyulab.github.io/`.
