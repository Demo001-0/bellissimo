/* Shams-style motion layer: ticker, reveals, word-ink titles, parallax, count-up, scroll bean. Runs after app.js; reads CATS/EMO from it. */
(()=>{const $=(s,r=document)=>[...r.querySelectorAll(s)],red=matchMedia('(prefers-reduced-motion:reduce)').matches;
const sv=d=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const g=[[sv('<rect x="2" y="7" width="12" height="9" rx="1.5"/><path d="M14 10h4l3 3v3h-7z"/><circle cx="7" cy="18" r="1.8"/><circle cx="17" cy="18" r="1.8"/>'),T('ديليفري لحد باب البيت')],[sv('<path d="M5 8h14l-1 12H6L5 8z"/><path d="M9 8V6.5a3 3 0 016 0V8"/>'),T('اطلب بسهولة وأرسل الطلب على واتساب')],[sv('<path d="M3 11h14v4a5 5 0 01-5 5H8a5 5 0 01-5-5v-4zM17 12h2a2 2 0 010 4h-2M7 3v4M11 3v4"/>'),T('منيو الصيف: أصناف جديدة منعشة')]].map(([i,t])=>`<span class="ann-i">${i}${t}</span><i class="ann-s"></i>`).join('').repeat(3);
$('#ann')[0].innerHTML=`<div class="ann-track"><div class="ann-g">${g}</div><div class="ann-g" aria-hidden="true">${g}</div></div>`;
const NM={summer:'mango',cold:'frappe',hot:'coffee',sweets:'molten',bites:'salmon'},cnt=k=>(($(`#tabs button[data-k="${k}"] i`)[0]||{}).textContent)||'';
$('#cats .cats')[0].innerHTML=CATS.slice(1).map(([k,t])=>`<button class="cc" data-go="${k}" data-r="zoom"><div class="cc-img c-${k}"></div><div class="cc-i"><h3>${t}</h3><span>${cnt(k)} ${T('صنف')}</span></div></button>`).join('');
document.addEventListener('click',e=>{const a=e.target.closest('[data-go]');if(!a)return;e.preventDefault();const b=$(`#tabs button[data-k="${a.dataset.go}"]`)[0];b&&b.click();document.getElementById('shop').scrollIntoView({behavior:'smooth'})});
const sn=$('#sumN')[0];if(sn)sn.dataset.n=cnt('summer')||'0';
$('.pk').forEach(k=>k.addEventListener('pointermove',e=>{const r=k.getBoundingClientRect();k.style.setProperty('--gx',((e.clientX-r.left)/r.width*100).toFixed(0)+'%')}));
const pn=$('#pkN')[0];if(pn&&sn&&+sn.dataset.n){pn.textContent=sn.dataset.n+' '+T('صنف جديد');pn.hidden=false}
const io=new IntersectionObserver(es=>{let n=0;es.filter(e=>e.isIntersecting).forEach(e=>{e.target.style.transitionDelay=Math.min(n++,8)*90+'ms';e.target.classList.add('in');io.unobserve(e.target);setTimeout(()=>e.target.style.transitionDelay='',1500)})},{threshold:.12,rootMargin:'0px 0px -6% 0px'});
if(sn)sn.textContent=sn.dataset.n;
if(!red){
$('section h2').forEach(h=>{if(h.closest('#hero')||h.children.length)return;h.classList.add('ttl');h.innerHTML=h.textContent.trim().split(/\s+/).map((w,i)=>`<span class="wd" style="--i:${i}">${w}</span>`).join(' ');io.observe(h)});
Object.entries({up:'#shop>.sub,#look>.sub,.sale-copy>*,.perks>.pk,.ft-cols>div',zoom:'.cc',wipe:'.lk',pop:'.fi',fade:'.sale-art'}).forEach(([k,sel])=>$(sel).forEach(el=>{el.dataset.r=k;io.observe(el)}));
if(sn){const t=+sn.dataset.n||0;sn.textContent='0';new IntersectionObserver((es,o)=>{if(!es[0].isIntersecting)return;o.disconnect();const t0=performance.now(),st=n=>{const k=Math.min(1,(n-t0)/1400);sn.textContent=Math.round(t*(1-Math.pow(1-k,3)));k<1&&requestAnimationFrame(st)};requestAnimationFrame(st)},{threshold:.4}).observe(sn)}
const prog=document.body.appendChild(Object.assign(document.createElement('div'),{id:'prog'}));
const bean=document.body.appendChild(Object.assign(document.createElement('button'),{id:'beanTop',type:'button',innerHTML:'<svg class="ring" viewBox="0 0 48 48" aria-hidden="true"><circle class="trk" cx="24" cy="24" r="21"/><circle class="bar" cx="24" cy="24" r="21"/></svg><span class="sn"><svg viewBox="0 0 24 24" aria-hidden="true"><ellipse cx="12" cy="12" rx="6" ry="9.5" transform="rotate(35 12 12)" fill="currentColor"/><path d="M8 18c3-3 5-7 8-12" stroke="var(--card)" stroke-width="1.6" fill="none" stroke-linecap="round"/></svg></span>'}));
bean.setAttribute('aria-label',T('للأعلى'));bean.onclick=()=>scrollTo({top:0,behavior:'smooth'});
let tick=0;const upd=()=>{tick=0;const y=scrollY,max=document.documentElement.scrollHeight-innerHeight,pg=max>0?Math.min(1,y/max):0,vh=innerHeight;
prog.style.transform=`scaleX(${pg})`;bean.style.setProperty('--pg',pg.toFixed(4));bean.style.setProperty('--turn',y*.35+'deg');bean.classList.toggle('show',y>420);
$('.lk img,.p .pic img').forEach(el=>{const r=el.parentNode.getBoundingClientRect();if(r.bottom<-100||r.top>vh+100)return;const p=Math.max(0,Math.min(1,(vh-r.top)/(vh+r.height)));el.style.translate=`0 ${((p-.5)*-40).toFixed(1)}px`});
const s=$('.sale')[0];if(s){const r=s.getBoundingClientRect(),p=Math.max(0,Math.min(1,(vh-r.top)/(vh+r.height)));s.style.scale=(.955+.045*Math.min(1,p*2.4)).toFixed(4);{const nb=$('.sale-show')[0];if(nb)nb.style.translate=`0 ${((p-.5)*-22).toFixed(1)}px`}}};
const on=()=>{tick||(tick=requestAnimationFrame(upd))};addEventListener('scroll',on,{passive:true});addEventListener('resize',on);
new MutationObserver(on).observe(document.getElementById('grid'),{childList:true});upd();
const c=document.getElementById('cnt');if(c)new MutationObserver(()=>{c.classList.remove('pop');void c.offsetWidth;c.classList.add('pop')}).observe(c,{childList:true,characterData:true,subtree:true});
}})();

/* mouse drag for the product rails (touch swipe is native) */
(()=>{let r=null,sx=0,sl=0,moved=0;
document.addEventListener('pointerdown',e=>{moved=0;if(e.pointerType!=='mouse')return;r=e.target.closest('.rail');if(r){sx=e.clientX;sl=r.scrollLeft}});
addEventListener('pointermove',e=>{if(!r)return;const d=e.clientX-sx;if(Math.abs(d)>5){moved=1;r.style.scrollSnapType='none';r.style.cursor='grabbing'}if(moved)r.scrollLeft=sl-d});
addEventListener('pointerup',()=>{if(!r)return;r.style.scrollSnapType='';r.style.cursor='';r=null});
document.addEventListener('click',e=>{if(moved){e.preventDefault();e.stopPropagation();moved=0}},true);
document.addEventListener('dragstart',e=>{if(e.target.closest&&e.target.closest('.rail'))e.preventDefault()})})();

/* full-page product view: adds back/cart bar, English category label, prev/next product arrows around the original showP() */
(()=>{const w=window.showP;if(!w)return;const ar='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12h16M14 6l6 6-6 6"/></svg>',bag='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 8h12l1 12H5L6 8zM9 8a3 3 0 0 1 6 0"/></svg>';
window.showP=function(i){w(i);const o=P[i];if(!o)return;const c=o.cats[0],n=(document.getElementById('cnt')||{}).textContent;
pm.querySelector('.cr').insertAdjacentHTML('beforebegin','<span class="pp-en">'+ENL[c]+'</span>');
pm.querySelector('.pmt').insertAdjacentHTML('afterbegin','<div class="pp-top"><button class="pp-b" data-x aria-label="'+T('رجوع')+'">'+ar+'</button><button class="pp-b" data-pcart aria-label="'+T('السلة')+'">'+bag+'<b class="bd">'+(n&&n!=='0'?n:'')+'</b></button></div>');
pm.querySelector('.pmi').insertAdjacentHTML('beforeend','<button class="pp-nav nx" data-pn="'+(LANG==='en'?-1:1)+'" aria-label="'+T('المنتج التالي')+'">‹</button><button class="pp-nav pv" data-pn="'+(LANG==='en'?1:-1)+'" aria-label="'+T('المنتج السابق')+'">›</button>');
const b=pm.querySelector('[data-pa]');if(b)b.classList.replace('dark','main');
pm.querySelectorAll('.pmb>*').forEach((e,k)=>e.style.setProperty('--k',k))};
document.addEventListener('click',e=>{const t=e.target.closest('[data-pn],[data-pcart]');if(!t||!pm.contains(t))return;
if(t.dataset.pcart!==undefined){pm.close();toggle(true)}else showP((V.o.i+ +t.dataset.pn+P.length)%P.length)})})();
