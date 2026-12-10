/* PRO layer logic. Runs after app.js/shams.js. Uses globals: pm (product page dialog). */
(()=>{const $=(s,r=document)=>[...r.querySelectorAll(s)],red=matchMedia('(prefers-reduced-motion:reduce)').matches,fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
const sale=$('.sale')[0];if(sale)sale.insertAdjacentHTML('afterbegin','<div class="beans" aria-hidden="true">'+[[6,12,34,7],[38,70,22,9],[58,8,28,6],[72,62,40,8],[88,18,24,10],[22,40,18,7],[94,78,30,9]].map(([x,y,s,d])=>`<i style="--x:${x}%;--y:${y}%;--s:${s}px;--d:${d}s"></i>`).join('')+'</div>');
if(red)return;
/* cursor ring + label */
let cur,cx=0,cy=0,tx=0,ty=0;
if(fine){cur=document.body.appendChild(Object.assign(document.createElement('div'),{id:'cur'}));
const loop=()=>{cx+=(tx-cx)*.2;cy+=(ty-cy)*.2;cur.style.transform=`translate(${cx}px,${cy}px)`;requestAnimationFrame(loop)};loop();
document.addEventListener('mouseleave',()=>cur.classList.remove('on'))}
/* tilt + glare on cards, magnetic buttons, cursor state */
let tEl=null,mEl=null;const LB={p:T('عرض'),cc:T('افتح'),lk:T('شوف')};
addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;const el=e.target.closest?e.target:document.body;
tx=e.clientX;ty=e.clientY;
const t0=el.closest('.p,.cc,.lk'),t=t0&&!t0.closest('.cf')?t0:null;if(tEl&&tEl!==t)tEl.style.transform='';tEl=t;
if(t){const r=t.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;t.style.setProperty('--mx',x*100+'%');t.style.setProperty('--my',y*100+'%');t.style.transform=`perspective(900px) rotateX(${((.5-y)*8).toFixed(2)}deg) rotateY(${((x-.5)*8).toFixed(2)}deg) translateY(-6px)`}
const m=el.closest('.btn,.add,.pp-b,.cartbtn,#beanTop');if(mEl&&mEl!==m)mEl.style.translate='';mEl=m;
if(m){const r=m.getBoundingClientRect();m.style.translate=`${((e.clientX-r.left-r.width/2)*.25).toFixed(1)}px ${((e.clientY-r.top-r.height/2)*.25).toFixed(1)}px`}
if(cur){cur.classList.add('on');const k=el.closest('.p')?'p':el.closest('.cc')?'cc':el.closest('.lk')?'lk':'';cur.textContent=k?LB[k]:'';cur.classList.toggle('lbl',!!k&&!el.closest('.add,.fav'));cur.classList.toggle('big',!!el.closest('a,button,input,select,.p,.cc,.lk'))}},{passive:true});
/* fly-to-cart */
document.addEventListener('click',e=>{const b=e.target.closest('.add');if(!b)return;const img=b.closest('.p')&&b.closest('.p').querySelector('.pic img');if(!img)return;
const inPm=pm.open,vis=x=>x&&x.getBoundingClientRect().width&&x.getBoundingClientRect().top>=0,tgt=inPm?pm.querySelector('[data-pcart]'):[$('#open')[0],$('#mopen')[0]].find(vis),s=img.getBoundingClientRect(),
t=tgt?tgt.getBoundingClientRect():{left:innerWidth-60,top:20,width:0,height:0},dx=t.left+t.width/2-(s.left+s.width/2),dy=t.top+t.height/2-(s.top+s.height/2),
f=Object.assign(document.createElement('img'),{src:img.currentSrc||img.src,className:'fly'});Object.assign(f.style,{left:s.left+'px',top:s.top+'px',width:s.width+'px',height:s.height+'px'});(inPm?pm:document.body).appendChild(f);
f.animate([{transform:'none',opacity:1,borderRadius:'24px'},{transform:`translate(${dx*.55}px,${dy*.25-90}px) scale(.38)`,opacity:.95,offset:.5,borderRadius:'50%'},{transform:`translate(${dx}px,${dy}px) scale(.04)`,opacity:.3,borderRadius:'50%'}],{duration:900,easing:'cubic-bezier(.5,0,.2,1)'}).onfinish=()=>f.remove()},true);
})();
