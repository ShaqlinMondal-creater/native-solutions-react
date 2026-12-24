# Native Solutions

Responsive portfolio and digital engineering studio website built with React,
TypeScript and Vite.

## Development

- `npm run dev` starts the local Vite server.
- `npm run build` type-checks, builds the site and generates route-specific HTML
  metadata for published service and project pages.
- `npm run lint` runs ESLint.
- `npm run preview` serves the production build locally.

## SEO and indexing

Edit the shared titles, descriptions, canonicals and structured data in
`src/data/seo.ts`. Set `VITE_SITE_URL` in the build environment when the
production site URL is confirmed; otherwise metadata uses the current Vercel
deployment URL. All routes currently emit `noindex, follow`, and `robots.txt`
allows crawlers to read that directive.

The regular build does not publish a sitemap. After building, run
`npm run seo:prepare-sitemap` to prepare `dist/sitemap.xml` from published
routes. Do not deploy that sitemap or enable indexing until the domain and SEO
launch are approved.
