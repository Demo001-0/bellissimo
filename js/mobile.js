/* v8.14 mobile motion layer: ripple, staggered reveal for shop items, image fade-in, cart bump, heart pop, haptics. Phones/touch only; off with reduced-motion. */
(()=>{if(!matchMedia('(max-width:820px),(pointer:coarse)').matches||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
const $=(s,r=document)=>[...r.querySelectorAll(s)],buzz=n=>navigator.vibrate&&navigator.vibrate(n);
/* ripple + haptics */
document.addEventListener('pointerdown',e=>{const b=e.target.closest('.btn,.add,.buy');if(b){const r=b.getBoundingClientRect(),s=Math.max(r.width,r.height)*2.4,d=document.createElement('span');d.className='m-rip';d.style.cssText=`left:${e.clientX-r.left}px;top:${e.clientY-r.top}px;width:${s}px;height:${s}px`;b.appendChild(d);setTimeout(()=>d.remove(),650)}},{passive:true});
document.addEventListener('click',e=>{const f=e.target.closest('.fav');if(f){f.classList.remove('m-pop');void f.offsetWidth;f.classList.add('m-pop');buzz(10)}else if(e.target.closest('.add,.buy'))buzz(14)});
/* cart badge bump */
['cnt','mc'].forEach(id=>{const el=document.getElementById(id);if(!el)return;let v=el.textContent;new MutationObserver(()=>{if(el.textContent===v)return;v=el.textContent;el.classList.remove('m-bump');void el.offsetWidth;el.classList.add('m-bump')}).observe(el,{childList:true,characterData:true,subtree:true})});
/* staggered reveal + image fade for whatever the shop renders (also after every filter/search) */
const io=new IntersectionObserver(es=>{let k=0;es.filter(e=>e.isIntersecting).forEach(e=>{const t=e.target;io.unobserve(t);t.style.setProperty('--d',(k++*.07).toFixed(2)+'s');t.classList.add('m-show')})},{threshold:.12,rootMargin:'0px 0px -6% 0px'});
const prep=root=>{$('.cc,.row,.rail>*',root).concat($('#grid>*',document)).forEach(el=>{if(el.dataset.m||el.dataset.r)return;el.dataset.m=1;el.classList.add('m-pre');io.observe(el)});
 $('img',root).forEach(im=>{if(im.dataset.m)return;im.dataset.m=1;im.classList.add('m-img');const ok=()=>im.classList.add('ld');im.complete&&im.naturalWidth?requestAnimationFrame(ok):(im.addEventListener('load',ok,{once:true}),im.addEventListener('error',ok,{once:true}))})};
const g=document.getElementById('grid');if(g){prep(g);new MutationObserver(()=>prep(g)).observe(g,{childList:true,subtree:true})}
})();
