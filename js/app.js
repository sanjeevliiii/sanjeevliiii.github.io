import { SKILLS, CERTS, EVENTS, WRITING, EMAIL, GMAIL } from './content.js';
import { startGame } from './game.js';
import { startName } from './name.js';
import { startLiquid } from './liquid.js';

const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const root = document.documentElement;
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;

/* ---------- content ---------- */
$('.logo').innerHTML = [...'Sanjeev Kumar'].map((c, i) => `<i aria-hidden="true" style="--i:${i}">${c === ' ' ? '&nbsp;' : c}</i>`).join('');
$$('.mail').forEach(m => { m.innerHTML = [...EMAIL].map(c => `<span>${c}</span>`).join(''); m.setAttribute('aria-label', EMAIL + ', opens Gmail'); });
$$('[data-mail]').forEach(a => { a.href = GMAIL(); a.target = '_blank'; a.rel = 'noopener'; });
$$('.strip div').forEach((d, r) => { const row = SKILLS[r].map(([t, to]) => `<a href="#${to}">${t}</a><i>/</i>`).join(''); d.innerHTML = row + row.replaceAll('<a ', '<a tabindex="-1" aria-hidden="true" ').repeat(3); });
$('#comp').innerHTML = [[0, 'About 45 minutes'], [1, 'Of 1,119 teams'], [2, 'Of 1,007 players']]
  .map(([i, n]) => { const e = EVENTS[i]; return `<li><a href="#ctf" data-peek="${e[4] || ''}"><b>${e[0]}</b><div><h3>${e[1]}</h3><p>${e[2]}</p></div><em>${n}</em></a></li>`; }).join('');
$('#evs').innerHTML = EVENTS.map(([r, t, d, x, img, url, w]) => `<article class="ev up"><b class="${w ? 'w' : ''}">${r}</b><div><h3>${t}</h3><small>${d}</small><p>${x}</p>${url ? `<p><a href="${url}">Read the write-up</a></p>` : ''}</div>${img ? `<button class="shot tiltme" data-zoom="${img}" data-t="${t}"><img src="img/${img}.webp" alt="${t} certificate" loading="lazy"></button>` : '<span></span>'}</article>`).join('');
$$('[data-c]').forEach(b => b.innerHTML = CERTS[b.dataset.c].map(([img, t, d, s, more, dk]) => `<button class="cert tiltme ${dk ? 'dk' : ''}" data-zoom="${img}" data-t="${t}" data-more="${s.replace('...', '.')} ${more}"><img src="img/${img}.webp" alt="" loading="lazy"><div><h3>${t}</h3><small>${d}</small>${s ? `<p>${s}</p><span class="x"><span>${more}</span></span>` : ''}</div></button>`).join(''));
const cats = ['All', ...new Set(WRITING.map(w => w[1]))];
$('.filter').innerHTML = cats.map((c, i) => `<button aria-pressed="${!i}">${c}</button>`).join('');
const list = c => $('#wlist').innerHTML = WRITING.filter(w => c === 'All' || w[1] === c).map((w, i) => `<details ${i ? '' : 'open'}><summary><h3>${w[0]}</h3><small>${w[1]}</small><small>${w[2]}</small></summary><div class="wr"><p><b>The problem</b>${w[3]}</p><p><b>How I solved it</b>${w[4]}</p><p><b>What it taught me</b>${w[5]}</p><a href="${w[6]}">Full write-up on GitHub</a></div></details>`).join('');
list('All');
$('.filter').onclick = e => { const b = e.target.closest('button'); if (!b) return; $$('.filter button').forEach(x => x.setAttribute('aria-pressed', x === b)); list(b.textContent); };

/* ---------- pages ---------- */
const views = $$('.view'), ids = views.map(v => v.id.slice(2));
let now = '', flight = null, busy = 0;
const wipe = $('#wipe'); wipe.innerHTML = [0, 1, 2, 3, 4, 5].map(i => `<i style="--i:${i}"></i>`).join('');
const wait = ms => new Promise(r => setTimeout(r, ms));
function show(id, spot) {
  now = id;
  views.forEach(v => v.classList.toggle('on', v.id === 'v-' + id));
  const tab = { hijack: 'projects', 'night-shift': 'projects', contain: 'projects' }[id] || id;
  $$('nav a').forEach(a => a.getAttribute('href') === '#' + tab ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  const t = $('#v-' + id).dataset.title; document.title = id === 'home' ? t : t + ', Sanjeev Kumar';
  scrollTo({ top: 0, behavior: 'instant' });
  if (spot) $('#' + spot).scrollIntoView({ behavior: 'instant' });
  fitMail(); onScroll();
}
async function route(first) {
  $('#nav').classList.remove('open'); $('#menu').setAttribute('aria-expanded', false); $('#zoom').open && $('#zoom').close();
  let h = location.hash.slice(1), spot = '';
  if (h === 'try') { h = 'home'; spot = 'try'; }
  if (!ids.includes(h)) h = 'home';
  if (h === now) { if (spot) $('#' + spot).scrollIntoView(); else scrollTo({ top: 0 }); return; }
  if (first === true || calm) return show(h, spot);
  const me = ++busy;
  wipe.className = 'a'; await wait(500); if (me !== busy) return;
  show(h, spot); wipe.className = 'b'; await wait(560); if (me === busy) wipe.className = '';
}
addEventListener('hashchange', route);
document.addEventListener('click', e => { const a = e.target.closest('a[href^="#"]'); if (a && a.getAttribute('href') === location.hash) { e.preventDefault(); route(); } });
$('#menu').onclick = () => $('#menu').setAttribute('aria-expanded', $('#nav').classList.toggle('open'));

/* ---------- small things ---------- */
$$('[data-copy]').forEach(b => b.onclick = async () => { const t = b.textContent; try { await navigator.clipboard.writeText(EMAIL); b.textContent = 'Copied'; } catch { b.textContent = EMAIL; } setTimeout(() => b.textContent = t, 2200); });
const go = $('#f-go'), draft = () => { const n = $('#f-name').value.trim(); go.href = GMAIL($('#f-sub').value || 'Hello', $('#f-msg').value + (n ? '\n\n' + n : '')); };
go.target = '_blank'; go.rel = 'noopener'; $$('.form input,.form textarea').forEach(i => i.oninput = draft); draft();
const zoom = $('#zoom');
document.addEventListener('click', e => { const b = e.target.closest('[data-zoom]'); if (b) { $('img', zoom).src = `img/${b.dataset.zoom}.webp`; $('img', zoom).alt = b.dataset.t; $('#zt').textContent = b.dataset.t; $('p', zoom).textContent = b.dataset.more || ''; zoom.showModal(); } else if (e.target === zoom || e.target.id === 'zc') zoom.close(); });
$$('.net .btn').forEach((b, i, all) => b.onclick = () => { b.closest('.net').classList.toggle('after', !!i); all.forEach(x => x.setAttribute('aria-pressed', x === b)); });
function fitMail() { $$('.view.on .mail').forEach(m => { m.style.fontSize = '40px'; m.style.fontStretch = '110%'; const w = m.parentElement.clientWidth - 2 * parseFloat(getComputedStyle(m.parentElement).paddingLeft), s = m.scrollWidth; m.style.fontSize = Math.min(40 * w / s * .985, 170) + 'px'; }); }
$$('.mail').forEach(m => m.addEventListener('pointermove', e => $$('span', m).forEach(s => { const r = s.getBoundingClientRect(), d = Math.exp(-(((e.clientX - r.left - r.width / 2) / 90) ** 2)); s.style.transform = d > .03 ? `translateY(${-d * 16}px) scale(${1 + d * .22})` : ''; s.style.color = d > .35 ? 'var(--cy)' : ''; })));
$$('.mail').forEach(m => m.addEventListener('pointerleave', () => $$('span', m).forEach(s => s.style.cssText = '')));
if (fine && !calm) {
  const peek = $('#peek');
  document.addEventListener('pointermove', e => {
    const t = e.target.closest?.('.tilt,.tiltme');
    if (t) { const r = t.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; t.style.transform = `perspective(1100px) rotateY(${x * 9}deg) rotateX(${-y * 9}deg) scale(1.015)`; if (!t._o) { t._o = 1; t.addEventListener('pointerleave', () => t.style.transform = ''); } }
    const p = e.target.closest?.('[data-peek]'), src = p?.dataset.peek;
    if (src) { $('img', peek).src = `img/${src}.webp`; peek.style.transform = `translate(${Math.min(e.clientX + 30, innerWidth - 350)}px,${Math.min(e.clientY - 110, innerHeight - 240)}px) rotate(3deg)`; }
    peek.style.opacity = src ? 1 : 0;
  });
}
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
$$('.up,.bars').forEach(x => io.observe(x));

/* ---------- home flight ---------- */
const flightEl = $('.flight'), panels = $$('.panel[data-at]').map(el => ({ el, at: el.dataset.at.split(' ').map(Number) })), hero = $('.hero'), prog = $('.prog i');
const smooth = (a, b, x) => { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x); };
let p = 0, target = 0;
const mouse = { x: innerWidth * .5, y: innerHeight * .4, nx: 0, ny: 0, inside: false };
addEventListener('pointermove', e => { mouse.x = e.clientX; mouse.y = e.clientY; mouse.nx = e.clientX / innerWidth * 2 - 1; mouse.ny = e.clientY / innerHeight * 2 - 1; mouse.inside = e.pointerType === 'mouse'; }, { passive: true });
function onScroll() {
  $('header').classList.toggle('solid', now !== 'home' || !flight || scrollY > flightEl.offsetHeight - innerHeight);
  root.classList.toggle('deep', now === 'home' && !!flight && scrollY < flightEl.offsetHeight - innerHeight * .55);
  if (flight) target = Math.min(1, Math.max(0, scrollY / (flightEl.offsetHeight - innerHeight)));
}
addEventListener('scroll', onScroll, { passive: true }); addEventListener('resize', () => { fitMail(); onScroll(); });
function paint() {
  const h = 1 - smooth(.025, .085, p); hero.style.opacity = h; hero.style.visibility = h < .02 ? 'hidden' : 'visible';
  panels.forEach(({ el, at: [a, b] }) => { const o = smooth(a, a + .03, p) * (1 - smooth(b - .025, b, p)); el.style.opacity = o; el.style.visibility = o < .02 ? 'hidden' : 'visible'; el.style.transform = `translateY(${(1 - smooth(a, a + .035, p)) * 60 - smooth(b - .03, b, p) * 60}px)`; });
  prog.style.transform = `scaleY(${p})`;
}
let name;
function loop(t) {
  requestAnimationFrame(loop);
  if (now !== 'home' || document.hidden) return;
  const r = flightEl.getBoundingClientRect(); if (r.bottom < 0) return;
  p += (target - p) * .11; if (Math.abs(target - p) < .00005) p = target;
  paint(); name.frame(t / 1000, p, mouse); flight.frame(t / 1000, p, mouse);
}
async function fly() {
  if (calm) return;
  try {
    const { createScene } = await import('./scene.js');
    await Promise.race([Promise.all([document.fonts.load('800 40px Anybody'), document.fonts.load('600 30px Hanken')]), wait(2500)]);
    flight = createScene($('#gl'), id => location.hash = id);
    $('#v-home').classList.add('fly'); name = startName($('.name.back'), $('.name.front')); onScroll(); p = target; requestAnimationFrame(loop);
  } catch (err) { flight = null; $('#v-home').classList.remove('fly'); console.warn('3D is not available, showing the plain page', err); }
}
route(true);
document.fonts.ready.then(fitMail);
startGame($);
if (!calm) startLiquid($('#liquid'), fine);
fly();
