/* v8.63 — phone scroll-down animations (phones / touch only; off with reduced-motion and on desktop). Needs css/scrollfx.css.
   1) Sections GROW into place: each section starts a bit smaller with rounded corners and expands to full width as its top rises into view.
   2) Section titles DRIFT sideways with the scroll (alternating direction) and settle in the middle.
   3) The floating header slides away while you scroll down and comes back as soon as you scroll up.
   Tweak the numbers below. Set HIDE_HEADER=false to keep the header always visible. */
(()=>{if(!matchMedia('(max-width:820px),(pointer:coarse)').matches||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
const MIN_SCALE=.9,MAX_RADIUS=34,RISE=36,DRIFT=34,HIDE_HEADER=true,HIDE_AFTER=140;
const root=document.documentElement;root.classList.add('sfx-on');
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),$=(s)=>[...document.querySelectorAll(s)];
const secs=$('body>section:not(#hero),footer.ft').map(el=>({el,on:0}));
const heads=$('#cats>h2,.sale h2,#reels .rl-head h2,#shop>h2,#look>h2').map((el,i)=>({el,dir:i%2?1:-1,on:0}));
const hdr=document.querySelector('header');
/* layout position ignoring transforms, so the effect never feeds back into its own measurement */
const top0=el=>{let y=0,e=el;while(e&&e!==document.body){y+=e.offsetTop;e=e.offsetParent}return y};
let last=scrollY,acc=0,tick=0;
const upd=()=>{tick=0;const vh=innerHeight,sy=scrollY;
 for(const s of secs){const el=s.el,top=top0(el)-sy,p=clamp((vh*.96-top)/(vh*.46),0,1);
  if(top>vh+80||p>=1){if(s.on){el.style.scale='';el.style.translate='';el.style.borderRadius='';s.on=0}continue}
  const e=1-Math.pow(1-p,3);
  el.style.scale=(MIN_SCALE+(1-MIN_SCALE)*e).toFixed(4);el.style.translate='0 '+((1-e)*RISE).toFixed(1)+'px';el.style.borderRadius=((1-e)*MAX_RADIUS).toFixed(1)+'px';s.on=1}
 for(const h of heads){const el=h.el,r=el.getBoundingClientRect();
  if(r.bottom<-60||r.top>vh+60){if(h.on){el.style.translate='';h.on=0}continue}
  const d=clamp((r.top+r.height/2-vh*.5)/(vh*.55),-1,1);
  el.style.translate=(d*DRIFT*h.dir).toFixed(1)+'px 0';h.on=1}
 if(hdr&&HIDE_HEADER){const dy=sy-last;last=sy;
  const busy=document.getElementById('cart')?.classList.contains('open')||document.getElementById('mnav')?.classList.contains('open')||hdr.contains(document.activeElement);
  if(sy<HIDE_AFTER||busy){acc=0;hdr.classList.remove('sfx-hide')}
  else{acc=(dy>0)===(acc>0)||acc===0?acc+dy:dy;
   if(acc>14)hdr.classList.add('sfx-hide');else if(acc<-8)hdr.classList.remove('sfx-hide')}}};
const on=()=>{tick||(tick=requestAnimationFrame(upd))};
addEventListener('scroll',on,{passive:true});addEventListener('resize',on);addEventListener('load',on);upd();
})();
