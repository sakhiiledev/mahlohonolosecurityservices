# Mahlohonolo Security Services website

Static website, built with one Node script and no dependencies. Every push to `main` deploys to Vercel.

```
npm run build      # writes dist/
```

| Where | What |
| --- | --- |
| `src/site.mjs` | Phone numbers, email, registration numbers, branches, clients and the site address |
| `src/services.mjs` | Text of the eight service pages |
| `src/advice.mjs` | Security advice guides |
| `src/pages.mjs` | Page content and order of sections |
| `src/layout.mjs` | Header, footer, forms, images, search data |
| `src/styles.css`, `src/site.js` | Styles and behaviour |
| `photos/` | Source photos. `scripts/images.mjs` turns them into AVIF and WebP |
| `scripts/profile.mjs` | Creates the company profile PDF from the same facts |
| `vercel.json` | Build, redirects from old addresses, security headers |

## Moving to a custom domain

1. Add the domain to the project in Vercel and follow the DNS steps.
2. Change `url` in `src/site.mjs`. Canonical links, the sitemap and sharing images follow it.
3. Run `scripts/profile.mjs` again, because the PDF shows the address.
4. Add the domain to Google Search Console and submit `/sitemap.xml`.

## Rules for content

- Publish only facts the company has confirmed. No invented statistics, reviews or response times.
- Contract values, client contacts and identity numbers stay out of this repository, which is public.
- Vehicle photos keep their number plates and old phone numbers hidden.
- Files named `own-…` are the company's photos. The rest are stock photos from Pexels, used under the Pexels licence.
