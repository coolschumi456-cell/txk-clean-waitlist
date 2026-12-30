const st={get(k,d){try{const v=localStorage['yc_'+k];return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage['yc_'+k]=JSON.stringify(v)}catch(e){}}};
const recs=()=>{try{return JSON.parse(localStorage.yc2||'[]')}catch(e){return[]}},keep=L=>{try{localStorage.yc2=JSON.stringify(L.slice(0,400))}catch(e){}};
let A=(()=>{const a=st.get('A');return LG.includes(a)?a:uil()})(),B=(()=>{const b=st.get('B');return LG.includes(b)?b:A==='en'?'es':'en'})();
const guess=()=>{const r=(navigator.language||'').split('-')[1],m={US:'USD',CA:'CAD',GB:'GBP',AU:'AUD',NZ:'NZD',TW:'TWD',BR:'BRL',PL:'PLN',DE:'EUR',FR:'EUR',ES:'EUR',IE:'EUR',AT:'EUR',PT:'EUR'};return m[(r||'').toUpperCase()]||'USD'};
let W0=dec0((location.hash.match(/#w=([\w-]+)/)||[])[1]||''),K=CUR.includes(st.get('k'))?st.get('k'):guess(),me=st.get('me',{}),TW=()=>A==='zh'&&B==='zh',LN=()=>K==='TWD'||A==='zh'&&/TW/i.test(navigator.language||''),ex=l=>TW()?'客廳多兩個插座，三千六百元，多一天':ui('ex',l),c=null,cur='home',G='';
const cm=l=>l==='zh'?'，':', ',dt=l=>l==='zh'?'。':'. ',low=s=>s?s[0].toUpperCase()+s.slice(1):s,lang=(l,u)=>{try{return new Intl.DisplayNames([BCP[u]],{type:'language'}).of(l==='zh'?'zh':l)}catch(e){return l}};
const own={en:'English',es:'Español',pt:'Português',pl:'Polski',fr:'Français',de:'Deutsch',zh:'中文'};
const V=['home','lis','chk','pick','me','cust','voice','send','one','about'];
const show=v=>{cur=v;for(const x of V)$(x).hidden=x!==v;scrollTo(0,0);document.querySelector('meta[name=theme-color]').content=v==='cust'||v==='voice'?'#ffdc2e':'#ffffff'};
const go=v=>{history.pushState({v},'');show(v)},home=()=>{if(canSay)speechSynthesis.cancel();if(/#r=/.test(location.hash))history.replaceState(null,'',location.pathname);show('home');words()};
addEventListener('popstate',()=>{stopRec();home()});
// ---- words on the screen
const words=()=>{const u=A,T=(i,k)=>$(i).textContent=ui(k,u);document.documentElement.lang=BCP[u];
 T('ly','you');T('lt','they');T('say','say');T('typ','typ');T('lst','lst');T('micl','tap');T('ab','abt');T('d1','d1');$('d1').textContent=$('h1').textContent=A===B?ui('d3',u):ui('d1',u).replace('{L}',lang(B,u));
 $('ex').textContent=ex(A);if(A===B){const h=hear(ex(A),A);$('ex2').textContent=h.t+'\n'+money(h.p,TW()?'TWD':'USD',A)+(h.d?'\n'+fm('days',A)+' +'+h.d:'')}else $('ex2').textContent=ui('ex',B);$('ex2').lang=BCP[B];$('exh').innerHTML=SP;$('exh').append(ui('hear',u));$('exh').hidden=!canSay;$('mic').setAttribute('aria-label',ui('tap',u));
 $('gr').hidden=!G;if(G)$('gr').textContent=ui('gr',u).replace('{G}',G);
 T('lst2','lis');T('ldn','dn');T('lcx','cx');T('again','tap');T('wht','wht');T('dl','ex');$('dl').textContent=fm('days',u);$('pay').children[0].textContent=fm('pe',u);$('pay').children[1].textContent=fm('pb',u);T('trd','trd');$('hear').innerHTML=SP;$('hear').append(ui('hear',u));T('sho','sho');T('snd','snd');
 T('mh','who');T('mp','whop');T('mnl','who');T('mcl','co');T('mtl','fp');T('mgo','cnt');T('cnl','cn');T('cpl','cp');$('stx').textContent=ui(LN()?'sln':'stx',u);$('swa').textContent=ui(LN()?'stx':'swa',u);T('ltr','ltr');for(const b of document.querySelectorAll('[data-back]'))b.textContent=ui(b.closest('#me,#send,#pick,#chk')?'cx':'dn',u);
 T('wh','want');T('wel','em');T('wb','want');T('pv','pv');$('ap').replaceChildren(...['a1','a2','a3','a4'].map(k=>E('p','',TW()&&TX[k]||ui(k,u))));list()};
for(const[i,g,s]of[['A',()=>A,v=>{A=v;st.set('A',v)}],['B',()=>B,v=>{B=v;st.set('B',v)}]]){for(const l of LG){const o=E('option','',own[l]);o.value=l;$(i).append(o)}$(i).value=g();$(i).onchange=e=>{s(e.target.value);words()}}
for(const k of CUR){const o=E('option','',k);o.value=k;$('cur').append(o)}
for(const b of document.querySelectorAll('[data-back]'))b.onclick=()=>history.back();
const TX={a1:'你講一句話，畫面就填好，客人當場看、當場簽名。',a2:'每張都寫明做什麼、多少錢、多幾天、什麼時候付，而且動工前雙方都同意。內政部的裝修工程契約範本也是先簽認、再施工。這不是法律意見。',a3:'免費，張數不限。'};
// ---- the list
const it=r=>{const q=openc(r.c);if(!q)return'';const b=E('button','it s'+r.s,null,E('b','',said(q,A)),E('i','',money(q.p,q.k,A)),E('small','',ui('s'+r.s,A)));b.type='button';b.onclick=()=>{one(r.id);go('one')};return b};
const list=()=>{const L=recs();$('first').hidden=!!L.length;$('list').hidden=!L.length;if(!L.length)return;const m=new Map;for(const r of L){const q=openc(r.c);if(!q)continue;const n=q.n||'';if(!m.has(n))m.set(n,[]);m.get(n).push([r,q])}
 $('list').replaceChildren(...[...m].flatMap(([n,R])=>{const h=E('div','gh',null,E('span','',n||ui('nn',A))),ok=R.filter(([r,q])=>r.s>0&&q.k===R[0][1].k);if(n&&ok.length>1){const b=E('button','t',ui('bil',A)+cm(A)+money(ok.reduce((a,[,q])=>a+q.p,0),ok[0][1].k,A));b.type='button';b.onclick=()=>bill(n,ok);h.append(b)}return[h,...R.map(([r])=>it(r))]}),E('div','sv',null,(()=>{const b=E('button','b o',ui('sav',A));b.type='button';b.id='sav';b.onclick=()=>save(b);return b})(),E('p','fl',ui('savn',A))),(()=>{const b=E('button','t',ui('abt',A));b.type='button';b.style.marginTop='18px';b.onclick=$('ab').onclick;return b})())};
// one file with every extra, its signature link and the recorded yes. Opens anywhere, needs nothing from us
const h0=s=>String(s).replace(/[&<>"']/g,m=>'&#'+m.charCodeAt(0)+';');
const save=async b=>{b.disabled=true;try{hit('save');const R=[];for(const r of recs()){const q=openc(r.c);if(!q)continue;const s=opens(r.sig);let a='';if(r.v)try{const v=await vget(r.id);if(v)a='<audio controls src="'+await new Promise((y,n)=>{const f=new FileReader;f.onload=()=>y(f.result);f.onerror=n;f.readAsDataURL(v)})+'"></audio>'}catch(e){}
  R.push('<li><b>'+h0(q.n||ui('nn',A))+'</b> '+h0(when(q.d,A))+'<h2>'+h0(said(q,A))+'</h2><p>'+h0(money(q.p,q.k,A))+' · '+h0(q.x?fm('days',A)+' +'+q.x:fm('nod',A))+' · '+h0(paid(q,A))+'</p><p>'+h0(ui('s'+r.s,A))+(s?' · '+h0(fm('ok',A).replace('{N}',s.n)+cm(A)+when(s.t,A)):'')+'</p><p>'+h0(await code(r.c))+'</p>'+a+'<p><a href="'+h0(base()+'y/#c='+r.c+(r.sig?'&s='+r.sig:''))+'">'+h0(ui('opn',A))+'</a></p></li>')}
 const n='extra-work-'+new Date().toISOString().slice(0,10)+'.html',f=new File(['<!doctype html><html lang="'+BCP[A]+'"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+h0(me.c||me.f||'Yellow Copy')+'</title><style>body{font:17px/1.45 system-ui,sans-serif;max-width:640px;margin:24px auto;padding:0 18px;color:#000}ul{list-style:none;padding:0}li{border-top:1px solid #bbb;padding:16px 0}h2{font-size:21px;margin:4px 0}p{margin:4px 0}a{color:#000}</style><h1>'+h0(me.c||me.f||'Yellow Copy')+'</h1><ul>'+R.join('')+'</ul></html>'],n,{type:'text/html'});
 let done=0;if(matchMedia('(pointer:coarse)').matches&&navigator.canShare&&navigator.canShare({files:[f]}))try{await navigator.share({files:[f]});done=1}catch(e){done=e.name==='AbortError'}
 if(!done){const a=E('a');a.href=URL.createObjectURL(f);a.download=n;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),6e4)}}finally{b.disabled=false}};
const bill=async(n,ok)=>{const q=ok[0][1],rows=[];for(const[r,x]of ok){const s=opens(r.sig);rows.push([said(x,q.B),x.p,x.d,s?s.n:n,await code(r.c)])}const u=base()+'y/#t='+enc0([2,shop(q),n,q.k,q.B,q.ph,rows]);hit('bill');location.href=reach(ok[0][0].to,ok[0][0].w,fm('m5',q.B).replace('{F}',shop(q))+' '+u)};
// ---- listening
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;let R=null,heard='';
const stopRec=()=>{if(R){const r=R;R=null;try{r.abort()}catch(e){}}};
const noMic=()=>{$('he').hidden=false;$('he').textContent=ui('nm',A);st.set('nomic',1)};
const take=()=>{const t=heard.trim();stopRec();if(!t){history.back();return}hit('say');const h=hear(t,A);fresh(h.t||t,h.p,h.d,h.k);history.replaceState({v:'chk'},'');show('chk');size()};
const listen=()=>{if(canSay)speechSynthesis.cancel();$('he').hidden=true;if(!SR){noMic();return}heard='';let done='';$('live').className='e';$('live').textContent=ex(A);
 const r=R=new SR;r.lang=A==='zh'?'zh-TW':A==='en'?(navigator.language||'').startsWith('en')?navigator.language:'en-US':BCP[A];r.interimResults=true;r.continuous=false;r.maxAlternatives=1;
 r.onresult=e=>{if(R!==r)return;let s='';for(let i=0;i<e.results.length;i++)s+=e.results[i][0].transcript+(/^zh/.test(r.lang)?'':' ');heard=s;$('live').className='';$('live').textContent=s};
 r.onerror=e=>{if(R!==r)return;if(['not-allowed','service-not-allowed','audio-capture','language-not-supported','network'].includes(e.error)){R=null;history.back();setTimeout(noMic,60)}};
 r.onend=()=>{if(R===r)take()};try{r.start();if(cur==='chk'){history.replaceState({v:'lis'},'');show('lis')}else go('lis')}catch(e){R=null;noMic()}};
$('mic').onclick=$('again').onclick=listen;$('ldn').onclick=()=>{if(!R)return;const r=R;try{r.stop()}catch(e){}setTimeout(()=>{if(R===r)take()},900)};$('lcx').onclick=()=>{stopRec();history.back()};
$('exh').onclick=()=>{hit('demo');speak(ex(B),B)};
// ---- check it
const rid=()=>[...crypto.getRandomValues(new Uint8Array(5))].map(x=>x.toString(36).padStart(2,'0')).join('').slice(0,8);
let typ=0,kp=0,kd=0,hp=0,hd=0,wait=null;const fresh=(t,p,d,k)=>{typ=hp=hd=0;kp=p>0;kd=d>0;wait=null;c={id:rid(),A,B,o:t,t:'',p:p||0,k:k||K,x:d||0,y:'e',n:'',w:0};const last=recs()[0],q=last&&openc(last.c);if(q&&Date.now()-Date.parse(q.d)<36e5*10){c.n=q.n;c.to=last.to}$('txt').value=t[0]==='#'?item(t.slice(1),A):t;$('pr').value=p||'';$('cur').value=c.k;$('dx').textContent=c.x;$('ce').textContent='';pay();sayit()};
const pay=()=>{for(const b of $('pay').children)b.setAttribute('aria-pressed',b.dataset.y===c.y)};
const size=()=>{const t=$('txt');t.style.height='auto';t.style.height=t.scrollHeight+'px'};
const plain=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^\p{L}\p{N}\s]/gu,'').replace(/\b(the|a|an|la|el|los|las|un|una|o|os|as|um|uma|le|les|l|une|des|das|der|die|den|ein|eine)\b/g,'').replace(/\s+/g,' ').trim();
const known=t=>{const w=plain(t);if(!w)return null;for(const g in IT)for(let i=0;i<IT[g].length;i++)if(plain(pick(IT[g][i],A))===w)return'#'+g+'.'+i;return null};
const mm=async(t,a,b)=>{if(a==='zh')t=t.replace(/客人|房客|屋主/g,'客戶');const z=x=>x==='zh'?'zh-TW':x==='pt'?'pt-BR':x,j=await(await fetch('https://api.mymemory.translated.net/get?q='+encodeURIComponent(t)+'&langpair='+z(a)+'|'+z(b),{signal:AbortSignal.timeout(9000)})).json(),r=j.responseData&&j.responseData.translatedText;if(+j.responseStatus!==200||!r||/MYMEMORY WARNING|INVALID/i.test(r))throw 0;const d=E('textarea');d.innerHTML=r;return d.value.slice(0,300)};
let turn=0,busy=null;const face=()=>{$('tx').lang=BCP[B];$('tx').textContent=said(c,B)};
const sayit=()=>{const my=++turn,t=$('txt').value.trim();$('bk').hidden=true;$('th').hidden=A===B;if(!t){c.o='';$('tx').textContent='';return busy=null}const k=known(t);c.o=k||t;c.t='';wait=null;if(k||A===B){face();return busy=null}$('tx').textContent=ui('tr',A)+'…';let ok;wait=new Promise(y=>ok=y);
 return busy=(async()=>{try{const r=await mm(t,A,B).finally(()=>{if(my===turn)wait=null;setTimeout(ok)});if(my!==turn)return;c.t=low(r);face();try{const b=await mm(r,B,A);if(my!==turn)return;$('bk').hidden=false;$('bk').textContent=ui('bkt',A)+low(b)}catch(e){}}catch(e){if(my!==turn)return;$('tx').textContent=t;$('bk').hidden=false;$('bk').textContent=ui('nt',A)}})()};
let tm;
// typing works like talking: a number counts as the price when it's marked as money or comes last
const CASH=/[$€£]|\b(?:dollars?|bucks?|usd|cad|aud|nzd|mxn|eur|gbp|euros?|quid|pesos?|reais|real|z[lł]|z[lł]ot\p{L}*)(?!\p{L})|\bd[oó]lar\p{L}*|\bdolar\p{L}*|元|塊|块|美金|台幣|台币/iu;
const typed=()=>{const h=hear($('txt').value,A),raw=$('txt').value.trim(),sure=h.p>0&&(h.s||CASH.test(raw)||/\d[\d.,]*k?[\s.!]*$/i.test(raw));
 if(!hp){if(sure){c.p=h.p;$('pr').value=h.p;$('ce').textContent='';if(h.k&&CUR.includes(h.k))$('cur').value=c.k=h.k}else if(!kp){c.p=0;$('pr').value=''}}
 if(!hd&&(h.d||!kd))$('dx').textContent=c.x=h.d;
 return(sure||!h.p)&&(h.p&&!hp||h.d&&!hd)?h:null};
const settle=()=>{if(!typ)return;typ=0;clearTimeout(tm);const h=typed();if(h&&h.t){$('txt').value=h.t;kp=kp||h.p>0;kd=kd||h.d>0}size();sayit()};
$('txt').onblur=settle;$('txt').oninput=()=>{typ=1;size();typed();clearTimeout(tm);turn++;tm=setTimeout(sayit,700)};$('txt').onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();e.target.blur()}};
$('pr').oninput=()=>{hp=1;c.p=num($('pr').value);$('ce').textContent=''};$('cur').onchange=e=>{K=c.k=e.target.value;st.set('k',K)};
$('dm').onclick=()=>{hd=1;$('dx').textContent=c.x=Math.max(0,c.x-1)};$('dp').onclick=()=>{hd=1;$('dx').textContent=c.x=Math.min(365,c.x+1)};
$('pay').onclick=e=>{const b=e.target.closest('button');if(b){c.y=b.dataset.y;pay()}};$('hear').onclick=()=>speak(loud(c,B),B);
$('typ').onclick=()=>{hit('type');fresh('',0,0);go('chk');size();$('txt').focus()};
$('lst').onclick=()=>{hit('list');$('pl').replaceChildren(...Object.keys(IT).flatMap(g=>[E('h3','',pick(GR[g],A)),...IT[g].map((s,i)=>{const b=E('button','q',pick(s,A));b.type='button';b.onclick=()=>{fresh('#'+g+'.'+i,0,0);history.replaceState({v:'chk'},'');show('chk');size();$('pr').focus()};return b})]));go('pick')};
// ---- who you are, asked once
let next=null;const ready=f=>{settle();if(!c.o){$('txt').focus();return}if(!(c.p>0)){$('ce').textContent=ui('ep',A);$('pr').focus();return}if(!me.f||!me.p){next=f;$('mn').value=me.f||'';$('mc').value=me.c||(W0&&W0.co)||'';$('mt').value=me.p||'';$('mer').textContent='';go('me');$('mn').focus();return}if(wait){$('ce').textContent=ui('tr',A)+'…';const w=c;wait.then(()=>{$('ce').textContent='';if(c===w&&c.t&&(cur==='chk'||cur==='me'))ready(f);else if(cur==='me')history.back()});return}Object.assign(c,{f:me.f,co:me.c||'',ph:me.p,d:new Date().toISOString().slice(0,19)+'Z'});f()};
$('mf').onsubmit=e=>{e.preventDefault();const f=$('mn').value.trim(),p=$('mt').value.trim();if(!f||p.replace(/\D/g,'').length<6){$('mer').textContent=ui('en',A);(f?$('mt'):$('mn')).focus();return}me={f,c:$('mc').value.trim(),p};st.set('me',me);const n=next;next=null;history.replaceState({v:'x'},'');ready(n)};
const store=r=>{try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist().catch(()=>{})}catch(e){}const L=recs(),i=L.findIndex(x=>x.id===r.id);i<0?L.unshift(r):L[i]={...L[i],...r};keep(L)};
// ---- hand the phone over
const go2=v=>cur==='me'||cur==='lis'?show(v):go(v);
$('sho').onclick=()=>ready(()=>{const cs=()=>packc(c);hit('show');offer($('cust'),c,{yes:(n,sig)=>{c.n=n;const s=cs();store({id:c.id,c:s,s:1,sig,t:Date.now(),to:c.to||''});hit('agree');voice(n)},no:()=>{hit('notyet');history.back()}});go2('cust');speak(loud(c,B),B)});
// ---- their voice, kept on this phone only
const db=()=>new Promise((y,n)=>{const q=indexedDB.open('yc',1);q.onupgradeneeded=()=>q.result.createObjectStore('v');q.onsuccess=()=>y(q.result);q.onerror=n}),vput=async(k,b)=>{const d=await db();await new Promise((y,n)=>{const t=d.transaction('v','readwrite');t.objectStore('v').put(b,k);t.oncomplete=y;t.onerror=n})},vget=async k=>{const d=await db();return new Promise((y,n)=>{const q=d.transaction('v').objectStore('v').get(k);q.onsuccess=()=>y(q.result);q.onerror=n})},vdel=async k=>{try{const d=await db();d.transaction('v','readwrite').objectStore('v').delete(k)}catch(e){}};
const back=()=>{const v=$('voice');v.replaceChildren(E('h2','',fm('hb',B)),(()=>{const b=E('button','b',ui('dn',A));b.type='button';b.id='hbk';b.style.marginTop='26px';b.onclick=()=>{sendv(c.id,1);show('send')};return b})())};
const voice=n=>{const v=$('voice');v.lang=BCP[B];show('voice');if(!(navigator.mediaDevices&&window.MediaRecorder)){back();return}
 const r=E('button','b',fm('rc',B)),s=E('button','t',fm('sk',B));r.type=s.type='button';r.id='rc';s.id='sk';v.replaceChildren(E('h2','',fm('vo',B)),(()=>{const p=E('p','',fm('vp',B).replace('{N}',n));p.id='vp';return p})(),r,s);s.onclick=back;
 let m=null,S=null,tmo;const id=c.id;r.onclick=async()=>{if(m){m.stop();return}r.disabled=true;try{S=await navigator.mediaDevices.getUserMedia({audio:true})}catch(e){back();return}r.disabled=false;const P=[];m=new MediaRecorder(S);m.ondataavailable=e=>e.data.size&&P.push(e.data);m.onstop=async()=>{clearTimeout(tmo);S.getTracks().forEach(t=>t.stop());const b=new Blob(P,{type:m.mimeType||'audio/mp4'});try{if(b.size>400){await vput(id,b);const L=recs(),q=L.find(x=>x.id===id);if(q){q.v=1;keep(L)}hit('voice')}}catch(e){}back()};m.start();r.textContent=fm('rs',B);s.hidden=true;tmo=setTimeout(()=>m.state==='recording'&&m.stop(),9000)}};
// ---- send it: a copy after signing, or the question when they aren't there
let S0=null;const sendv=(id,copy)=>{const r=recs().find(x=>x.id===id),q=r?openc(r.c):c;S0={id,copy};$('sh').textContent=copy?ui('sg',A).replace('{N}',q.n):ui('snd',A);$('sp').textContent=copy?ui('cop',A)+dt(A)+ui('copp',A):'';$('sp').hidden=!copy;$('cn').value=q.n||'';$('cn').closest('.r').hidden=!!copy;$('cp').value=(r?r.to:c.to)||'';$('ltr').hidden=!copy;$('ser').textContent=''};
$('snd').onclick=()=>ready(()=>{sendv(c.id,0);go2('send')});$('ltr').onclick=()=>home();
const out=w=>{const p=$('cp').value.trim();if(w!==2&&p.replace(/\D/g,'').length<6){$('ser').textContent=ui('ec',A);$('cp').focus();return}let r=recs().find(x=>x.id===S0.id),u,t;if(S0.copy){const q=openc(r.c);u=base()+'y/#c='+r.c+'&s='+r.sig+'&v=k'+(w?'&w='+w:'');t=fm('m4',q.B).replace('{F}',shop(q)).replace('{A}',money(q.p,q.k,q.B));store({id:r.id,to:p,w});hit('copysent')}else{c.n=$('cn').value.trim();const s=packc(c);u=base()+'y/#c='+s+(w?'&w='+w:'');t=fm('m1',c.B).replace('{F}',shop(c)).replace('{A}',money(c.p,c.k,c.B));store({id:c.id,c:s,s:0,t:Date.now(),to:p,w});hit('asked')}
 location.href=reach(p,w,t+' '+u);setTimeout(home,1200)};
$('stx').onclick=()=>out(LN()?2:0);$('swa').onclick=()=>out(LN()?0:1);
// ---- one extra, and what you can show if they deny it
const one=async id=>{const r=recs().find(x=>x.id===id);if(!r)return home();const q=openc(r.c),s=opens(r.sig),D=$('od'),K=await code(r.c),row=(k,t,x,b)=>{const e=E('div','pf'+(k?' k':''),null,E('b','',t));e.append(b||E('span'));if(x)e.append(E('small','',x));return e},B_=(t,f)=>{const b=E('button','t',t);b.type='button';b.onclick=f;return b};
 const L=E('a','b o',ui('opn',A));L.href='y/#c='+r.c+(r.sig?'&s='+r.sig:'');const del=B_(ui('del',A),()=>{if(del.dataset.q){keep(recs().filter(x=>x.id!==id));vdel(id);history.back()}else{del.dataset.q=1;del.textContent=ui('dlq',A)}});
 D.replaceChildren(E('p','fl',(q.n||ui('nn',A))+cm(A)+when(q.d,A)),E('h2','',said(q,A)),E('p','big',money(q.p,q.k,A)),E('p','fl',(q.x?fm('days',A)+' +'+q.x:fm('nod',A))+dt(A)+paid(q,A)),(()=>{const h=E('h2','',ui('prv',A));h.style.cssText='font-size:23px;margin:28px 0 6px';return h})(),
 row(s,ui('p1',A),s?fm('ok',A).replace('{N}',s.n)+cm(A)+when(s.t,A):ui('non',A)),
 row(r.v,ui('p2',A),r.v?'':ui('non',A),r.v?B_(ui('ply',A),async()=>{const b=await vget(id);if(b)new Audio(URL.createObjectURL(b)).play()}):null),
 row(r.s===2,ui('p3',A),r.s===2?when(r.z||r.t,A):ui('non',A)),row(r.s===2,ui('p4',A)),E('p','cd',K));
 const g=E('div','gx');if(r.s===1){const b=E('button','b',ui('cop',A));b.type='button';b.onclick=()=>{sendv(id,1);go('send')};g.append(b)}if(r.s>0)g.append(L);else{const b=E('button','b',ui('sho',A));b.type='button';b.onclick=()=>{c={...q,to:r.to};B!==q.B&&(B=q.B);$('cust').replaceChildren();offer($('cust'),c,{yes:(n,sig)=>{c.n=n;store({id,c:packc(c),s:1,sig,t:Date.now()});hit('agree');voice(n)},no:()=>history.back()});go('cust');speak(loud(c,B),B)};g.append(b)}g.append(del);D.append(g)};
$('ab').onclick=()=>go('about');
$('wf').onsubmit=async e=>{e.preventDefault();$('wb').disabled=true;try{await fetch('https://docs.google.com/forms/d/e/1FAIpQLSdroUQKXKg8J9RdhHYyRjs0lOPl7n-EFhFH5PiWV_qoHVcnfA/formResponse',{method:'POST',mode:'no-cors',body:new URLSearchParams({'entry.1620067060':'COPY','entry.1339270647':`25 | ${A}>${B} | ${me.c||me.f||''} | ${G} | ${navigator.language}`,'entry.1760932335':$('we').value.trim()})});hit('want');$('wo').textContent=ui('got',A)}catch(x){$('wo').textContent=ui('bad',A)}$('wb').disabled=false};
// ---- start
(()=>{if(W0){if(LG.includes(W0.a)){A=W0.a;$('A').value=A;st.set('A',A)}if(LG.includes(W0.b)){B=W0.b;$('B').value=B;st.set('B',B)}if(CUR.includes(W0.k)){K=W0.k;st.set('k',K)}hit('letter')}const h=location.hash,g=dec0((h.match(/#g=([\w-]+)/)||[])[1]||'');if(g){G=String(typeof g==='string'?g:g.n||g.g||'').slice(0,80);if(g.l&&LG.includes(g.l)&&!st.get('A')){A=g.l;$('A').value=A}st.set('g',G)}else G=st.get('g','')||'';if(typeof G!=='string')G='';if(h==='#via'){hit('via');history.replaceState(null,'',location.pathname)}show('home');words();
 const r=(h.match(/#r=([\w-]+)/)||[])[1];if(r&&recs().some(x=>x.id===r)){history.replaceState(null,'',location.pathname);one(r);go('one')}
 if(matchMedia('(min-width:900px)').matches){const s=E('script');s.src='qr.js?3';s.onload=()=>{$('qr').innerHTML=QR(location.href.split('#')[0]+(g||W0?h:''));$('qr').append(E('span','',ui('d2',A)))};document.body.append(s)}hit('open')})();
