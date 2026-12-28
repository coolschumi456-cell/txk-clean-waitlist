(() => {
'use strict';
/* [hit id, views, title, flop id, views, title] - both from the same channel; counts read 2026-12-27 */
const P = [
['0jT6wQDx_Tc',7700000,'Which Bite Can Crush a School Bus?','gLS1Yht6Ms0',2700,'Top 10 Tallest Rockets America Ever Launched'],
['bdrM_83VA9I',4000000,'Sledgehog was one swing away from winning','s0BIwyJWJPg',40000,'Shred Shark got a new saw. First test: a steel column'],
['KoaNH-eo3BQ',1300000,'This Is How a Professional Baseball Is Made','rnOjVZ10Lvc',110,"10 Billion Pixels: NASA's New View of the Universe"],
['psp4qPWzeGo',10000000,'Russia vs Pluto Size, Then the Moon and Mars','zWSigY5t2mw',5000,'If You Pause, It Disappears: How Many T. Rexes?'],
['TOE5DfE0tcs',9900000,'The Pterosaur Picked the WRONG Prey!','2Vd4wi-a1_Q',15000,'How Many People Has the T. rex Killed?'],
['FSO169NZidc',13000000,'SNARE Just Ended COBRA','viP3_03KbNI',12000,'HAVOC vs BULLDOG: Spinner vs Rammer'],
['xDuxKwaJWic',1900000,'The Passport Officer Doubted Her Photo','RNbIJi-wqXk',4500,'Her Friend Brought Up the HR Complaint, Part 6'],
['cj9AoXFZCyI',6100000,"Which Beast Breaks a FROZEN Rupert's Drop?",'B6-XPcRyuAo',15000,'Motivation vs Discipline vs Obsession: Escape T-Rex First'],
['2RtS550i32w',262000,'When Someone Designed an Egg Tray With Room for Only 15 HALVES!','-6TdDPkRs8k',3100,'When Someone Installed a GATE You Can Just Walk Around!'],
['QR9ralCRF8M',173000,'SHARK vs PUFFER: Worst Meal Ever','w-0G-QLwRxw',886,'GORILLA vs PHOENIX: He Celebrated Too Soon'],
['dBvzFR3-ZOo',1800000,'KEEP HIM','G8WUZeMD5N8',3800,'THE FINISH LINE'],
['VuE6VZTZKMU',1000000,'THE BLOOP vs EL GRAN MAJA: The Ultimate Deep Sea War','hG98ZTxpUEs',1400,'Can an SR-71 Blackbird Escape a Nuke?'],
['dhthtnXHAFE',25000000,'The Fish Literally Caught Itself!','UMtfWKtrQ18',16000,'Big Sis Hooks a GIANT Carp… Little One Calls Dad SILLY!'],
['q2HKmm5G86E',600000,'CASCADE vs RESIN: Water vs Glue!','YAPfF_48tfg',3000,'Giant Machines Clash in Epic Robot Battle!'],
['JoBgwKPOP70',992000,'WAIT… WHAT IS THAT?! I THINK A UFO JUST CRASHED HERE!!','limPlvqG1pA',30000,'I Found Something TERRIFYING Hiding Inside a Desert Cave!']
];
const zh = (() => { try { if (localStorage.odds_lang) return localStorage.odds_lang === 'zh'; } catch (e) {} return /^zh/i.test(navigator.language || ''); })();
const T = zh ? { q: '哪一支爆了？', again: '再玩一次', share: '傳給朋友比比看', start: '同一個頻道的兩支短片，點你覺得爆的那支。', right: '答對了', wrong: '猜錯了', apart: x => `同一個頻道，差 ${x} 倍`, next: '下一題', end: '看成績',
 v: n => n >= 8 ? '眼光很準。那就挑一個機率高的題材來拍。' : n >= 5 ? '跟丟銅板差不多。與其用猜的，不如看機率。' : '同一個頻道的爆款都猜不中，就別再靠感覺選題了。',
 h: '每 100 支，有幾支破 1 萬', sub: '別人只給你看爆的那支。我們連沒爆的一起數。', note: '前四種是從熱門標籤找到的頻道，真實機率會再低一些；後兩種是隨機抽的新頻道。2026 年 12 月 27、28 日數的公開觀看數。',
 mail: '每週一寄新的一批', mailp: '哪些題材的小頻道一直破萬、哪些一直失敗，附數字。免費。', send: '寄給我', ok: '收到了。下週一寄給你。', who: '你是幫客戶拍短片的嗎？', isy: '是', isn: '不是', pay: '我們可以每週數你客戶那一行的短片，連沒爆的一起數，做成能直接拿給客戶看的一頁。一個月 50 美元。你會買嗎？', film: '片子已經拍好了？', filmp: '找出畫面沒動、也沒聲音的那幾秒，直接剪掉。', filmb: '檢查我的影片', yes: '會', no: '不會', thx: '謝謝，記下來了。', bad: '沒送出去，請再按一次。',
 src: '影片都屬於原作者，點縮圖可以去看原片。本站和 YouTube 無關。', lang: 'English', sh: n => `「哪一支爆了？」我猜中 ${n}/10。同一個頻道，一支爆、一支沒人看，你分得出來嗎？`
} : { q: 'Which one blew up?', again: 'Play again', share: 'Send it to a friend', start: 'Two Shorts, same channel. Tap the one you think blew up.', right: 'Right', wrong: 'Nope', apart: x => `Same channel, ${x}× apart`, next: 'Next', end: 'See score',
 v: n => n >= 8 ? 'Good eye. Now point it at a format with real odds.' : n >= 5 ? 'About what a coin would get. You could guess less and check the odds.' : "If you can't spot the hit on one channel, gut feeling is a rough way to pick your next video.",
 h: 'How many in 100 pass 10,000 views', sub: 'Everyone shows you the one that blew up. We count the flops too.', note: 'The first four come from channels found through popular tags, so real odds run lower. The last two are new channels picked at random. Public view counts, read on December 27 and 28, 2026.',
 mail: 'New odds every Monday', mailp: 'Which formats keep working for small channels, which keep failing, with the counts. Free.', send: 'Send it', ok: "You're on the list. First one lands Monday.", who: 'Do you make Shorts for clients?', isy: 'Yes', isn: 'No', pay: "We can count your client's niche every week, flops included, and hand you one page to show them. US$50 a month. Would you buy it?", film: 'Already filmed it?', filmp: 'Find the seconds where nothing moves and nothing is heard, and cut them out.', filmb: 'Check my video', yes: 'Yes', no: 'No', thx: 'Thanks, noted.', bad: "That didn't go through. Try once more.",
 src: 'Every video belongs to its creator; tap a thumbnail after you guess to watch it. Not affiliated with YouTube.', lang: '中文', sh: n => `I got ${n}/10 on "Which one blew up?" Same channel, one hit, one flop. Can you tell?` };
const B = zh ? [['像觀眾手機拍的機器人對打', 52, '307 支、13 個頻道。不到 1,000 訂閱的頻道也有 39%。'], ['咬合力比拼圖表', 78, '150 支、5 個頻道。'], ['90 年代底片感的 AI 愛情喜劇', 78, '207 支、5 個頻道。'], ['電影感 AI 機甲片', 2, '193 支、8 個頻道。'], ['新的原創動畫頻道', 14, '隨機抽 197 個一年內的新頻道，曾經破過 1 萬的。'], ['新的英文教學頻道', 10, '隨機抽 178 個一年內的新頻道，曾經破過 1 萬的。']]
 : [["Robot fights, filmed like a fan's phone", 52, '307 Shorts, 13 channels. Still 39 in 100 on channels under 1,000 subscribers.'], ['Bite-force charts', 78, '150 Shorts, 5 channels.'], ['AI rom-coms with a 90s film look', 78, '207 Shorts, 5 channels.'], ['Cinematic AI mech films', 2, '193 Shorts, 8 channels.'], ['New original-animation channels', 14, 'Of 197 channels under a year old, picked at random: how many ever passed 10,000.'], ['New English-lesson channels', 10, 'Of 178 channels under a year old, picked at random: how many ever passed 10,000.']];
const $ = i => document.getElementById(i), N = 10;
const hit = e => { try { if (localStorage.shh_me || !/github\.io$/.test(location.hostname)) return; fetch('https://abacus.jasoncameron.dev/hit/odds-stats/' + e, { keepalive: true }).catch(() => {}); } catch (x) {} };
const fmt = n => zh ? (n >= 1e4 ? (n / 1e4 >= 100 ? Math.round(n / 1e4).toLocaleString() : +(n / 1e4).toFixed(1)) + '萬' : n.toLocaleString()) : n >= 1e6 ? +(n / 1e6).toFixed(1) + 'M' : n >= 1e4 ? Math.round(n / 1e3) + 'K' : n.toLocaleString();
document.documentElement.lang = zh ? 'zh-Hant' : 'en'; if (zh) document.title = T.q;
document.querySelectorAll('[data-t]').forEach(e => { e.textContent = T[e.dataset.t]; });
$('lang').textContent = T.lang; $('lang').onclick = () => { try { localStorage.odds_lang = zh ? 'en' : 'zh'; } catch (e) {} location.reload(); };
let set, i, ok, open;
const mix = a => { for (let k = a.length - 1; k > 0; k--) { const j = Math.floor(Math.random() * (k + 1)); [a[k], a[j]] = [a[j], a[k]]; } return a; };
const img = id => 'https://i.ytimg.com/vi/' + id + '/oar2.jpg';
function start() { set = mix(P.slice()).slice(0, N); i = ok = 0; $('after').hidden = true; $('game').hidden = false; scrollTo(0, 0); round(); }
function round() {
  const p = set[i], two = mix([[p[0], p[1], p[2], 1], [p[3], p[4], p[5], 0]]); open = true;
  $('n').textContent = (i + 1) + ' / ' + N; $('next').hidden = true; $('msg').textContent = i ? '' : T.start; $('duel').className = 'duel';
  $('duel').replaceChildren(...two.map(v => {
    const b = document.createElement('button'); b.className = 'pick ' + (v[3] ? 'hit' : 'flop');
    const m = new Image(), t = document.createElement('b'), c = document.createElement('i'); m.alt = ''; m.onerror = () => { m.onerror = null; m.src = 'https://i.ytimg.com/vi/' + v[0] + '/hqdefault.jpg'; }; m.src = img(v[0]); t.textContent = v[2]; c.textContent = fmt(v[1]);
    b.append(m, t, c); b.onclick = () => { if (!open) { window.open('https://www.youtube.com/shorts/' + v[0], '_blank', 'noopener'); return; } answer(b, v[3], p); }; return b; }));
  if (set[i + 1]) [set[i + 1][0], set[i + 1][3]].forEach(x => { new Image().src = img(x); });
}
function answer(b, good, p) {
  open = false; ok += good; b.classList.add('chosen'); $('duel').classList.add('done'); const r = p[1] / p[4], s = document.createElement('strong');
  s.textContent = good ? T.right : T.wrong; $('msg').replaceChildren(s, T.apart((r >= 100 ? Math.round(r / 100) * 100 : Math.round(r)).toLocaleString()));
  $('next').textContent = i + 1 < N ? T.next : T.end; $('next').hidden = false; $('next').focus({ preventScroll: true }); if (!i) hit('play');
}
$('next').onclick = () => { if (++i < N) round(); else end(); };
function end() { hit('finish'); $('game').hidden = true; $('after').hidden = false; scrollTo(0, 0); $('score').textContent = ok + '/' + N; $('verdict').textContent = T.v(ok); }
$('again').onclick = start;
$('board').replaceChildren(...B.map(r => { const d = document.createElement('div'), h = document.createElement('h3'), a = document.createElement('span'), e = document.createElement('em'), t = document.createElement('div'), p = document.createElement('p'); d.className = 'row'; a.textContent = r[0]; e.textContent = r[1]; h.append(a, e); t.className = 'tick'; for (let k = 0; k < 100; k++) { const x = document.createElement('i'); if (k < r[1]) x.className = 'on'; t.append(x); } p.textContent = r[2]; d.append(h, t, p); return d; }));
$('share').onclick = async () => { hit('share'); const u = location.origin + location.pathname + '?s', d = { text: T.sh(ok), url: u }; if (navigator.share) { try { await navigator.share(d); } catch (e) {} } else { try { await navigator.clipboard.writeText(d.text + ' ' + u); $('share').textContent = zh ? '已複製' : 'Copied'; } catch (e) {} } };
const post = (mail, note) => fetch('https://docs.google.com/forms/d/e/1FAIpQLSdroUQKXKg8J9RdhHYyRjs0lOPl7n-EFhFH5PiWV_qoHVcnfA/formResponse', { method: 'POST', mode: 'no-cors', body: new URLSearchParams({ 'entry.1620067060': 'ODDS', 'entry.1339270647': note, 'entry.1760932335': mail }) });
let mail = '';
$('f').onsubmit = async ev => { ev.preventDefault(); mail = $('e').value.trim(); try { await post(mail, 'weekly ' + (zh ? 'zh' : 'en')); hit('mail'); $('say').textContent = T.ok; $('f').hidden = true; $('who').hidden = false; } catch (e) { $('say').textContent = T.bad; } };
$('who').onclick = ev => { const w = ev.target.dataset.w; if (!w) return; hit('client_' + w); $('who').hidden = true; if (w === 'yes') { post(mail, 'makes for clients').catch(() => {}); $('say').textContent = ''; $('pay').hidden = false; } else $('say').textContent = T.thx; };
$('tocut').onclick = () => hit('tocut');
$('pay').onclick = async ev => { const p = ev.target.dataset.p; if (!p) return; hit('pay_' + p); if (p === 'yes') post(mail, 'would pay 50').catch(() => {}); $('pay').hidden = true; $('say').textContent = T.thx; };
hit(/[?&]s\b/.test(location.search) ? 'open_shared' : 'open'); start();
})();
