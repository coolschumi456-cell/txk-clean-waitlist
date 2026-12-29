// draws one page of the pad. c = the extra: {f,p,n,j,d,i,k,x(days),A(written in),B(read in),no}
const INK={w:'#1f3f9e',y:'#1f3f9e'},PEN={w:'#182a6e',y:'#4b3a86'},HAND="'YC Hand','YC Hand Zh','Patrick Hand SC','PingFang TC','Noto Sans CJK TC',sans-serif",PRINT="'YC Print','PingFang TC','Noto Sans CJK TC',sans-serif",HEAD="'YC Head','PingFang TC','Noto Sans CJK TC',sans-serif";
function sheet(cv,c,side,o={}){
  const l=side==='y'?c.B:c.A,g=cv.getContext('2d'),W=cv.width=1024,H=cv.height=1448,ink=INK[side],pen=PEN[side],zh=l==='zh',P=o.p??1;
  g.fillStyle=side==='y'?'#f4de72':'#fbfaf5';g.fillRect(0,0,W,H);
  // paper fibre
  let s=side==='y'?7:3;const R=()=>(s=(s*16807)%2147483647)/2147483647;for(let i=0;i<2600;i++){g.fillStyle=R()>.5?'rgba(255,255,255,.12)':'rgba(90,70,20,.045)';g.fillRect(R()*W,R()*H,1+R()*5,1)}
  const T=(t,x,y,f,col,al='left',mx)=>{g.font=f;g.fillStyle=col;g.textAlign=al;g.textBaseline='alphabetic';g.fillText(t,x,y,mx)},L=(x,y,x2,y2,w=2.4)=>{g.strokeStyle=ink;g.lineWidth=w;g.beginPath();g.moveTo(x,y);g.lineTo(x2,y2);g.stroke()},m=64,r=W-m;
  // printed form, below the stub
  g.translate(0,26);
  let hs=zh?88:116;const hw=zh?800:400;g.font=`${hw} ${hs}px ${HEAD}`;const tt=fm('ttl',l);while(g.measureText(tt).width>610)g.font=`${hw} ${hs-=5}px ${HEAD}`;T(tt,m-3,214,g.font,ink);
  T('No.',r-186,206,`600 27px ${PRINT}`,'#c02a22','right');T(String(c.no||147).padStart(5,'0'),r,210,`600 50px ${PRINT}`,'#c02a22','right');
  const lab=(t,x,y)=>T(t,x,y,`600 ${zh?25:23}px ${PRINT}`,ink),hand=(t,x,y,z,al,mx,rot=0)=>{if(!t)return;let q=z;g.font=`400 ${q}px ${HAND}`;while(g.measureText(t).width>mx&&q>24)g.font=`400 ${q-=2}px ${HAND}`;g.save();g.translate(x,y);g.rotate(rot);g.globalAlpha=side==='y'?.86:.95;T(t,0,0,g.font,pen,al);g.restore()};
  L(m,240,r,240,5);
  lab(fm('from',l),m,280);hand(c.f,m+4,330,52,'left',500);lab(fm('date',l),r-300,280);hand(c.d?day(c.d,l):'',r-296,330,46,'left',300);L(m,350,r,350);L(r-324,240,r-324,350);
  lab(fm('to',l),m,388);hand(c.n,m+4,438,52,'left',380);lab(fm('job',l),m+430,388);hand(c.j,m+434,438,48,'left',r-m-440);L(m,458,r,458);L(m+410,350,m+410,458);
  lab(fm('desc',l),m,500);T(fm('amt',l),r,500,`600 ${zh?25:23}px ${PRINT}`,ink,'right');L(m,516,r,516,4);L(r-218,458,r-218,1108);
  const n=7,rh=84.5,y0=516;for(let i=1;i<=n;i++)L(m,y0+i*rh,r,y0+i*rh,i===n?4:1.6);
  const it=(c.i||[]).slice(0,n);it.forEach((q,i)=>{const a=Math.max(0,Math.min(1,P*(it.length+1)-i));if(!a)return;const y=y0+(i+1)*rh-22;g.save();g.beginPath();g.rect(m-10,y-80,(r-m+20)*a,110);g.clip();hand(line(q,l,c.A),m+6,y,54,'left',r-m-242,-.004+.003*(i%3));if(price(q))hand(money(price(q),c.k,l),r-8,y,54,'right',200,.004);g.restore()});
  const by=y0+n*rh,pt=Math.max(0,Math.min(1,P*(it.length+1)-it.length));lab(fm('days',l),m,by+44);if(c.x&&pt)hand('+'+c.x,m+(zh?110:220),by+66,64,'left',120);
  T(fm('tot',l),r-240,by+66,`600 ${zh?34:31}px ${PRINT}`,ink,'right',330);const tot=(c.i||[]).reduce((a,q)=>a+price(q),0);if(tot&&pt)hand(money(tot,c.k,l),r-8,by+72,68,'right',206,.003);L(m,by+98,r,by+98,4);
  if(c.t){const t=side==='y'?(c.u||c.t):c.t;hand(t,m+4,by+146,40,'left',r-m-8)}
  const sy=1330;T('×',m,sy-8,`400 46px ${PRINT}`,ink);L(m+34,sy,m+560,sy,2.4);lab(fm('sig',l),m+36,sy+34);if(o.sig)ink_(g,o.sig,m+60,sy-132,440,120,pen);if(o.who)hand(o.who,m+600,sy-10,48,'left',r-m-600);
  T(fm(side==='y'?'cy':'cw',l),r,1404,`600 ${zh?25:22}px ${PRINT}`,ink,'right');
  return cv}
// a signature: strokes of points on a 0..100 by 0..36 grid
function ink_(g,sig,x,y,w,h,col){g.save();g.strokeStyle=col;g.lineWidth=5;g.lineCap=g.lineJoin='round';const k=Math.min(w/100,h/36);for(const s of sig){g.beginPath();for(let i=0;i<s.length;i+=2){const X=x+s[i]*k,Y=y+s[i+1]*k;i?g.lineTo(X,Y):g.moveTo(X,Y)}if(s.length===2)g.lineTo(x+s[0]*k+.1,y+s[1]*k);g.stroke()}g.restore()}
