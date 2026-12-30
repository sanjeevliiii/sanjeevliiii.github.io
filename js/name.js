// The big name. Each letter's width follows the cursor, and each line always fills the same space.
const LINES = ['SANJEEV', 'KUMAR'], FRONT = [[1, 3, 5], [2]], STOPS = [50, 75, 100, 125, 150], LH = .8;
export function startName(back, front) {
  const probe = document.createElement('span'); probe.style.cssText = 'font-size:200px;visibility:hidden'; back.append(probe);
  const widths = {};
  for (const c of new Set(LINES.join(''))) { probe.textContent = c; widths[c] = STOPS.map(s => { probe.style.fontStretch = s + '%'; return probe.getBoundingClientRect().width / 200; }); }
  probe.remove();
  const width = (c, w) => { const i = Math.min(3, Math.max(0, Math.floor((w - 50) / 25))), f = (w - STOPS[i]) / 25; return widths[c][i] * (1 - f) + widths[c][i + 1] * f; };
  const letters = LINES.map((l, r) => [...l].map((c, i) => { const inFront = FRONT[r].includes(i), el = document.createElement('span'); el.textContent = c; (inFront ? front : back).append(el); return { c, el, inFront, w: 60, x: 0, k: 0 }; }));
  let fs = 0, W = 0, H = 0, T = 0, x0 = 0, y0 = 0, start = performance.now() / 1000;
  const sum = (l, w) => [...l].reduce((s, c) => s + width(c, w), 0);
  function size() {
    W = innerWidth; H = back.clientHeight;
    const pad = Math.max(W * .05, 20), full = W - 2 * pad, room = H * (W < 821 ? .5 : .56);
    fs = Math.min(full / sum(LINES[0], W < 821 ? 62 : 96), room / (2 * LH));
    T = Math.min(full, fs * sum(LINES[0], 138), fs * sum(LINES[1], 146));
    x0 = (W - T) / 2; y0 = 76 + Math.max(0, (H * (W < 821 ? .56 : .66) - 76 - 2 * LH * fs) / 2) - fs * .1;
    letters.flat().forEach(l => l.el.style.fontSize = fs + 'px');
  }
  size(); addEventListener('resize', size);
  return { frame(t, p, m) {
    const e = Math.min(1, Math.max(0, (p - .008) / .085)), hide = e >= 1;
    back.style.visibility = front.style.visibility = hide ? 'hidden' : 'visible'; if (hide) return;
    const fade = 1 - Math.max(0, (e - .3) / .7); back.style.opacity = fade; front.style.opacity = fade;
    const age = t - start;
    letters.forEach((row, r) => {
      const cy = y0 + (r + .5) * LH * fs, near = m.inside ? Math.exp(-(((m.y - cy) / (fs * .75)) ** 2)) : 0;
      row.forEach((l, i) => { const d = m.x - (l.x + l.adv / 2 || 0); l.want = 62 * near * Math.exp(-((d / (fs * .8)) ** 2)) + 13 * Math.sin(t * 1.1 + i * .9 + r * 1.7); l.k += (l.want - l.k) * .12; });
      let lo = -60, hi = 200; const clamp = v => Math.min(150, Math.max(50, v));
      for (let n = 0; n < 12; n++) { const mid = (lo + hi) / 2; row.reduce((s, l) => s + width(l.c, clamp(mid + l.k)), 0) * fs > T ? hi = mid : lo = mid; }
      let x = x0;
      row.forEach((l, i) => {
        l.w = clamp(lo + l.k); l.adv = width(l.c, l.w) * fs; l.x = x; x += l.adv;
        const inn = 1 - Math.min(1, Math.max(0, (age - i * .07 - r * .18) / .9)), drop = inn ** 3;
        const cx = (l.x + l.adv / 2 - W / 2) / W, dy = (cy - H * .42) / H, far = l.inFront ? 1.7 : .8, k = e * e;
        l.el.style.fontStretch = l.w.toFixed(1) + '%';
        l.el.style.transform = `translate(${(l.x + cx * W * 1.5 * k * far).toFixed(1)}px,${(y0 + r * LH * fs + dy * H * 1.4 * k * far + drop * H * .5 * (r ? 1 : -1)).toFixed(1)}px) scale(${(1 + k * far * 1.5).toFixed(3)})`;
      });
    });
  } };
}
