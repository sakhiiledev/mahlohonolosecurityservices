# Mahlohonolo Security Services website

Static HTML in `public/`, served by Vercel without a build step. Every push to `main` goes live.

- Header and footer are repeated in every HTML file, so change them in all of them.
- `public/style.css` and `public/site.js` hold the styles and behaviour.
- Service pages live in `public/services/`. Older addresses such as `/guarding` redirect there (see `vercel.json`).
- `vercel.json` also holds the security headers. New outside scripts, frames or images must be allowed there first.
- Forms have two buttons: one emails the office through Web3Forms, one opens WhatsApp (free plan: 250 a month). `MAILKEY` in `public/site.js` is a public key tied to the office inbox.
- Google Analytics (`G-T2PCXYX7P6`) loads only after a visitor chooses Allow. Keep enhanced measurement off in Analytics: its outbound click tracking would send WhatsApp links, which hold form details, to Google.
- The site address is `https://mahlohonolosecurityservices.co.za` (domain and DNS at Truehost). `www` and the old vercel.app address redirect to it.

The redesigned version from 27 December 2026 is kept on the `overhaul` branch.

This repository is public: keep contract values, client contacts and identity numbers out of it, and keep number plates hidden in vehicle photos.
