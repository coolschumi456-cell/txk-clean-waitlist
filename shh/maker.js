(() => {
'use strict';
const S = Shh, $ = id => document.getElementById(id), zh = S.lang === 'zh';
const PLUS = { url: 'https://coolschumi.gumroad.com/l/shh-until-plus', id: '' };
const T = zh ? {
 h1: '他們看不到你在睡。給他們一塊看得到的門牌。', lead: '下了夜班，先算出你最該睡的時段，再把一個連結傳給家人：打開就知道你在睡，還是可以敲門了。免費，不用裝 App。',
 ownH: '你的門牌掛好了', send: '傳給家人', woke: '被吵醒了，還要睡', up: '我起床了', copy: '複製連結', print: '印出來貼門上',
 formH: '你上哪一班？', from: '上班', to: '下班', again: '隔天同一時間還要上班嗎？', yes: '要', no: '不用', slept: '值班時睡了多久？', little: '不到 2 小時', some: '2 到 5 小時', plenty: '5 小時以上',
 trip: '回家要幾分鐘', name: '門牌上的名字', planH: '這一輪這樣睡', src: '時段依美國職業安全衛生研究所給夜班護理師的訓練教材計算。這是一般建議，不是醫療意見。',
 hang: '掛上我的門牌', upd: '更新我的門牌', priv: '連結裡只有名字和睡覺時間，拿到連結的人都看得到。不用註冊，我們不留你的資料。',
 plusH: '設定一次，自動跑一整年', p1: '設好你的輪班，每一班的睡眠時段自動換上門牌', p2: '門牌上可以寫你自己的話', p3: '拿掉我們的標誌', buy: '一年 33 美元', haveKey: '我買過了，輸入序號', key: '序號', unlock: '開通',
 rotL: '輪班方式', rotD: '這一輪的第一天', words: '門牌上的話（可不填）', rotSave: '讓門牌自己跑', foot: '開車想睡，先停車睡 20 分鐘再走。', srcA: '資料來源', lang: 'English',
 def: '我', coffee: '最後一杯咖啡', home: '到家，直接去睡', sleep: '睡', wake: '起床', nap: '補眠', night: '今晚正常上床', leave: '出門上班', kinds: { night: '大夜', full: '24 小時', evening: '小夜', day: '白班' },
 hung: '好了。這個連結以後都不變，下次只要更新時間。', copied: '已複製', fail: '現在連不上，等一下再按一次。連結仍然可以用。', until: t => '睡到 ' + t, ext: t => '門牌改成「' + t + '」', awake: '門牌改成「可以敲門了」', sh: '我在睡覺，打開看我睡到幾點：', bad: '這個序號查不到，請再確認一次。', open: '開通了。設好輪班，門牌就會自己換。', ran: '門牌開始自己跑了。', soon: '付款頁還在準備，先免費用。', scan: '掃一下，看我睡到幾點'
} : {
 h1: "They can't see you're asleep. Hang a sign they can.", lead: "Coming off nights? Get the best hours to sleep, then send your family one link. They open it and see if you're asleep or if it's fine to knock. Free, no app to install.",
 ownH: 'Your sign is up', send: 'Send it to family', woke: 'Woken up, still sleeping', up: "I'm up", copy: 'Copy link', print: 'Print for the door',
 formH: 'Which shift?', from: 'Starts', to: 'Ends', again: 'Same shift again the next day?', yes: 'Yes', no: 'No', slept: 'How much did you sleep on shift?', little: 'Under 2 h', some: '2 to 5 h', plenty: 'Over 5 h',
 trip: 'Minutes to get home', name: 'Name on the sign', planH: 'Sleep it like this', src: 'Hours follow the NIOSH training for night-shift nurses. General guidance, not medical advice.',
 hang: 'Hang my sign', upd: 'Update my sign', priv: "The link holds a name and sleep times, and anyone who has it can see them. No sign-up, and we don't keep your data.",
 plusH: 'Set your rotation once. The sign runs itself all year.', p1: 'Every shift in your rotation puts its own sleep hours on the sign', p2: 'Your own words on the sign', p3: 'Our name comes off it', buy: 'US$33 a year', haveKey: 'I already bought it', key: 'License key', unlock: 'Unlock',
 rotL: 'Rotation', rotD: 'First day of this round', words: 'Words on the sign (optional)', rotSave: 'Let the sign run', foot: 'Sleepy at the wheel? Pull over and nap for 20 minutes first.', srcA: 'Source', lang: '中文',
 def: 'Sam', coffee: 'Last coffee', home: 'Home, straight to bed', sleep: 'Sleep', wake: 'Up', nap: 'Nap before you leave', night: 'Bed at a normal time tonight', leave: 'Leave for work', kinds: { night: 'Night', full: '24 hours', evening: 'Evening', day: 'Day' },
 hung: 'Done. This link never changes, so next time you only update the hours.', copied: 'Copied', fail: "Can't reach the sign right now. Try again in a minute; the link still works.", until: t => 'until ' + t, ext: t => 'The sign now says ' + t, awake: 'The sign now says you can be woken', sh: "I'm asleep. This shows until when:", bad: "That key wasn't found. Check it and try again.", open: 'Unlocked. Set your rotation and the sign will change by itself.', ran: 'The sign is running by itself now.', soon: 'Checkout opens shortly. The free sign works in full today.', scan: "Scan to see when I'm up"
};
const DEF = zh ? { night: ['00:00', '08:00'], full: ['08:00', '08:00'], evening: ['16:00', '00:00'], day: ['08:00', '16:00'] } : { night: ['19:00', '07:00'], full: ['08:00', '08:00'], evening: ['15:00', '23:00'], day: ['07:00', '15:00'] };
const ROTN = zh ? { '4on4off': '做四休四（夜班）', '223': '二二三（夜班）', '24/48': '上 24 休 48', '48/96': '上 48 休 96', '5on2off': '做五休二（夜班）', '3on4off': '做三休四（夜班）' } : { '4on4off': '4 on, 4 off (nights)', '223': '2-2-3 (nights)', '24/48': '24 on, 48 off', '48/96': '48 on, 96 off', '5on2off': '5 on, 2 off (nights)', '3on4off': '3 on, 4 off (nights)' };

let st = { k: 'night', s: DEF.night[0], e: DEF.night[1], again: '1', slept: 'little', c: 30, n: '' };
try { st = Object.assign(st, JSON.parse(localStorage.shh || '{}')); } catch (e) {}
const Q = new URLSearchParams(location.search); if (!st.key && DEF[Q.get('k')]) { st.k = Q.get('k'); [st.s, st.e] = DEF[st.k]; if (st.k === 'full') st.again = ''; for (const f of ['s', 'e']) if (/^\d\d:\d\d$/.test(Q.get(f) || '')) st[f] = Q.get(f); }
const save = () => { try { localStorage.shh = JSON.stringify(st); } catch (e) {} };
let P;

document.documentElement.lang = zh ? 'zh-Hant' : 'en';
document.querySelectorAll('[data-t]').forEach(el => { el.textContent = T[el.dataset.t]; });
$('lang').textContent = T.lang;
$('lang').onclick = () => { try { localStorage.shh_lang = zh ? 'en' : 'zh'; } catch (e) {} location.reload(); };

for (const k of ['night', 'full', 'evening', 'day']) {
  const b = document.createElement('button'); b.dataset.k = k; b.textContent = T.kinds[k];
  const s = document.createElement('small'); s.textContent = DEF[k].join(' – '); b.append(s);
  b.onclick = () => { st.k = k; [st.s, st.e] = DEF[k]; if (k === 'full') st.again = ''; draw(); };
  $('kinds').append(b);
}
document.querySelectorAll('.seg').forEach(g => g.onclick = ev => { const b = ev.target.closest('button'); if (b) { st[g.dataset.f] = b.dataset.v; draw(); } });
$('s').onchange = $('e').onchange = () => { if ($('s').value && $('e').value) { st.s = $('s').value; st.e = $('e').value; st.k = S.kind(S.shift(st.s, st.e, Date.now())); draw(); } };
$('c').onchange = () => { st.c = +$('c').value; draw(); };
$('n').oninput = () => { st.n = $('n').value.trim(); draw(1); };

function draw(keep) {
  const now = Date.now(), sh = S.shift(st.s, st.e, now);
  P = S.plan({ start: sh.start, end: sh.end, commute: st.c, again: !!st.again, slept: st.slept });
  if (!keep) { $('s').value = st.s; $('e').value = st.e; $('c').value = st.c; $('n').value = st.n; }
  $('n').placeholder = T.def;
  document.querySelectorAll('#kinds button').forEach(b => b.setAttribute('aria-pressed', b.dataset.k === P.kind));
  document.querySelectorAll('.seg').forEach(g => g.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === String(st[g.dataset.f]))));
  $('qSlept').hidden = P.kind !== 'full'; $('qAgain').hidden = P.kind === 'full';
  const it = [];
  if (P.coffee > P.start || P.kind !== 'full') it.push([P.coffee, T.coffee]);
  if (P.kind === 'night' || P.kind === 'full') it.push([P.home, T.home]);
  it.push([P.bed, T.sleep, P.wake]);
  P.naps.forEach(n => it.push([n[0], P.why === 'nightAgain' ? T.nap : T.night, P.why === 'nightAgain' ? n[1] : 0]));
  if (P.next) it.push([P.next - st.c * S.MIN, T.leave]);
  it.sort((a, b) => a[0] - b[0]);
  $('plan').replaceChildren(...it.map(([t, w, e]) => { const li = document.createElement('li'), a = document.createElement('time'), b = document.createElement('span'); a.textContent = S.clock(t); b.textContent = e ? (zh ? `${w}到 ${S.clock(e)}，共 ${S.span(e - t)}` : `${w} until ${S.clock(e)} (${S.span(e - t)})`) : w; if (t === P.bed && e) li.className = 'z'; li.append(a, b); return li; }));
  $('hang').textContent = st.key ? T.upd : T.hang;
  $('own').hidden = !st.key; if (st.key) $('url').textContent = link();
  sign(); save();
}
function sign(w) {
  const live = st.live && st.live[1] > Date.now() - 2 * S.H ? st.live : null, use = w || (st.key && live) || [P.bed, P.wake];
  const el = $('sign'), now = Date.now(), asleep = w || !st.key ? true : now >= use[0] && now < use[1], soon = st.key && live && now < use[0], none = st.key && !live;
  const state = none ? 'awake' : asleep ? 'asleep' : soon ? 'soon' : 'awake';
  el.className = 'sign ' + state + (zh ? ' zh' : '');
  el.innerHTML = S.face(state) + '<div class="who"></div><p class="big"></p><p class="til"></p>';
  const n = st.n || T.def, q = c => el.querySelector(c);
  if (state === 'asleep') { q('.who').textContent = zh ? n + '在睡覺' : n + ' is asleep'; q('.big').textContent = zh ? '噓' : 'Shh'; q('.til').textContent = T.until(S.clock(use[1])); }
  else if (state === 'soon') { q('.who').textContent = zh ? n + '還沒睡' : n + " isn't asleep yet"; q('.big').textContent = zh ? '快了' : 'Soon'; q('.til').textContent = `${S.clock(use[0])} – ${S.clock(use[1])}`; }
  else { q('.who').textContent = zh ? n + '醒著' : n + ' is up'; q('.big').textContent = zh ? '敲吧' : 'Knock'; q('.til').textContent = zh ? '可以敲門了' : 'away'; }
}
function link() {
  const p = new URLSearchParams(); p.set('k', st.key.k); if (st.n) p.set('n', st.n); if (st.live) p.set('v', S.pack(st.live[0], st.live[1])); if (zh) p.set('l', 'zh');
  if (st.plus) { p.set('w', '1'); if (st.m) p.set('m', st.m); if (st.r) p.set('r', [st.r.d, st.r.p, st.r.s, st.r.e, st.r.c].join('_')); }
  return location.origin + location.pathname.replace(/index\.html$/, '') + 's/#' + p;
}
const swing = () => { const e = $('sign'); e.classList.remove('swing'); void e.offsetWidth; e.classList.add('swing'); };
async function put(v, msg, where) {
  let ok = true;
  try { if (!st.key) { st.key = await S.create(v); } else await S.set(st.key, v); } catch (e) { ok = false; if (!st.key) st.key = { k: S.rid(16), a: '' }; }
  save(); draw(); swing(); const s = $(where || 'say'); s.textContent = ok ? msg : T.fail; return ok;
}
$('hang').onclick = async () => {
  const first = !st.key; $('hang').disabled = true; st.live = [P.bed, P.wake]; st.lim = P.next ? P.next - st.c * S.MIN - 45 * S.MIN : 0;
  await put(S.pack(P.bed, P.wake), T.hung); $('hang').disabled = false; S.hit(first ? 'make' : 'update');
  $('own').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth', block: 'center' });
};
$('send').onclick = async () => { S.hit('share'); const u = link(); if (navigator.share) { try { await navigator.share({ title: 'Shh Until', text: T.sh, url: u }); return; } catch (e) { if (e.name === 'AbortError') return; } } copy(); };
async function copy() { try { await navigator.clipboard.writeText(link()); } catch (e) { getSelection().selectAllChildren($('url')); document.execCommand('copy'); } $('say').textContent = T.copied; }
$('copy').onclick = copy;
$('woke').onclick = () => { const now = Date.now(); if (!st.live || st.live[1] < now - 3 * S.H) st.live = [now, now + 90 * S.MIN]; else { if (st.live[0] > now) st.live[0] = now; st.live[1] = S.rewake({ bed: st.live[0], wake: Math.max(st.live[1], now) }, now, st.lim || 0); } S.hit('woke'); put(S.pack(st.live[0], st.live[1]), T.ext(T.until(S.clock(st.live[1])))); };
$('up').onclick = () => { const now = Date.now(); st.live = [Math.min(st.live ? st.live[0] : now, now - S.MIN), now]; put(1, T.awake); };
$('prn').onclick = () => { const q = qrcode(0, 'M'); q.addData(link()); q.make(); $('qr').innerHTML = q.createSvgTag({ scalable: true, margin: 0 }); $('pb').textContent = zh ? '噓' : 'Shh'; $('pt').textContent = T.scan; $('pf').textContent = st.plus ? '' : 'Shh Until'; S.hit('print'); window.print(); };

/* Plus */
$('buyb').href = PLUS.url; $('buyb').onclick = ev => { S.hit('plus_click'); if (!PLUS.id) { ev.preventDefault(); $('say3').textContent = T.soon; } };
async function check(key) { const b = new URLSearchParams({ product_id: PLUS.id, license_key: key, increment_uses_count: 'false' }); const r = await fetch('https://api.gumroad.com/v2/licenses/verify', { method: 'POST', body: b }); const j = await r.json(); return j.success && !(j.purchase && (j.purchase.refunded || j.purchase.chargebacked || j.purchase.subscription_ended_at)); }
$('licb').onclick = async () => { const k = $('lic').value.trim(); if (!k) return; let ok = false; try { ok = await check(k); } catch (e) {} if (ok) { st.plus = k; save(); plus(); S.hit('plus_on'); } $('say3').textContent = ok ? T.open : T.bad; };
function plus() {
  $('buy').hidden = !!st.plus; $('rot').hidden = !st.plus; if (!st.plus) return;
  if (!$('rp').options.length) for (const k in ROTN) $('rp').add(new Option(ROTN[k], k));
  if (st.r) { $('rp').value = Object.keys(S.ROT).find(k => S.ROT[k] === st.r.p) || '4on4off'; $('rd').value = st.r.d; } else $('rd').value = new Date(Date.now() - new Date().getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
  $('m').value = st.m || '';
}
$('rots').onclick = async () => { const p = S.ROT[$('rp').value], f = p[0] === 'F'; st.r = { d: $('rd').value, p, s: f ? '08:00' : st.s, e: f ? '08:00' : st.e, c: st.c }; st.m = $('m').value.trim(); await put(st.live ? S.pack(st.live[0], st.live[1]) : 1, T.ran, 'say3'); };
$('sign').onclick = swing;
draw(); plus(); S.hit('open'); setInterval(sign, 30000);
})();
