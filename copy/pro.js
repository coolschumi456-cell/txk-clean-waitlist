// Signed links are made with the private key kept off this site. Sign the base64url text, not the decoded JSON.
const PAY='https://www.paypal.com/ncp/payment/KR3UW6SZZVNTC';
const PUB={kty:'EC',crv:'P-256',x:'pyooX-_aLZM68u2dcO1wza-cL3wocOa2az6qG7bLmFU',y:'od1U06bR6AJ4jUA33M9I4AouO-z2W52E91SKTB1OuZw'};
const DAY=86400000;
const verify=async token=>{try{
 if(typeof token!=='string'||!/^[\w-]{1,2048}\.[\w-]{85}[AQgw]$/.test(token))return null;
 const [body,s]=token.split('.'),key=await crypto.subtle.importKey('jwk',PUB,{name:'ECDSA',namedCurve:'P-256'},false,['verify']);
 const sig=Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));
 if(!await crypto.subtle.verify({name:'ECDSA',hash:'SHA-256'},key,sig,new TextEncoder().encode(body)))return null;
 const {n,e}=dec0(body);if(typeof n!=='string'||!n.trim())return null;
 let end=0;if(typeof e==='number')end=e<1e11?e*1000:e;
 else if(/^\d{4}-\d\d-\d\d$/.test(e)&&new Date(e).toISOString().slice(0,10)===e)end=Date.parse(e)+DAY;
 else if(/^\d{4}-\d\d-\d\dT.*Z$/.test(e))end=Date.parse(e);
 return end>Date.now()&&end<=864e13?{n,end}:null
 }catch(e){return null}};
let pass=null,alarm;
const proOn=()=>!!pass&&pass.end>Date.now(),stamp=()=>proOn()?line(me.line||[]):null;
const expire=()=>{clearTimeout(alarm);if(!pass)return;if(proOn()){alarm=setTimeout(expire,Math.min(pass.end-Date.now(),2e9));return}
 pass=null;if(cur==='home')dues();if(cur==='pro')proPage('invalid')};
const resume=()=>{expire();if(cur==='home')dues()};
addEventListener('pageshow',e=>{if(e.persisted)resume()});document.addEventListener('visibilitychange',()=>{if(!document.hidden)resume()});
addEventListener('storage',async e=>{if(e.key==='yc_me')me=st.get('me',{});if(e.key==='yc_key'||e.key==='yc_trial'){await restore();if(cur==='pro')proPage();if(cur==='home')dues()}if(e.key==='yc_bills'&&cur==='home')dues()});
const restore=async()=>{const k=st.get('key'),end=st.get('trial');pass=k?await verify(k):typeof end==='number'&&end>Date.now()?{end}:null;expire()};
const unlock=async k=>{const p=await verify(k);if(!p)return'invalid';if(!st.set('key',k))return'nosave';pass=p;hit('unlock');expire();proPage()};
// Buyers get a code by email, because mail apps rewrite links. A pasted link works too.
const redeem=()=>{const x=E('input');x.id='code';x.maxLength=4e3;x.autocomplete=x.autocapitalize='off';x.spellcheck=false;
 x.oninput=async()=>{const v=x.value.replace(/\s/g,''),m=v.match(/[\w-]+\.[\w-]{86}(?![\w-])/),e=m?await unlock(m[0]):v.length>20?'invalid':'';if(x.isConnected)$('perr').textContent=e?ui(e,A):''};
 return E('label','line',ui('code',A),x)};
const proPage=msg=>{
 const d=$('intro'),u=k=>ui(k,A),on=proOn();show('pro');$('pdone').textContent=u('dn');$('perr').textContent='';d.replaceChildren();
 if(msg)d.append(E('h2','',u(msg)));
 if(on){
  if(pass.n)d.append(E('h2','',pass.n));d.append(E('p','',u('until').replace('{D}',when(pass.end-1,A))),E('p','fl hw',u('p2a')));
  const a=stamp();for(const [i,k]of ['lic','addr','web'].entries()){
   const x=E('input');x.id=k;x.maxLength=[60,160,120][i];x.value=a[i];x.autocomplete=['off','street-address','url'][i];if(i===2)x.inputMode='url';
   x.oninput=()=>{if(!proOn())return expire();a[i]=x.value;me.line=a;$('perr').textContent=st.set('me',me)?'':u('nosave')};d.append(E('label','line',i?u(k):fm(k,A),x))}
  const b=E('button','b y',u('dn'));b.id='pgo';b.onclick=leave;if(!pass.n)d.append(redeem());d.append(b);return}
 const b=E('button','b y',u(PAY?'buy':'notify'));b.id='buy';
 b.onclick=()=>{if(PAY){hit('buy');location.href=PAY;return}history.pushState({v:'about'},'',location.pathname+location.search);show('about');$('we').focus();$('wf').scrollIntoView()};
 d.append(E(msg?'p':'h2','',u('lead')),E('ul','',null,...['p0a','p1a','p2a','p3a'].map(k=>E('li','',u(k)))),E('p','price','US$97'),E('p','',u('year')),E('p','fl',u('cov')),b,redeem())};
const proRoute=async h=>{
 if(h==='#pro'){if(!proOn())hit('pro');proPage();return}
 history.replaceState(null,'',location.pathname+location.search);
 if(h==='#paid'){
  if(!proOn()&&st.get('trial')==null&&!st.get('key')){
   const end=Date.now()+14*DAY;if(!st.set('trial',end))return proPage('nosave');pass={end};hit('paid');expire()}
  return proPage(!proOn()?'used':pass.n?'':'on')}
 const e=await unlock(h.slice(3));if(e)proPage(e)};
const proHash=h=>h==='#pro'||h==='#paid'||h.startsWith('#k=');
// Free covers 3 new copies a calendar month. Nothing already made is ever locked, and shops we promised no limit keep it.
let held=null;
const leave=()=>{if(held){const v=held;held=null;show(v);return}home()};$('pdone').onclick=leave;
const use=()=>{const d=new Date,m=d.getFullYear()+'-'+(d.getMonth()+1),u=st.get('use',{});return u.m===m?u:{m,i:[]}};
const allow=id=>{const u=use().i;return proOn()||!!st.get('free0')||!!G||u.includes(id)||u.length<3},spend=id=>{const u=use();if(!u.i.includes(id)){u.i.push(id);st.set('use',u)}};
const gate=f=>()=>{if(allow(c.id))return f();hit('limit');held=cur;history.pushState({v:'pro'},'');proPage('lim')};

// Each bill is a snapshot. A new total for the same name and currency replaces the previous balance.
const bills=()=>ls('bills',[]);
const readBill=b=>{try{
 if(!b||typeof b.u!=='string'||!b.u.startsWith(base()+'y/#t=')||!Number.isFinite(b.t)||b.t<=0||b.t>864e13)return null;
 const [v,f,n,k,l,,rows,pd]=dec0(b.u.split('#t=')[1]);if(![2,3].includes(v)||typeof n!=='string'||typeof f!=='string'||!CUR.includes(k)||!LG.includes(l)||!Array.isArray(rows))return null;
 const total=sum(rows.map(q=>({p:q[1]}))),due=Math.max(0,Math.round((total-(v===3?Math.max(0,+pd||0):0))*100)/100);
 if(!isFinite(due))return null;return{...b,v,f,n,k,l,total,due}
 }catch(e){return null}};
const latest=()=>{const m=new Map;for(const b of bills()){const q=readBill(b);if(!q)continue;const k=q.n+'|'+q.k;if(!m.has(k))m.set(k,q)}return m};
const credited=(q,ok)=>{if(!q)return null;const ids=new Set(q.ids),same=ok.filter(([r])=>ids.has(r.id));
 if(!same.length)return null;const total=sum(same.map(([,x])=>x));return q.paid?total:Math.min(total,Math.round((q.total-q.due)*100)/100)};
const historyBills=()=>{const seen=new Set;return bills().map(readBill).filter(Boolean).map(b=>{const id=b.n+'|'+b.k;b.older=seen.has(id);seen.add(id);return b})};
const sendBill=(data,ok,to,w,t)=>{
 const p=stamp();if(p)data.push(p);const u=base()+'y/#t='+enc0(data),b={u,t:Date.now(),to,ids:ok.map(([r])=>r.id)};
 if(!st.set('bills',[b,...bills()])){const e=$(cur==='bv'?'be':'he');e.hidden=false;e.textContent=ui('nosave',A);return}
 dues();deliver(reach(to,w,t+' '+u));if(cur==='bv')setTimeout(()=>{if(cur==='bv')home()},1200)};
function deliver(url){location.href=url}
const settleBill=(q,unsent)=>{if(!proOn())return expire();const L=bills(),b=L.find(x=>x.u===q.u&&x.t===q.t);
 if(b&&!b.paid){if(unsent)L.splice(L.indexOf(b),1);else b.paid=Date.now();if(!st.set('bills',L)){$('he').hidden=false;$('he').textContent=ui('nosave',A);return}}list()};
const remind=(q,w)=>{if(!proOn())return expire();const msg=fm('rem',q.l).replace('{F}',()=>q.f).replace('{A}',()=>money(q.due,q.k,q.l));
 hit('remind');deliver(reach(q.to,w,msg+' '+q.u))};
const dues=(m=latest())=>{
 const d=$('dues'),L=[...m.values()].filter(x=>x.due>0&&!x.paid);d.hidden=!m.size&&!recs().length;d.replaceChildren();if(d.hidden)return;
 const amounts=new Map;for(const q of L)amounts.set(q.k,(amounts.get(q.k)||0)+Math.round(q.due*100));
 const amt=(p,k)=>(amounts.size>1?k+' ':'')+money(p,k,A),b=E('button','due',null,E('b','',ui('owes',A)),E('strong','',[...amounts].map(([k,v])=>amt(v/100,k)).join(' · ')||money(0,K,A)),E('small','',ui('icu',A)+' · '+new Set(L.map(x=>x.n)).size+' · Pro ›'));
 b.onclick=()=>location.hash='pro';d.append(b);if(!proOn())return;
 for(const q of L){
  const days=Math.max(0,Math.floor((Date.now()-q.t)/DAY)),a=E('button','t',ui('stx',A)),w=E('button','t',ui('swa',A)),p=E('button','t mark',ui('paid',A)),u=E('button','t',ui('unsent',A));
  for(const x of[a,w])x.setAttribute('aria-label',ui('remind',A)+' · '+x.textContent+' · '+q.n);a.onclick=()=>remind(q,0);w.onclick=()=>remind(q,1);p.onclick=()=>settleBill(q);u.onclick=()=>settleBill(q,1);
  d.append(E('article','',null,E('div','who',null,E('b','',q.n),E('strong','',amt(q.due,q.k))),E('p','fl',days?ui('since',A).replace('{D}',dys(days,A)):ui('today',A),' · ',u),E('div','lk',null,a,w,p)))}};
