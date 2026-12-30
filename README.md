# Mahlohonolo Security Services website

Static HTML in `public/`, served by Vercel without a build step. Every push to `main` goes live.

- Header and footer are repeated in every HTML file, so change them in all of them.
- `public/style.css` and `public/site.js` hold the styles and behaviour.
- Service pages live in `public/services/`. Older addresses such as `/guarding` redirect there (see `vercel.json`).
- `vercel.json` also holds the security headers. New outside scripts, frames or images must be allowed there first.
- Forms open WhatsApp and also post to `api/quote.mjs`, which emails the office through Resend. It needs `RESEND_API_KEY` in the Vercel project settings; the Resend account must belong to the receiving address.
- A new domain means replacing `mahlohonolosecurityservices.vercel.app` in the HTML files, `robots.txt` and `sitemap.xml`.

The redesigned version from 27 December 2026 is kept on the `overhaul` branch.

This repository is public: keep contract values, client contacts and identity numbers out of it, and keep number plates hidden in vehicle photos.
