/* v8.64 — creative UI layer (see css/ui2.css). Bean burst on "add", heart burst on "favourite", circular dark-mode reveal. */
(()=>{const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* particles fly out from (x,y) and fall with a little gravity */
const burst=(x,y,heart)=>{if(RM)return;const n=heart?8:12;
 for(let i=0;i<n;i++){const el=document.createElement('i');el.className='fx-p '+(heart?'fx-h':'fx-b');el.style.left=x+'px';el.style.top=y+'px';document.body.appendChild(el);
  const a=Math.PI*2*(i/n)+Math.random()*.6,d=34+Math.random()*58,dx=Math.cos(a)*d,dy=Math.sin(a)*d-26,r=(Math.random()-.5)*540;
  el.animate([{transform:'translate(-50%,-50%) scale(.3) rotate(0deg)',opacity:1},{transform:`translate(calc(-50% + ${dx}px),calc(-50% + ${dy}px)) scale(1) rotate(${r/2}deg)`,opacity:1,offset:.55},{transform:`translate(calc(-50% + ${dx*1.1}px),calc(-50% + ${dy+46}px)) scale(.8) rotate(${r}deg)`,opacity:0}],{duration:760+Math.random()*340,easing:'cubic-bezier(.2,.7,.35,1)'}).onfinish=()=>el.remove()}};
/* capture phase: runs before the shop re-renders (and removes) the clicked button */
document.addEventListener('click',e=>{const t=e.target;if(!t.closest)return;
 const add=t.closest('.add,[data-pa]'),fav=t.closest('.fav[data-f]');
 if(add){const r=add.getBoundingClientRect();burst(r.left+r.width/2,r.top+r.height/2,0)}
 else if(fav&&!fav.classList.contains('sh')){const r=fav.getBoundingClientRect(),id=fav.dataset.f,x=r.left+r.width/2,y=r.top+r.height/2;
  setTimeout(()=>{try{if(favs.has(id))burst(x,y,1)}catch(_){}},0)}},true);
/* dark / light switch as an expanding circle from the pressed button */
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-theme-toggle]');
 if(!b||RM||!document.startViewTransition||typeof b.onclick!=='function')return;
 e.stopPropagation();const r=b.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2,rad=Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y));
 document.startViewTransition(()=>{b.onclick.call(b,e)}).ready.then(()=>{document.documentElement.animate({clipPath:[`circle(0px at ${x}px ${y}px)`,`circle(${rad}px at ${x}px ${y}px)`]},{duration:700,easing:'cubic-bezier(.65,0,.25,1)',pseudoElement:'::view-transition-new(root)'})}).catch(()=>{})},true);
})();
/* cart badge: mark the button as empty (data-n="0") so the badge can hide itself */
(()=>{const c=document.getElementById('cnt'),b=c&&c.closest('.cartbtn');if(!b)return;
const f=()=>{b.dataset.n=(c.textContent||'0').trim()||'0'};f();new MutationObserver(f).observe(c,{childList:true,characterData:true,subtree:true})})();
