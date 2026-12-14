# Salahudin Nuredin — Portfolio

Minimalist editorial portfolio built with Next.js 15, React 19, TypeScript and
Tailwind CSS 4.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000/Salahudin-Nuredin](http://localhost:3000/Salahudin-Nuredin)
(the dev server uses the same base path as the deployed site).

## Static export

The site is a fully static export, so no Node.js runtime is required to host it.

```bash
npm run build
```

The generated site is written to `out/`.

## Deployment

Pushing to `main` runs `.github/workflows/deploy.yml`, which builds the export and
publishes `out/` to GitHub Pages. The repository must have **Settings → Pages →
Build and deployment → Source** set to **GitHub Actions**.

The expected URL is <https://salahudin-nuredin.github.io/Salahudin-Nuredin/>.

`basePath` in `next.config.ts` must match the repository name. If the repository is
renamed, update that value too.

## Content

- Page content and section copy live in `src/components/portfolio.tsx`.
- Site metadata lives in `src/app/layout.tsx`.
