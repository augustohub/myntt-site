const CONFIG = {
  // myntt-api's waitlist (POST JSON {email, locale, source, website} → 204, bad e-mail → 422); its WAITLIST_ORIGINS must list this site's origin.
  waitlistEndpoint: 'https://myntt-api.onrender.com/v1/waitlist',
};

const EN = {
  'meta.title': 'Myntt · What matters, in any currency',
  'meta.description': 'Myntt follows your salary, your savings or your next trip and shows what each one is worth at today’s rate. For iPhone and Apple Watch.',
  'meta.imageAlt': 'The Myntt app on iPhone, with tracked values in Brazilian reais.',
  'lang.other': 'PT', 'lang.switch': 'Mudar para português',
  skip: 'Skip to content',
  'nav.how': 'How it works', 'nav.widgets': 'Widgets', 'nav.scanner': 'Camera', 'nav.history': 'History', 'nav.pro': 'Pro', 'nav.get': 'Join the list',
  'hero.h1': 'What matters, in any currency',
  'hero.sub': 'Myntt follows your salary, your savings or your next trip and shows what each one is worth at today’s rate.',
  'wait.label': 'Your email', 'wait.ph': 'you@email.com', 'wait.cta': 'Tell me at launch',
  'wait.note': 'Myntt is coming soon to the App Store, for iPhone and Apple Watch.',
  'wait.promise': 'One email on launch day, and that is all.',
  statement: 'Rates move every day. Myntt keeps the amounts that matter to you and shows what each one is worth today, in the app, in widgets and on your wrist.',
  'how.h2': 'Convert it, name it, follow it', 'how.v1': 'Europe trip', 'how.v2': 'Salary', 'how.v3': 'New iPhone',
  'how.p': 'In the app, any conversion can become a tracked value. You give it a name, Myntt picks an icon for it and shows what it is worth with every new rate.',
  'demo.name': 'Give a value a name', 'demo.namePh': 'Trip, salary, iPhone', 'demo.note': 'The icon is drawn in the background of the value’s page, inside the app.',
  'widgets.h2': 'See your values without opening the app',
  'widgets.p': 'Seven widgets for the home screen. One gathers several values at once. Another is a gauge that shows where the rate sits between the period’s low and high.',
  'scanner.h2': 'Point the camera, see the price in your currency',
  'scanner.p': 'The price scanner reads the tag and shows the conversion on top of it. It works in the shop, with one hand.',
  'scanner.pro': 'The price scanner is part of',
  'scanner.note': 'This is a simulation with an example rate. Today’s rate is in the app.',
  'scanner.hint': 'Try it. Move the phone over the prices.', 'scene.shop': 'Shop', 'scene.cafe': 'Coffee shop', 'scene.market': 'Market', 'scene.label': 'Scenes',
  'cam.brl': 'Brazilian real', 'share.title': 'In the app, you share this photo', 'share.p': 'How about sharing Myntt on your social networks? The post is ready, you only publish it.', 'share.native': 'Share the photo', 'share.back': 'Take another', 'share.alt': 'The photo you took, with the converted price',
  'history.h2': 'Is today’s rate above or below average?',
  'history.p': 'In the app, you drag across the chart to read any day, with the period’s low, average and high.',
  'history.note': 'Example history of the US dollar in Brazilian reais, December 2025 to December 2026. It is not today’s rate.',
  'watch.h2': 'Your values on your wrist',
  'watch.p': 'The Apple Watch app brings the same list, in the same order, and the converter. Three complications put the rate, one value or the trend on the watch face.', 'comp.age': '4m ago', 'comp.salary': 'Salary', 'comp.week': 'Last 7 days',
  'alerts.h2': 'Know when the rate hits your number',
  'alerts.p': 'Name the rate you are waiting for. Myntt notifies you when it crosses, with the app closed.',
  'plans.h2': 'Start with Myntt. Go further with', 'plans.lead': 'Six more features, for people who follow the rate closely.',
  'plans.free': 'The converter, tracked values, rate history and two widgets are part of Myntt from day one.',
  'plans.f1': 'Converter', 'plans.f2': 'Tracked values', 'plans.f3': 'Rate history', 'plans.f4': 'Rate and One tracked value widgets',
  'plans.p1': 'Price scanner', 'plans.p1d': 'Point the camera at a tag. The conversion shows up on it.',
  'plans.p2': 'Rate alerts', 'plans.p2d': 'Name the rate you are waiting for. Myntt notifies you when it crosses.',
  'plans.p3': 'Every widget', 'plans.p3d': 'All your values and the rate charts, on the home screen.',
  'plans.p4': 'Apple Watch app', 'plans.p4d': 'Your values on your wrist, and on the watch face.',
  'plans.p5': 'Today’s rate', 'plans.p5d': 'The day’s chart, with a new rate every 15 minutes.',
  'plans.p6': 'Crypto in the converter', 'plans.p6d': 'Bitcoin, Ether and the rest, tracked like any value.',
  'maker.h2': 'Made by one person',
  'maker.p': 'Myntt has no ads and never will. It shows the age of every rate, works offline with the last one it received and speaks eight languages.',
  'close.h2': 'Be the first to know when Myntt launches',
  'foot.line': 'Myntt does not move money. It only shows what your values are worth.',
  'foot.privacy': 'Privacy', 'foot.support': 'Support',
  'alt.home': 'The Myntt home screen with three rates and the values tracked under each', 'alt.chart': 'Widget with the rate and its 7-day chart', 'alt.watchConv': 'The Myntt converter on Apple Watch',
  'alt.detail': 'A tracked value in Myntt, Europe trip, with its airplane icon drawn in the background',
  'alt.stage': 'A simulation of the price scanner over a shop shelf. Press Enter to take the photo when a price is in the reticle.',
  'alt.gauge': 'Gauge widget showing the rate inside its range', 'alt.trend': 'Rate trend widget', 'alt.multi': 'Widget with the rate and two tracked values', 'alt.band': 'Widget with the rate against its average',
  'alt.converter': 'The Myntt converter with 250 US dollars in Brazilian reais',
  'alt.widgets': 'An iPhone home screen with four Myntt widgets',
  'alt.tileRate': 'Rate widget for euro to real', 'alt.tileValue': 'Widget with one tracked value', 'alt.tileScan': 'Scan a price widget', 'alt.tileMulti': 'Widget with every tracked value',
  'alt.scanner': 'The price scanner showing a price tag converted on top of the tag',
  'alt.watch': 'Myntt on Apple Watch, with one tracked value',
  'alt.alertRates': 'Two rate alerts', 'alt.alertValues': 'Two value alerts',
};
const PT_ALT = {
  'lang.switch': 'Switch to English',
  'alt.home': 'A tela inicial do Myntt com três cotações e os valores acompanhados em cada uma', 'alt.chart': 'Widget com a cotação e o gráfico de 7 dias', 'alt.watchConv': 'O conversor do Myntt no Apple Watch',
  'alt.detail': 'Um valor acompanhado no Myntt, Viagem à Europa, com o ícone do avião desenhado no fundo',
  'scene.label': 'Cenas', 'alt.stage': 'Simulação do leitor de preços sobre a prateleira de uma loja. Pressione Enter para tirar a foto quando um preço estiver na mira.', 'share.alt': 'A foto que você tirou, com o preço convertido',
  'alt.gauge': 'Widget medidor com a cotação dentro da faixa do período', 'alt.trend': 'Widget de tendência da cotação', 'alt.multi': 'Widget com a cotação e dois valores acompanhados', 'alt.band': 'Widget com a cotação e a média do período',
  'alt.converter': 'O conversor do Myntt com 250 dólares em reais',
  'alt.widgets': 'A tela de início do iPhone com quatro widgets do Myntt',
  'alt.tileRate': 'Widget de cotação do euro em reais', 'alt.tileValue': 'Widget com um valor acompanhado', 'alt.tileScan': 'Widget Escanear um preço', 'alt.tileMulti': 'Widget com todos os valores acompanhados',
  'alt.scanner': 'O leitor de preços mostrando a etiqueta convertida em cima dela',
  'alt.watch': 'O Myntt no Apple Watch, com um valor acompanhado',
  'alt.alertRates': 'Dois alertas de cotação', 'alt.alertValues': 'Dois alertas de valor',
};
const STR = {
  pt: {
    locale: 'pt-BR', newValue: 'Novo valor', typeAmount: 'Digite um valor', from: 'De', hintTouch: 'Experimente. Toque na foto e incline o celular para apontar a câmera.', shareText: 'Aponte a câmera para um preço e veja quanto ele vale na sua moeda. Conheça o Myntt:',
    above: p => `Neste dia a cotação estava ${p} acima da média do período.`,
    below: p => `Neste dia a cotação estava ${p} abaixo da média do período.`,
    rateOn: d => `Dólar americano em ${d}`, valuesOn: d => `Seus valores em ${d}`,
    low: 'mínima', avg: 'média', high: 'máxima',
    chartLabel: 'Gráfico do dólar americano em reais no último ano. Use as setas para mudar o dia.',
    invalid: 'Confira o e-mail e tente de novo.', sending: 'Enviando…',
    done: 'Pronto. Você recebe um e-mail no dia do lançamento.',
    failed: 'Não foi possível salvar o seu e-mail. Tente de novo em instantes.',
    unwired: 'Esta é uma prévia. A lista ainda não está ligada, então o seu e-mail não foi salvo.',
    hi: /^(importam|hoje)/i,
  },
  en: {
    locale: 'en-US', newValue: 'New value', typeAmount: 'Type an amount', from: 'From', hintTouch: 'Try it. Tap the photo and tilt your phone to point the camera.', shareText: 'Point the camera at a price and see what it is worth in your currency. Meet Myntt:',
    above: p => `On this day the rate was ${p} above the period’s average.`,
    below: p => `On this day the rate was ${p} below the period’s average.`,
    rateOn: d => `US dollar on ${d}`, valuesOn: d => `Your values on ${d}`,
    low: 'low', avg: 'average', high: 'high',
    chartLabel: 'Chart of the US dollar in Brazilian reais over the last year. Use the arrow keys to change the day.',
    invalid: 'Check the email and try again.', sending: 'Sending…',
    done: 'Done. You get one email on launch day.',
    failed: 'Your email could not be saved. Try again in a moment.',
    unwired: 'This is a preview. The list is not connected yet, so your email was not saved.',
    hi: /^(matter|today)/i,
  },
};

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const coarse = matchMedia('(pointer: coarse)').matches;
const NS = 'http://www.w3.org/2000/svg';

// Each language has its own page (/ and /en/, built by tools/build_en.py), so the page's lang decides.
let lang = document.documentElement.lang.startsWith('pt') ? 'pt' : 'en';
let S = STR[lang];
// Every figure on the site comes from this one real day, so they all agree. The site never shows a live rate (owner rule).
const FIXTURE = { date: '2026-12-11', brl: { USD: 5.7373, EUR: 6.2077, GBP: 7.4338, JPY: 0.03559 } };
const rates = FIXTURE.brl;
const TRACKED = [{ pt: 'Salário', en: 'Salary', icon: 'rosette.cash', amount: 3000 }, { pt: 'iPhone novo', en: 'New iPhone', icon: 'smartphone', amount: 1199 }];
let series = [];

const num = (n, d = 2) => new Intl.NumberFormat(S.locale, { minimumFractionDigits: d, maximumFractionDigits: d }).format(n);
const day = (iso, long) => new Intl.DateTimeFormat(S.locale, long ? { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' } : { day: 'numeric', month: 'short', timeZone: 'UTC' }).format(new Date(iso + 'T00:00:00Z'));
const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

/* language */
const PT = {};
$$('[data-i18n]').forEach(el => (PT[el.dataset.i18n] = el.textContent));
$$('[data-i18n-ph]').forEach(el => (PT[el.dataset.i18nPh] = el.placeholder));
Object.assign(PT, PT_ALT);

function applyLang() {
  S = STR[lang];
  const dict = lang === 'pt' ? PT : EN;
  document.documentElement.lang = S.locale;
  $$('[data-i18n]').forEach(el => (el.textContent = dict[el.dataset.i18n]));
  $$('[data-i18n-ph]').forEach(el => (el.placeholder = dict[el.dataset.i18nPh]));
  $$('[data-i18n-alt]').forEach(el => (el.alt = dict[el.dataset.i18nAlt]));
  $$('[data-i18n-aria]').forEach(el => el.setAttribute('aria-label', dict[el.dataset.i18nAria]));
  $$('[data-shot]').forEach(el => {
    const src = `/assets/${lang}/${el.dataset.shot}.webp`;
    if (!el.src.endsWith(src)) el.src = src;
  });
  $('#chart').setAttribute('aria-label', S.chartLabel);
  if (coarse) $('#scan-hint').textContent = S.hintTouch;
  splitReveal();
  renderScan();
  renderFixture();
  renderChartText();
}

/* statement reveal */
let words = [];
function splitReveal() {
  const el = $('#reveal');
  const text = el.textContent;
  el.setAttribute('aria-label', text);
  el.innerHTML = text.split(/\s+/).map(w => `<span class="w${S.hi.test(w) ? ' hi' : ''}" aria-hidden="true">${esc(w)}</span>`).join(' ');
  words = $$('.w', el);
  onScroll();
}
function onScroll() {
  $('.nav').classList.toggle('is-stuck', scrollY > 24);
  if (!words.length) return;
  const r = $('#reveal').getBoundingClientRect();
  const p = (innerHeight * 0.86 - r.top) / (r.height + innerHeight * 0.3);
  const n = Math.round(Math.max(0, Math.min(1, p)) * words.length);
  words.forEach((w, i) => w.classList.toggle('on', reduced || i < n));
}
addEventListener('scroll', onScroll, { passive: true });

/* stickers */
const iconCache = {};
async function setSticker(el, name) {
  if (el.dataset.icon === name) return;
  el.dataset.icon = name;
  iconCache[name] ??= fetch(`/assets/icons/${name}.svg`).then(r => r.text());
  const svg = await iconCache[name];
  if (el.dataset.icon !== name) return;
  el.innerHTML = svg;
  el.classList.remove('swap'); void el.offsetWidth; el.classList.add('swap');
  el.dispatchEvent(new CustomEvent('sticker', { bubbles: true }));
}
$$('[data-sticker]').forEach(el => setSticker(el, el.dataset.sticker));
$$('[data-vicon]').forEach(async el => {
  const name = el.dataset.vicon;
  iconCache[name] ??= fetch(`/assets/icons/${name}.svg`).then(r => r.text());
  el.innerHTML = await iconCache[name];
});
// things that come in when they enter the view: the example values, then the widgets one by one from below
$$('.tiles img, .how-values li').forEach(el => el.style.setProperty('--i', [...el.parentElement.children].indexOf(el)));
$$('.tiles, .how-values').forEach(el => new IntersectionObserver(([e], io) => { if (e.isIntersecting) { el.classList.add('is-in'); io.disconnect(); } }, { threshold: 0.3, rootMargin: '0px 0px -8% 0px' }).observe(el));
// the hero's sticker changes: a trip, a salary, a home, a phone, a course, a car
const HERO_ICONS = ['airplane', 'creditcard', 'house', 'smartphone', 'building.2', 'car', 'laptopcomputer'];
if (!reduced) {
  let heroIcon = 0;
  setInterval(() => { if (!document.hidden) setSticker($('.hero-sticker'), HERO_ICONS[++heroIcon % HERO_ICONS.length]); }, 4200);
}


/* figures and small charts that come from the fixture */
function sparkPath(n, w, h, pad = 2) {
  const pts = series.slice(-n).map(d => d[1]);
  if (pts.length < 2) return '';
  const min = Math.min(...pts), max = Math.max(...pts);
  return pts.map((v, i) => `${i ? 'L' : 'M'}${(i / (pts.length - 1) * w).toFixed(1)} ${(pad + (1 - (v - min) / (max - min || 1)) * (h - pad * 2)).toFixed(1)}`).join('');
}
function renderFixture() {
  const change = n => {
    if (series.length <= n) return '';
    const p = series.at(-1)[1] / series.at(-1 - n)[1] - 1;
    return `${p >= 0 ? '▲' : '▼'} ${num(Math.abs(p) * 100)}%`;
  };
  const fx = { s1: `${num(2400)} EUR`, s2: `${num(TRACKED[0].amount)} USD`, s3: `${num(TRACKED[1].amount)} USD`, v1: num(2400 * rates.EUR), v2: num(TRACKED[0].amount * rates.USD), v3: num(TRACKED[1].amount * rates.USD), usd: num(rates.USD, 4), usd2: num(rates.USD), salary: num(TRACKED[0].amount * rates.USD), tag: num(89.9 * rates.EUR), d1: change(1), d7: change(5) };
  $$('[data-fx]').forEach(el => (el.textContent = fx[el.dataset.fx]));
  $$('[data-spark]').forEach(svg => {
    const [, , w, h] = svg.getAttribute('viewBox').split(' ').map(Number), line = sparkPath(+svg.dataset.spark, w, h, 'area' in svg.dataset ? 24 : 2);
    if (!line) return;
    svg.innerHTML = ('area' in svg.dataset ? `<path d="${line}L${w} ${h}L0 ${h}Z" fill="rgba(77,209,165,.13)"/><path d="${line}L${w} ${h}L0 ${h}Z" fill="url(#hatch)" opacity=".8"/>` : '') + `<path d="${line}" fill="none" stroke="#4DD1A5" stroke-width="2" stroke-linejoin="round" vector-effect="non-scaling-stroke"/>`;
  });
}

/* charts */
function pathFor(w, h, top, bottom) {
  const vals = series.map(d => d[1]);
  const min = Math.min(...vals), max = Math.max(...vals);
  const x = i => (i / (series.length - 1)) * w;
  const y = v => top + (1 - (v - min) / (max - min)) * (h - top - bottom);
  const line = series.map((d, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)} ${y(d[1]).toFixed(1)}`).join('');
  return { line, area: `${line}L${w} ${h}L0 ${h}Z`, x, y };
}
let chart = null, cursor = -1;
function drawChart() {
  const svg = $('#chart');
  const w = svg.clientWidth, h = svg.clientHeight;
  if (!w || !series.length) return;
  const p = pathFor(w, h, 24, 56);
  const avg = series.reduce((s, d) => s + d[1], 0) / series.length;
  svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
  svg.innerHTML = `<path d="${p.area}" fill="#1F2226"/><g class="c-area" mask="url(#fade)"><path d="${p.area}" fill="rgba(77,209,165,.13)"/><path d="${p.area}" fill="url(#hatch)" opacity=".8"/></g>
    <line x1="0" x2="${w}" y1="${p.y(avg)}" y2="${p.y(avg)}" stroke="rgba(241,240,234,.42)" stroke-dasharray="2 6"/>
    <path class="c-path" d="${p.line}" fill="none" stroke="#4DD1A5" stroke-width="2" stroke-linejoin="round"/>
    <line id="c-line" y1="0" y2="${h}" stroke="rgba(241,240,234,.5)"/><circle id="c-dot" r="6" fill="#4DD1A5" stroke="#111316" stroke-width="3"/>`;
  chart = { p, avg, w };
  svg.style.setProperty('--len', Math.ceil($('.c-path', svg).getTotalLength()));
  setCursor(cursor < 0 ? Math.max(0, series.findIndex(d => d[0] === FIXTURE.date)) : cursor);
}
function setCursor(i) {
  if (!chart) return;
  cursor = Math.max(0, Math.min(series.length - 1, i));
  const [, v] = series[cursor];
  const x = chart.p.x(cursor);
  $('#c-line').setAttribute('x1', x); $('#c-line').setAttribute('x2', x);
  $('#c-dot').setAttribute('cx', x); $('#c-dot').setAttribute('cy', chart.p.y(v));
  renderChartText();
}
// A figure whose digits roll when it changes, as in the app: up when it grows, down when it falls.
function roll(el, text, value) {
  const prev = el._text || '', dir = el._value == null || value >= el._value ? 'up' : 'down';
  el._text = text; el._value = value;
  if (reduced || !prev || el.children.length !== text.length) { el.innerHTML = [...text].map(ch => `<span>${ch}</span>`).join(''); return; }
  [...text].forEach((ch, i) => {
    if (ch === prev[i]) return;
    const s = document.createElement('span'); s.textContent = ch; s.className = dir;
    el.children[i].replaceWith(s);
  });
}
let valuesLang = null;
function renderChartText() {
  if (!chart) return;
  const [iso, v] = series[cursor];
  const vals = series.map(d => d[1]);
  const diff = v / chart.avg - 1;
  $('#c-date').textContent = S.rateOn(day(iso, true));
  roll($('#c-rate-n'), num(v, 4), v);
  $('#c-sentence').textContent = (diff >= 0 ? S.above : S.below)(`${num(Math.abs(diff) * 100)}%`);
  $('#c-values-title').textContent = S.valuesOn(day(iso));
  if (valuesLang !== lang) {
    valuesLang = lang;
    $('#c-values').innerHTML = TRACKED.map(t => `<li><span class="v-name">${t[lang]}</span><span class="v-src">US$ ${num(t.amount)}</span><span class="v-out"><small>R$</small><span class="roll"></span></span></li>`).join('');
  }
  $$('#c-values .roll').forEach((el, i) => roll(el, num(TRACKED[i].amount * v), v));
  $('#c-stats').innerHTML = [[S.low, Math.min(...vals)], [S.avg, chart.avg], [S.high, Math.max(...vals)]].map(([l, n]) => `<dt>${l}</dt><dd>${num(n, 4)}</dd>`).join('');
}
new IntersectionObserver(([e], io) => {
  if (!e.isIntersecting) return;
  e.target.classList.add('is-in'); io.disconnect();
  setTimeout(() => e.target.classList.add('is-done'), 2600);
}, { threshold: 0.3 }).observe($('#chart'));
const chartEl = $('#chart');
const scrub = e => { const r = chartEl.getBoundingClientRect(); setCursor(Math.round(((e.clientX - r.left) / r.width) * (series.length - 1))); };
chartEl.addEventListener('pointermove', scrub);
chartEl.addEventListener('pointerdown', scrub);
chartEl.addEventListener('keydown', e => {
  const step = { ArrowLeft: -1, ArrowRight: 1, PageUp: -20, PageDown: 20 }[e.key];
  if (e.key === 'Home') setCursor(0); else if (e.key === 'End') setCursor(series.length - 1); else if (step) setCursor(cursor + step); else return;
  e.preventDefault();
});

/* banknote paper */
function paper(c) {
  const ctx = c.getContext('2d');
  // As in the app's value detail: the paper lines never touch the sticker. Its inside is empty and a halo keeps them off its outline.
  const sticker = c.parentElement.querySelector(':scope > .sticker');
  let w = 0, h = 0, visible = true, t = 0, last = 0, ko = null;
  const knock = () => {
    const svg = sticker && sticker.querySelector('svg');
    if (!svg || !w) return;
    const sr = { left: sticker.offsetLeft, top: sticker.offsetTop, width: sticker.offsetWidth, height: sticker.offsetHeight }, cr = { left: c.offsetLeft, top: c.offsetTop };
    if (!sr.width) { ko = null; return; }
    const [, , vw, vh] = svg.getAttribute('viewBox').split(' ').map(Number);
    const scale = Math.min(sr.width / vw, sr.height / vh), halo = 7;
    const name = sticker.dataset.icon, img = new Image();
    img.onload = () => { if (sticker.dataset.icon === name) { ko = { img, x: sr.left - cr.left + sr.width / 2, y: sr.top - cr.top + sr.height / 2, w: vw * scale, h: vh * scale, turn: name === 'airplane' ? -Math.PI / 2 : 0 }; if (reduced) frame(0, true); } };
    const pad = halo / scale + 1, body = svg.innerHTML;
    img.src = 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${-pad} ${-pad} ${vw + pad * 2} ${vh + pad * 2}" width="${(vw + pad * 2) * scale}" height="${(vh + pad * 2) * scale}" fill="#000" stroke="#000" stroke-width="${(1.4 + halo * 2) / scale}" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`);
  };
  const size = () => {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    w = c.clientWidth; h = c.clientHeight;
    c.width = w * dpr; c.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    knock();
    frame(0, true);
  };
  const frame = (now, once) => {
    if (!once) requestAnimationFrame(frame);
    if (!visible && !once) return;
    if (!once && now - last < 33) return;
    // A one-off redraw (on resize, which phones fire whenever the toolbar hides or shows during a scroll)
    // keeps the clock as it is. The step is capped, so time spent off screen does not make the lines jump either.
    if (!once) { t += Math.min(now - last, 100) / 1000; last = now; }
    ctx.clearRect(0, 0, w, h);
    ctx.lineWidth = 0.7;
    ctx.strokeStyle = 'rgba(241,240,234,.11)';
    const rowsN = Math.ceil((h * 0.8) / 11);
    for (let r = 0; r < rowsN; r++) {
      const y0 = r * 11 - 8;
      ctx.beginPath();
      for (let x = -10; x <= w + 10; x += 14) {
        const y = y0 + Math.sin(x / 190 + r * 0.16 + t * 0.22) * 13 + Math.sin(x / 67 - r * 0.09 - t * 0.13) * 4;
        x < 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
    if (ko) {
      const pad = (ko.img.width - ko.w) / 2;
      ctx.save();
      ctx.globalCompositeOperation = 'destination-out';
      ctx.translate(ko.x, ko.y); ctx.rotate(ko.turn);
      ctx.drawImage(ko.img, -ko.w / 2 - pad, -ko.h / 2 - pad, ko.img.width, ko.img.height);
      ctx.restore();
    }
  };
  new IntersectionObserver(([e]) => (visible = e.isIntersecting)).observe(c);
  addEventListener('resize', size);
  c.parentElement.addEventListener('sticker', e => { if (e.target === sticker) knock(); });
  size();
  if (!reduced) requestAnimationFrame(frame);
}

/* waitlist */
$$('[data-wait]').forEach(form => {
  const msg = $('.wait-msg', form), input = $('input[name=email]', form), trap = $('input[name=website]', form);
  form.addEventListener('submit', async e => {
    e.preventDefault();
    form.classList.remove('is-error', 'is-done');
    const say = (text, cls) => { msg.removeAttribute('data-i18n'); msg.textContent = text; if (cls) form.classList.add(cls); };
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(input.value.trim())) { say(S.invalid, 'is-error'); input.focus(); return; }
    if (!CONFIG.waitlistEndpoint) { say(S.unwired, 'is-error'); return; }
    say(S.sending);
    try {
      const res = await fetch(CONFIG.waitlistEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email: input.value.trim(), locale: S.locale, source: form.dataset.wait, website: trap.value }) });
      if (res.status === 422) { say(S.invalid, 'is-error'); input.focus(); return; }
      if (!res.ok) throw new Error(res.status);
      input.value = ''; say(S.done, 'is-done');
    } catch { say(S.failed, 'is-error'); }
  });
});

/* scanner simulation */
// Each scene: the photo, its price tags as [x, y, EUR] in image space, the hit tolerance, the camera zoom,
// and how far below the aim point the phone is held (a board on a wall is read from below).
const SCENES = [
  { src: '/assets/shop.webp', tags: [[0.155, 0.548, 24.5], [0.348, 0.812, 89.9], [0.801, 0.689, 12]], tol: [0.05, 0.04], zoom: 1.7, off: 0, cmax: 1 },
  { src: '/assets/cafe.webp', tags: [[0.592, 0.405, 2.2], [0.592, 0.456, 3.5], [0.592, 0.508, 4.2]], tol: [0.045, 0.022], zoom: 1.25, off: 0.1, cmax: 0.7 },
  { src: '/assets/market.webp', tags: [[0.134, 0.392, 1.8], [0.516, 0.419, 3.5], [0.869, 0.439, 6.9]], tol: [0.06, 0.05], zoom: 1.2, off: 0.12, cmax: 0.7 },
];
// the first scene is the stage's own background; the others load only when the scanner comes near,
// so their photos never compete with the top of the page
const loadScene = s => { if (!s.img) { s.img = new Image(); s.img.src = s.src; } return s.img; };
loadScene(SCENES[0]);
new IntersectionObserver(([e], io) => { if (e.isIntersecting) { SCENES.forEach(loadScene); io.disconnect(); } }, { rootMargin: '100% 0px' }).observe($('#scanner'));
let scene = SCENES[0], TAGS = scene.tags;
const stage = $('#stage'), stageBg = $('#stage-bg'), lens = $('#lens'), view = $('#lens-view'), share = $('#share');
const screenEl = $('.lens-screen');
// the stacked edges that give a device its depth, placed behind it
function addEdges(device) {
  for (let n = 20; n >= 1; n--) { const e = document.createElement('i'); e.className = 'edge'; e.style.setProperty('--n', n); device.before(e); }
}
function buildDevice(host, screen) {
  const device = document.createElement('div'); device.className = 'device';
  const glass = document.createElement('div'); glass.className = 'glass';
  const punch = document.createElement('span'); punch.className = 'punch';
  glass.append(screen, punch); device.append(glass); host.append(device);
  addEdges(device);
}
buildDevice(lens, screenEl);
const sim = { x: 0.348, y: 0.78, tx: 0.348, ty: 0.812, hit: -1, scroll: 0.5, user: false, tour: 1, t: 0, u: 0.348, v: 0.812, gyro: null };
const DEPTH = 1.2;
function renderScan() {
  $('#cam-rate').textContent = `1 EUR = R$ ${num(rates.EUR, 4)}`;
  if (sim.hit < 0) return;
  const eur = TAGS[sim.hit][2];
  $('#callout-val').innerHTML = `<small>R$</small>${num(eur * rates.EUR)}`;
  $('#callout-src').textContent = `${S.from}: ${num(eur)} EUR`;
}
const stageY = v => (v * DEPTH - 0.5 * sim.scroll * (DEPTH - 1)) / (1 + 0.5 * (DEPTH - 1));
function simFrame(now) {
  requestAnimationFrame(simFrame);
  const r = stage.getBoundingClientRect();
  if (r.bottom < 0 || r.top > innerHeight || !r.width || !share.hidden) return;
  if (!sim.user) {
    if (now - sim.t > 4400) { sim.t = now; sim.tour = (sim.tour + 1) % TAGS.length; }
    // where on the stage a tag sits right now: the photo also moves with the scroll
    sim.tx = TAGS[sim.tour][0]; sim.ty = stageY(TAGS[sim.tour][1]);
  }
  const k = reduced ? 1 : sim.user ? 0.07 : 0.028;
  const dx = sim.tx - sim.x, dy = sim.ty - sim.y;
  sim.x += dx * k; sim.y += dy * k;
  // the shop sits behind the phone: it drifts against the pointer
  const bw = r.width * DEPTH, bh = r.height * DEPTH;
  const bx = (r.width - bw) * sim.x, by = (r.height - bh) * Math.max(0, Math.min(1, sim.y * 0.5 + sim.scroll * 0.5));
  stageBg.style.backgroundSize = `${bw}px ${bh}px`;
  stageBg.style.backgroundPosition = `${bx}px ${by}px`;
  const lw = lens.offsetWidth, lh = lens.offsetHeight, sw = screenEl.offsetWidth, sh = screenEl.offsetHeight;
  const px = Math.max(0.2, Math.min(0.8, sim.x)) * r.width - lw / 2, py = Math.max(lh / 2 + 6, Math.min(sim.y + scene.off, Math.max(scene.cmax, sim.y)) * r.height) - lh / 2;
  lens.style.setProperty('--x', `${px}px`); lens.style.setProperty('--y', `${py}px`);
  lens.style.setProperty('--ry', `${(sim.x - 0.5) * 26 + dx * 110}deg`);
  lens.style.setProperty('--rx', `${(0.5 - sim.y) * 12 - dy * 80}deg`);
  lens.style.setProperty('--glare', `${(sim.x - 0.5) * 70 + dx * 220}%`);
  // what the camera sees: the point of the photo under the aim, closer, and never past the photo's edges
  const ZOOM = scene.zoom, vw = bw * ZOOM, vh = bh * ZOOM;
  const hu = sw / (2 * vw), hv = sh / (2 * vh);
  sim.u = Math.max(hu, Math.min(1 - hu, sim.x)); sim.v = Math.max(hv, Math.min(1 - hv, (sim.y * r.height - by) / bh));
  view.style.backgroundSize = `${vw}px ${vh}px`;
  view.style.backgroundPosition = `${sw / 2 - sim.u * vw}px ${sh / 2 - sim.v * vh}px`;
  sim.frame = { sw, sh, scale: vw };
  let hit = -1, best = 1;
  TAGS.forEach(([x, y], i) => {
    const ex = Math.abs(x - sim.u) / scene.tol[0], ey = Math.abs(y - sim.v) / scene.tol[1];
    if (ex < 1 && ey < 1 && ex + ey < best + 1) { best = ex + ey - 1; hit = i; }
  });
  if (hit !== sim.hit) { sim.hit = hit; lens.classList.toggle('is-hit', hit >= 0); stage.classList.toggle('is-hit', hit >= 0); renderScan(); }
}
const simMove = e => {
  if (e.pointerType === 'touch' && sim.gyro) return;
  const r = stage.getBoundingClientRect(); sim.user = true;
  sim.tx = (e.clientX - r.left) / r.width; sim.ty = (e.clientY - r.top) / r.height;
};
stage.addEventListener('pointermove', simMove);
stage.addEventListener('pointerleave', () => { if (!sim.gyro) { sim.user = false; sim.t = performance.now(); } });

// tilt the visitor's own phone to point the camera
async function startGyro() {
  if (sim.gyro !== null || !('DeviceOrientationEvent' in window)) return;
  sim.gyro = false;
  try {
    if (typeof DeviceOrientationEvent.requestPermission === 'function' && (await DeviceOrientationEvent.requestPermission()) !== 'granted') return;
  } catch { return; }
  let base = null;
  addEventListener('deviceorientation', e => {
    if (e.gamma == null || e.beta == null) return;
    base ??= { g: e.gamma, b: e.beta };
    sim.gyro = true; sim.user = true;
    sim.tx = Math.max(0.08, Math.min(0.92, 0.5 + (e.gamma - base.g) / 44));
    const mid = TAGS.reduce((s, t) => s + t[1], 0) / TAGS.length;
    sim.ty = Math.max(0.05, Math.min(0.92, mid + (e.beta - base.b) / 50));
  });
}

// the photo: what the camera saw, the conversion, signed with the rate and the wordmark
const markImg = new Image();
markImg.src = 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="86 426 852 172" width="852" height="172">${$('#wordmark').innerHTML}</svg>`);
const flagImg = new Image(); flagImg.src = '/assets/icons/flag-br.svg';
let photoUrl = null, photoFile = null;
async function takePhoto() {
  if (sim.hit < 0 || !sim.frame || !share.hidden) return;
  lens.classList.remove('is-shot'); void lens.offsetWidth; lens.classList.add('is-shot');
  await document.fonts.ready;
  const W = 900, H = Math.round(W * sim.frame.sh / sim.frame.sw), q = W / 100;
  const cv = document.createElement('canvas'); cv.width = W; cv.height = H;
  const g = cv.getContext('2d'), shopImg = loadScene(scene);
  g.fillStyle = '#08090B'; g.fillRect(0, 0, W, H);
  const sW = sim.frame.sw / sim.frame.scale * shopImg.naturalWidth, sH = sim.frame.sh / sim.frame.scale * shopImg.naturalHeight;
  const sX = sim.u * shopImg.naturalWidth - sW / 2, sY = sim.v * shopImg.naturalHeight - sH / 2, f = W / sW;
  g.drawImage(shopImg, -sX * f, -sY * f, shopImg.naturalWidth * f, shopImg.naturalHeight * f);
  const scrim = g.createLinearGradient(0, 0, 0, 34 * q); scrim.addColorStop(0, 'rgba(8,9,11,.7)'); scrim.addColorStop(1, 'rgba(8,9,11,0)'); g.fillStyle = scrim; g.fillRect(0, 0, W, 34 * q);
  // callout
  const eur = TAGS[sim.hit][2], value = num(eur * rates.EUR);
  g.font = `700 ${8 * q}px Poppins`; const vw = g.measureText(value).width;
  g.font = `700 ${4.6 * q}px Poppins`; const symW = g.measureText('R$').width + 1.4 * q;
  const ret = 0, rs = 1;
  const cw = 46 * q, ch = 24 * q, cx = Math.min(27 * q + ret, 50 * q), cy = H / 2 - 14.7 * q * rs - 5 * q - ch;
  g.fillStyle = 'rgba(31,34,38,.96)'; g.beginPath(); g.roundRect(cx, cy, cw, ch, 4.4 * q); g.fill();
  g.beginPath(); g.moveTo(50 * q + ret - 2.4 * q, cy + ch - 1); g.lineTo(50 * q + ret + 2.4 * q, cy + ch - 1); g.lineTo(50 * q + ret, cy + ch + 2.4 * q); g.fill();
  g.drawImage(flagImg, cx + 4 * q, cy + 3.4 * q, 4.4 * q, 4.4 * q);
  g.textBaseline = 'alphabetic';
  g.fillStyle = 'rgba(241,240,234,.68)'; g.font = `500 ${3.6 * q}px Archivo`; g.fillText('BRL', cx + 10 * q, cy + 7 * q);
  g.font = `700 ${4.6 * q}px Poppins`; g.fillStyle = 'rgba(241,240,234,.6)'; g.fillText('R$', cx + 4 * q, cy + 15.8 * q);
  g.font = `700 ${8 * q}px Poppins`; g.fillStyle = '#F1F0EA'; g.fillText(value, cx + 4 * q + symW, cy + 15.8 * q);
  g.font = `500 ${3.4 * q}px Archivo`; g.fillStyle = 'rgba(241,240,234,.68)'; g.fillText(`${S.from}: ${num(eur)} EUR`, cx + 4 * q, cy + 20.8 * q);
  // footer: black scrim, rate badge, wordmark
  const grad = g.createLinearGradient(0, H - 42 * q, 0, H); grad.addColorStop(0, 'rgba(0,0,0,0)'); grad.addColorStop(1, 'rgba(0,0,0,.82)');
  g.fillStyle = grad; g.fillRect(0, H - 42 * q, W, 42 * q);
  const rate = `1 EUR = R$ ${num(rates.EUR, 4)}`;
  g.font = `600 ${3.6 * q}px Poppins`; const rw = g.measureText(rate).width;
  g.fillStyle = 'rgba(31,34,38,.92)'; g.beginPath(); g.roundRect(5 * q, H - 16 * q, rw + 7 * q, 8.6 * q, 4.3 * q); g.fill();
  g.fillStyle = '#F1F0EA'; g.fillText(rate, 8.5 * q, H - 10.4 * q);
  const mw = 24 * q; g.drawImage(markImg, W - 5 * q - mw, H - 14.6 * q, mw, mw * 172 / 852);
  const blob = await new Promise(res => cv.toBlob(res, 'image/jpeg', 0.9));
  if (photoUrl) URL.revokeObjectURL(photoUrl);
  photoUrl = URL.createObjectURL(blob);
  photoFile = new File([blob], 'myntt.jpg', { type: 'image/jpeg' });
  $('#share-img').src = photoUrl;
  const text = encodeURIComponent(`${S.shareText} ${location.origin}${location.pathname}`);
  $('#share-x').href = `https://x.com/intent/post?text=${text}`;
  $('#share-wa').href = `https://wa.me/?text=${text}`;
  $('#share-th').href = `https://www.threads.net/intent/post?text=${text}`;
  $('#share-native').hidden = !(navigator.canShare && navigator.canShare({ files: [photoFile] }));
  setTimeout(() => { share.hidden = false; ($('#share-native').hidden ? $('#share-x') : $('#share-native')).focus(); }, 320);
}
stage.addEventListener('click', e => {
  if (e.target.closest('.share')) return;
  if (coarse && sim.gyro === null) { startGyro(); if (sim.hit < 0) return; }
  takePhoto();
});
stage.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target === stage) { e.preventDefault(); takePhoto(); } });
$('#share-native').addEventListener('click', () => navigator.share({ files: [photoFile], text: S.shareText, url: location.href }).catch(() => {}));
$('#share-back').addEventListener('click', () => { share.hidden = true; sim.t = performance.now(); stage.focus(); });
// scenes: the pinned section changes scene as the page scrolls; the chips do the same by hand
const scanner = $('#scanner'), sceneBtns = $$('[data-scene]');
let sceneIdx = 0;
const pinned = () => getComputedStyle($('.scan-grid')).position === 'sticky';
function setScene(i) {
  if (i === sceneIdx) return;
  sceneIdx = i;
  sceneBtns.forEach((b, n) => b.setAttribute('aria-pressed', n === i));
  share.hidden = true;
  stage.classList.add('is-swap');
  setTimeout(() => {
    scene = SCENES[i]; TAGS = scene.tags;
    stageBg.style.backgroundImage = `url(${scene.src})`;
    view.style.backgroundImage = `url(${scene.src})`;
    sim.hit = -1; lens.classList.remove('is-hit'); stage.classList.remove('is-hit');
    sim.tour = 0; sim.t = performance.now(); sim.user = false; [sim.tx, sim.ty] = TAGS[0];
    stage.classList.remove('is-swap');
  }, reduced ? 0 : 480);
}
const scanGrid = $('.scan-grid'), scanText = $('.scan-grid .feature-text');
function sceneFromScroll() {
  if (!pinned()) { stage.style.translate = scanText.style.translate = ''; return; }
  const r = scanner.getBoundingClientRect(), span = r.height - innerHeight;
  if (span <= 0) return;
  const at = Math.max(0, Math.min(0.9999, -r.top / span)) * SCENES.length, i = Math.floor(at);
  // the photo and the stage keep moving with the scroll, so the pinned section never looks stuck
  sim.scroll = at - i;
  // the text and the stage drift at two speeds, so every turn of the wheel moves something
  const p = at / SCENES.length, slack = scanGrid.clientHeight - 72 - scanText.offsetHeight;
  stage.style.translate = `0 ${((0.5 - p) * 110).toFixed(1)}px`;
  scanText.style.translate = `0 ${((0.5 - p) * 2 * Math.max(40, Math.min(150, slack / 2 - 8))).toFixed(1)}px`;
  setScene(i);
}
addEventListener('scroll', sceneFromScroll, { passive: true });
addEventListener('resize', sceneFromScroll);
sceneBtns.forEach((b, i) => b.addEventListener('click', () => {
  if (!pinned()) return setScene(i);
  const span = scanner.offsetHeight - innerHeight;
  scrollTo({ top: scanner.offsetTop + span * (i + 0.5) / SCENES.length, behavior: reduced ? 'auto' : 'smooth' });
}));
requestAnimationFrame(simFrame);

/* every phone is the same drawn device: a body with edges, a punch-hole camera and a gloss */
for (const img of $$('img.phone')) {
  const host = document.createElement('div');
  host.className = img.className; img.removeAttribute('class');
  if (img.dataset['3d'] !== undefined) { host.dataset['3d'] = img.dataset['3d']; delete img.dataset['3d']; }
  img.replaceWith(host);
  buildDevice(host, img);
  const gloss = document.createElement('div'); gloss.className = 'gloss';
  host.append(gloss);
}
for (const host of $$('.phone[data-screens]')) {
  addEdges($('.device', host));
  const gloss = document.createElement('div'); gloss.className = 'gloss';
  host.append(gloss);
}

/* the intro phone stays while its three texts pass; each text brings its screen, the way iOS moves between them */
const introPhone = $('#intro-phone'), introSteps = $$('.intro-step'), introStick = $('.intro-stick');
function introStep() {
  let s = 0;
  if (getComputedStyle(introStick).position === 'sticky') introSteps.forEach((el, i) => { if (el.getBoundingClientRect().top < innerHeight * 0.5) s = i; });
  if (introPhone.dataset.step !== String(s)) introPhone.dataset.step = s;
}
addEventListener('scroll', introStep, { passive: true });
addEventListener('resize', introStep);
// its other two screens wait for the page: where the phone is pinned they are fetched right after it loads,
// so they are ready before the first text passes; on a narrow screen the phone never changes screen
addEventListener('load', () => {
  if (getComputedStyle(introStick).position === 'sticky') $$('img[loading="lazy"]', introPhone).forEach(i => (i.loading = 'eager'));
});

/* phones turn in 3D with the scroll */
const phones = $$('.phone[data-3d]');
function turnPhones() {
  if (reduced) return;
  for (const el of phones) {
    if (el.dataset['3d'] === 'intro') {
      const ir = $('#intro').getBoundingClientRect(), span = Math.max(1, ir.height - innerHeight);
      const p = Math.max(-0.25, Math.min(1.25, -ir.top / span));
      // it turns straight while it stays pinned; on a narrow screen nothing pins it, so it stays straight
      const left = getComputedStyle(introStick).position === 'sticky' ? 1 - Math.max(0, Math.min(1, p / 0.72)) : 0;
      el.style.setProperty('--turn', (-11 * left).toFixed(2));
      el.style.setProperty('--tip', (2.5 * left).toFixed(2));
      continue;
    }
    const r = el.getBoundingClientRect();
    if (r.bottom < -200 || r.top > innerHeight + 200) continue;
    const c = Math.max(-1, Math.min(1, (r.top + r.height / 2 - innerHeight / 2) / innerHeight));
    const side = r.left + r.width / 2 > innerWidth / 2 ? -1 : 1;
    const amp = 18;
    el.style.setProperty('--turn', (c * amp * side).toFixed(2));
    el.style.setProperty('--tip', (c * 8).toFixed(2));
  }
}
addEventListener('scroll', turnPhones, { passive: true });
addEventListener('resize', turnPhones);

/* boot */
applyLang();
$$('canvas.paper').forEach(paper);
turnPhones();
introStep();
let rz;
addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(drawChart, 120); });
fetch('/assets/usd-brl.json').then(r => r.json()).then(d => { series = d; drawChart(); renderFixture(); }).catch(() => {});
