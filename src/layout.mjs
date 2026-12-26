import fs from 'node:fs';
import { site, branches } from './site.mjs';
import { services } from './services.mjs';

const images = JSON.parse(fs.readFileSync(new URL('./images.json', import.meta.url)));

export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export const mapUrl = (b) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(b.map)}`;
export const waUrl = (text) => `https://wa.me/${site.whatsapp.id}?text=${encodeURIComponent(text)}`;
const [phone] = site.phones;

const iconCache = {};
export function icon(name) {
  iconCache[name] ??= fs
    .readFileSync(new URL(`./icons/${name}.svg`, import.meta.url), 'utf8')
    .replace('<svg ', '<svg class="icon" aria-hidden="true" ');
  return iconCache[name];
}

/** Responsive picture. `sizes` is required so that phones never download desktop files. */
export function pic(name, alt, sizes, { eager = false, cls = '' } = {}) {
  const img = images[name];
  if (!img) throw new Error(`Unknown image: ${name}`);
  const set = (ext) => img.widths.map((w) => `/images/${name}-${w}.${ext} ${w}w`).join(', ');
  const fallback = img.widths.find((w) => w >= 800) ?? img.widths.at(-1);
  const load = eager ? 'fetchpriority="high"' : 'loading="lazy" decoding="async"';
  return `<picture${cls ? ` class="${cls}"` : ''}><source type="image/avif" srcset="${set('avif')}" sizes="${sizes}"><img src="/images/${name}-${fallback}.webp" srcset="${set('webp')}" sizes="${sizes}" width="${img.width}" height="${img.height}" alt="${esc(alt)}" ${load}></picture>`;
}

export function preload(name, sizes) {
  const set = images[name].widths.map((w) => `/images/${name}-${w}.avif ${w}w`).join(', ');
  return `<link rel="preload" as="image" type="image/avif" imagesrcset="${set}" imagesizes="${sizes}" fetchpriority="high">`;
}

export const button = (href, label, cls = 'btn-main', attrs = '') => `<a class="btn ${cls}" href="${href}"${attrs}>${label}</a>`;
export const callButton = (cls = 'btn-line') => button(`tel:${phone.tel}`, `${icon('phone')}Call ${phone.label}`, cls);
export const arrowLink = (href, label) => `<a class="more" href="${href}">${label}${icon('arrow-right')}</a>`;

export const faqList = (items) =>
  `<div class="faq">${items.map(([q, a]) => `<details><summary><h3>${esc(q)}</h3>${icon('caret-down')}</summary><p>${a}</p></details>`).join('')}</div>`;

export const branchList = (level = 'h3') =>
  `<ul class="branches">${branches
    .map(
      (b) => `<li id="${b.id}"><div class="map" data-map="https://www.google.com/maps?q=${encodeURIComponent(b.map)}&amp;z=16&amp;output=embed" data-title="Map of the ${b.city} branch">${icon('map-pin')}</div><${level}>${b.city}<span>${b.province}</span></${level}><address>${b.lines.join('<br>')}</address><a class="more" href="${mapUrl(b)}" target="_blank" rel="noopener" data-track="directions" aria-label="Get directions to the ${b.city} branch, opens Google Maps">Get directions${icon('arrow-up-right')}</a></li>`,
    )
    .join('')}</ul>`;

const field = (id, label, control, { optional = false, error = false, wide = false } = {}) =>
  `<div class="field${wide ? ' wide' : ''}"><label for="${id}">${label}${optional ? ' <span>(optional)</span>' : ''}</label>${control}${error ? `<p class="error" id="${id}-error" aria-live="polite"></p>` : ''}</div>`;
const input = (id, name, attrs, error = false) => `<input id="${id}" name="${name}" ${attrs}${error ? ` aria-describedby="${id}-error"` : ''}>`;
const options = (list, chosen) => list.map((o) => `<option${o === chosen ? ' selected' : ''}>${esc(o)}</option>`).join('');

const formFoot = (note) => `<div class="form-send"><button class="btn btn-main" type="submit" value="whatsapp">${icon('whatsapp-logo')}Send on WhatsApp</button><button class="btn btn-quiet" type="submit" value="email">${icon('envelope-simple')}Send by email</button></div><p class="form-status" role="status"></p><p class="form-note">${note} See our <a href="/privacy">privacy policy</a>.</p>`;

/**
 * Forms have no server behind them: site.js turns the fields into a WhatsApp or email message
 * that the visitor sends. Without JavaScript the message box still opens WhatsApp.
 */
export function quoteForm(id, chosen = '') {
  const list = ['Not sure yet', ...services.map((s) => s.name), 'Private investigation', 'Several services', 'Something else'];
  return `<form class="form" data-form="quote" data-subject="Quote request" data-intro="Hello Mahlohonolo Security Services, I would like a quote." action="https://wa.me/${site.whatsapp.id}" method="get" novalidate>
${field(`${id}-name`, 'Your name', input(`${id}-name`, 'Name', 'type="text" autocomplete="name" required maxlength="80"', true), { error: true })}
${field(`${id}-company`, 'Company', input(`${id}-company`, 'Company', 'type="text" autocomplete="organization" maxlength="100"'), { optional: true })}
${field(`${id}-phone`, 'Phone number', input(`${id}-phone`, 'Phone', 'type="tel" autocomplete="tel" inputmode="tel" required maxlength="20"', true), { error: true })}
${field(`${id}-area`, 'Town or suburb', input(`${id}-area`, 'Area', 'type="text" autocomplete="address-level2" maxlength="80"'), { optional: true })}
${field(`${id}-service`, 'Service', `<div class="select"><select id="${id}-service" name="Service">${options(list, chosen)}</select>${icon('caret-down')}</div>`, { wide: true })}
${field(`${id}-text`, 'What do you need protected?', `<textarea id="${id}-text" name="text" rows="4" maxlength="1000"></textarea>`, { optional: true, wide: true })}
${formFoot('This opens your own WhatsApp or email with the details filled in. Nothing reaches us until you press send there.')}</form>`;
}

export function jobForm(id) {
  return `<form class="form" data-form="job" data-subject="Job application" data-intro="Hello Mahlohonolo Security Services, I would like to apply for work." action="https://wa.me/${site.whatsapp.id}" method="get" novalidate>
${field(`${id}-name`, 'Your name', input(`${id}-name`, 'Name', 'type="text" autocomplete="name" required maxlength="80"', true), { error: true })}
${field(`${id}-phone`, 'Phone number', input(`${id}-phone`, 'Phone', 'type="tel" autocomplete="tel" inputmode="tel" required maxlength="20"', true), { error: true })}
${field(`${id}-role`, 'Role', `<div class="select"><select id="${id}-role" name="Role">${options(['Security officer', 'Armed response officer', 'Dog handler', 'Control room operator', 'Supervisor', 'Other'])}</select>${icon('caret-down')}</div>`)}
${field(`${id}-branch`, 'Nearest branch', `<div class="select"><select id="${id}-branch" name="Branch">${options(branches.map((b) => b.city))}</select>${icon('caret-down')}</div>`)}
${field(`${id}-text`, 'Your experience and PSiRA grade', `<textarea id="${id}-text" name="text" rows="4" maxlength="1000"></textarea>`, { optional: true, wide: true })}
${formFoot('This opens your own WhatsApp or email with the details filled in. Do not send identity documents until we ask for them.')}</form>`;
}

/** Navy page heading used by every inner page. */
export function pageHead({ h1, lead, photo, crumbs = [], actions, note }) {
  const trail = [['Home', '/'], ...crumbs];
  return `<section class="head${photo ? ' has-photo' : ''}"><div class="wrap">
<div class="head-text"><nav class="crumbs" aria-label="Breadcrumb"><ol>${trail.map(([n, u]) => `<li><a href="${u}">${esc(n)}</a></li>`).join('')}<li aria-current="page">${esc(note ?? h1)}</li></ol></nav>
<h1>${h1}</h1><p class="lead">${lead}</p>${actions ? `<div class="actions">${actions}</div>` : ''}</div>
${photo ? pic(photo[0], photo[1], '(min-width: 960px) 50vw, 100vw', { eager: true, cls: 'head-photo' }) : ''}</div></section>`;
}

export const closing = (h2, text, second = callButton()) =>
  `<section class="closing"><div class="wrap"><div><h2>${h2}</h2><p>${text}</p></div><div class="actions">${button('/contact#quote', 'Request a quote')}${second}</div></div></section>`;

const navLinks = [
  ['/about', 'Company'],
  ['/services', 'Services'],
  ['/careers', 'Careers'],
  ['/advice', 'Advice'],
  ['/contact', 'Contact'],
];

function header(path) {
  const current = (url) => (path === url ? ' aria-current="page"' : path.startsWith(url + '/') ? ' aria-current="true"' : '');
  const serviceLinks = services.map((s) => `<li><a href="/services/${s.slug}"${current(`/services/${s.slug}`)}>${s.name}</a></li>`).join('');
  return `<header class="top" id="top"><div class="wrap">
<a class="brand" href="/" aria-label="${site.name}, home">${pic('logo', '', '40px', { eager: true })}<span>Mahlohonolo <small>Security Services</small></span></a>
<nav class="nav" aria-label="Main"><ul>${navLinks
    .map(([u, n]) =>
      u === '/services'
        ? `<li class="has-sub"><a href="${u}"${current(u)}>${n}</a><button type="button" aria-expanded="false" aria-controls="sub-services" aria-label="Show all services">${icon('caret-down')}</button><ul id="sub-services">${serviceLinks}</ul></li>`
        : `<li><a href="${u}"${current(u)}>${n}</a></li>`,
    )
    .join('')}</ul></nav>
<a class="top-call" href="tel:${phone.tel}">${icon('phone')}${phone.label}</a>${button('/contact#quote', 'Request a quote', 'btn-main top-quote')}
<button class="burger" type="button" aria-expanded="false" aria-controls="menu" aria-label="Open menu"><i></i><i></i></button></div></header>
<div class="menu" id="menu" hidden><nav aria-label="Mobile"><ul><li><a href="/"${current('/')}>Home</a></li>${navLinks
    .map(([u, n]) => `<li><a href="${u}"${current(u)}>${n}</a>${u === '/services' ? `<ul>${serviceLinks}</ul>` : ''}</li>`)
    .join('')}</ul></nav></div>`;
}

function footer() {
  return `<footer class="foot"><div class="wrap">
<div class="foot-brand"><a class="brand" href="/" aria-label="${site.name}, home">${pic('logo', '', '40px')}<span>Mahlohonolo <small>Security Services</small></span></a><p>Guarding, response and monitoring for businesses, estates, events and public institutions in Gauteng and Limpopo.</p><a class="more" href="${site.profile}" download data-track="profile">${icon('download-simple')}Company profile (PDF)</a></div>
<nav aria-labelledby="foot-services"><h2 id="foot-services">Services</h2><ul>${services.map((s) => `<li><a href="/services/${s.slug}">${s.name}</a></li>`).join('')}</ul></nav>
<nav aria-labelledby="foot-company"><h2 id="foot-company">Company</h2><ul><li><a href="/about">About us</a></li><li><a href="/services">All services</a></li><li><a href="/careers">Careers</a></li><li><a href="/advice">Security advice</a></li><li><a href="/contact">Contact</a></li><li><a href="/privacy">Privacy policy</a></li></ul></nav>
<div class="foot-branches"><h2>Branches</h2><ul>${branches.map((b) => `<li><a href="${mapUrl(b)}" target="_blank" rel="noopener" data-track="directions"><b>${b.city}, ${b.province}</b>${b.lines.join(', ')}</a></li>`).join('')}</ul></div>
<div class="foot-contact"><h2>Contact</h2><ul>${site.phones.map((p) => `<li><a href="tel:${p.tel}">${icon('phone')}${p.label}</a></li>`).join('')}<li><a href="${waUrl('Hello Mahlohonolo Security Services, ')}" target="_blank" rel="noopener">${icon('whatsapp-logo')}${site.whatsapp.label}</a></li><li><a class="mail" href="mailto:${site.email}">${icon('envelope-simple')}${site.email}</a></li></ul></div>
<div class="legal"><p>© ${new Date().getFullYear()} ${site.legalName}. Company registration ${site.companyReg}. PSiRA registration ${site.psira}.</p><p>Some photographs are illustrative and show models or other security personnel.</p></div>
</div></footer>
<nav class="quick" aria-label="Quick contact"><a href="tel:${phone.tel}">${icon('phone')}Call</a><a href="${waUrl('Hello Mahlohonolo Security Services, ')}" target="_blank" rel="noopener">${icon('whatsapp-logo')}WhatsApp</a><a href="/contact#quote">${icon('envelope-simple')}Quote</a></nav>`;
}

const orgId = `${site.url}/#company`;
export const organisation = {
  '@type': 'Organization',
  '@id': orgId,
  name: site.name,
  legalName: site.legalName,
  slogan: site.slogan,
  url: `${site.url}/`,
  logo: `${site.url}/icon-512.png`,
  image: `${site.url}/share.jpg`,
  email: site.email,
  telephone: phone.tel,
  identifier: [
    { '@type': 'PropertyValue', name: 'PSiRA registration', value: site.psira },
    { '@type': 'PropertyValue', name: 'Company registration', value: site.companyReg },
  ],
  areaServed: ['Gauteng', 'Limpopo'].map((name) => ({ '@type': 'State', name })),
  contactPoint: [...site.phones.map((p) => p.tel), `+${site.whatsapp.id}`].map((telephone) => ({ '@type': 'ContactPoint', contactType: 'sales', telephone, areaServed: 'ZA' })),
};
export const branchData = branches.map((b) => ({
  '@type': 'LocalBusiness',
  '@id': `${site.url}/contact#${b.id}`,
  name: `${site.name}, ${b.city}`,
  parentOrganization: { '@id': orgId },
  url: `${site.url}/contact#${b.id}`,
  image: `${site.url}/share.jpg`,
  telephone: phone.tel,
  email: site.email,
  address: { '@type': 'PostalAddress', streetAddress: b.street, addressLocality: b.city, addressRegion: b.province, addressCountry: 'ZA' },
}));
export const faqData = (items) => ({
  '@type': 'FAQPage',
  mainEntity: items.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a.replace(/<[^>]+>/g, '') } })),
});
export const serviceData = (s) => ({
  '@type': 'Service',
  name: s.name,
  description: s.description,
  url: `${site.url}/services/${s.slug}`,
  provider: { '@id': orgId },
  areaServed: organisation.areaServed,
});

export function page(p, assets) {
  const url = site.url + (p.path === '/' ? '/' : p.path);
  const title = p.path === '/' ? p.title : `${p.title} | Mahlohonolo`;
  const graph = [organisation, ...(p.data ?? [])];
  if (p.path !== '/' && !p.noindex) {
    const trail = [['Home', '/'], ...(p.crumbs ?? []), [p.name, p.path]];
    graph.push({ '@type': 'BreadcrumbList', itemListElement: trail.map(([name, u], i) => ({ '@type': 'ListItem', position: i + 1, name, item: site.url + u })) });
  }
  const json = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c');
  return `<!doctype html>
<html lang="en-ZA">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(p.description)}">
${p.noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${url}">`}
<meta name="theme-color" content="#04043f">
<link rel="preload" as="font" type="font/woff2" href="${assets.font}" crossorigin>
${p.preload ?? ''}
<link rel="stylesheet" href="${assets.css}">
<link rel="icon" href="/favicon.png" type="image/png" sizes="96x96">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${site.name}">
<meta property="og:locale" content="en_ZA">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(p.description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${site.url}/share.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Mahlohonolo Security Services: secure your property, protect your people">
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">${json}</script>
<script src="${assets.js}" defer></script>${assets.analytics}
</head>
<body class="${p.path === '/' ? 'home' : 'inner'}">
<a class="skip" href="#main">Skip to content</a>
${header(p.path)}
<main id="main" tabindex="-1">
${p.body}
</main>
${footer()}
</body>
</html>
`;
}
