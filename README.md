# Ghazali Public School — Mona Syedan

A small informational website for Ghazali Public School in Mona Syedan, with school information, photographs, local events, location, and contact options.

## Run locally

```bash
npm ci
npm run dev
```

Vite prints the local address, usually `http://localhost:5173/`.

## Build

```bash
npm run build
npm run preview
```

The production build is written to `dist/`.

## GitHub Pages

The `Deploy to GitHub Pages` workflow builds and publishes the site when changes are pushed to `main`. It expects this project repository to be named `GPS` and publishes at `https://syed-jawad-haider-naqvi.github.io/GPS/`.

In the repository settings, open **Pages** and set the publishing source to **GitHub Actions**. GitHub Pages for a private repository requires a plan that supports private-repository Pages. The published website is public even if its source repository remains private.

Vercel can deploy the same repository from its root using the Vite preset, `npm run build`, and `dist` as output. It requires no environment variables.

## School photos

School photographs and logos are stored under `public/`. Gallery entries and school information are maintained in `src/data/schoolData.js`.
