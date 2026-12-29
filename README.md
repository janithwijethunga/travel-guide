# Sri Lanka travel guide

Astro, TypeScript and Tailwind CSS. The build is plain static files, served by Cloudflare Workers.

## Run it

Needs Node 22.23.4 or newer.

```sh
npm install
npm run dev      # http://localhost:4321
npm test         # calculator tests
npm run build    # type check, then build into dist/
```

## Before you publish

1. Set your domain, site name, name and email in `src/site.config.ts`.
2. Replace the **made-up prices** in `src/data/rates.ts`, then set `verified` to `true` and fill in `lastChecked`.
3. Finish `src/content/guides/kandy-to-ella.md` with your own times, prices and photos, then set `verified: true`.
4. Rewrite the marked paragraph in `src/pages/about.astro`.

Until steps 2 and 3 are done, those pages show a warning, ask search engines not to list them, and stay out of `sitemap.xml`.

## Add a guide

Copy `src/content/guides/_template.md` to a new name, such as `colombo-to-galle.md`. The file name becomes the address: `/guides/colombo-to-galle/`. The build stops with an error if a required field is missing.

## Deploy

```sh
npx wrangler login
npm run deploy
```

Then add your domain to the Worker in the Cloudflare dashboard. To publish on every push, connect the GitHub repository to the Worker, with build command `npm run build` and deploy command `npx wrangler deploy`.

After launch, add the site to Google Search Console and submit `/sitemap.xml`.

Update `src/pages/privacy.astro` before you add analytics, ads, affiliate links or an email form.
