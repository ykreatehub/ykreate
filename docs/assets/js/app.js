const $ = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x !== undefined) e.textContent = x; return e; };
const html = (t, c, h) => { const e = $(t, c); e.innerHTML = h; return e; };
const J = u => fetch(u).then(r => { if (!r.ok) throw 0; return r.json(); });
const MARK = ['M275 287L486 498L804 181A100 100 0 0 1 804 322L537 589L537 898A100 100 0 0 1 437 798L437 589L275 427A100 100 0 0 1 275 287Z',
  'M627 529L805 707A100 100 0 0 1 805 848L557 600Z'];
const mark = (cls = 'logo-mark', draw) => `<svg class="${cls}" viewBox="246 181 587 717" aria-hidden="true">${MARK.map(d => `<path d="${d}"${draw ? ' pathLength="1"' : ''}/>`).join('')}</svg>`;
const ICON = {
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/>',
  pen: '<path d="M4 20l4-1 11-11-3-3L5 16z"/>',
  bag: '<path d="M5 8h14l-1 12H6z"/><path d="M9 8a3 3 0 016 0"/>',
  code: '<path d="M8 8l-4 4 4 4M16 8l4 4-4 4"/>'
};
const icon = n => `<svg viewBox="0 0 24 24">${ICON[n] || ICON.target}</svg>`;
const root = document.documentElement;

document.addEventListener('DOMContentLoaded', () => {
  Promise.all([J('assets/data/brand.json'), J('assets/data/tools.json'), J('assets/data/home.json')])
    .then(([b, t, h]) => init(b, t, h))
    .catch(() => document.body.append($('p', 'err wrap', 'Could not load site data. Run a local server (python -m http.server) and open http://localhost:8000.')));
});

function init(b, tools, home) {
  const page = document.body.dataset.page, sid = document.body.dataset.section;
  const sec = b.sections.find(s => s.id === sid);
  root.style.setProperty('--accent', b.accent);
  root.style.setProperty('--font', `"${b.font.family}",system-ui,sans-serif`);
  const l = $('link'); l.rel = 'stylesheet'; l.href = b.font.url; document.head.append(l);
  document.head.append($('style', '', `:root[data-theme=dark]{--accent:${b.accentDark}}`));
  document.title = page === 'home' ? `${b.name} | ${b.tagline}` : `${sec ? sec.title : 'All tools'} | ${b.name}`;
  const desc = $('meta'); desc.name = 'description'; desc.content = b.description; document.head.append(desc);

  const main = $('main'), wrap = $('div', 'wrap'); main.append(wrap);
  document.body.replaceChildren(header(b, page), main, footer(b));
  if (page === 'home') renderHome(wrap, b, tools, home);
  else renderList(wrap, b, tools, sec);
  document.addEventListener('pointerover', e => {   // prefetch pages on hover for instant navigation
    const a = e.target.closest && e.target.closest('a[href$=".html"]');
    if (a && !a.dataset.pf) { a.dataset.pf = 1; const p = $('link'); p.rel = 'prefetch'; p.href = a.href; document.head.append(p); }
  });
}

function header(b, page) {
  const h = $('header', 'top'), w = $('div', 'wrap');
  const brand = html('a', 'brand', mark() + b.name); brand.href = 'index.html';
  const nav = $('nav');
  [...b.sections.map(s => ({ label: s.title, page: s.page })), ...b.nav].forEach(n => {
    const a = $('a', '', n.label); a.href = n.page;
    if (location.pathname.endsWith('/' + n.page) || location.pathname === n.page) a.setAttribute('aria-current', 'page');
    nav.append(a);
  });
  const theme = html('button', 'icon-btn', '<svg class="moon" viewBox="0 0 24 24"><path d="M20 14.5A8 8 0 019.5 4 8 8 0 1020 14.5z"/></svg><svg class="sun" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>');
  theme.setAttribute('aria-label', b.labels.theme);
  theme.onclick = () => { root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark'; localStorage.setItem('theme', root.dataset.theme); };
  const menu = html('button', 'icon-btn menu', '<svg viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/></svg>');
  menu.setAttribute('aria-label', b.labels.menu);
  menu.onclick = () => nav.classList.toggle('open');
  w.append(brand, nav, theme, menu); h.append(w); return h;
}

function footer(b) {
  const f = $('footer'), w = $('div', 'wrap');
  w.append(html('span', '', mark()), $('span', '', `© ${new Date().getFullYear()} ${b.name}. ${b.footer}`));
  const ls = $('span', 'links');
  b.links.forEach(x => { const a = $('a', '', x.label); a.href = x.url; a.target = '_blank'; a.rel = 'noopener'; ls.append(a); });
  w.append(ls); f.append(w); return f;
}

const btn = (c, main) => { const a = $('a', 'btn' + (main ? ' main' : ''), c.label); a.href = c.href; return a; };
const sub = (s, b, tools) => s.replace('{tools}', tools.length).replace('{sections}', b.sections.length);

function renderHome(wrap, b, tools, h) {
  const hero = $('div', 'hero'), copy = $('div');
  const btns = $('div', 'btns'); btns.append(btn(h.hero.cta, 1), btn(h.hero.cta2));
  copy.append($('h1', '', h.hero.title), $('p', 'lead', h.hero.text), btns);
  const art = html('div', 'art', mark('', 1)); art.setAttribute('aria-hidden', 'true');
  hero.append(copy, art); wrap.append(hero);
  const stats = $('div', 'stats');
  h.stats.forEach(s => stats.append(html('div', '', `<b>${sub(s.value, b, tools)}</b><span>${s.label}</span>`)));
  wrap.append(stats);

  const sw = $('section'); sw.append($('h2', '', h.softwareTitle));
  const rows = $('div', 'rows');
  b.sections.forEach(s => {
    const n = tools.filter(t => t.sections.includes(s.id)).length;
    const a = $('a'); a.href = s.page;
    a.append($('h3', '', s.title), $('p', '', s.description), $('small', '', `${n} ${n === 1 ? b.labels.toolWord : b.labels.toolsWord}`));
    rows.append(a);
  });
  sw.append(rows); wrap.append(sw);

  const feat = tools.filter(t => t.featured);
  if (feat.length) { const s = $('section'); s.append($('h2', '', h.featuredTitle)); const g = $('div', 'grid'); g.append(...feat.map(t => card(t, b))); s.append(g); wrap.append(s); }

  const of = $('section'); of.append($('h2', '', h.offeringsTitle));
  const o = $('div', 'offer');
  h.offerings.forEach(x => o.append(html('div', '', `${icon(x.icon)}<h3>${x.title}</h3><p>${x.text}</p>`)));
  of.append(o); wrap.append(of);

  const hs = $('section'); hs.id = 'how'; hs.append($('h2', '', h.stepsTitle));
  const ol = $('ol', 'steps');
  h.steps.forEach(x => ol.append(html('li', '', `<h3>${x.title}</h3><p>${x.text}</p>`)));
  hs.append(ol); wrap.append(hs);

  const fq = $('section'); fq.append($('h2', '', h.faqTitle));
  h.faq.forEach(x => fq.append(html('details', '', `<summary>${x.q}</summary><p>${x.a}</p>`)));
  wrap.append(fq);

  const cta = $('section', 'cta-band'); cta.append($('h2', '', h.cta.title), btn(h.cta)); wrap.append(cta);
}

function renderList(wrap, b, all, sec) {
  const tools = sec ? all.filter(t => t.sections.includes(sec.id)) : all;
  const head = $('div', 'page-head');
  head.append($('h1', '', sec ? sec.title : 'All tools'), $('p', 'lead', sec ? sec.description : b.description));
  const bar = $('div', 'tools-bar'), q = $('input'); q.type = 'search'; q.placeholder = b.labels.search; q.setAttribute('aria-label', b.labels.search);
  const chipsEl = $('div', 'chips'), grid = $('div', 'grid');
  bar.append(q, chipsEl); wrap.append(head, bar, grid);
  const filters = [...(sec ? [] : b.sections.map(s => ({ label: s.title, f: t => t.sections.includes(s.id) }))),
    ...[...new Set(tools.flatMap(t => t.tags || []))].sort().map(g => ({ label: g, f: t => (t.tags || []).includes(g) }))];
  let active = null;
  const draw = () => {
    const s = q.value.trim().toLowerCase();
    const list = tools.filter(t => (!active || active.f(t)) && (!s || [t.name, t.description, ...(t.tags || [])].join(' ').toLowerCase().includes(s)));
    grid.replaceChildren(...list.map(t => card(t, b)));
    if (!list.length) grid.append($('p', 'empty', tools.length ? b.labels.empty : b.labels.none));
  };
  const chips = () => chipsEl.replaceChildren(...filters.map(x => {
    const c = $('button', 'chip', x.label); c.setAttribute('aria-pressed', x === active);
    c.onclick = () => { active = active === x ? null : x; chips(); draw(); }; return c;
  }));
  q.oninput = draw; chips(); draw();
  addEventListener('keydown', e => { if (e.key === '/' && document.activeElement !== q) { e.preventDefault(); q.focus(); } });
}

function card(t, b) {
  const c = $('article', 'card');
  const ph = () => html('div', 'thumb ph', mark());
  if (t.image) { const i = $('img', 'thumb'); i.alt = ''; i.loading = 'lazy'; i.src = t.image; i.onerror = () => i.replaceWith(ph()); c.append(i); } else c.append(ph());
  const body = $('div', 'body'), top = $('div', 'top');
  top.append($('h3', '', t.name)); if (t.price) top.append($('span', 'price', t.price));
  body.append(top, $('p', '', t.description));
  if (t.tags && t.tags.length) body.append($('div', 'tags', t.tags.join(', ')));
  const btns = $('div', 'btns');
  [['itchio', 0], ['gumroad', 1]].forEach(([k, m]) => {
    if (!t[k]) return; const a = $('a', 'btn' + (m ? ' main' : ''), b.stores[k] || k);
    a.href = t[k]; a.target = '_blank'; a.rel = 'noopener noreferrer'; btns.append(a);
  });
  body.append(btns); c.append(body); return c;
}
