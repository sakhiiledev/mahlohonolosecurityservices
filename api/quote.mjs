/* Emails website requests to the office through Resend. Needs RESEND_API_KEY in the Vercel project settings.
   onboarding@resend.dev only delivers to the address that owns the Resend account, so that must be TO. */
import {createHash} from 'node:crypto';

const TO = 'mahlohonolosec@gmail.com';
const FROM = 'Mahlohonolo website <onboarding@resend.dev>';
const FIELDS = {Name: 100, Phone: 40, Service: 80, Branch: 40, Role: 80, Message: 3000};
const KINDS = {quote: 'Quote request', callback: 'Call back request', job: 'Job application'};
const one = (v, max) => String(v ?? '').replace(/[\u0000-\u001f\u007f]+/g, ' ').trim().slice(0, max);
const say = (status, ok) => Response.json({ok}, {status, headers: {'Cache-Control': 'no-store'}});

/* Best effort: the memory of one running copy, not a hard limit. */
const seen = new Map();
const tooMany = ip => {
  const now = Date.now(), t = (seen.get(ip) || []).filter(x => now - x < 600000);
  t.push(now); seen.set(ip, t); if (seen.size > 1000) seen.clear();
  return t.length > 8;
};

export async function POST(request) {
  const h = request.headers;
  let origin; try { origin = new URL(h.get('origin')).host } catch { return say(403, false) }
  if (origin !== (h.get('x-forwarded-host') || h.get('host'))) return say(403, false);
  if (!(h.get('content-type') || '').startsWith('application/json')) return say(415, false);
  let d; try { const t = await request.text(); if (t.length > 12000) return say(413, false); d = JSON.parse(t) } catch { return say(400, false) }
  if (!d || typeof d !== 'object' || !d.fields || typeof d.fields !== 'object') return say(400, false);
  const f = {};
  for (const [k, max] of Object.entries(FIELDS)) {
    const v = k === 'Message' ? String(d.fields[k] ?? '').replace(/[\u0000-\u0009\u000b-\u001f\u007f]+/g, ' ').trim().slice(0, max) : one(d.fields[k], max);
    if (v) f[k] = v;
  }
  const digits = (f.Phone || '').replace(/\D/g, '');
  if (digits.length < 9 || digits.length > 15) return say(400, false);
  if (tooMany((h.get('x-forwarded-for') || '').split(',')[0])) return say(429, false);
  const key = process.env.RESEND_API_KEY;
  if (!key) { console.error('RESEND_API_KEY is not set'); return say(503, false) }

  const kind = Object.hasOwn(KINDS, d.kind) ? KINDS[d.kind] : 'Website request';
  const wa = /^0\d{9}$/.test(digits) ? '27' + digits.slice(1) : digits;
  const text = [kind + ' from the website', one(d.topic, 120), '', ...Object.entries(f).map(([k, v]) => `${k}: ${v}`), '',
    `Reply on WhatsApp: https://wa.me/${wa}`, `Sent from page: ${one(d.page, 100)}`,
    'The visitor may also have sent this on WhatsApp.'].join('\n');
  const subject = one([kind, f.Service || f.Role || (one(d.topic, 120).match(/quote for (.+?)\.?$/) || [])[1], f.Name || f.Phone].filter(Boolean).join(', '), 150);
  try {
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST', signal: AbortSignal.timeout(8000),
      headers: {Authorization: `Bearer ${key}`, 'Content-Type': 'application/json',
        'Idempotency-Key': createHash('sha256').update(text + new Date().toISOString().slice(0, 13)).digest('hex')},
      body: JSON.stringify({from: FROM, to: [TO], subject, text})
    });
    if (r.ok) return say(200, true);
    console.error('Resend refused the email', r.status, (await r.text()).slice(0, 300));
  } catch (e) { console.error('Resend could not be reached', e.name) }
  return say(502, false);
}
