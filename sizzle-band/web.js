/* 公開版：算有幾個人玩，首頁和結算放另一款遊戲的入口 */
(()=>{
 const q=new URLSearchParams(location.search),src=((q.get('s')||'').match(/^[a-z0-9]{2,12}$/)||[])[0];
 let own=false;try{if(src==='me')localStorage.shh_me='1';own=!!localStorage.shh_me}catch{}
 const live=/github\.io$/.test(location.hostname)&&!own,ev=window.__ev=[];
 const hit=e=>{ev.push(e);if(live)for(const k of src?[e,e+'-'+src]:[e])fetch('https://abacus.jasoncameron.dev/hit/sizzle-web/'+k,{keepalive:true}).catch(()=>{})};
 const zh=/^zh/i.test(navigator.language),a=document.createElement('a'),s=document.createElement('style');
 s.textContent='#more{position:fixed;z-index:2;display:flex;align-items:center;gap:9px;padding:5px 14px 5px 5px;border-radius:99px;background:#26142eee;color:#fff1c1;border:2px solid #ffca50;font:800 15px/1.15 "Trebuchet MS","PingFang TC","Microsoft JhengHei",sans-serif;text-decoration:none;left:max(12px,env(safe-area-inset-left));bottom:max(12px,env(safe-area-inset-bottom));transition:transform .15s}#more[hidden]{display:none}#more:active{transform:scale(.96)}#more img{width:44px;height:44px;border-radius:50%;object-fit:cover;display:block}#more small{display:block;font-weight:700;font-size:12px;color:#ffca50}@media(orientation:portrait){#more{bottom:auto;top:max(10px,env(safe-area-inset-top));font-size:13px;padding:4px 12px 4px 4px}#more img{width:36px;height:36px}#more small{font-size:11px}}@media(max-height:460px) and (orientation:landscape){#more span{display:none}#more{padding:3px}}';
 document.head.append(s);
 a.id='more';a.hidden=true;a.href='../stall-street/?s=sizzle';
 a.innerHTML='<img src="more.webp" alt="" width="44" height="44"><span><small>'+(zh?'同一條街':'Same street')+'</small>'+(zh?'一街千金':'Stall Street')+'</span>';
 a.addEventListener('click',()=>hit('more'));document.body.append(a);
 hit('load');let was='',sec=0;
 setInterval(()=>{
  let m='';try{m=mode}catch{return}
  if(m!==was){
   if(m==='play'&&was!=='pause')hit('play'+(selection+1));
   if(m==='result'){hit('end'+(selection+1));if(game&&game.stars===3)hit('star3')}
   was=m;a.hidden=!(m==='home'||m==='result')
  }
  if(m==='play'&&!document.hidden){sec+=.5;if([60,180,300,600,1200].includes(sec))hit('min'+sec/60)}
 },500)
})();
