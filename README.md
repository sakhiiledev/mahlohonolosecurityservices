# Mahlohonolo Security Services website

Static website: plain HTML, one stylesheet (`style.css`) and one script (`site.js`). There is no build step.

- Pages: `index.html`, `about.html`, `services.html`, one page per service, `careers.html`, `advice.html`, `contact.html`, `privacy.html` and `404.html`.
- The header and footer are repeated in every page, so change them in every file.
- Forms do not store anything. They open WhatsApp with the details filled in.
- Every push to `main` deploys to Vercel.

To view it locally, run `python3 -m http.server` in this folder and open http://localhost:8000.
