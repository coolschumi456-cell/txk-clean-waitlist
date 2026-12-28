/* Shh Until: sleep plan + live sign. No accounts, no server of our own. */
(function (g) {
  'use strict';
  const MIN = 60000, H = 60 * MIN;
  const API = 'https://abacus.jasoncameron.dev', NS = 'shhuntil';
  const lang = (() => { try { const s = localStorage.shh_lang; if (s) return s; } catch (e) {} return /^zh/i.test(navigator.language || '') ? 'zh' : 'en'; })();

  const at = (base, hm) => { const [h, m] = hm.split(':').map(Number); const d = new Date(base); d.setHours(h, m, 0, 0); return d.getTime(); };
  const day = t => new Date(t).setHours(0, 0, 0, 0);
  const round5 = t => Math.round(t / (5 * MIN)) * 5 * MIN;
  const hour = t => { const d = new Date(t); return d.getHours() + d.getMinutes() / 60; };

  /* The shift the person means: the one running now, just finished, or next. */
  function shift(startHM, endHM, now) {
    let end = at(now, endHM);
    if (end < now - 9 * H) end = at(now + 24 * H, endHM);
    let start = at(end, startHM);
    if (start >= end) start = at(end - 24 * H, startHM);
    return { start, end };
  }
  function kind(s) {
    const dur = (s.end - s.start) / H, e = hour(s.end), b = hour(s.start);
    if (dur >= 18) return 'full';
    if (e >= 3 && e <= 13 && (b >= 14 || b < 4)) return 'night';
    if (e >= 20 || e < 3) return 'evening';
    return 'day';
  }

  /* Timing rules: NIOSH shift-work training (bed right after a night shift, long nap
     before nights, caffeine stopped hours before sleep; half-life 5 to 6 h). */
  function plan(o) {
    const s = { start: o.start, end: o.end }, k = kind(s), c = (o.commute || 0) * MIN;
    const home = s.end + c, nap = [];
    let bed, wake, next = null, why;
    if (k === 'night') {
      bed = home + 30 * MIN;
      if (o.again) {
        next = s.start + 24 * H;
        wake = Math.min(bed + 7.5 * H, next - c - 75 * MIN);
        const leave = next - c;
        if (leave - wake > 6 * H || (wake - bed) < 6 * H) { const e = leave - 60 * MIN; if (e - 90 * MIN > wake + 90 * MIN) nap.push([e - 90 * MIN, e]); }
        why = 'nightAgain';
      } else { wake = bed + 4 * H; nap.push(tonight(s.end)); why = 'nightLast'; }
    } else if (k === 'full') {
      const len = { little: 3, some: 1.5, plenty: 0.5 }[o.slept || 'some'];
      if (len < 1) { bed = at(s.end, '13:00'); } else { bed = home + 30 * MIN; }
      if (bed < home + 30 * MIN) bed = home + 30 * MIN;
      wake = bed + len * H; nap.push(tonight(s.end, '21:30')); why = 'full';
    } else if (k === 'evening') {
      bed = home + 60 * MIN; wake = bed + 8 * H; why = 'evening';
      if (o.again) { const lim = s.start + 24 * H - c - 60 * MIN; if (wake > lim) wake = lim; }
    } else {
      if (o.again) { next = s.start + 24 * H; wake = next - c - 60 * MIN; bed = wake - 8 * H; if (bed < home + 60 * MIN) bed = home + 60 * MIN; }
      else { bed = at(s.end, '22:30'); wake = bed + 8 * H; }
      why = 'day';
    }
    bed = round5(bed); wake = round5(wake);
    return { kind: k, start: s.start, end: s.end, home, bed, wake, naps: nap.map(n => n.map(round5)), coffee: round5(bed - 6 * H), next, why };
  }
  function tonight(end, hm) { const b = at(end, hm || '22:30'); return [b, b + 8 * H]; }

  /* Woken up during sleep: push the end so total sleep is kept, never past the hard limit. */
  function rewake(p, now, limit) {
    const lost = 20 * MIN, slept = Math.max(0, now - p.bed);
    let wake = p.wake + lost + Math.min(slept * 0.05, 15 * MIN);
    if (limit && wake > limit) wake = limit;
    return round5(Math.max(wake, now + 20 * MIN));
  }

  /* Rotation for Plus: letters per day. N night, D day, F 24 h, E evening, o off. */
  const ROT = {
    '24/48': 'Foo', '48/96': 'FFoooo', '4on4off': 'NNNNoooo', '223': 'NNooNNNooNNooo', '5on2off': 'NNNNNoo', '3on4off': 'NNNoooo',
    'DDNNoooo': 'DDNNoooo'
  };
  function rotWindows(r, now) {
    const out = [], d0 = at(new Date(r.d + 'T12:00').getTime(), '12:00');
    for (let i = -2; i <= 2; i++) {
      const dd = at(now + i * 24 * H, '12:00'), n = Math.round((dd - d0) / (24 * H)), L = r.p.length;
      const ch = r.p[((n % L) + L) % L], nx = r.p[(((n + 1) % L) + L) % L];
      if (ch === 'o') continue;
      const start = at(dd, r.s); let end = ch === 'F' ? start + 24 * H : at(dd, r.e); if (end <= start) end += 24 * H;
      const w = plan({ start, end, commute: r.c, again: nx !== 'o' && ch !== 'F', slept: 'some' });
      out.push([w.bed, w.wake]); if (w.why === 'full' || w.why === 'nightLast') w.naps.forEach(x => out.push(x));
    }
    return out.sort((a, b) => a[0] - b[0]);
  }

  /* One number on a public counter: start minute * 10000 + length in minutes. 1 = awake. */
  const pack = (b, w) => Math.round(b / MIN) * 10000 + Math.max(1, Math.min(9999, Math.round((w - b) / MIN)));
  const unpack = v => v > 1e9 ? [Math.floor(v / 10000) * MIN, (Math.floor(v / 10000) + v % 10000) * MIN] : null;
  const rid = n => { const a = new Uint8Array(n); crypto.getRandomValues(a); return Array.from(a, x => 'abcdefghjkmnpqrstuvwxyz23456789'[x % 31]).join(''); };
  async function create(v) { const k = rid(16); const r = await fetch(`${API}/create/${NS}/${k}?initializer=${v}`, { method: 'POST' }); if (!r.ok) throw 0; return { k, a: (await r.json()).admin_key }; }
  async function set(key, v) { const r = await fetch(`${API}/set/${NS}/${key.k}?value=${v}`, { method: 'POST', headers: { Authorization: 'Bearer ' + key.a } }); if (!r.ok) throw 0; }
  async function get(k) { const r = await fetch(`${API}/get/${NS}/${k}`, { cache: 'no-store' }); if (!r.ok) throw 0; return (await r.json()).value; }
  function hit(ev) { try { if (localStorage.shh_me || !/github\.io$/.test(location.hostname)) return; fetch(`${API}/hit/shhuntil-stats/${ev}`, { keepalive: true }).catch(() => {}); } catch (e) {} }

  const clock = t => new Intl.DateTimeFormat(lang === 'zh' ? 'zh-TW' : 'en-US', lang === 'zh' ? { hour: '2-digit', minute: '2-digit', hour12: false } : { hour: 'numeric', minute: '2-digit' }).format(t);
  const span = ms => { const m = Math.max(1, Math.round(ms / MIN)), h = Math.floor(m / 60), r = m % 60; return lang === 'zh' ? (h ? h + ' 小時' + (r ? ' ' + r + ' 分' : '') : r + ' 分鐘') : (h ? h + ' h' + (r ? ' ' + r + ' min' : '') : r + ' min'); };

  function face(state) {
    const shut = '<path d="M14 34q22 22 44 0M102 34q22 22 44 0"/><path d="M20 48l-5 8M36 54v9M52 48l5 8M108 48l-5 8M124 54v9M140 48l5 8"/>';
    const half = '<path d="M12 36h48M100 36h48"/><path d="M20 37q16 20 32 0M108 37q16 20 32 0"/>';
    const open = '<ellipse cx="36" cy="38" rx="20" ry="22"/><ellipse cx="124" cy="38" rx="20" ry="22"/><circle class="pu" cx="40" cy="40" r="8"/><circle class="pu" cx="128" cy="40" r="8"/>';
    return `<svg class="face ${state}" viewBox="0 0 160 72" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round">${state === 'asleep' ? shut : state === 'soon' ? half : open}</svg>`;
  }
  g.Shh = { MIN, H, lang, at, day, shift, kind, plan, rewake, ROT, rotWindows, pack, unpack, create, set, get, hit, clock, span, face, rid };
})(window);
