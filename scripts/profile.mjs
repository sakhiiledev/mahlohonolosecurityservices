// Creates public/downloads/mahlohonolo-company-profile.pdf from the same facts as the website.
// Run by hand after changing company facts: npm install --no-save playwright && node scripts/profile.mjs
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { chromium } from 'playwright';
import { site, branches, clients } from '../src/site.mjs';
import { services } from '../src/services.mjs';

const at = (p) => pathToFileURL(path.resolve(p)).href;
const photo = (f) => at(`photos/${f}`);
const rows = (list) => `<dl>${list.map(([t, d]) => `<div><dt>${t}</dt><dd>${d}</dd></div>`).join('')}</dl>`;
const list = (items) => `<ul>${items.map((t) => `<li>${t}</li>`).join('')}</ul>`;
let n = 1;
const sheet = (body) => `<section class="sheet">${body}<footer><span>${site.name}. PSiRA registration ${site.psira}</span><span>${++n}</span></footer></section>`;

const html = `<!doctype html><html lang="en-ZA"><head><meta charset="utf-8"><title>${site.name} company profile</title><style>
@font-face{font-family:Jost;src:url(${at('public/fonts/jost.woff2')});font-weight:100 900}
@page{size:A4;margin:0}*{box-sizing:border-box;margin:0;padding:0}
body{font:400 13pt/19pt Jost;color:#2b3252;-webkit-print-color-adjust:exact}
h1,h2,h3,dt{color:#04043f;font-weight:600}h2{font-size:26pt;line-height:29pt;margin-bottom:6mm}h3{font-size:16pt;line-height:20pt;margin:9mm 0 2mm}
p+p{margin-top:3mm}ul{list-style:none}li{padding:1.4mm 0 1.4mm 6mm;position:relative}li::before{content:'';position:absolute;left:0;top:3.7mm;width:2.4mm;height:2.4mm;background:#5fc4ab}
.cover,.sheet{width:210mm;height:297mm;position:relative;overflow:hidden;break-after:page}.sheet{padding:22mm 20mm 24mm}
.cover{background:#04043f;color:#fff;padding:22mm 20mm}.cover h1{color:#fff;font-size:44pt;line-height:47pt;margin-top:26mm}.cover p{font-size:15pt;line-height:22pt;margin-top:6mm;max-width:130mm}
.brand{display:flex;align-items:center;gap:5mm;font-size:17pt;line-height:20pt;font-weight:600}.brand img{height:25mm}.brand span span{font-weight:400}
.cover figure{position:absolute;left:0;right:0;bottom:0;height:120mm}.cover figure img{width:100%;height:100%;object-fit:cover}.cover figure::after{content:'';position:absolute;left:20mm;top:-9mm;width:18mm;height:18mm;border:4mm solid #5fc4ab}
.sheet footer{position:absolute;left:20mm;right:20mm;bottom:11mm;display:flex;justify-content:space-between;border-top:.3mm solid #d3dae7;padding-top:3mm;font-size:9pt;line-height:12pt;color:#555e7e}
.two{display:grid;grid-template-columns:1fr 1fr;gap:0 12mm}.lead{font-size:16pt;line-height:23pt;color:#04043f}.wide{width:100%;object-fit:cover;display:block;margin-bottom:8mm}
dl div{display:grid;grid-template-columns:52mm 1fr;gap:6mm;padding:3.4mm 0;border-top:.3mm solid #d3dae7}
.logos{display:grid;grid-template-columns:repeat(4,1fr);gap:8mm;margin-top:5mm;font-size:11pt;line-height:15pt}.logos img{height:16mm;max-width:100%;object-fit:contain;object-position:left;display:block;margin-bottom:3mm}.logos b{display:block;color:#04043f;font-weight:600}
.contact{background:#0d1b75;color:#fff;padding:11mm 12mm;margin-top:14mm}.contact h3{color:#fff;margin:0 0 3mm;font-size:18pt}.contact p{font-size:15pt;line-height:24pt}
.places{display:grid;grid-template-columns:repeat(3,1fr);gap:8mm}.places h3{margin-top:0}
</style></head><body>
<section class="cover"><div class="brand"><img src="${photo('logo.webp')}" alt=""><span>Mahlohonolo<br><span>Security Services</span></span></div><h1>Company profile</h1><p>Guarding, response and monitoring for businesses, estates, events and public institutions in Gauteng and Limpopo.</p><figure><img src="${photo('own-patrol-cars.jpg')}" alt="Mahlohonolo patrol vehicles"></figure></section>
${sheet(`<h2>Who we are</h2><p class="lead">${site.legalName} is a private security company with branches in Pretoria, Mokopane and Polokwane.</p><h3>Our mission</h3><p>To offer reliable, cost effective security built around the customer, by choosing good officers, training them well and keeping them.</p><h3>Our vision</h3><p>A security company that compares with the best in the industry and meets international standards.</p>
<h3>What we hold to</h3>${list(['Dignity and respect for every client', 'Honesty and loyalty', 'Professional conduct', 'Quality customer service', 'PSiRA requirements and the law'])}<h3>Registration</h3>${rows([['Registered name', site.legalName], ['Company registration', site.companyReg], ['PSiRA registration', site.psira], ['Documents', 'PSiRA certificate and letter of good standing are available on request']])}`)}
${sheet(`<h2>Services</h2><p class="lead" style="margin-bottom:7mm">Take one service, or combine them under one agreement and one site manager.</p>${rows([...services.map((s) => [s.name, s.line]), ['Private investigation', 'Investigations and undercover work for businesses.']])}<img class="wide" style="height:52mm;margin:8mm 0 0;object-position:50% 38%" src="${photo('own-patrol-fleet.jpg')}" alt="Mahlohonolo patrol vehicles">`)}
${sheet(`<h2>How we work</h2>${rows([['1. Discussion', 'You tell us where you are, what worries you and what you need covered.'], ['2. Site setup', 'We assess the site, agree the scope in writing and put officers or equipment in place.'], ['3. Supervision', 'Managers and supervisors visit, check and report for as long as we work for you.']])}
<h3>Supervision and reporting</h3><div class="two">${list(['A site manager and supervisors for every contract', 'Visits at irregular times, day and night', 'Hourly radio reports to the control room', 'A clocking system for patrols'])}${list(['Incident reports and weekly reports', 'Monthly management reports', 'Preliminary investigation after a major incident', 'Plans for strikes and emergencies'])}</div>
<h3>Equipment</h3><p>Marked vehicles, two way radios and base radios, torches, metal detectors, post clocking system, gun and key safes, bicycles, quad bikes and trained dogs, used where the site needs them.</p><h3>Who we protect</h3><p>Shopping centres and retail, offices and corporate buildings, industrial sites and warehouses, residential estates and homes, schools, hospitals and government buildings, mines, banks and events.</p>`)}
${sheet(`<h2>Our officers</h2><img class="wide" style="height:96mm;object-position:50% 45%" src="${photo('own-team.jpg')}" alt="Mahlohonolo officers in uniform"><div class="two"><div><h3 style="margin-top:0">Before they start</h3>${list(['PSiRA registration', 'SAPS clearance', 'A security training certificate', 'Background checks going back as far as 20 years', 'Physical fitness', 'English and local languages'])}</div><div><h3 style="margin-top:0">Training</h3>${list(['Induction and refresher training', 'Health and safety, first aid and fire awareness', 'Store detective, supervisor and CCTV operator', 'Arrest and restraint', 'Close protection', 'Firearm and dog handling'])}</div></div>`)}
${sheet(`<h2>Clients and contact</h2><h3 style="margin-top:0">Clients and partners</h3><div class="logos">${clients.map((c) => `<div><img src="${photo(`${c.image}.webp`)}" alt=""><b>${c.name}</b>${c.work}</div>`).join('')}</div>
<h3 style="margin-top:14mm">Branches</h3><div class="places">${branches.map((b) => `<div><h3>${b.city}, ${b.province}</h3><p>${b.lines.join('<br>')}</p></div>`).join('')}</div>
<div class="contact"><h3>Request a written proposal</h3><p>Call ${site.phones.map((p) => p.label).join(' or ')}<br>WhatsApp ${site.whatsapp.label}<br>${site.email}<br>${site.url.replace('https://', '')}</p></div>`)}
</body></html>`;

const temp = path.resolve('scripts/profile.tmp.html');
fs.writeFileSync(temp, html);
const browser = await chromium.launch();
const page = await browser.newPage();
await page.goto(pathToFileURL(temp).href, { waitUntil: 'load' });
await page.evaluate(() => document.fonts.ready);
await page.pdf({ path: 'public/downloads/mahlohonolo-company-profile.pdf', preferCSSPageSize: true, printBackground: true, tagged: true });
await browser.close();
fs.unlinkSync(temp);
