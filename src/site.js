const root = document.documentElement;
root.classList.add('js');
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $$ = (sel, el = document) => [...el.querySelectorAll(sel)];

/* Header turns solid once the page has moved */
const header = document.querySelector('.top');
new IntersectionObserver(([e]) => header.classList.toggle('solid', !e.isIntersecting), { rootMargin: '24px 0px 0px' }).observe(
  document.body.insertBefore(Object.assign(document.createElement('i'), { className: 'sentinel' }), document.body.firstChild),
);

/* Mobile menu */
const burger = document.querySelector('.burger');
const menu = document.getElementById('menu');
const behind = $$('main, .foot, .quick');
function setMenu(open) {
  burger.setAttribute('aria-expanded', open);
  burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  menu.hidden = !open;
  root.classList.toggle('menu-open', open);
  behind.forEach((el) => (el.inert = open));
}
burger.addEventListener('click', () => setMenu(menu.hidden));
menu.addEventListener('click', (e) => e.target.closest('a') && setMenu(false));
matchMedia('(min-width: 1100px)').addEventListener('change', (e) => e.matches && setMenu(false));

/* Services submenu for keyboard and touch */
const sub = document.querySelector('.has-sub');
const subButton = sub.querySelector('button');
const setSub = (open) => {
  subButton.setAttribute('aria-expanded', open);
  sub.classList.toggle('open', open);
};
subButton.addEventListener('click', () => setSub(!sub.classList.contains('open')));
sub.addEventListener('focusout', (e) => sub.contains(e.relatedTarget) || setSub(false));
document.addEventListener('click', (e) => sub.contains(e.target) || setSub(false));
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return;
  if (!menu.hidden) {
    setMenu(false);
    burger.focus();
  }
  if (sub.classList.contains('open')) {
    setSub(false);
    subButton.focus();
  }
});

/* Service list on the homepage: the photo follows the row in use */
$$('.offer-list li').forEach((li, i, all) => {
  const show = () => all.forEach((x) => x.classList.toggle('on', x === li));
  li.addEventListener('mouseenter', show);
  li.addEventListener('focusin', show);
});

/* Numbers count up once, when they come into view */
const once = (els, run, options) => {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      io.unobserve(e.target);
      run(e.target);
    });
  }, options);
  els.forEach((el) => io.observe(el));
};
/* Google maps load only when a visitor reaches them */
once(
  $$('[data-map]'),
  (el) => el.append(Object.assign(document.createElement('iframe'), { src: el.dataset.map, title: el.dataset.title, referrerPolicy: 'no-referrer-when-downgrade', allowFullscreen: true })),
  { rootMargin: '200px 0px' },
);

if (!calm) {
  once($$('[data-count]'), (el) => {
    const end = Number(el.textContent);
    const start = performance.now();
    const step = (now) => {
      const t = Math.min((now - start) / 1400, 1);
      el.textContent = Math.round(end * (1 - (1 - t) ** 4));
      if (t < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  });

  /* The statement lights up word by word while it is scrolled into view */
  $$('[data-words]').forEach((el) => {
    const words = el.textContent.trim().split(/\s+/).map((w) => Object.assign(document.createElement('span'), { textContent: w }));
    el.replaceChildren(...words.flatMap((w) => [w, ' ']));
    const io = new IntersectionObserver((entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      io.disconnect();
      words.forEach((w, i) => setTimeout(() => w.classList.add('lit'), i * 70));
    }, { rootMargin: '0px 0px -30% 0px' });
    io.observe(el);
    el.classList.add('dim');
  });
}

/* Visit statistics: counts of taps only, never what was typed */
const track = (action) => window.va?.('pageview', { path: `/action/${action}` });
document.addEventListener('click', (e) => {
  const a = e.target.closest('a[href]');
  if (!a) return;
  if (a.dataset.track) track(a.dataset.track);
  else if (a.href.startsWith('tel:')) track('call');
  else if (a.href.startsWith('mailto:')) track('email');
  else if (a.href.startsWith('https://wa.me/')) track('whatsapp');
});

/* Forms become a WhatsApp or email message that the visitor sends */
const rules = {
  Name: (v) => (v ? '' : 'Enter your name so that we know who to ask for.'),
  Phone: (v) => {
    const digits = v.replace(/\D/g, '');
    if (!v) return 'Enter a phone number so that we can call you back.';
    return /^[\d\s()+-]+$/.test(v) && digits.length >= 9 && digits.length <= 15 ? '' : 'Enter a full phone number, for example 067 880 8072.';
  },
};
$$('form[data-form]').forEach((form) => {
  const status = form.querySelector('.form-status');
  const check = (input) => {
    const message = rules[input.name]?.(input.value.trim()) ?? '';
    input.setAttribute('aria-invalid', message !== '');
    document.getElementById(`${input.id}-error`).textContent = message;
    return !message;
  };
  const needed = $$('[required]', form);
  needed.forEach((input) => input.addEventListener('input', () => input.getAttribute('aria-invalid') === 'true' && check(input)));

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    status.textContent = '';
    const wrong = needed.filter((input) => !check(input));
    if (wrong.length) return wrong[0].focus();

    const lines = [...new FormData(form)]
      .map(([k, v]) => [k === 'text' ? 'Message' : k, v.trim()])
      .filter(([, v]) => v)
      .map(([k, v]) => `${k}: ${v}`);
    const message = [form.dataset.intro, '', ...lines].join('\n');
    const byEmail = e.submitter?.value === 'email';
    if (byEmail) {
      const to = document.querySelector('a.mail').getAttribute('href');
      location.href = `${to}?subject=${encodeURIComponent(form.dataset.subject)}&body=${encodeURIComponent(message)}`;
    } else {
      window.open(`${form.action}?text=${encodeURIComponent(message)}`, '_blank', 'noopener');
    }
    track(`${form.dataset.form}-${byEmail ? 'email' : 'whatsapp'}`);
    status.textContent = `${byEmail ? 'Your email app' : 'WhatsApp'} should now be open with your details filled in. Press send there to finish. If nothing opened, call 067 880 8072.`;
  });
});
