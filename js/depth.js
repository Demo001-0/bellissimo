/* v8 DEPTH layer. 1) hero tilts in real 3D (pointer, or a slow idle sway) 2) categories become a 3D coverflow on desktop 3) summer banner gets a spinning 3D coin. Needs css/depth.css. */
(()=>{if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
const $=(s,r=document)=>[...r.querySelectorAll(s)],clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const hero=$('#hero')[0],cats=$('#cats .cats')[0],sale=$('.sale')[0];
/* ---------- hero tilt ---------- */
let px=0,py=0,seen=-1e9,hx=0,hy=0,hv=true;
if(hero){hero.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;const r=hero.getBoundingClientRect();px=(e.clientX-r.left)/r.width*2-1;py=(e.clientY-r.top)/r.height*2-1;seen=performance.now()});
hero.addEventListener('pointerleave',()=>seen=-1e9);new IntersectionObserver(([e])=>hv=e.isIntersecting).observe(hero)}
/* ---------- coverflow ---------- */
const cards=cats?$('.cc',cats):[],N=cards.length;let cf=false,f=(N-1)/2,tf=f,sp=0,tsp=0,cin=-1e9,cv=false;
const rtl=()=>document.documentElement.dir==='rtl';let base=(N-1)/2;
const setCF=on=>{if(!cats||!N||on===cf)return;cf=on;cats.classList.toggle('cf',on);cards.forEach(c=>{if(on)c.removeAttribute('data-r');c.style.transform='';c.style.filter='';c.style.zIndex=''})};
if(cats&&N){setCF(true);
 new IntersectionObserver(([e])=>{cv=e.isIntersecting;if(cv)tsp=1},{threshold:.25}).observe(cats);
 cats.addEventListener('pointermove',e=>{if(!cf||e.pointerType!=='mouse')return;const r=cats.getBoundingClientRect();tf=clamp((e.clientX-r.left)/r.width,0,1)*(N-1);cin=performance.now()});
 cats.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')cin=-1e9});
 /* touch: drag sideways to move through the cards, let go and it snaps to the nearest one; tap a side card to bring it to the middle, tap the middle one to open it */
 let dg=null,moved=false;
 cats.addEventListener('pointerdown',e=>{if(!cf||e.pointerType==='mouse')return;dg={x:e.clientX,tf:tf,id:e.pointerId};moved=false;cin=performance.now()+1e6});
 cats.addEventListener('pointermove',e=>{if(!dg||e.pointerId!==dg.id)return;const dx=e.clientX-dg.x;if(Math.abs(dx)>8)moved=true;if(moved){tf=clamp(dg.tf-dx/(cards[0].offsetWidth*.55),0,N-1);cin=performance.now()+1e6}});
 const end=()=>{if(!dg)return;dg=null;if(moved){tf=Math.round(tf);base=tf}cin=performance.now()};
 cats.addEventListener('pointerup',end);cats.addEventListener('pointercancel',end);
 cats.addEventListener('click',e=>{const c=e.target.closest('.cc');if(!c||!cf)return;if(moved){e.preventDefault();e.stopPropagation();moved=false;return}
  const i=cards.indexOf(c),v=rtl()?N-1-i:i;if(e.detail!==0&&matchMedia('(pointer:coarse)').matches&&Math.abs(v-f)>.6){e.preventDefault();e.stopPropagation();tf=v;base=v;cin=performance.now()}},true);
 cards.forEach((c,i)=>c.addEventListener('focus',()=>{if(cf){tf=rtl()?N-1-i:i;cin=performance.now()+3000}}))}
const lay=t=>{if(!cf||!cv&&sp>.99)return;const idle=t-cin>2200;if(idle)tf=base+Math.sin(t/2600)*.45;f+=(tf-f)*.09;sp+=(tsp-sp)*.06;
 const W=cards[0].offsetWidth,step=W*.8,r=rtl();
 cards.forEach((c,i)=>{const v=r?N-1-i:i,d=v-f,ad=Math.abs(d),sg=Math.sign(d),x=sg*(Math.min(ad,1)*step+Math.max(ad-1,0)*step*.5)*sp,
  ry=-clamp(d,-1.6,1.6)*36*sp,z=(-Math.min(ad,2.5)*120+Math.max(0,1-ad)*70)*sp,y=Math.sin(t/900+i*1.3)*4,s=1-Math.min(ad,2)*.05;
  c.style.transform=`translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,${z.toFixed(1)}px) rotateY(${ry.toFixed(2)}deg) scale(${s.toFixed(3)})`;
  c.style.zIndex=50-Math.round(ad*10);c.style.filter=`brightness(${(1-Math.min(ad,2)*.1).toFixed(2)})`;c.style.setProperty('--gl',Math.max(0,1-ad).toFixed(2))})};
/* ---------- coin ---------- */
const art=$('.sale-art')[0];let coinT=0;
if(art&&sale){const R=85,T=18,n=44,w=(2*Math.PI*R/n+1).toFixed(2),ed=Array.from({length:n},(_,i)=>`<i class="ed" style="width:${T}px;height:${w}px;margin:-${w/2}px 0 0 -${T/2}px;transform:rotateZ(${(i*360/n).toFixed(2)}deg) translateX(${R}px) rotateY(90deg)"></i>`).join('');
 art.insertAdjacentHTML('afterbegin',`<div class="coin" aria-hidden="true"><div class="cn3"><div class="cfa"><img src="assets/brand/logo.jpg" alt=""></div>${ed}<div class="cba"><img src="assets/brand/logo.jpg" alt=""></div></div></div>`);
 const coin=art.firstChild;sale.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;const r=sale.getBoundingClientRect();coinT=((e.clientY-r.top)/r.height*2-1);coin.style.setProperty('--ty',coinT.toFixed(2))});
 sale.addEventListener('pointerleave',()=>coin.style.setProperty('--ty',0))}
/* ---------- one loop ---------- */
const loop=t=>{if(hero&&hv){const act=t-seen<2500,tx=act?px:Math.sin(t/2300)*.55,ty=act?py:Math.cos(t/2900)*.3;hx+=(tx-hx)*.07;hy+=(ty-hy)*.07;hero.style.setProperty('--tx',hx.toFixed(3));hero.style.setProperty('--ty',hy.toFixed(3))}
 lay(t);requestAnimationFrame(loop)};requestAnimationFrame(loop);
})();
