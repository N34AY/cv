# Dmytro Penziakov — CV

Personal CV / resume site, built with [Astro](https://astro.build) and Tailwind CSS.

**Live site:** https://n34ay.github.io/cv/

## About

The page is made of four sections — header/about, skills, experience, and contacts — each rendered from Markdown/MDX content collections, so updating the CV is just a matter of editing content files, not code.

It also exposes machine-readable versions of the CV for search engines, recruiters' tools, and AI agents:

- [`/llms.txt`](https://n34ay.github.io/cv/llms.txt) — a plain-text summary following the [llms.txt](https://llmstxt.org/) convention
- [`/resume.json`](https://n34ay.github.io/cv/resume.json) — the CV in [JSON Resume](https://jsonresume.org/schema/) format
- `Person`/`ProfilePage` JSON-LD structured data embedded in the page `<head>`

## Editing content

All CV content lives under `src/content/`:

```text
src/content/
├── header/       # name, title, tagline, location, intro (single entry)
├── skills/       # one file per skill category
├── experience/   # one file per job
└── contacts/     # one file per contact method (email, GitHub, LinkedIn, ...)
```

Each collection's schema is defined in `src/content.config.ts`. Add, edit, or remove `.mdx` files in these folders to update the site — no component changes needed.

## Development

```sh
npm install
npm run dev       # starts the dev server at localhost:4321/cv
npm run build     # production build to ./dist/
npm run preview   # preview the production build locally
```

## Deployment

Pushing to `main` automatically builds and deploys to GitHub Pages via [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml).
