import { L as ALL } from './list.js';
const D = JSON.parse(document.getElementById('d').textContent), { V, H } = D, f0 = n => n.toLocaleString('en-US'); // V: every view count, sorted
const zh = (() => { try { if (localStorage.odds_lang) return localStorage.odds_lang === 'zh'; } catch (e) {} return /^zh/i.test(navigator.language || ''); })(), $ = i => document.getElementById(i);
const Z = { h1: `${D.zh}的短片，這個觀看數算好嗎？`, li: '行業', lv: '這支短片的觀看數', fact: `${D.zh}的短片有一半不到 ${f0(D.med)} 次觀看。${f0(D.q3)} 次就贏過四分之三。我們數的 ${f0(D.n)} 支裡，${D.hits ? `有 ${f0(D.hits)} 支破 1 萬` : '沒有一支破 1 萬'}。`, h2: '做成一頁交給客戶', p2: '打上名字和觀看數，下面那一頁會自動填好。上面放的是你公司的名字，不是我們的。', lc: '客戶', la: '你的公司', ll: '這個月每支短片的觀看數', save: '存下這一頁', h3: D.hits > 12 ? '最多人看的 12 支' : `破 1 萬的 ${D.hits} 支`, all: `比較全部 ${ALL.length} 個行業`, p3: '搞笑、病人故事、優惠、治療解說都有。同一家診所裡，換題材幾乎不影響觀看數。', h4: '找不到你客戶的行業？', p4: '告訴我們哪一行。我們連沒爆的一起數，寄同樣的一頁給你。第一份免費。', ln: '行業', lm: '信箱', send: '幫我數', pay: '第一份之後一個月 50 美元：客戶和行業都不限，每週重數一次。你會付嗎？', yes: '會', no: '不會', note: `怎麼數的：${D.acc} 個${D.zh}帳號、${f0(D.n)} 支短片，每支上架 7 天到 1 年，從 YouTube 公開頁面讀的。帳號從搜尋結果隨機抽，搜尋不到的沒算進來，實際數字可能更低。只有 YouTube，不含 IG 和 TikTok。本站和 YouTube 無關。` };
const T = zh ? { pt: n => `每 100 支${D.zh}短片，有 ${n} 支比它少。`, bad: '請填數字', ok: '收到了。數好就寄給你。', fail: '沒送出去，請再按一次。', thx: '謝謝，記下來了。' } : { pt: n => `of 100 ${D.en} Shorts got fewer views.`, bad: 'Type a number', ok: "Got it. We'll send the page when it's counted.", fail: "That didn't go through. Try once more.", thx: 'Thanks, noted.' };
if (zh) { document.documentElement.lang = 'zh-Hant'; document.title = Z.h1; document.querySelectorAll('[data-t]').forEach(e => { e.textContent = Z[e.dataset.t]; }); $('lang').textContent = 'English'; }
$('lang').onclick = () => { try { localStorage.odds_lang = zh ? 'en' : 'zh'; } catch (e) {} location.reload(); };
const hit = e => { try { if (localStorage.shh_me || !/github\.io$/.test(location.hostname)) return; fetch('https://abacus.jasoncameron.dev/hit/bench-stats/' + e, { keepalive: true }).catch(() => {}); } catch (x) {} };
const rank = x => { let a = 0, b = V.length; while (a < b) { const m = (a + b) >> 1; V[m] < x ? a = m + 1 : b = m; } return Math.min(99, Math.round(a / V.length * 100)); };
const num = s => { const m = String(s).trim().toLowerCase().replace(/[,\s]/g, '').match(/^([\d.]+)(k|m|萬|万)?$/); return m ? Math.round(m[1] * ({ k: 1e3, m: 1e6, 萬: 1e4, 万: 1e4 }[m[2]] || 1)) : NaN; };
$('tick').innerHTML = '<i></i>'.repeat(100); const ticks = [...$('tick').children];
let used = {}; const once = k => { if (!used[k]) { used[k] = 1; hit(k); } };
function check() { const n = num($('views').value); if (!(n >= 0)) { $('pc').textContent = '–'; $('pt').textContent = T.bad; ticks.forEach(t => { t.className = ''; }); return; } const p = rank(n); $('pc').textContent = p; $('pt').textContent = T.pt(p); ticks.forEach((t, k) => { t.className = k < p ? 'on' : ''; }); }
$('views').oninput = () => { check(); once('check'); };
const fmt = n => n.toLocaleString('en-US'), month = new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
function draw() {
  const c = $('page'), x = c.getContext('2d'), W = c.width, M = 96, F = (w, s, st = 80) => { x.font = `${w} ${s}px Archivo, sans-serif`; try { x.fontStretch = st <= 72 ? 'condensed' : st <= 85 ? 'semi-condensed' : 'normal'; } catch (e) {} };
  const L = $('list').value.replace(/(\d),(\d{3})(?!\d)/g, '$1$2').split(/[\s,;，、]+/).map(num).filter(n => n >= 0).slice(0, 12), S = [...L].sort((a, b) => a - b), med = S.length ? (S[(S.length - 1) >> 1] + S[S.length >> 1]) / 2 : 0, p = rank(med);
  const fit = (t, w, s, max, st) => { do { F(w, s, st); s -= 2; } while (x.measureText(t).width > max && s > 20); };
  x.fillStyle = '#fff'; x.fillRect(0, 0, W, c.height); x.fillStyle = '#111'; x.textBaseline = 'alphabetic'; x.textAlign = 'left';
  fit($('client').value || 'Client', 850, 84, W - 2 * M, 80); x.fillText($('client').value || 'Client', M, 176); F(500, 34, 100); x.fillText('YouTube Shorts, ' + month, M, 232); x.fillRect(M, 270, W - 2 * M, 5);
  F(900, 400, 70); const nw = x.measureText(String(p)).width; x.fillText(String(p), M - 14, 622); F(750, 50, 100); fit(`of 100 ${D.en} Shorts`, 750, 50, W - 2 * M - nw - 22, 100); [`of 100 ${D.en} Shorts`, 'got fewer views than', 'your typical one.'].forEach((t, k) => { x.fillText(t, M + nw + 22, 446 + k * 64); F(750, 50, 100); });
  const tw = (W - 2 * M - 99 * 3) / 100; for (let k = 0; k < 100; k++) { x.fillStyle = k < p ? '#00c853' : '#dcdcdc'; x.fillRect(M + k * (tw + 3), 684, tw, 46); }
  x.fillStyle = '#111'; fit(`Your typical Short: ${fmt(Math.round(med))} views. Half of ${D.en} Shorts get under ${f0(D.med)}.`, 500, 32, W - 2 * M, 100); x.fillText(`Your typical Short: ${fmt(Math.round(med))} views. Half of ${D.en} Shorts get under ${f0(D.med)}.`, M, 794);
  F(800, 42, 100); x.fillText('Each Short this month', M, 900); const top = 930, rh = Math.min(74, 610 / Math.max(1, L.length));
  L.forEach((n, k) => { const y = top + k * rh, r = rank(n), bx = M + 230, bw = W - 2 * M - 230 - 250; x.fillStyle = '#111'; F(800, 36, 80); x.fillText(fmt(n), M, y + rh * .62); x.fillStyle = '#e4e4e4'; x.fillRect(bx, y + rh * .24, bw, rh * .5); x.fillStyle = '#00c853'; x.fillRect(bx, y + rh * .24, bw * r / 100, rh * .5); x.fillStyle = '#111'; F(500, 30, 100); x.fillText(`above ${r} of 100`, bx + bw + 24, y + rh * .6); });
  x.fillRect(M, 1580, W - 2 * M, 3); fit($('agency').value || '', 800, 40, 620, 100); x.fillText($('agency').value || '', M, 1640); F(500, 23, 100); x.fillStyle = '#555'; x.fillText(`Compared with ${f0(D.n)} public Shorts from ${D.acc} ${D.en} accounts, 7 days to 1 year old,`, M, 1684); x.fillText(`counted ${D.day}. Typical = the middle one when sorted by views.`, M, 1714);
}
['client', 'agency', 'list'].forEach(k => { $(k).oninput = () => { draw(); once('page'); }; });
$('save').onclick = () => $('page').toBlob(async b => {
  hit('save'); const name = ($('client').value || 'client').replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '') + '-shorts.png', f = new File([b], name, { type: 'image/png' });
  if (matchMedia('(pointer:coarse)').matches && navigator.canShare && navigator.canShare({ files: [f] })) { try { await navigator.share({ files: [f] }); return; } catch (e) { if (e.name === 'AbortError') return; } }
  const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = name; document.body.append(a); a.click(); a.remove();
});
$('hits').replaceChildren(...H.map(([i, v, n]) => { const a = document.createElement('a'), m = new Image(), b = document.createElement('b'); a.href = 'https://www.youtube.com/shorts/' + i; a.target = '_blank'; a.rel = 'noopener'; a.setAttribute('aria-label', n + ', ' + fmt(v)); m.alt = ''; m.loading = 'lazy'; m.onerror = () => { m.onerror = null; m.src = `https://i.ytimg.com/vi/${i}/hqdefault.jpg`; }; m.src = `https://i.ytimg.com/vi/${i}/oar2.jpg`; b.textContent = Math.round(v / 1e3) + 'K'; a.append(m, b); return a; }));
const post = (mail, note) => fetch('https://docs.google.com/forms/d/e/1FAIpQLSdroUQKXKg8J9RdhHYyRjs0lOPl7n-EFhFH5PiWV_qoHVcnfA/formResponse', { method: 'POST', mode: 'no-cors', body: new URLSearchParams({ 'entry.1620067060': 'ODDS', 'entry.1339270647': note, 'entry.1760932335': mail }) });
let mail = '';
$('f').onsubmit = async e => { e.preventDefault(); mail = $('mail').value.trim(); try { await post(mail, 'count: ' + D.k + ' > ' + $('niche').value.trim()); hit('ask'); $('say').textContent = T.ok; $('f').hidden = true; $('pay').hidden = false; } catch (x) { $('say').textContent = T.fail; } };
$('pay').onclick = e => { const p = e.target.dataset.p; if (!p) return; hit('pay_' + p); post(mail, 'bench pay 50: ' + p).catch(() => {}); $('pay').hidden = true; $('say').textContent = T.thx; };
check(); draw(); document.fonts.load('850 80px Archivo').then(draw).catch(() => {}); hit('open'); hit('open_' + D.k);
if (zh) [...$('ind').options].forEach(o => { const r = ALL.find(a => a[0] === o.value); if (r) o.textContent = r[2]; });
$('ind').onchange = e => { hit('switch'); location.href = new URL(e.target.value + '/', import.meta.url).href; };
