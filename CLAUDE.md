@AGENTS.md

## Deploy

- **Hosting: GitHub Pages** (`.github/workflows/pages.yml`, on push to `main`). The workflow builds with
  `STATIC_EXPORT=1`, which switches `next.config.ts` to `output: "export"` + `trailingSlash` + unoptimized images.
  Local check: `STATIC_EXPORT=1 npx next build` → `out/`.
- Without `STATIC_EXPORT` the app still builds for `next start` (`npm run dev` / `npm start` locally).
- Railway's builder (Railpack) spots `output: "export"` in `next.config.ts` as text and expects `out/`: the
  Railway service, while it exists, needs `STATIC_EXPORT=1` or its build fails with `"/app/out": not found`.
- **Contact form** posts to the Railway Function `contacto` (project "BlueDebug Web"), URL in
  `site.contactEndpoint`. It holds `RESEND_API_KEY` / `CONTACT_TO` / `CONTACT_FROM` and allows only the
  bluedebug.com origins (CORS). Pages can't hold secrets: never call Resend from the client.

## Traps already paid

- No Route Handlers that read the request, no server actions, no `next/headers`: the export fails.
- Metadata routes (`robots.ts`, `sitemap.ts`, `og.png/route.tsx`) need `export const dynamic = "force-static"`.
- The social image is `app/og.png/route.tsx`, not `opengraph-image.tsx`: Pages types files by extension and the
  convention file is emitted without one (served as octet-stream).
- Dynamic routes need `generateStaticParams` + `dynamicParams = false`.
- Prefetch requests for `/portfolio/*` segment files 404 in the console (Next 16 export naming); navigation is fine.
