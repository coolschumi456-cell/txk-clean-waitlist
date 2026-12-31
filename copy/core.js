const $=i=>document.getElementById(i),E=(t,cl,x,...k)=>{const e=document.createElement(t);if(cl)e.className=cl;if(x!=null)e.textContent=x;e.append(...k);return e};
const SP='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.6L12.5 19V5L7.6 9.5z"/><path d="M15.5 8.8a4.6 4.6 0 0 1 0 6.4M18 6.2a8.2 8.2 0 0 1 0 11.6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
const B64='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
// one extra, packed. The code is a fingerprint of exactly this string.
const sum=L=>Math.round(L.reduce((a,i)=>a+(+i.p||0),0)*100)/100;
// "#4 rebar" is the contractor's own words, not one of our list codes
const hs=s=>{if(!s||s[0]!=='#')return s;try{if(item(s.slice(1),'en').length)return s}catch(e){}return'\uff03'+s.slice(1)};
const KEY=['id','A','B','o','t','p','k','x','y','f','co','ph','w','n','d'];
// The optional last field also marks a Pro copy when all three lines are blank. An extra can carry one more: b, the job price before it.
const line=a=>Array.isArray(a)?[60,160,120].map((n,i)=>typeof a[i]==='string'?a[i].trim().slice(0,n):''):null;
const packc=c=>{const a=[c.L?3:2,...KEY.map(k=>c[k])];if(c.L)a.push(c.L.map(i=>[i.o,i.t||'',i.p]),c.dp||0);if(c.pro||c.b&&!c.L)a.push(c.pro||0);if(c.b&&!c.L)a.push(c.b);return enc0(a)};
const openc=s=>{const a=dec0(s||'');if(!Array.isArray(a)||a[0]!==2&&a[0]!==3)return null;const c={};KEY.forEach((k,i)=>c[k]=a[i+1]);if(a[0]===3){const L=a[KEY.length+1];if(!Array.isArray(L)||!L.length||L.length>40)return null;c.L=[];for(const q of L){if(!Array.isArray(q)||typeof q[0]!=='string'||!(+q[2]>=0))return null;if(q[0][0]==='#')try{item(q[0].slice(1),'en').length}catch(e){return null}c.L.push({o:q[0].slice(0,300),t:String(q[1]||'').slice(0,300),p:+q[2]})}c.o='';c.p=sum(c.L);c.dp=Math.max(0,Math.min(c.p,+a[KEY.length+2]||0))}c.pro=line(a[KEY.length+(c.L?3:1)]);c.b=c.L?0:Math.max(0,Math.min(1e9,+a[KEY.length+2]||0));const n=+c.p;if(!LG.includes(c.A)||!LG.includes(c.B)||!CUR.includes(c.k)||!(n>0)||typeof c.o!=='string'||isNaN(Date.parse(c.d)))return null;if(c.o[0]==='#'){try{item(c.o.slice(1),'en').length}catch(e){return null}}c.p=n;c.x=Math.max(0,Math.min(365,+c.x||0));for(const k of['f','co','ph','n','t','id'])c[k]=String(c[k]||'').slice(0,600);return c};
const sha=async b=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',b))];
const code=async s=>{const h=await sha(new TextEncoder().encode(s)),A='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';let o='';for(let i=0;i<12;i++)o+=A[h[i]&31]+(i===3||i===7?'-':'');return o};
const txt=(i,c,l)=>i.o[0]==='#'?item(i.o.slice(1),l):l===c.A?i.o:(i.t||i.o),brief=(c,l)=>c.L?txt(c.L[0],c,l)+(c.L.length>1?' +'+(c.L.length-1):''):said(c,l),T0=(c,l)=>fm(c.L?'qt':'ttl',l);
const said=(c,l)=>c.L?c.L.map(i=>txt(i,c,l)).join(l==='zh'?'、':', '):c.o[0]==='#'?item(c.o.slice(1),l):l===c.A?c.o:(c.t||c.o);
const shop=c=>c.co||c.f,when=(t,l)=>new Date(t).toLocaleString(BCP[l],{dateStyle:'medium',timeStyle:'short'});
const paid=(c,l)=>fm(c.y==='b'?'pb':'pe',l),days=(c,l)=>c.x?'+'+c.x:fm('nod',l);
const loud=(c,l)=>{let m;try{m=new Intl.NumberFormat(BCP[l],{style:'currency',currency:c.k,currencyDisplay:'name',maximumFractionDigits:c.p%1?2:0}).format(c.p)}catch(e){m=money(c.p,c.k,l)}if(c.L)return[fm('qt',l),...c.L.map(i=>txt(i,c,l)+': '+money(i.p,c.k,l)),fm('qtot',l)+': '+m].join('. ');return[fm('ttl',l),said(c,l),fm('amt',l)+': '+m,...(c.b?[fm('jn',l)+': '+money(grand(c),c.k,l)]:[]),c.x?fm('days',l)+': '+c.x:fm('nod',l),paid(c,l)].join('. ').replace(/\.\. /g,'. ')};
const canSay='speechSynthesis'in window&&'SpeechSynthesisUtterance'in window;if(canSay)try{speechSynthesis.getVoices()}catch(e){}
const speak=(t,l)=>{if(!canSay)return;try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t),b=l==='zh'?'zh-TW':BCP[l],V=speechSynthesis.getVoices(),v=V.find(v=>v.lang.replace('_','-')===b)||V.find(v=>v.lang.slice(0,2)===b.slice(0,2));u.lang=v?v.lang:b;if(v)u.voice=v;u.rate=.95;speechSynthesis.speak(u)}catch(e){}};
// signature: three characters a point, so it fits in a text message
const draw=(cv,st,pad)=>{const d=Math.min(3,devicePixelRatio||1),b=cv.getBoundingClientRect();cv.width=b.width*d;cv.height=b.height*d;const x=cv.getContext('2d');x.scale(d,d);x.lineWidth=2.8;x.lineCap=x.lineJoin='round';x.strokeStyle='#000';if(st){const f=st.flat(),mx=Math.max(...f.map(p=>p[0]),1),my=Math.max(...f.map(p=>p[1]),1),k=Math.min((b.width-24)/mx,(b.height-20)/my,.75);for(const s of st){x.beginPath();x.moveTo(12+s[0][0]*k,10+s[0][1]*k);if(s.length<3)x.lineTo(12+s[s.length-1][0]*k+.1,10+s[s.length-1][1]*k);else{for(let i=1;i<s.length-1;i++)x.quadraticCurveTo(12+s[i][0]*k,10+s[i][1]*k,12+(s[i][0]+s[i+1][0])/2*k,10+(s[i][1]+s[i+1][1])/2*k);x.lineTo(12+s[s.length-1][0]*k,10+s[s.length-1][1]*k)}x.stroke()}}return x};
const thin=(p,e)=>{if(p.length<3)return p;let m=0,k=0,[a,b]=[p[0],p[p.length-1]],d=Math.hypot(b[0]-a[0],b[1]-a[1])||1;for(let i=1;i<p.length-1;i++){const h=Math.abs((b[0]-a[0])*(a[1]-p[i][1])-(a[0]-p[i][0])*(b[1]-a[1]))/d;if(h>m){m=h;k=i}}return m>e?thin(p.slice(0,k+1),e).slice(0,-1).concat(thin(p.slice(k),e)):[a,b]};
const packs=(n,t,g)=>{const f=g.flat(),X=Math.min(...f.map(p=>p[0])),Y=Math.min(...f.map(p=>p[1])),W=Math.max(...f.map(p=>p[0]))-X,H=Math.max(...f.map(p=>p[1]))-Y,k=Math.min(511/(W||1),511/(H||1),1.6);return[enc0(n),Math.round(t/1000).toString(36),...g.slice(0,30).map(s=>thin(s,1).map(p=>{const v=(Math.round((p[0]-X)*k)<<9)|Math.round((p[1]-Y)*k);return B64[v>>12]+B64[v>>6&63]+B64[v&63]}).join(''))].join('.')};
const opens=s=>{const a=(s||'').split('.');if(a.length<3)return null;const n=dec0(a[0]);if(typeof n!=='string'||!n)return null;const g=a.slice(2).map(q=>(q.match(/.{3}/g)||[]).map(z=>{const v=B64.indexOf(z[0])<<12|B64.indexOf(z[1])<<6|B64.indexOf(z[2]);return[v>>9,v&511]})).filter(q=>q.length);return g.length?{n:n.slice(0,60),t:parseInt(a[1],36)*1000,g}:null};
const base=()=>location.href.split(/[?#]/)[0].replace(/index\.html$/,'').replace(/\/y\/$/,'/');
const dayl=(t,l)=>new Date(t).toLocaleDateString(BCP[l],{year:'numeric',month:'short',day:'numeric'});
const dys=(n,l)=>{try{return new Intl.NumberFormat(BCP[l],{style:'unit',unit:'day',unitDisplay:'long'}).format(n)}catch(e){return''+n}};
const fr=(a,b)=>E('div','r',null,E('span','',a),E('span','',b));
const grand=c=>Math.round((c.b+c.p)*100)/100;
// what the work is: one line, or a list with prices
const work=(c,l,both)=>c.L?[E('div','ql',null,...c.L.map(i=>{const o=both?both:c.A,x=o!==l?txt(i,c,o):'',d=E('div','',null,E('span','',txt(i,c,l)),E('b','',money(i.p,c.k,l)));if(x&&x!==txt(i,c,l))d.append(E('small','',x));return d})),E('p','or qt',fm('qtot',l))]:[E('h1','wk',said(c,l))];
const facts=(c,l)=>c.L?E('div','fa',null,...(c.x?[fr(fm('qdy',l),dys(c.x,l))]:[]),...(c.dp?[fr(fm('qst',l),money(c.dp,c.k,l)),fr(fm('qpe',l),money(c.p-c.dp,c.k,l))]:[fr(fm('pay',l),fm('qpe',l))])):E('div','fa',null,...(c.b?[fr(fm('jb',l),money(c.b,c.k,l)),fr(fm('jn',l),money(grand(c),c.k,l))]:[]),E('div','r',null,E('span','',fm('days',l)),E('span','',days(c,l))),E('div','r',null,E('span','',fm('pay',l)),E('span','',paid(c,l))));
const brand=(name,ph,p,l)=>{const b=E('span','brand',String(name));if(p){const[n,a,w]=p;for(const x of[n&&fm('lic',l)+' '+n,a,w])if(x)b.append(E('span','',x))}if(ph)b.append(E('span','',String(ph)));return b};
// the customer's screen: same on the contractor's phone and on their own
const offer=(el,c,{yes,no})=>{const l=c.B;el.lang=BCP[l];el.className='c';el.replaceChildren();
 el.append(E('div','fr',null,brand(shop(c),'',c.pro,l),E('span','',T0(c,l))),...work(c,l));
 if(c.L){if(c.A!==l&&c.L.some(i=>i.t))el.lastChild.before(E('p','or',fm('au',l).split(/[.。，]/)[0]+(l==='zh'?'。':'.')))}else if(c.A!==l&&c.o[0]!=='#')el.append(E('p','or',c.t?fm('au',l)+' '+c.o:''));
 el.append(E('div','pr',money(c.p,c.k,l)),facts(c,l));
 if(canSay){const h=E('button','hr');h.innerHTML=SP;h.append(fm('again',l));h.type='button';h.onclick=()=>speak(loud(c,l),l);el.append(E('div','',null,h))}
 const n=E('input'),lb=E('label','nm',fm('yn',l),n),cv=E('canvas'),hint=E('span','',fm('fs',l)),cl=E('button','t',fm('cl',l)),y=E('button','b',fm('yes',l)),w=E('button','b o',fm('no',l)),er=E('p','er');n.value=c.n;n.maxLength=60;n.autocomplete='off';n.id='who';er.setAttribute('role','alert');cv.setAttribute('aria-label',fm('fs',l));for(const b of[cl,y,w])b.type='button';y.id='yes';
 el.append(E('p','ag',fm(c.L?'qag':'ag',l)),lb,E('div','pd',null,cv,hint,cl),er,E('div','go',null,y,w));
 let g=[],x,cur=null,W=innerWidth;const rs=()=>{x=draw(cv);g=[];hint.hidden=false};requestAnimationFrame(rs);cl.onclick=rs;const onrs=()=>{if(!el.isConnected||!cv.isConnected)return removeEventListener('resize',onrs);if(innerWidth!==W){W=innerWidth;rs()}};addEventListener('resize',onrs);
 const at=e=>{const b=cv.getBoundingClientRect();return[e.clientX-b.left,e.clientY-b.top]};
 cv.onpointerdown=e=>{e.preventDefault();n.blur();hint.hidden=true;try{cv.setPointerCapture(e.pointerId)}catch(z){}cur=[at(e)];g.push(cur);x.beginPath();x.moveTo(...cur[0]);x.lineTo(cur[0][0]+.1,cur[0][1]);x.stroke()};
 cv.onpointermove=e=>{if(!cur)return;const p=at(e),q=cur[cur.length-1];if(Math.hypot(p[0]-q[0],p[1]-q[1])<2.5)return;x.beginPath();x.moveTo(...q);x.lineTo(...p);x.stroke();cur.push(p)};cv.onpointerup=cv.onpointercancel=()=>cur=null;
 y.onclick=()=>{const v=n.value.trim();if(!v||g.flat().length<4){er.textContent=fm('ns',l);if(!v)n.focus();return}er.textContent='';if(canSay)speechSynthesis.cancel();yes(v,packs(v,Date.now(),g))};
 w.onclick=()=>{if(canSay)speechSynthesis.cancel();no()};
 if(l==='zh')el.append(E('p','or','不想在手機上簽，可以改簽紙本。'))};
