/* Hero slider (Blendy-style): flat backdrop, giant word behind the product, parallax wipe between slides. */
(()=>{const H=document.getElementById('hero'),st=H.querySelector('.stage'),tb=H.querySelector('.tabs'),ul=tb.querySelector('.ul');
const PW={americano:[800,1134],latte:[800,1154],redberry:[800,1200],caramel:[800,1200]},U=n=>`calc(var(--u)*${n})`,N=HERO.length,FAC=[.4,.3,.15,.55,.75];
const SL=[[383,178,104,0],[960,232,118,0],[295,478,129,-8],[1247,455,123,15],[968,590,110,30],[-15,590,255,0],[1282,40,200,0]];
/* Sheet-based pieces (products listed in SHEET): [sheet item, x, y, width, rotation, mirror, layer f=sharp/c=blurred corner] on the 1440x900 frame. */
const PCS={
latte:[[5,391,186,90,-12,0,'f'],[2,270,455,180,-6,0,'f'],[3,1226,434,165,8,0,'f'],[4,930,554,185,-8,0,'f'],[2,-45,560,330,0,0,'c'],[4,1282,40,230,10,0,'c']],
americano:[[2,380,175,109,0,0,'f'],[1,280,463,160,-8,0,'f'],[1,1232,440,152,15,0,'f'],[2,966,590,112,30,0,'f'],[1,-45,560,315,0,0,'c']],
redberry:[[1,384,144,129,0,0,'f'],[2,954,207,168,-10,1,'f'],[3,279,464,170,15,0,'f'],[2,1227,444,186,20,0,'f'],[3,931,563,168,-12,0,'f'],[3,-34,551,303,0,0,'c'],[1,1275,25,200,0,0,'c']],
caramel:[[1,362,132,148,0,0,'f'],[2,941,211,145,20,0,'f'],[3,286,451,147,-10,0,'f'],[3,1247,429,142,15,0,'f'],[2,945,541,181,-15,0,'f'],[1,-29,536,283,0,0,'c'],[1,1270,20,231,20,0,'c']],
strawberrymatcha:[[2,300,190,170,-10,0,'f'],[1,965,225,150,12,0,'f'],[1,235,470,150,-8,0,'f'],[2,1235,445,160,10,0,'f'],[2,940,590,165,-8,1,'f'],[1,-45,560,330,0,0,'c'],[2,1282,40,230,10,0,'c']],
pumpkin:[[1,290,190,230,-8,0,'f'],[2,680,82,300,-7,0,'f'],[3,1000,590,170,-10,0,'f'],[3,300,600,120,25,1,'f'],[1,-70,539,380,0,0,'c'],[3,1282,40,230,10,0,'c']],
pistachio:[[1,330,185,190,-10,0,'f'],[2,960,225,110,12,0,'f'],[3,250,470,140,-8,0,'f'],[4,1240,445,115,10,0,'f'],[1,935,585,170,-8,1,'f'],[3,-45,560,330,0,0,'c'],[1,1282,40,230,10,0,'c']]};
/* phone layout: the visible window is x 400..1040 of the frame, so pieces get their own slots (centres) there; ORD = fill order, CSLOT = blurred corners */
const SLOT=[[480,240],[960,235],[482,470],[956,505],[525,880],[912,830]],ORD=[0,5,4,1,2,3],CSLOT=[[395,1000],[1035,90]],SHM=[[720,708,320,30],[520,985,150,20],[915,945,150,20]];
/* pistachio has a wide plate + nuts at the bottom, so its phone slots are custom (centres, in 'f' piece order) */
const SLOTP={latte:[[480,240],[525,880],[912,830],[482,470]],pistachio:[[470,250],[975,235],[462,520],[985,560],[940,905]],pumpkin:[[470,185],[820,225],[975,730],[465,770]]};
/* script word on top of the giant word (slides with sc:'...'): [class, centre x, centre y, font size, rotation] on the 1440x900 frame */
const SC=[['dm',375,452,168,-9],['mb',540,428,84,-9]];
const SH=[[345,650,170,24],[720,708,320,30],[1318,638,160,22],[1045,760,150,22]];
const T=[0,.031,.134,.206,.278,.34,.412,.485,.546,.583,.62,.69,.79,.85,.93,1],C=[0,.006,.012,.023,.047,.07,.105,.158,.246,.55,.825,.9,.94,.956,.975,1];
const cover=t=>{if(t>=1)return 1;let i=0;while(T[i+1]<t)i++;const k=(t-T[i])/(T[i+1]-T[i]);return C[i]+(C[i+1]-C[i])*k*k*(3-2*k)};
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches,ab=(x,y,w,h)=>`left:${U(x)};top:${U(y)};width:${U(w)};height:${U(h)}`;
const START=Math.max(0,HERO.findIndex(h=>h.ph==='pistachio'));/* the page opens on this slide */
let dg=null,cur=START,busy=0,last=Date.now(),vis=1,u=1,fw=1440,mob=0;
const sl=HERO.map((s,i)=>{const[bx,by,bw,bh]=s.box,r=bw/2;
const sh=SHEET[s.ph],pc=sh?(()=>{let fi=0,ci=0;return PCS[s.ph].map(([it,X,Y,W,R,M,L],n)=>{const[ix,iy,iw,ih,z]=sh[it],dd=(3.2+Math.random()*1.8).toFixed(2),ll=(-Math.random()*4).toFixed(2),kk=(L==='f'?8+Math.random()*14:28+Math.random()*14).toFixed(1),dx=((Math.random()-.5)*16).toFixed(1),[mx,my]=L==='f'?(SLOTP[s.ph]?SLOTP[s.ph][fi++]:SLOT[ORD[fi++%6]]):CSLOT[ci++%2],mk=(x,y,c,w)=>{const sc=w*z/Math.max(iw,ih);return `<div class="pc sp ${c}" style="${ab(x,y,w,w)};--i:${(n*.08).toFixed(2)}s${M?';transform:scaleX(-1)':''}"><div style="--r:${R}deg;--d:${dd}s;--l:${ll}s;--k:${kk};--dx:${dx};background:url(assets/sheets/${s.ph}.webp) ${U((w-iw*sc)/2-ix*sc)} ${U((w-ih*sc)/2-iy*sc)}/${U(2048*sc)} ${U(2048*sc)} no-repeat"></div></div>`};const mw=L==='f'?Math.round(W*.8):W;return[L,mk(X,Y,'dm',W)+mk(mx-mw/2,my-mw/2,'mb',mw)]})})():s.pc.map((k,j)=>{const[ph,x,y,c]=CR[k],[X,Y,W,R]=SL[j],f=W/c,[iw,ih]=PW[ph];
return[0,`<div class="pc" style="${ab(X,Y,W,W)}"><div style="--r:${R}deg;--d:${(3.2+Math.random()*1.8).toFixed(2)}s;--l:${(-Math.random()*4).toFixed(2)}s;background:url(assets/products/${ph}.jpg) ${U(-x*f)} ${U(-y*f)}/${U(iw*f)} ${U(ih*f)} no-repeat"></div></div>`]});
const el=document.createElement('section');el.className='sl'+(i===START&&!RM?' on pcin':' '+(i===START?'on':''));el.style.background=s.bg;
el.innerHTML=`<div class="fr"><div class="w"><span>${s.w}</span>${s.sc?(s.scp||SC).map(([c,x,y,f,r])=>`<em class="sc ${c}" style="left:${U(x)};top:${U(y)};font-size:${U(f)};--r:${r}deg${s.scc?';color:'+s.scc:''}">${s.sc}</em>`).join(''):''}</div><div>${SH.map(([cx,cy,w,h])=>`<i class="sd dm" style="${ab(cx-w/2,cy-h/2,w,h)}"></i>`).join('')}${SHM.map(([cx,cy,w,h])=>`<i class="sd mb" style="${ab(cx-w/2,cy-h/2,w,h)}"></i>`).join('')}</div><div><div class="bt" role="img" aria-label="${s.n}" style="${ab(bx,by,bw,bh)};background:url(assets/products/hero-${s.ph}.png) center bottom/contain no-repeat;filter:drop-shadow(0 ${U(14)} ${U(18)} rgba(60,40,30,.28))"></div></div><div>${(sh?pc.filter(p=>p[0]==='f'):pc.slice(0,5)).map(p=>p[1]).join('')}</div><div class="cn">${(sh?pc.filter(p=>p[0]==='c'):pc.slice(5)).map(p=>p[1]).join('')}</div></div>`;
st.append(el);return{el,fr:el.firstChild,ly:[...el.firstChild.children],w:el.querySelector('.w span')}});
tb.insertAdjacentHTML('beforeend',HERO.map((s,i)=>`<button data-i="${i}">${s.w}</button>`).join(''));
const bt=[...tb.querySelectorAll('button')],cv=document.createElement('canvas').getContext('2d');
const ink=t=>{cv.font='800 100px Cairo';const m=cv.measureText(t);return(m.actualBoundingBoxLeft+m.actualBoundingBoxRight)/100};
const met=()=>{cv.font='800 100px Cairo';const m=cv.measureText('H'),a=m.fontBoundingBoxAscent,d=m.fontBoundingBoxDescent;return{cap:m.actualBoundingBoxAscent/100,base:((100-(a+d))/2+a)/100}};
const hb=()=>{const on=scrollY<H.offsetHeight-90;document.documentElement.style.setProperty('--hb',on?`color-mix(in srgb,${HERO[cur].bg} 42%,#1a0f08)`:'');};addEventListener('scroll',hb,{passive:true});
const mark=()=>{hb();bt.forEach((b,i)=>b.toggleAttribute('aria-current',i===cur));const b=bt[cur];ul.style.width=b.offsetWidth+'px';ul.style.transform=`translateX(${b.offsetLeft}px)`};
function fit(){const w=H.clientWidth,h=H.clientHeight;mob=w<=820||h>w;u=mob?Math.min(w/640,(h-200)/620):Math.min(w/1440,h/900);fw=1440*u;
H.style.setProperty('--u',u+'px');H.style.setProperty('--n',(mob?1:Math.max(.5,Math.min(1.3,Math.min(w/1440,h/900))))+'px');
const vw=Math.min(1440,w/u)*.92,mt=met();
sl.forEach((s,i)=>{s.fr.classList.toggle('mob',mob);s.fr.style.cssText=`left:${w/2-720*u}px;top:${h/2-450*u+(mob?8:0)}px;width:${fw}px;height:${900*u}px`;
const t=HERO[i].w,I=ink(t),n=t.length-1;let F=445,ls=.005;if(I*F+ls*F*n>(mob?vw:1330)){ls=-.035;F=Math.min(445,(mob?vw:1400)/(I+ls*n))}
s.w.style.cssText=`font-size:${U(F)};letter-spacing:${ls}em;top:${U(403.5+mt.cap*F/2-mt.base*F)}`});mode();mark()}
const burst=s=>{if(RM)return;sl.forEach(x=>x.el.classList.remove('pcin'));void s.el.offsetWidth;s.el.classList.add('pcin')};
const done=(A,B)=>{[A,B].forEach(s=>{s.el.style.clipPath='';s.ly.forEach(l=>l.style.transform='')});A.el.style.visibility='hidden';A.el.classList.remove('on');A.el.style.zIndex='';B.el.classList.add('on');B.el.style.zIndex='';B.el.style.visibility='';busy=0};
const undo=(A,B)=>{[A,B].forEach(s=>{s.el.style.clipPath='';s.ly.forEach(l=>l.style.transform='')});B.el.style.visibility='hidden';B.el.style.zIndex='';A.el.style.zIndex='';busy=0};
/* one frame of the wipe: A (leaving) is clipped by c (0..1) and slides a little, B (arriving) glides in with a per-layer parallax; d = +1 next / -1 previous */
const paint=(A,B,d,c,q)=>{A.el.style.clipPath=d>0?`inset(0 ${c*100}% 0 0)`:`inset(0 0 0 ${c*100}%)`;A.ly.forEach(l=>l.style.transform=`translateX(${-d*c*.14*fw}px)`);const k=q*(2-q);B.ly.forEach((l,j)=>l.style.transform=`translateX(${d*(1-k)*FAC[j]*fw}px)`)};
/* phone: slides sit side by side on a track (slide i at x = (i-cur)*width), the track follows the finger, layers get a little parallax */
const rel=i=>{const r=((i-cur)%N+N)%N;return r>N/2?r-N:r},sync=()=>sl.forEach((s,i)=>s.el.classList.toggle('on',i===cur));
const place=(off=0,tg=-1,td=0)=>{const W=H.clientWidth;sl.forEach((s,i)=>{const r=i===tg?td:rel(i),x=r*W+off;s.el.style.transform=`translate3d(${x}px,0,0)`;s.ly.forEach((l,j)=>l.style.transform=`translateX(${x*(FAC[j]-.3)*.6}px)`)})};
const anim=(from,to,dur,cb,tg,td)=>{const t0=performance.now();(function f(now){const t=Math.min(1,(now-t0)/dur),e=1-Math.pow(1-t,3);place(from+(to-from)*e,tg,td);t<1?requestAnimationFrame(f):cb()})(t0)};
const goM=(to,d)=>{const W=H.clientWidth;burst(sl[to]);const end=()=>{cur=to;sync();mark();place(0);busy=0};busy=1;if(RM)return end();anim(0,-d*W,430,end,to,d)};
const mode=()=>{if(busy||(dg&&dg.on))return;if(mob){sl.forEach(s=>{s.el.style.clipPath='';s.el.style.zIndex='';s.el.style.visibility='visible'});sync();place(0)}else sl.forEach((s,i)=>{s.el.style.transform='';s.el.style.visibility=i===cur?'':'hidden';s.el.classList.toggle('on',i===cur);s.ly.forEach(l=>l.style.transform='')})};
function go(to,d){if(busy||to===cur)return;d=d||1;if(mob)return goM(to,d);const A=sl[cur],B=sl[to];cur=to;mark();burst(B);
if(RM){busy=1;return done(A,B)}
busy=1;B.el.style.visibility='visible';B.el.style.zIndex=1;A.el.style.zIndex=2;const t0=performance.now();
(function f(now){const t=(now-t0)/970,c=cover(t);paint(A,B,d,c,Math.min(1,Math.max(0,(t-.5)/.42)));
t<1?requestAnimationFrame(f):done(A,B)})(t0)}
/* drag-swipe (finger or mouse): the hero follows the pointer; let go past ~18% of the width or with a quick flick and it finishes the slide, otherwise it springs back */
const prep=d=>{const A=sl[cur],B=sl[(cur+d+N)%N];dg.d=d;dg.A=A;dg.B=B;B.el.style.visibility='visible';B.el.style.zIndex=1;A.el.style.zIndex=2};
const unprep=()=>{if(dg.B)undo(dg.A,dg.B);busy=1;dg.B=null};
const drag=(e)=>{if(!dg||e.pointerId!==dg.id)return;const dx=e.clientX-dg.x,dy=e.clientY-dg.y;
if(!dg.on){if(Math.abs(dx)<8&&Math.abs(dy)<8)return;if(Math.abs(dy)>Math.abs(dx)){dg=null;return}
dg.on=1;busy=1;H.classList.add('drag');try{H.setPointerCapture(e.pointerId)}catch(_){}}
const now=performance.now();if(now-dg.pt>0){dg.v=.8*dg.v+.2*((e.clientX-dg.px)/(now-dg.pt));dg.px=e.clientX;dg.pt=now}
if(mob){const W=H.clientWidth;dg.dx=Math.max(-W,Math.min(W,dx));place(dg.dx);return}
const d=dx<0?1:-1;if(d!==dg.d||!dg.B){if(dg.B)unprep();prep(d)}
dg.c=Math.min(.98,Math.abs(dx)/(H.clientWidth*.75));paint(dg.A,dg.B,d,dg.c,dg.c)};
const drop=(e,cancel)=>{if(!dg||e.pointerId!==dg.id)return;const g=dg;dg=null;if(!g.on)return;H.classList.remove('drag');last=Date.now();
if(mob){const W=H.clientWidth,dx=g.dx||0,d=dx<0?1:-1,fl=!cancel&&(Math.abs(dx)>W*.2||g.v*d<-.45),to=(cur+d+N)%N,k=Math.abs(dx)/W;
if(fl)anim(dx,-d*W,120+280*(1-k),()=>{cur=to;sync();mark();place(0);busy=0},to,d);else anim(dx,0,120+220*k,()=>{place(0);busy=0});return}
const go_=!cancel&&g.B&&(g.c>.18||g.v*g.d<-.45);const A=g.A,B=g.B;if(!B){busy=0;return}
const from=g.c,to=go_?1:0,dur=go_?120+330*(1-from):120+200*from,t0=performance.now();
if(go_){cur=sl.indexOf(B);mark()}
(function f(now){const t=Math.min(1,(now-t0)/dur),e=1-Math.pow(1-t,3),c=from+(to-from)*e;paint(A,B,g.d,c,c);
if(t<1)requestAnimationFrame(f);else go_?done(A,B):undo(A,B)})(t0)};
H.addEventListener('pointerdown',e=>{if(busy||e.target.closest('a,button')||(e.pointerType==='mouse'&&e.button))return;dg={id:e.pointerId,x:e.clientX,px:e.clientX,pt:performance.now(),v:0,on:0,c:0,d:0}});
addEventListener('pointermove',drag);addEventListener('pointerup',e=>drop(e,0));addEventListener('pointercancel',e=>drop(e,1));
const user=f=>{last=Date.now();f()},nx=()=>go((cur+1)%N,1),pv=()=>go((cur-1+N)%N,-1);
tb.onclick=e=>{const b=e.target.closest('button');if(b){const i=+b.dataset.i;user(()=>go(i,i>cur?1:-1))}};
H.querySelector('.pv').onclick=()=>user(pv);H.querySelector('.nx').onclick=()=>user(nx);
H.querySelector('#hshop').onclick=e=>{e.preventDefault();last=Date.now();document.dispatchEvent(new CustomEvent('hero-shop',{detail:HERO[cur].n}))};
addEventListener('keydown',e=>{if(!vis||document.querySelector('dialog[open]')||/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return;if(e.key==='ArrowRight')user(nx);if(e.key==='ArrowLeft')user(pv)});
new IntersectionObserver(([e])=>vis=e.isIntersecting,{threshold:.3}).observe(H);
setInterval(()=>{if(!document.hidden&&vis&&!document.querySelector('dialog[open]')&&Date.now()-last>6000)nx()},2600);
addEventListener('resize',fit);fit();
document.fonts.ready.then(()=>{fit();if(RM)return;sl[START].ly.slice(0,3).forEach((l,j)=>l.animate([{transform:`translateX(${FAC[j]*fw}px)`},{transform:'none'}],{duration:900,easing:'cubic-bezier(.22,.8,.3,1)'}))});
})();
