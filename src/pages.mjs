import { site, branches, clients } from './site.mjs';
import { services, bySlug } from './services.mjs';
import { guides } from './advice.mjs';
import {
  icon, pic, preload, button, callButton, arrowLink, faqList, branchList, quoteForm, jobForm, pageHead, closing, waUrl,
  branchData, faqData, serviceData,
} from './layout.mjs';

const [phone, phone2] = site.phones;
const HEAD_SIZES = '(min-width: 960px) 50vw, 100vw';

/* ---------- Shared sections ---------- */

const clientStrip = () => `<section class="clients" id="clients"><div class="wrap">
<h2>Clients and partners</h2>
<ul>${clients.map((c) => `<li>${pic(c.image, c.name, '200px')}<p><b>${c.name}</b>${c.work}</p></li>`).join('')}</ul>
</div></section>`;

const process = () => `<section class="process" id="process"><div class="wrap">
<h2>Our working process</h2><p class="lead">You get a written proposal, quotation and service agreement before any work starts.</p>
<ol><li><span>${icon('handshake')}</span><h3>Discussion</h3><p>Tell us where you are, what worries you and what you need covered.</p></li>
<li class="mid"><span>${icon('gear-six')}</span><h3>Site setup</h3><p>We assess the site, agree the scope and put officers or equipment in place.</p></li>
<li><span>${icon('user-gear')}</span><h3>Supervision</h3><p>Managers and supervisors visit, check and report for as long as we work for you.</p></li></ol>
</div></section>`;

const evidence = [
  ['Screened before they start', 'Officers are checked through PSiRA and SAPS before we employ them. Background checks go back as far as 20 years.'],
  ['Trained, then trained again', 'Induction and refresher training covers health and safety, first aid and fire awareness.'],
  ['Checked when nobody expects it', 'Supervisors visit at irregular times, day and night. Officers report to the control room every hour.'],
  ['Reported in writing', 'You receive incident reports, weekly reports and a monthly management report.'],
];

/* ---------- Home ---------- */

const homeFaq = [
  ['Is Mahlohonolo registered with PSiRA?', `Yes. Our registration number is ${site.psira}. You can check it on the <a href="https://www.psira.co.za" target="_blank" rel="noopener">PSiRA website</a>, or ask us for our certificate and letter of good standing.`],
  ['What will security cost?', 'We price each site after we have assessed it. The number of officers, the hours, armed or unarmed posts, vehicles and equipment all affect the price. You receive it in writing, with the scope of work, before you decide.'],
  ['Which areas do you cover?', 'We work in Gauteng and Limpopo from branches in Pretoria, Mokopane and Polokwane. If your site is in another province, call us and we will tell you whether we can cover it properly.'],
  ['How will I know that the work is being done?', 'Every contract has a site manager and supervisors. You receive incident, weekly and monthly reports, and officers on patrol use a clocking system at set points.'],
  ['What happens after a serious incident?', 'We do a preliminary investigation, give you a written report and agree on what should change on your site.'],
  ['Can we use you for one service only?', 'Yes. Some clients need guards only, others add patrols, monitoring or access control later. You choose what goes into the agreement.'],
];

const sectors = [
  ['Shopping centres and retail', 'Uniformed guards, store detectives and parking area patrols', 'security-guarding'],
  ['Offices and corporate buildings', 'Reception officers, visitor control and monitoring after hours', 'access-control'],
  ['Industrial sites and warehouses', 'Gate control, searches, patrols and dog teams', 'dog-unit'],
  ['Residential estates and homes', 'Gatehouse officers, alarms, patrols and armed response', 'armed-response'],
  ['Public institutions', 'Guards for schools, hospitals and government buildings', 'security-guarding'],
  ['Mines and banks', 'Armed posts, access control and vehicle escorts', 'armed-response'],
  ['Events', 'Planning, entrances, crowd management and VIP protection', 'event-security'],
];

const home = {
  path: '/',
  name: 'Home',
  title: 'Security company in Pretoria and Limpopo | Mahlohonolo',
  description: 'PSiRA registered security company with branches in Pretoria, Mokopane and Polokwane. Guarding, armed response, CCTV and access control.',
  preload: preload('control-room-night', '100vw'),
  data: [faqData(homeFaq)],
  body: `<section class="hero">${pic('control-room-night', '', '100vw', { eager: true, cls: 'hero-photo' })}
<div class="wrap"><h1>Secure your property,<br>protect your people</h1>
<p class="lead">Trained officers, patrols and alarms across Gauteng and Limpopo, backed by a control room that is open day and night.</p>
<div class="actions">${button('#quote', 'Request a quote')}${callButton()}</div>
<ul class="trio"><li>${icon('user-focus')}<h2>Protect<br>your people</h2><p>Armed and unarmed officers, close protection and dog handlers for sites and private clients.</p>${button('/services/security-guarding', 'See guarding', 'btn-line')}</li>
<li class="mid">${icon('siren')}<h2>Alarm and<br>armed response</h2><p>Reaction officers in vehicles in the area, ready to assist when your alarm goes off.</p>${button('/services/armed-response', 'See response', 'btn-white')}</li>
<li>${icon('security-camera')}<h2>Watch your<br>property</h2><p>Remote monitoring of CCTV, access control and lone workers from our control room.</p>${button('/services/cctv-monitoring', 'See monitoring', 'btn-line')}</li></ul></div></section>

<section class="proof" id="credentials"><div class="wrap">
<div class="proof-text"><h2>Check us before you call us</h2><p>Every private security company in South Africa must be registered with PSiRA. These are the numbers to look up.</p>
<dl><div><dt>PSiRA registration</dt><dd>${site.psira}</dd></div><div><dt>Company registration</dt><dd>${site.companyReg}</dd></div></dl>
<a class="more" href="https://www.psira.co.za" target="_blank" rel="noopener">Verify on the PSiRA website${icon('arrow-up-right')}</a></div>
<ul class="numbers"><li><b data-count>24</b><span>Hours a day</span></li><li><b data-count>365</b><span>Days a year</span></li><li><b data-count>3</b><span>Branches in two provinces</span></li><li><b data-count>20</b><span>Years our background checks can go back</span></li></ul>
</div></section>

<section class="offer" id="services"><div class="wrap"><div class="split-head"><h2>Security services</h2><p class="lead">Take one service, or combine them under one agreement and one site manager.</p></div>
<ul class="offer-list">${services
    .map((s, i) => `<li${i ? '' : ' class="on"'}><a href="/services/${s.slug}"><span><b>${s.name}</b>${s.line}</span>${icon('arrow-right')}</a>${pic(s.photo[0], '', '(min-width: 960px) 580px, 88px')}</li>`)
    .join('')}</ul></div></section>

<section class="sectors" id="industries"><div class="wrap"><div class="sectors-photo">${pic('warehouse-racking', 'Warehouse with high racking', '(min-width: 960px) 420px, 100vw')}</div>
<div><h2>Who we protect</h2><p class="lead">Each place has its own risks. This is where most clients start.</p>
<ul>${sectors.map(([n, d, u]) => `<li><h3>${n}</h3><p>${d}</p><a href="/services/${u}" aria-label="${bySlug[u].name} for ${n.toLowerCase()}">${bySlug[u].name}${icon('arrow-right')}</a></li>`).join('')}</ul></div></div></section>

<section class="why" id="why"><div class="wrap"><p class="statement" data-words>Your people, your property and your assets, in the care of officers who are screened, trained and supervised.</p>
<div class="why-grid"><div class="why-photo">${pic('own-guard', 'Mahlohonolo security officer in uniform, arms folded and smiling', '(min-width: 960px) 420px, 80vw')}</div>
<div><h2>Why companies choose Mahlohonolo</h2><dl>${evidence.map(([t, d]) => `<div><dt>${t}</dt><dd>${d}</dd></div>`).join('')}</dl>${arrowLink('/about', 'More about the company')}</div></div></div></section>

${clientStrip()}

<section class="ops" id="operations"><div class="ops-photo">${pic('own-patrol-cars', 'Mahlohonolo patrol vehicles with the company shield on the doors and bonnet', '(min-width: 960px) 50vw, 100vw')}</div>
<div class="ops-text"><h2>What stands behind each officer</h2><p>One person at a gate is only as good as the people and equipment supporting them.</p>
<dl><div><dt>On the road</dt><dd>Marked patrol vehicles, reaction officers and vehicle escorts</dd></div><div><dt>On your site</dt><dd>Two way radios, torches, metal detectors, clocking points, bicycles, quad bikes and dogs where they are needed</dd></div><div><dt>In the control room</dt><dd>Hourly radio reports, camera monitoring and a security helpdesk</dd></div></dl>
${arrowLink('/services/armed-response', 'See response and patrols')}</div></section>

${process()}

<section class="monitor" id="quote">${pic('cctv-slats', '', '100vw', { cls: 'monitor-bg' })}<div class="wrap">
<div class="monitor-text"><h2>We monitor your workplace day and night</h2><p>Tell us what you need covered. We will phone you, look at the site and send a written proposal.</p>
<ul class="direct"><li><a href="tel:${phone.tel}">${icon('phone')}${phone.label}</a></li><li><a href="${waUrl('Hello Mahlohonolo Security Services, I would like a quote.')}" target="_blank" rel="noopener">${icon('whatsapp-logo')}${site.whatsapp.label}</a></li></ul><p class="reg">PSiRA registration ${site.psira}</p></div>
<div class="monitor-cam">${pic('cctv-camera-cutout', '', '(min-width: 1100px) 420px, 60vw')}</div>
<div class="monitor-form"><h3>Request a quote</h3>${quoteForm('q')}</div></div></section>

<section class="places" id="branches"><div class="wrap"><div class="split-head"><h2>Our branches</h2><p class="lead">Local offices for clients in Gauteng and Limpopo. Please call before you visit.</p></div>${branchList()}</div></section>

<section class="questions" id="faq"><div class="wrap"><div><h2>Questions we are often asked</h2><p>Something else on your mind? Call <a href="tel:${phone.tel}">${phone.label}</a>, or read our <a href="/advice">security advice</a>.</p></div>${faqList(homeFaq)}</div></section>

<section class="join"><div class="wrap">${pic('own-team', 'Mahlohonolo officers in uniform standing together', '(min-width: 760px) 360px, 100vw')}<div><h2>Work with us</h2><p>We pay above the industry average and promote from within where we can. If you hold a security training certificate and take pride in your uniform, we would like to hear from you.</p>${arrowLink('/careers', 'See careers')}</div></div></section>

${closing('Ready to talk about your site?', 'Call at any hour, or send your details and we will phone you back.')}`,
};

/* ---------- Services ---------- */

const servicePages = services.map((s) => ({
  path: `/services/${s.slug}`,
  name: s.name,
  title: s.title,
  description: s.description,
  crumbs: [['Services', '/services']],
  preload: preload(s.photo[0], HEAD_SIZES),
  data: [serviceData(s), faqData(s.faq)],
  body: `${pageHead({ h1: s.name, lead: s.lead, photo: s.photo, crumbs: [['Services', '/services']], actions: button('#quote', 'Request a quote') + callButton() })}
<section class="detail"><div class="wrap"><div class="prose"><h2>How it works</h2>${s.intro.map((t) => `<p>${t}</p>`).join('')}</div>${pic(s.second[0], s.second[1], '(min-width: 960px) 580px, 100vw', { cls: 'detail-photo' })}</div></section>
<section class="included"><div class="wrap"><h2>What you can include</h2><dl>${s.included.map(([t, d]) => `<div><dt>${t}</dt><dd>${d}</dd></div>`).join('')}</dl></div></section>
<section class="fit"><div class="wrap"><div><h2>Where it works best</h2><ul class="ticks">${s.fits.map((t) => `<li>${icon('check')}${t}</li>`).join('')}</ul></div>
<div><h2>What to have ready</h2><p>With these details we can give you a useful answer on the first call.</p><ul class="ticks">${s.prepare.map((t) => `<li>${icon('check')}${t}</li>`).join('')}</ul></div></div></section>
<section class="ask" id="quote"><div class="wrap"><div class="ask-text"><h2>Request a quote for ${s.need ?? s.name.toLowerCase()}</h2><p>We phone you, assess the site and send a written proposal before you decide.</p>
<ul class="direct"><li><a href="tel:${phone.tel}">${icon('phone')}${phone.label}</a></li><li><a href="tel:${phone2.tel}">${icon('phone')}${phone2.label}</a></li><li><a href="${waUrl(`Hello Mahlohonolo Security Services, I have a question about ${s.name}.`)}" target="_blank" rel="noopener">${icon('whatsapp-logo')}${site.whatsapp.label}</a></li></ul>
<p class="reg">PSiRA registration ${site.psira}<br>Company registration ${site.companyReg}</p></div>${quoteForm('s', s.name)}</div></section>
<section class="questions"><div class="wrap"><div><h2>Questions about this service</h2><p>Not answered here? Call <a href="tel:${phone.tel}">${phone.label}</a>.</p></div>${faqList(s.faq)}</div></section>
<section class="related"><div class="wrap"><h2>Often combined with</h2><ul>${s.related.map((r) => bySlug[r]).map((r) => `<li><a href="/services/${r.slug}">${pic(r.photo[0], '', '(min-width: 760px) 380px, 100vw')}<b>${r.name}</b><span>${r.line}</span></a></li>`).join('')}</ul></div></section>`,
}));

const servicesPage = {
  path: '/services',
  name: 'Services',
  title: 'Security services in Gauteng and Limpopo',
  description: 'Guarding, armed response, CCTV monitoring, alarms, access control, event security, close protection and dog handlers from one PSiRA registered company.',
  preload: preload('guards-after-hours', HEAD_SIZES),
  data: services.map(serviceData),
  body: `${pageHead({ h1: 'Security services', lead: 'Eight services that work on their own or together, under one agreement and one site manager.', photo: ['guards-after-hours', 'Two security officers at a glass entrance at night'], actions: button('/contact#quote', 'Request a quote') + callButton() })}
<section class="catalogue"><div class="wrap">${services.map((s) => `<article><a href="/services/${s.slug}" tabindex="-1" aria-hidden="true">${pic(s.photo[0], '', '(min-width: 760px) 420px, 100vw')}</a><div><h2><a href="/services/${s.slug}">${s.name}</a></h2><p>${s.lead}</p><ul class="ticks">${s.included.slice(0, 3).map(([t]) => `<li>${icon('check')}${t}</li>`).join('')}</ul>${arrowLink(`/services/${s.slug}`, `About ${s.need ?? s.name.toLowerCase()}`)}</div></article>`).join('')}</div></section>
<section class="fit"><div class="wrap"><div><h2>Private investigation</h2><p>We also carry out private investigations and undercover work for businesses, for example when stock keeps going missing. Because these requests are sensitive, please phone us rather than writing down the details.</p><p>${arrowLink(`tel:${phone.tel}`, `Call ${phone.label}`)}</p></div>
<div><h2>Not sure what you need?</h2><p>Tell us what has happened and what worries you. We assess the site first and recommend a service afterwards, so you do not pay for cover you do not need.</p><p>${arrowLink('/advice#before-you-ask-for-quotes', 'What to prepare before you ask for quotes')}</p></div></div></section>
${process()}
${closing('Tell us about your site', 'We will phone you, assess the site and send a written proposal.')}`,
};

/* ---------- About ---------- */

const about = {
  path: '/about',
  name: 'Company',
  title: 'About our security company',
  description: 'Mahlohonolo Security Services is a PSiRA registered security company in Gauteng and Limpopo. See how we screen, train and supervise officers.',
  preload: preload('own-team', HEAD_SIZES),
  body: `${pageHead({ h1: 'About Mahlohonolo', note: 'Company', lead: 'A private security company with branches in Pretoria, Mokopane and Polokwane, working for businesses, estates, events and public institutions.', photo: ['own-team', 'Mahlohonolo officers in uniform standing together'], actions: button(site.profile, `${icon('download-simple')}Download company profile`, 'btn-main', ' download data-track="profile"') + button('/contact', 'Contact us', 'btn-line') })}
<section class="detail"><div class="wrap"><div class="prose"><h2>What we set out to do</h2><p>Our mission is to offer reliable, cost effective security built around the customer. We do that by choosing good officers, training them well and giving them reasons to stay.</p><p>We treat each client’s business as if it were ours. Officers are often the first people your visitors meet, so appearance and attitude matter as much as alertness.</p><p>Our vision is a security company that compares with the best in the industry and meets international standards.</p></div>
<div class="values"><h2>What we hold to</h2><ul><li>Dignity and respect for every client</li><li>Honesty and loyalty</li><li>Professional conduct</li><li>Quality customer service</li><li>PSiRA requirements and the law</li></ul></div></div></section>
<section class="included"><div class="wrap"><h2>How we choose and prepare officers</h2><dl><div><dt>Registration and clearance</dt><dd>We require PSiRA registration, SAPS clearance and a security training certificate before we employ an officer.</dd></div><div><dt>Background checks</dt><dd>We check the background of applicants, going back as far as 20 years.</dd></div><div><dt>Language and fitness</dt><dd>Officers must be physically fit, and able to read, write and speak English and the local languages used on the site.</dd></div><div><dt>Induction and refresher training</dt><dd>Health and safety, first aid, fire awareness and security training.</dd></div><div><dt>Specialist courses</dt><dd>Store detective, supervisor, CCTV operator, arrest and restraint, close protection, firearm and dog handling.</dd></div></dl></div></section>
<section class="ops" id="supervision"><div class="ops-photo">${pic('own-patrol-fleet', 'Row of white Mahlohonolo patrol vehicles parked in front of trees', HEAD_SIZES)}</div><div class="ops-text"><h2>Supervision that does not stop</h2><p>Every contract has a site manager and supervisors who know its terms and answer for the work.</p><dl><div><dt>Every hour</dt><dd>Officers on duty report to the control room by radio</dd></div><div><dt>Day and night</dt><dd>Supervisors make visits at irregular times to check people, uniforms and equipment</dd></div><div><dt>Every week and month</dt><dd>You receive weekly reports, incident reports and a monthly management report</dd></div></dl></div></section>
<section class="agree"><div class="wrap"><div><h2>What we put in writing</h2><p>These points are part of how we run a contract. Ask to see how each one will apply to your site.</p></div><ul class="ticks">${['Scope of work for each site', 'Site assessment before the agreement is signed', 'Confidentiality', 'Supervision and performance reviews', 'Incident and weekly reporting', 'Preliminary investigation after a major incident', 'Monthly management reports', 'Plans for strikes and emergencies'].map((t) => `<li>${icon('check')}${t}</li>`).join('')}</ul></div></section>
<section class="papers" id="registration"><div class="wrap"><div><h2>Registration and documents</h2><p>We can send our PSiRA certificate and letter of good standing with your proposal.</p></div>
<dl><div><dt>Registered name</dt><dd>${site.legalName}</dd></div><div><dt>Company registration</dt><dd>${site.companyReg}</dd></div><div><dt>PSiRA registration</dt><dd>${site.psira}</dd></div><div><dt>Check our status</dt><dd><a href="https://www.psira.co.za" target="_blank" rel="noopener">psira.co.za</a></dd></div></dl></div></section>
${clientStrip()}
<section class="places"><div class="wrap"><div class="split-head"><h2>Our branches</h2><p class="lead">Call <a href="tel:${phone.tel}">${phone.label}</a> at any hour. Please call before you visit.</p></div>${branchList()}</div></section>
${closing('Considering us for a contract?', 'Send the scope or tender details, and we will reply with a written proposal.', button(site.profile, `${icon('download-simple')}Company profile`, 'btn-line', ' download data-track="profile"'))}`,
};

/* ---------- Careers ---------- */

const careers = {
  path: '/careers',
  name: 'Careers',
  title: 'Security jobs in Pretoria, Mokopane and Polokwane',
  description: 'Apply to work as a security officer, armed response officer, dog handler, control room operator or supervisor. We never ask applicants to pay for a job.',
  preload: preload('own-armed-response', HEAD_SIZES),
  body: `${pageHead({ h1: 'Work with us', note: 'Careers', lead: 'We pay above the industry average and expect more in return. Where we can, we promote from within.', photo: ['own-armed-response', 'Two Mahlohonolo reaction officers in training positions beside company vehicles'], actions: button('#apply', 'Apply now') })}
<section class="fit"><div class="wrap"><div><h2>What we look for</h2><ul class="ticks">${['PSiRA registration', 'SAPS clearance and a clear background check', 'A security training certificate', 'Physical fitness', 'Reading, writing and speaking English and local languages', 'Basic computer skills'].map((t) => `<li>${icon('check')}${t}</li>`).join('')}</ul></div>
<div><h2>What you can learn</h2><ul class="ticks">${['Health and safety, first aid and fire awareness', 'Store detective and supervisor courses', 'CCTV operator training', 'Arrest and restraint', 'Close protection', 'Firearm and dog handling'].map((t) => `<li>${icon('check')}${t}</li>`).join('')}</ul></div></div></section>
<section class="ask" id="apply"><div class="wrap"><div class="ask-text"><h2>Apply</h2><p>Tell us who you are, what you have done and which branch is closest to you. Keep your PSiRA number and certificates ready, because we will ask for them when we reply.</p><p class="warning"><b>We never ask applicants to pay for a job.</b> If someone asks you for money in our name, call ${phone.label} and tell us.</p></div>${jobForm('j')}</div></section>
<section class="steps"><div class="wrap"><h2>What happens next</h2><ol><li><h3>We read your message</h3><p>If there is a suitable post, now or later, we contact you on the number you gave.</p></li><li><h3>We check your documents</h3><p>PSiRA registration, certificates and references, followed by a background check.</p></li><li><h3>You train before you start</h3><p>New officers go through induction before their first shift.</p></li></ol></div></section>`,
};

/* ---------- Advice ---------- */

const advice = {
  path: '/advice',
  name: 'Advice',
  title: 'Security advice for businesses, estates and events',
  description: 'Practical checklists for choosing a security company, asking for quotes, planning events, placing cameras, testing alarms and controlling keys and cards.',
  preload: preload('cctv-dome', HEAD_SIZES),
  data: [{ '@type': 'Article', headline: 'Security advice for businesses, estates and events', author: { '@id': `${site.url}/#company` }, publisher: { '@id': `${site.url}/#company` }, datePublished: '2026-12-27', dateModified: '2026-12-27', image: `${site.url}/share.jpg`, mainEntityOfPage: `${site.url}/advice` }],
  body: `${pageHead({ h1: 'Security advice', note: 'Advice', lead: 'Six short guides you can use whether or not you hire us.', photo: ['cctv-dome', 'White dome camera on a ceiling'] })}
<section class="guides"><div class="wrap"><nav aria-labelledby="guides-title"><h2 id="guides-title">In this guide</h2><ol>${guides.map((g) => `<li><a href="#${g.id}">${g.title}</a></li>`).join('')}</ol></nav>
<div>${guides.map((g) => `<article id="${g.id}"><h2>${g.title}</h2>${g.text.map((t) => `<p>${t}</p>`).join('')}<h3>${g.listTitle}</h3><ul class="ticks">${g.list.map((t) => `<li>${icon('check')}<span>${t}</span></li>`).join('')}</ul>${arrowLink(g.link[0], g.link[1])}</article>`).join('')}</div></div></section>
${closing('Would you like us to look at your site?', 'We assess the site first and recommend a service afterwards.')}`,
};

/* ---------- Contact ---------- */

const contact = {
  path: '/contact',
  name: 'Contact',
  title: 'Contact us in Pretoria, Mokopane or Polokwane',
  description: 'Call 067 880 8072 at any hour, send a WhatsApp to 079 781 7414 or visit our branches in Pretoria, Mokopane and Polokwane. Request a written security quote.',
  data: branchData,
  body: `${pageHead({ h1: 'Contact us', note: 'Contact', lead: 'Call at any hour. For a quote, send the form and we will phone you back.' })}
<section class="ask contact" id="quote"><div class="wrap"><div class="ask-text"><h2>Reach us directly</h2>
<ul class="reach"><li><a href="tel:${phone.tel}">${icon('phone')}<span>Call, 24 hours<b>${phone.label}</b></span></a></li><li><a href="tel:${phone2.tel}">${icon('phone')}<span>Call, 24 hours<b>${phone2.label}</b></span></a></li><li><a href="${waUrl('Hello Mahlohonolo Security Services, ')}" target="_blank" rel="noopener">${icon('whatsapp-logo')}<span>WhatsApp<b>${site.whatsapp.label}</b></span></a></li><li><a href="mailto:${site.email}">${icon('envelope-simple')}<span>Email<b>${site.email}</b></span></a></li></ul>
<p class="warning"><b>In an emergency</b>, call the police on 10111, or 112 from a cellphone. Then call us.</p></div>
<div><h2>Request a quote</h2>${quoteForm('c')}</div></div></section>
<section class="places"><div class="wrap"><div class="split-head"><h2>Our branches</h2><p class="lead">Please call before you visit, so that the right person is there to help you.</p></div>${branchList()}</div></section>
<section class="fit"><div class="wrap"><div><h2>Looking for work?</h2><p>Please apply through the careers page, so that your details reach the right person.</p>${arrowLink('/careers#apply', 'Apply for a post')}</div><div><h2>Preparing a tender?</h2><p>Our company profile covers services, screening, supervision and registration details.</p><a class="more" href="${site.profile}" download data-track="profile">${icon('download-simple')}Download company profile (PDF)</a></div></div></section>`,
};

/* ---------- Privacy and 404 ---------- */

const privacy = {
  path: '/privacy',
  name: 'Privacy policy',
  title: 'Privacy policy',
  description: 'How Mahlohonolo Security Services handles personal information from this website under the Protection of Personal Information Act (POPIA).',
  body: `${pageHead({ h1: 'Privacy policy', lead: 'What happens to your personal information when you use this website. Last updated 27 December 2026.' })}
<section class="policy"><div class="wrap"><div class="prose">
<h2>Who is responsible</h2><p>${site.legalName}, company registration ${site.companyReg}, is the responsible party under the Protection of Personal Information Act 4 of 2013 (POPIA). You can reach us at <a href="mailto:${site.email}">${site.email}</a> or <a href="tel:${phone.tel}">${phone.label}</a>. Our head office address is ${branches[0].street}, Pretoria.</p>
<h2>What the forms do</h2><p>The quote and job forms do not send or store anything on this website. They place what you typed into a WhatsApp message or an email on your own device. We receive it only if you press send there.</p>
<h2>What we receive</h2><p>If you send the message, we receive your name and phone number, and anything else you chose to add, such as your company, area, the service you need or your work experience. Your name and phone number are needed so that we can reply. The rest is optional. We also receive what you tell us when you call or email.</p>
<h2>Why we use it</h2><ul><li>To reply to you and prepare a quotation</li><li>To provide a service that you have asked for</li><li>To consider your job application</li><li>To keep records that the law requires</li></ul><p>We do not sell your information, and we do not use it for advertising by others.</p>
<h2>How long we keep it</h2><p>We keep enquiries and applications only for as long as we need them for the purposes above, or for as long as the law requires. You can ask us to delete yours sooner.</p>
<h2>Statistics and cookies</h2><p>This website sets no cookies of its own. We use Vercel Web Analytics to count visits, and to count how often people tap a phone number, WhatsApp link or form button. It records the page, the referring site, the country and the type of device and browser. It does not record your name, your phone number or what you type in a form, and does not follow you to other websites.</p>
<h2>Other companies</h2><p>The website is hosted by Vercel, which processes technical details such as your IP address to deliver pages and keep them secure. The homepage, company page and contact page show Google maps of our branches. When you scroll to a map it loads from Google, which receives your IP address and may set its own cookies under the <a href="https://policies.google.com/privacy" target="_blank" rel="noopener">Google privacy policy</a>. WhatsApp and your email provider open only when you choose them, and handle your information under their own policies. These companies may process information outside South Africa.</p>
<h2>Your rights</h2><p>You may ask what personal information we hold about you, ask us to correct or delete it, or object to how we use it. Contact us at <a href="mailto:${site.email}">${site.email}</a>.</p><p>If you are not satisfied with our answer, you can complain to the <a href="https://inforegulator.org.za" target="_blank" rel="noopener">Information Regulator</a> at <a href="mailto:enquiries@inforegulator.org.za">enquiries@inforegulator.org.za</a> or 010 023 5200.</p>
</div></div></section>`,
};

const notFound = {
  path: '/404',
  name: 'Page not found',
  title: 'Page not found',
  description: 'This page does not exist. Find our services, contact details and branches here.',
  noindex: true,
  body: `<section class="head lost"><div class="wrap"><div class="head-text"><h1>We could not find that page</h1><p class="lead">The address may have changed. These links will take you to what most people look for.</p><div class="actions">${button('/', 'Go to the homepage')}${callButton()}</div>
<ul class="lost-links">${[['/services', 'All services'], ['/contact#quote', 'Request a quote'], ['/contact#pretoria', 'Branches'], ['/careers', 'Careers'], ['/advice', 'Security advice']].map(([u, n]) => `<li>${arrowLink(u, n)}</li>`).join('')}</ul></div></div></section>`,
};

export const pages = [home, about, servicesPage, ...servicePages, careers, advice, contact, privacy, notFound];
