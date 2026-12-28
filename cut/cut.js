const zh = (() => { try { if (localStorage.odds_lang) return localStorage.odds_lang === 'zh'; } catch (e) {} return /^zh/i.test(navigator.language || ''); })();
const $ = i => document.getElementById(i), s1 = x => (Math.round(x * 10) / 10).toFixed(1), clock = t => Math.floor(t / 60) + ':' + String(Math.floor(t % 60)).padStart(2, '0');
const Z = {
  h1: '找出你短片裡沒動靜的那幾秒。', pick: '選一支影片', safe: '影片留在你的手機裡，不會上傳。', precap: '這是我們自己的機器人對打，還沒剪之前，一格一秒。劃掉的地方：畫面沒動，也沒聲音。', demo: '拿這支試試看', work: '正在找沒動靜的地方', again: '換一支影片',
  h2: '畫面多久換一次？', note: '我們在 2026 年 12 月量了 301 支 3 分鐘內的公開影片：121 支破 1 萬觀看，180 支來自從沒破過 1 萬的帳號。題材是動畫、開店教學、英文教學。前兩種有這個差別，英文教學沒有。這是差別，不是保證。',
  odds: '這個題材值得拍嗎？', oddsp: '有的題材拍兩支就有一支破 1 萬，有的幾乎不會。先猜，再看數字。', oddsb: '玩「哪一支爆了？」', q0: '常見問題', q1: '什麼叫沒動靜？', a1: '畫面幾乎沒動、聲音也停下來，連續 0.4 秒以上。安靜但有動作的不算，畫面不動但有人在講話的也不算。', q2: '它會對我的影片做什麼？', a2: '把那幾段拿掉，剩下的接起來。聲音原封不動，畫面用接近原本的畫質重存一次。', q3: '哪些影片可以用？', a3: '3 分鐘以內的 MP4、MOV，用新版的 Chrome、Edge 或 Safari 開。瀏覽器不能存影片的話，還是會告訴你要剪哪幾秒。' };
const T = zh ? {
  dead: n => n ? '畫面沒動，也沒聲音。' : '沒有一秒是空的。', cap: s => `一格 ${s} 秒，劃掉的是沒動靜的地方。`, cut: x => `把這 ${x} 秒剪掉`, cutting: p => `正在剪 ${p}%`, save: x => `存下剪好的影片（${x} 秒）`, yours: '你的影片', hit: '破 1 萬的影片', flop: '從沒破過 1 萬的帳號', every: x => `每 ${x} 秒`, never: '沒換過',
  wait: (d, a, b) => `最久的一段 ${d} 秒都是同一個畫面，在 ${a} 到 ${b}。在那裡插一個新鏡頭。`, busy: d => `最久的一個鏡頭有 ${d} 秒，但畫面一直在動，這樣也行得通：一鏡到底的機器人對打，100 支有 52 支破 1 萬。`, frame: (a, b) => `${a} / ${b} 秒`, long: '這支超過 3 分鐘，請選短一點的。', bad: '這個瀏覽器打不開這支影片，換 Chrome 或 Safari 試試。', noenc: '這個瀏覽器不能存影片。在你的剪輯軟體裡剪掉這幾段：'
} : {
  dead: n => n ? 'where nothing moves and nothing is heard.' : 'Not one second is empty.', cap: s => (s === 1 ? 'One frame per second.' : `One frame every ${s} seconds.`) + ' Struck through: dead.', cut: x => `Cut those ${x} seconds`, cutting: p => `Cutting, ${p}%`, save: x => `Save the cut video (${x} s)`, yours: 'Yours', hit: 'Passed 10,000 views', flop: 'Accounts that never have', every: x => `every ${x} s`, never: 'never',
  wait: (d, a, b) => `The longest stretch on one picture is ${d} seconds, from ${a} to ${b}. Put another shot there.`, busy: d => `Your longest shot runs ${d} seconds, but it keeps moving. That can work: robot fights filmed in one take pass 10,000 views 52 times in 100.`, frame: (a, b) => `${a} of ${b} seconds`, long: "That one is over 3 minutes. Pick a shorter video.", bad: "This browser can't open that video. Try Chrome or Safari.", noenc: "This browser can't save video. Cut these parts in your editing app: " };
if (zh) { document.documentElement.lang = 'zh-Hant'; document.title = '找出短片裡沒動靜的那幾秒'; document.querySelectorAll('[data-t]').forEach(e => { e.textContent = Z[e.dataset.t]; }); $('lang').textContent = 'English'; }
$('lang').onclick = () => { try { localStorage.odds_lang = zh ? 'en' : 'zh'; } catch (e) {} location.reload(); };
const hit = e => { try { if (localStorage.shh_me || !/github\.io$/.test(location.hostname)) return; fetch('https://abacus.jasoncameron.dev/hit/cut-stats/' + e, { keepalive: true }).catch(() => {}); } catch (x) {} };
const show = id => { ['ask', 'work', 'res'].forEach(k => { $(k).hidden = k !== id; }); $('again').hidden = id !== 'res'; $('faq').hidden = id === 'work'; scrollTo(0, 0); };
const lib = () => import('./mediabunny-1.66.4.min.mjs');
let now = null;

// Same measuring rules as the 301-video count: 10 frames a second, 90x160 grey, a cut = big change in both pixels and histogram.
async function look(file, tell) {
  const M = await lib(), input = new M.Input({ source: new M.BlobSource(file), formats: M.ALL_FORMATS }), vt = await input.getPrimaryVideoTrack(), at = await input.getPrimaryAudioTrack();
  if (!vt || !(await vt.canDecode())) throw Error('bad');
  const dur = await vt.computeDuration(); if (dur > 181) throw Error('long');
  const vw = await vt.getDisplayWidth(), vh = await vt.getDisplayHeight(), up = vh > vw, W = up ? 90 : 160, H = up ? 160 : 90, K = 3, n = Math.max(1, Math.floor(dur * 10)), step = Math.max(1, Math.ceil(dur / 40));
  const sink = new M.CanvasSink(vt, { width: W * K, height: H * K, fit: 'fill', poolSize: 2 }), work = document.createElement('canvas'); work.width = W * K; work.height = H * K; const cx = work.getContext('2d', { willReadFrequently: true });
  const d = new Float32Array(n), hd = new Float32Array(n), cells = []; let last = null, lh = null, i = 0;
  for await (const c of sink.canvasesAtTimestamps(Array.from({ length: n }, (_, k) => k / 10))) {
    if (c) {
      cx.drawImage(c.canvas, 0, 0); const p = cx.getImageData(0, 0, W * K, H * K).data, g = new Float32Array(W * H), h = new Float32Array(32);
      for (let y = 0, q = 0; y < H * K; y++) for (let x = 0; x < W * K; x++, q += 4) g[(y / K | 0) * W + (x / K | 0)] += (p[q] * .299 + p[q + 1] * .587 + p[q + 2] * .114) / (K * K);
      for (const v of g) h[Math.min(31, v >> 3)] += 1 / g.length;
      if (last) { let a = 0, b = 0; for (let k = 0; k < g.length; k++) a += Math.abs(g[k] - last[k]); for (let k = 0; k < 32; k++) b += Math.abs(h[k] - lh[k]); d[i] = a / g.length; hd[i] = b; }
      last = g; lh = h; if (i % (step * 10) === 0) { const t = document.createElement('canvas'); t.width = W * 2; t.height = H * 2; const q = t.getContext('2d'); q.imageSmoothingQuality = 'high'; q.drawImage(work, 0, 0, t.width, t.height); cells.push(t); }
    }
    if (++i % 5 === 0) { tell(i / n, i / 10, dur); await new Promise(r => setTimeout(r)); }
  }
  let quiet = new Uint8Array(n).fill(1), sound = false;
  if (at) try {
    const b = await new OfflineAudioContext(1, 1, 48000).decodeAudioData(await file.arrayBuffer()), L = b.length, m = new Float32Array(L);
    for (let c = 0; c < b.numberOfChannels; c++) { const x = b.getChannelData(c); for (let k = 0; k < L; k++) m[k] += x[k] / b.numberOfChannels; }
    let all = 0; const r = new Float32Array(n); for (let k = 0; k < n; k++) { let e = 0; const a = k * 4800, z = Math.min(L, a + 4800); for (let j = a; j < z; j++) e += m[j] * m[j]; all += e; r[k] = 10 * Math.log10(e / Math.max(1, z - a) + 1e-12); }
    const avg = 10 * Math.log10(all / L + 1e-12); if (avg > -70) { sound = true; for (let k = 0; k < n; k++) quiet[k] = r[k] < avg - 12 || r[k] < -58 ? 1 : 0; }
  } catch (e) { quiet.fill(0); sound = true; }
  const cuts = []; for (let k = 1; k < n; k++) if (d[k] > 14 && hd[k] > .45 && !(cuts.length && k - cuts[cuts.length - 1] <= 2)) cuts.push(k);
  const calm = k => { let a = 0, c = 0; for (let j = Math.max(1, k - 2); j <= Math.min(n - 1, k + 2); j++) { a += d[j]; c++; } return a / Math.max(1, c) < (sound ? 2.5 : .5); };
  const dead = []; for (let k = 0; k < n;) { if (!(quiet[k] && calm(k))) { k++; continue; } let e = k; while (e < n && quiet[e] && calm(e)) e++; if (e - k >= (k && e < n ? 4 : 2)) dead.push([k ? k / 10 + .1 : 0, e < n ? e / 10 - .05 : dur]); k = e; }
  if (dead.length === 1 && dead[0][1] - dead[0][0] > dur - .5) dead.length = 0;
  const marks = [0, ...cuts.map(k => k / 10), dur]; let wait = [0, 0]; for (let k = 1; k < marks.length; k++) if (marks[k] - marks[k - 1] > wait[1] - wait[0]) wait = [marks[k - 1], marks[k]];
  const w = d.slice(Math.max(1, Math.round(wait[0] * 10) + 1), Math.round(wait[1] * 10)), busy = w.reduce((x, y) => x + y, 0) / Math.max(1, w.length) >= 3;
  return { M, input, vt, at, file, dur, vw, vh, step, cells, cuts, dead, busy, lost: dead.reduce((a, x) => a + x[1] - x[0], 0), wait };
}
function sheet(o) {
  const c = $('sheet'), wide = c.parentElement.clientWidth, cols = o.vh > o.vw ? (wide < 520 ? 7 : 12) : (wide < 520 ? 4 : 6), dpr = Math.min(2, devicePixelRatio || 1), gap = 3 * dpr, w = (wide * dpr - gap * (cols - 1)) / cols, h = w * (o.vh > o.vw ? 16 / 9 : 9 / 16), rows = Math.ceil(o.cells.length / cols);
  c.width = wide * dpr; c.height = rows * h + (rows - 1) * gap; const x = c.getContext('2d'); x.imageSmoothingQuality = 'high';
  o.cells.forEach((t, k) => {
    const X = (k % cols) * (w + gap), Y = Math.floor(k / cols) * (h + gap), a = k * o.step, span = Math.min(o.step, o.dur - a); x.drawImage(t, X, Y, w, h);
    for (const [p, q] of o.dead) { const l = Math.max(0, (p - a) / o.step), r = Math.min(1, (q - a) / o.step); if (r - l < .04 || span <= 0) continue; x.fillStyle = 'rgba(255,255,255,.84)'; x.fillRect(X + l * w, Y, (r - l) * w, h); x.save(); x.beginPath(); x.rect(X + l * w, Y, (r - l) * w, h); x.clip(); x.strokeStyle = '#111'; x.lineWidth = 3 * dpr; x.beginPath(); x.moveTo(X, Y + h); x.lineTo(X + w, Y); x.stroke(); x.restore(); }
  });
}
function pace(o) {
  const row = (name, every, k) => { const d = document.createElement('div'), a = document.createElement('span'), b = document.createElement('b'), p = document.createElement('p'); a.textContent = name; b.textContent = every ? T.every(s1(every)) : T.never; d.append(a, b); p.className = k; p.setAttribute('aria-hidden', 'true'); const L = 30; for (let t = 0, e = every || L; t < L - .2; t += e) { const i = document.createElement('i'); i.style.width = `calc(${Math.min(e, L - t) / L * 100}% - 4px)`; p.append(i); } return [d, p]; };
  $('pace').replaceChildren(...row(T.yours, o.cuts.length ? o.dur / o.cuts.length : 0, 'y'), ...row(T.hit, 5.2, 'h'), ...row(T.flop, 15.4, 'f'));
}
function result(o) {
  now = o; show('res'); const x = s1(o.lost), sm = document.createElement('small'); sm.textContent = zh ? '秒' : 's'; $('n').replaceChildren(o.dead.length ? x : '0', sm); $('nt').textContent = T.dead(o.dead.length); $('cap').textContent = T.cap(o.step);
  $('cut').hidden = !o.dead.length; $('cut').disabled = false; $('cut').textContent = T.cut(x); $('out').hidden = true; $('err2').textContent = '';
  sheet(o); pace(o); const w = o.wait[1] - o.wait[0]; $('wait').hidden = w < 6; $('wait').textContent = o.busy ? T.busy(s1(w)) : T.wait(s1(w), clock(o.wait[0]), clock(o.wait[1])); hit(o.dead.length ? 'result' : 'nodead');
}
async function run(file) {
  $('err').textContent = ''; show('work'); $('pb').style.width = '0'; $('pt').textContent = '';
  try { result(await look(file, (p, a, b) => { $('pb').style.width = p * 100 + '%'; $('pt').textContent = T.frame(Math.floor(a), Math.round(b)); })); }
  catch (e) { console.warn(e); show('ask'); $('err').textContent = e.message === 'long' ? T.long : T.bad; hit('fail'); }
}
async function cut(o, tell) {
  const { M } = o, keep = []; let p = 0; for (const [a, b] of o.dead) { if (a - p > .05) keep.push([p, a]); p = b; } if (o.dur - p > .05) keep.push([p, o.dur]);
  const w = o.vw & ~1, h = o.vh & ~1, bitrate = Math.round(Math.min(w * h * 8, Math.max(w * h * 2.4, o.file.size * 8 / o.dur * 1.3))), codec = await M.getFirstEncodableVideoCodec(['avc', 'hevc', 'vp9', 'av1'], { width: w, height: h, bitrate }), format = new M.Mp4OutputFormat({ fastStart: 'in-memory' });
  if (!codec) throw Error('noenc');
  const ac = o.at && await o.at.getCodec(); if (o.at && !(ac && format.getSupportedAudioCodecs().includes(ac))) throw Error('noenc');
  const out = new M.Output({ format, target: new M.BufferTarget() }), vs = new M.VideoSampleSource({ codec, bitrate, keyFrameInterval: 2 }), as = ac ? new M.EncodedAudioPacketSource(ac) : null; out.addVideoTrack(vs); if (as) out.addAudioTrack(as); await out.start();
  const pics = new M.CanvasSink(o.vt, { width: w, height: h, fit: 'fill', poolSize: 3 }), aps = as && new M.EncodedPacketSink(o.at), total = keep.reduce((s, k) => s + k[1] - k[0], 0); let T0 = 0, done = 0, first = true, prev = -1, cfg = as && await o.at.getDecoderConfig();
  for (const [a, b] of keep) {
    let base = a, end = T0 + b - a;
    if (as) { let q = a <= 0 ? await aps.getFirstPacket() : await aps.getPacket(a), t = T0; if (q && a > 0 && q.timestamp < a - q.duration / 2) q = await aps.getNextPacket(q); if (q) base = Math.max(0, q.timestamp); while (q && q.timestamp + q.duration / 2 < b) { if (q.timestamp + q.duration > 0) { await as.add(q.clone({ timestamp: t }), first ? { decoderConfig: cfg } : undefined); first = false; t += q.duration; } q = await aps.getNextPacket(q); } if (t > T0) end = t; }
    for await (const c of pics.canvases(a, b)) { const t = Math.max(T0, T0 + c.timestamp - base); if (t <= prev + .004 || t >= end) continue; const f = new M.VideoSample(c.canvas, { timestamp: t, duration: c.duration || 1 / 30 }); await vs.add(f); f.close(); prev = t; tell(Math.min(1, (done + c.timestamp - a) / total)); }
    done += b - a; T0 = end;
  }
  await out.finalize(); return { blob: new Blob([out.target.buffer], { type: 'video/mp4' }), dur: T0, codec };
}
let made = null;
$('cut').onclick = async () => {
  const b = $('cut'); b.disabled = true; hit('cut'); $('err2').textContent = '';
  try { b.textContent = T.cutting(0); made = await cut(now, p => { b.textContent = T.cutting(Math.round(p * 100)); }); $('v').src = URL.createObjectURL(made.blob); $('save').textContent = T.save(s1(made.dur)); b.hidden = true; $('out').hidden = false; }
  catch (e) { console.warn(e); b.hidden = true; $('err2').textContent = T.noenc + now.dead.map(x => s1(x[0]) + '–' + s1(x[1])).join(zh ? '、' : ', '); hit('nosave'); }
};
$('save').onclick = async () => {
  hit('save'); const f = new File([made.blob], 'cut.mp4', { type: 'video/mp4' });
  if (matchMedia('(pointer:coarse)').matches && navigator.canShare && navigator.canShare({ files: [f] })) { try { await navigator.share({ files: [f] }); return; } catch (e) { if (e.name === 'AbortError') return; } }
  const a = document.createElement('a'); a.href = $('v').src; a.download = 'cut.mp4'; document.body.append(a); a.click(); a.remove();
};
$('pick').onclick = () => $('file').click();
$('file').onchange = () => { const f = $('file').files[0]; if (f) { hit('pick'); run(f); } $('file').value = ''; };
$('demo').onclick = async () => { hit('demo'); run(await (await fetch('demo.mp4')).blob()); };
$('again').onclick = () => { $('v').removeAttribute('src'); show('ask'); $('pick').focus({ preventScroll: true }); };
$('toodds').onclick = () => hit('toodds');
addEventListener('dragover', e => e.preventDefault()); addEventListener('drop', e => { e.preventDefault(); const f = e.dataTransfer.files[0]; if (f) { hit('pick'); run(f); } });
let rw = innerWidth; addEventListener('resize', () => { if (innerWidth !== rw) { rw = innerWidth; if (!$('res').hidden && now) sheet(now); } });
hit('open');
if (new URLSearchParams(location.search).has('t')) globalThis.__cut = { look, cut, result, run };
