const $ = i => document.getElementById(i), zh = (() => { try { if (localStorage.odds_lang) return localStorage.odds_lang === 'zh'; } catch (e) {} return /^zh/i.test(navigator.language || ''); })();
const Z = { h1: '客戶 2026 一整年的短片，做成一張卡', n: '頻道或店名', v: '2026 年總觀看數', s: '發了幾支短片', b: '最紅那支的觀看數', t: '那支在拍什麼？', a: '你的公司（可不填）', how: '數字在哪裡：YouTube 工作室 → 數據分析 → 日期選 2026 → 內容 → Shorts。', save: '存下這張卡', h2: '想要每個月都有一張？', p2: '每月 1 號，我們幫每個客戶做好一頁報告，放上你公司的名字，寄到你信箱。第一份免費。', ch: '客戶的 YouTube 網址', m: '信箱', send: '先免費寄一份給我', note: '卡片在你自己的手機或電腦上畫出來，除非你送出表單，打的字都不會上傳。本站和 YouTube 無關。麥迪遜花園廣場以 19,500 個座位計，大型客機以 400 個座位計。', pv: '隱私權' };
if (zh) { document.documentElement.lang = 'zh-Hant'; document.title = Z.h1; document.querySelectorAll('[data-t]').forEach(e => { e.textContent = Z[e.dataset.t]; }); $('lang').textContent = 'English'; $('n').value = '楓葉街牙醫'; $('t').value = '候診室的那隻狗'; }
$('lang').onclick = () => { try { localStorage.odds_lang = zh ? 'en' : 'zh'; } catch (e) {} location.reload(); };
const hit = e => { try { if (localStorage.shh_me || !/github\.io$/.test(location.hostname)) return; fetch('https://abacus.jasoncameron.dev/hit/year-stats/' + e, { keepalive: true }).catch(() => {}); } catch (x) {} };
const num = s => { const m = String(s).trim().toLowerCase().replace(/[,\s]/g, '').match(/^([\d.]+)(k|m|萬|万)?$/); return m ? Math.round(m[1] * ({ k: 1e3, m: 1e6, 萬: 1e4, 万: 1e4 }[m[2]] || 1)) : NaN; }, f = n => n.toLocaleString('en-US');
const C = [['#ff4b1f', '#111'], ['#00c853', '#111'], ['#ffd400', '#111'], ['#2447ff', '#fff'], ['#111', '#fff']]; let k = 0;
$('sw').replaceChildren(...C.map(([bg], i) => { const b = document.createElement('button'); b.type = 'button'; b.style.background = bg; b.setAttribute('aria-label', ['Orange', 'Green', 'Yellow', 'Blue', 'Black'][i]); b.setAttribute('aria-pressed', i === k); b.onclick = () => { k = i; [...$('sw').children].forEach((c, j) => c.setAttribute('aria-pressed', j === i)); draw(); }; return b; }));
const people = v => { const q = (x, a, b) => { const r = x < 10 ? Math.round(x * 10) / 10 : Math.round(x); return zh ? b.replace('#', f(r)) : a.replace('#', f(r)).replace(/s\b(?=\.$)/, r === 1 ? '' : 's'); };
  return v >= 19500 ? q(v / 19500, 'That many people would fill Madison Square Garden # times.', '每次觀看算一個人，可以坐滿麥迪遜花園廣場 # 次。') : v >= 400 ? q(v / 400, 'That many people would fill # jumbo jets.', '每次觀看算一個人，可以坐滿 # 架大型客機。') : ''; };
function draw() {
  const c = $('c'), x = c.getContext('2d'), W = 1080, H = 1350, M = 76, I = W - 2 * M, [bg, ink] = C[k];
  const F = (w, s, st) => { x.font = `${w} ${s}px Archivo, 'PingFang TC', 'Noto Sans TC', 'Noto Sans CJK TC', sans-serif`; try { x.fontStretch = st <= 65 ? 'extra-condensed' : st <= 78 ? 'condensed' : st <= 90 ? 'semi-condensed' : 'normal'; } catch (e) {} };
  const fit = (t, w, s, st, max) => { do { F(w, s, st); s -= 2; } while (x.measureText(t).width > max && s > 22); return s + 2; };
  const wrap = (t, max) => { const o = []; let l = ''; for (const u of zh ? [...t] : t.split(/(?<= )/)) { if (x.measureText((l + u).trimEnd()).width > max && l) { o.push(l.trimEnd()); l = u; } else l += u; } if (l) o.push(l.trimEnd()); return o; };
  const V = num($('v').value), S = num($('s').value), B = num($('b').value), name = $('n').value.trim() || (zh ? '頻道名稱' : 'Your channel'), top = $('t').value.trim();
  x.fillStyle = bg; x.fillRect(0, 0, W, H); x.fillStyle = ink; x.textBaseline = 'alphabetic'; x.textAlign = 'left';
  fit(name, 850, 74, 80, I - 230); x.fillText(name, M, 142); F(850, 74, 80); x.textAlign = 'right'; x.fillText('2026', W - M, 142); x.textAlign = 'left'; x.fillRect(M, 178, I, 8);
  const big = V >= 0 ? f(V) : '–', s = fit(big, 900, 430, 62, I + 10); const y = 236 + s * .74, d = big.includes(',') ? s * .2 : 36; x.fillText(big, M - s * .02, y);
  F(800, 64, 90); x.fillText(zh ? '次觀看' : 'views on Shorts', M, y + d + 56);
  const line = V >= 0 ? people(V) : ''; let yy = y + d + 130; F(500, 48, 90); for (const l of wrap(line, I)) { x.fillText(l, M, yy); yy += 58; }
  const by = 868; x.fillRect(M, by, I, 4); const L = [];
  if (S > 0) L.push([f(S), zh ? '支短片' : S === 1 ? 'Short posted' : 'Shorts posted']); if (B > 0) L.push([f(B), top ? (zh ? `最紅的一支：${top}` : `on the best one: ${top}`) : (zh ? '最紅的一支' : 'on the best one')]);
  if (S > 0 && V > 0) L.push([f(Math.round(V / S)), zh ? '平均每支' : 'on an average Short']);
  let nw = 0; L.forEach(([a]) => { F(900, 82, 70); nw = Math.max(nw, x.measureText(a).width); }); nw = Math.min(nw, 360);
  L.forEach(([a, b], i) => { const ly = by + 92 + i * 112; fit(a, 900, 82, 70, 360); x.fillText(a, M, ly); F(600, 43, 90); const q = wrap(b, I - nw - 34).slice(0, 2); q.forEach((t, j) => x.fillText(t, M + nw + 34, ly - 10 + (j - (q.length - 1) / 2) * 48)); });
  const ag = $('a').value.trim(); if (!ag) { F(600, 27, 90); x.fillText((zh ? '免費做一張：' : 'Make yours free: ') + 'coolschumi456-cell.github.io/txk-clean-waitlist/year', M, H - 52); } else { x.textAlign = 'left'; fit((zh ? '製作：' : 'By ') + ag, 800, 34, 100, I); x.fillText((zh ? '製作：' : 'By ') + ag, M, H - 56); }
}
const once = {}; ['n', 'v', 's', 'b', 't', 'a'].forEach(i => { $(i).onfocus = () => { if (!once[i]) $(i).select(); once[i] = 1; }; $(i).oninput = () => { draw(); if (!once.x) { once.x = 1; hit('type'); } }; });
$('save').onclick = () => $('c').toBlob(async b => {
  hit('save'); const name = ($('n').value || 'channel').replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '') + '-2026-shorts.png', file = new File([b], name, { type: 'image/png' });
  if (matchMedia('(pointer:coarse)').matches && navigator.canShare && navigator.canShare({ files: [file] })) { try { await navigator.share({ files: [file] }); return; } catch (e) { if (e.name === 'AbortError') return; } }
  const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = name; document.body.append(a); a.click(); a.remove();
});
$('f').onsubmit = async e => { e.preventDefault(); try { await fetch('https://docs.google.com/forms/d/e/1FAIpQLSdroUQKXKg8J9RdhHYyRjs0lOPl7n-EFhFH5PiWV_qoHVcnfA/formResponse', { method: 'POST', mode: 'no-cors', body: new URLSearchParams({ 'entry.1620067060': 'ODDS', 'entry.1339270647': `monthly: year | ${$('ch').value.trim()} | ${$('n').value.trim()} | ${$('a').value.trim()}`, 'entry.1760932335': $('m').value.trim() }) }); hit('monthly'); $('say').textContent = zh ? '收到了。第一份做好就寄給你。' : "Got it. We'll email the first one when it's ready."; $('f').hidden = true; } catch (x) { $('say').textContent = zh ? '沒送出去，請再按一次。' : "That didn't go through. Try once more."; } };
draw(); document.fonts.load('900 400px Archivo').then(draw).catch(() => {}); hit('open');
