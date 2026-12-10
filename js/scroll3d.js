/* v8.33 — scroll-driven 3D for phones / touch. While you scroll, product cards and gallery tiles lean back and sink as they enter from the bottom,
   settle flat around the middle of the screen, and tip forward as they leave at the top; side columns fold in toward the centre (book-like).
   The hero tips back and its layers separate as you scroll past it. Off on desktop and with reduced-motion. Needs css/scroll3d.css.
   Tweak: LEAN_IN / LEAN_OUT (degrees), FOLD (side tilt), SINK (px of depth), PERSP (px). */
(()=>{if(!matchMedia('(max-width:820px),(pointer:coarse)').matches||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
const LEAN_IN=24,LEAN_OUT=14,FOLD=16,SINK=90,PERSP=900;
document.documentElement.classList.add('s3d-on');
const $=(s,r=document)=>[...r.querySelectorAll(s)],clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const hero=document.getElementById('hero'),grid=document.getElementById('grid');
let items=[],tick=0;
const collect=()=>{items=$('#grid .p,#look .lk').map(el=>({el,on:0,lk:el.classList.contains('lk')}))};
/* layout position without transforms (offsetTop/Left ignore them), so the effect never feeds back into its own measurement */
const pos=el=>{let x=0,y=0,e=el;while(e&&e!==document.body){x+=e.offsetLeft;y+=e.offsetTop;e=e.offsetParent}return[x,y]};
const upd=()=>{tick=0;const vh=innerHeight,vw=innerWidth,sy=scrollY;
 if(hero)hero.style.setProperty('--hs',clamp(sy/Math.max(1,hero.offsetHeight),0,1).toFixed(3));
 for(const it of items){const el=it.el,[x,y]=pos(el),w=el.offsetWidth,h=el.offsetHeight,top=y-sy;
  if(top+h<-60||top>vh+60){if(it.on){el.style.transform='';it.on=0}continue}
  const d=clamp((top+h/2-vh*.52)/(vh*.5),-1.15,1.15),ad=Math.abs(d),side=clamp((x+w/2-vw/2)/(vw/2),-1,1);
  const rx=d>0?d*LEAN_IN:d*LEAN_OUT,ry=side*ad*FOLD*(it.lk?1.15:1),z=-ad*SINK;
  if(ad<.015){if(it.on){el.style.transform='';it.on=0}continue}
  el.style.transform=`perspective(${PERSP}px) translateZ(${z.toFixed(1)}px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;it.on=1}};
const on=()=>{tick||(tick=requestAnimationFrame(upd))};
collect();addEventListener('scroll',on,{passive:true});addEventListener('resize',on);addEventListener('load',on);
if(grid)new MutationObserver(()=>{collect();on()}).observe(grid,{childList:true,subtree:true});
upd();
})();
