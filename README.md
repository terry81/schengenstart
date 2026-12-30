# SchengenStart — schengenstart.com

Static, multilingual (RU primary, EN) SEO site built with Astro and deployed to GitHub Pages.

## Run locally

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # output in dist/
npm run check    # type check
npm run og       # regenerate og.png, logo and favicons
```

Requires Node 22.23+ (CI uses the version in `.nvmrc`).

## Before launch — fill in `src/config/site.ts`

| Field | Example | Effect |
|---|---|---|
| `telegram` | `schengenstart` (username, no @) | Telegram buttons everywhere |
| `whatsapp` | `+359888123456` | WhatsApp buttons with pre-filled messages (quiz result) |
| `viber`, `phone`, `email` | | Contact buttons, footer, structured data |
| `bookingUrl` | Cal.com link | "Pick a consultation time" button |
| `address.street`, `postalCode` | | Office address, map link, LocalBusiness schema |
| `geo` | coordinates of the office | LocalBusiness schema |
| `lawyer.name`, `barNumber`, `photo` | | "Reviewed by attorney …" on every page (E-E-A-T) |
| `lawEntity`, `serviceEntity` | company names | Footer and privacy policy |
| `telegramChannel`, `sameAs` | channel username, Google Business Profile URL | `sameAs` in schema |
| `prices` | `{ 'blue-card': 900 }` | Shows "from €900"; `null` shows "on request" |

Empty values are simply hidden — nothing breaks.

## Content

- UI and static page copy: `src/i18n/ru.ts`, `src/i18n/en.ts`
- Service pages: `src/content/services/{ru,en}/*.md`
- Guides: `src/content/guides/{ru,en}/*.md` (`standalone: true` puts a guide at the top level, e.g. `/ru/vnzh-v-es/`)
- Pages with the same `key` in different languages are linked with hreflang automatically.
- To add a service or guide: copy an existing file, change `key`, `url`, texts and `updated`.
- To add a language (uk, bg): add it to `locales` and `localeMeta` in `src/i18n/locales.ts`, add slugs to `staticSlugs`, create `src/i18n/<lang>.ts` and the content folders, and add the dictionary in `src/i18n/index.ts`.

## Deploy to GitHub Pages

1. Create a GitHub repository and push this folder to the `main` branch.
2. Repository → Settings → Pages → Source: **GitHub Actions**.
3. The workflow `.github/workflows/deploy.yml` builds and deploys on every push to `main`.
4. Settings → Pages → Custom domain: `schengenstart.com` (`public/CNAME` is already included), then enable **Enforce HTTPS** once the certificate is issued.
5. DNS at your domain registrar:
   - `A` records for `schengenstart.com` → `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - `AAAA` records → `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153`
   - `CNAME` for `www` → `<your-github-username>.github.io`
6. Recommended: verify the domain in GitHub (Settings → Pages → verified domains) to prevent takeover.

## Deploy to Cloudflare Pages

The same build runs on Cloudflare Pages with no code changes. `public/_headers` adds security headers, long-term caching for hashed assets, and `noindex` on the `*.pages.dev` addresses so only schengenstart.com gets indexed.

1. Cloudflare dashboard → Workers & Pages → Create → Pages → Connect to Git → pick the repository (private is fine).
2. Framework preset: **Astro**. Build command: `npm run build`. Output directory: `dist`.
3. If the build complains about the Node version, add the environment variable `NODE_VERSION` = `24`.
4. Every push to `main` deploys to production; other branches get their own preview link.
5. Custom domain (after choosing Cloudflare): Pages project → Custom domains → add `schengenstart.com` and `www.schengenstart.com`. The bare domain requires the domain's DNS to be on Cloudflare (free; change the nameservers at the registrar).
6. Redirect `www` to the bare domain: Rules → Redirect Rules → template "Redirect from WWW to root".
7. Optional: Pages project → Metrics → enable Web Analytics (cookie-free; the CSP already allows it).

### Cloudflare Workers (if the project was created as a Worker)

If Cloudflare created a Worker instead of a Pages project, it deploys with `npx wrangler deploy`, which reads `wrangler.jsonc` and uploads `dist` as static assets.

- Settings → Build → Build command: `npm run build`; Deploy command: `npx wrangler deploy`.
- The Worker name in the dashboard must match `"name"` in `wrangler.jsonc` (`schengenstart`).
- The site appears at `schengenstart.<your-subdomain>.workers.dev`; `public/_headers` applies there too.

## Choosing between GitHub Pages and Cloudflare

Deploy to both first, before pointing the real domain anywhere:

- Cloudflare: the default address `schengenstart.pages.dev` works immediately.
- GitHub Pages: the site expects to live at the root of a domain, so a project address like `<user>.github.io/<repo>/` breaks its links. Either name the repository `<user>.github.io`, or set a temporary custom domain such as `gh.schengenstart.com` in Settings → Pages (DNS: `CNAME gh` → `<user>.github.io`).

Test from the target countries with https://check-host.net (HTTP check from Russia, Kazakhstan, Ukraine and others) and ask people in those countries to open both on their phones. Point schengenstart.com at the winner and disable the other deployment.

The canonical URLs always point to https://schengenstart.com, so the test deployments do not compete with the real domain in search.

## Security headers

- Content Security Policy is generated by Astro (`security.csp` in `astro.config.mjs`) as a `<meta>` tag with hashes of every inline script and style, so it works on both hosts.
- Do not add inline `style="..."` attributes or `<script is:inline>` blocks — they would be blocked by the CSP. Use classes and regular `<script>` tags.
- `frame-ancestors`, HSTS and the other headers in `public/_headers` only apply on Cloudflare; GitHub Pages ignores that file.

## After launch

- Google Search Console and Yandex Webmaster: add the domain, submit `https://schengenstart.com/sitemap-index.xml`.
- Google Business Profile for the Sofia office; add its URL to `sameAs`.
- Validate structured data with Google's Rich Results Test.
