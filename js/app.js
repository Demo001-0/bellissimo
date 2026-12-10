/* Store logic. Edit CFG.wa (order number) here. Hero products: HERO in data.js. */
const CFG={wa:'201203333827',step:12,row:4};
const CATS=[['all','الكل'],['summer','جديد الصيف'],['cold','باردة'],['hot','ساخنة'],['sweets','حلويات'],['bites','سندوتشات ومخبوزات']].map(([k,t])=>[k,T(t)]);
const LBL=Object.fromEntries(CATS),EMO={};
const IMG={'Smoked Turkey Sandwich Brown':'turkey-brown-sandwich','Double Cheese Sandwich':'double-cheese-sandwich','Iced Strawberry Matcha':'strawberrymatcha','Pistachio Lava Cake':'lava','Iced Americano':'americano','Iced Latte':'latte','Red Berries Digestive':'redberry','Salted Caramel Digestive':'caramel','Pumpkin Spice Latte':'pumpkin','Pepperoni Combo':'pepperoni-combo','Smoked Salmon Combo':'salmon-combo','Latte':'latte-art','Cream Hot Chocolate':'cream-hot-chocolate','Strawberry Trifle':'strawberry-trifle','Kunafa Cream Bowl':'kunafa-cream-bowl','Pistachio Baklava':'pistachio-baklava','Pistachio Kunafa':'pistachio-kunafa','Lemon Mousse Dome':'lemon-mousse-dome','Iced Chocolate Mocha Delight':'iced-chocolate-mocha','Chocolate Coffee Cup':'chocolate-coffee-cup','Coffee and Caramel Cheesecake':'coffee-caramel-cheesecake'};
const emo=o=>'';
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const ls=(k,v)=>{try{if(v===undefined)return JSON.parse(localStorage.getItem(k));localStorage.setItem(k,JSON.stringify(v))}catch(e){return null}};
const P=[],idx={};
Object.keys(M).forEach(k=>{let sub='';M[k].trim().split('\n').forEach(l=>{if(l[0]==='#'){sub=T(l.slice(1));return}
const[n,p,d]=l.split('|');if(!IMG[n])return;const id=n+'|'+p;let o=idx[id];if(!o){o=idx[id]={id,i:P.length,n,p:p.split('/').map(Number),d:T(d),cats:[],subs:{}};P.push(o)}
if(!o.cats.includes(k)){o.cats.push(k);o.subs[k]=sub}})});
let cart=ls('bc-cart')||{},favs=new Set(ls('bc-fav')||[]),sel={},S={cat:'all',q:'',sort:'def',fav:false,sub:'',n:CFG.step};
const PH_SVG='<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M18 22h28l-3 32a3 3 0 0 1-3 2.7H24a3 3 0 0 1-3-2.7L18 22z"/><path d="M15 22h34M21 22c0-3 2-5 5-5h12c3 0 5 2 5 5M34 17l5-11 7-2"/></svg>';
const cph=o=>(typeof PHOTO!=='undefined'&&PHOTO[o.n])||(typeof CPHOTO!=='undefined'&&CPHOTO[o.n]);
const pic=o=>{const h=cph(o);return h?'<img src="'+h.src+'" alt="'+esc(o.n)+'" loading="lazy" decoding="async">':'<span class="ph" aria-hidden="true">'+PH_SVG+'</span>'};/* v8.24: card photo from PHOTO (data.js), otherwise an empty placeholder. */
const picS=o=>{const h=cph(o);return h&&h.bg?' style="--pbg:'+h.bg+'"':''};
const picD=o=>{const h=(typeof PHOTO!=='undefined'&&PHOTO[o.n])||(typeof DPHOTO!=='undefined'&&DPHOTO[o.n]);return h?'<img src="'+h.src+'" alt="'+esc(o.n)+'" decoding="async" class="'+(h.fit==='cover'?'cv':'ct')+'">':'<span class="ph" aria-hidden="true">'+PH_SVG+'</span>'};/* v8.25: photo for the product details page */
const picDS=o=>{const h=(typeof PHOTO!=='undefined'&&PHOTO[o.n])||(typeof DPHOTO!=='undefined'&&DPHOTO[o.n]);return h&&h.bg?' style="--pbg:'+h.bg+'"':''};
const favb=o=>'<button class="fav" data-f="'+esc(o.id)+'" aria-pressed="'+favs.has(o.id)+'" aria-label="'+(LANG==='en'?'Add '+esc(o.n)+' to favorites':'إضافة '+esc(o.n)+' للمفضلة')+'">♥</button>';
const ENL={summer:'New Summer',cold:'Cold Drinks',hot:'Hot Drinks',sweets:'Sweets',bites:'Bites'};
const was=(o,j)=>{const w=(WAS[o.n]||[])[j];return w&&w>o.p[j]?w:0},off=(o,j)=>Math.round((1-o.p[j]/was(o,j))*100);
const priceH=(o,j)=>'<b>'+o.p[j]+' '+T('ج.م')+'</b>'+(was(o,j)?'<del>'+was(o,j)+' '+T('ج.م')+'</del>':'');
const offH=(o,j)=>was(o,j)?'<span class="off">-'+off(o,j)+'% '+T('خصم')+'</span>':'';
const ICO={sh:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 10.5l6.8-4M8.6 13.5l6.8 4"/></svg>'};
function card(o){const i=sel[o.id]||0,pr=o.p[i],cid=o.n+'|'+pr,q=cart[cid]?cart[cid].q:0,c=o.cats[0],e=esc(o.id),ec=esc(cid);
return'<article class="p" data-v="'+o.i+'"><div class="pic c-'+c+'"'+picS(o)+'>'+pic(o)+(o.cats.includes('summer')?'<em class="tag">'+T('جديد')+'</em>':'')+favb(o)+'<button class="fav sh" data-sh="'+o.i+'" aria-label="'+(LANG==='en'?'Share ':'مشاركة ')+esc(o.n)+'">'+ICO.sh+'</button><span class="qv">'+T('عرض التفاصيل')+'</span></div><div class="pb"><h3 dir="ltr">'+esc(o.n)+'</h3>'+(o.d?'<p class="d">'+o.d+'</p>':'')+(o.p.length>1?'<div class="sz">'+o.p.map((x,j)=>'<button data-s="'+e+'" data-j="'+j+'" aria-pressed="'+(j===i)+'">'+x+'</button>').join('')+'</div>':'')+offH(o,i)+'<div class="buy"><div class="pz">'+priceH(o,i)+'</div>'+(q?'<div class="qty"><button data-a="-1" data-c="'+ec+'" aria-label="'+T('إنقاص')+'">−</button><span>'+q+'</span><button data-a="1" data-c="'+ec+'" aria-label="'+T('زيادة')+'">+</button></div>':'<button class="add" data-o="'+e+'" aria-label="'+(LANG==='en'?'Add '+esc(o.n)+' to cart':'أضف '+esc(o.n)+' للسلة')+'">＋</button>')+'</div></div></article>'}
function render(){const ovw=S.cat==='all'&&!S.q&&!S.fav&&S.sort==='def',g=$('#grid'),more=$('#more');let h;
if(ovw){h=CATS.slice(1).map(([k,t])=>{const r=P.filter(o=>o.cats.includes(k)).map((o,n)=>[o,n]).sort((a,b)=>(!!cph(b[0])-!!cph(a[0]))||a[1]-b[1]).map(x=>x[0]);return'<section class="row"><div class="rh"><h3>'+t+'</h3><button data-k="'+k+'">'+T('عرض الكل')+'</button></div><div class="rail">'+r.slice(0,CFG.row).map(card).join('')+'</div></section>'}).join('');
$('#res').textContent='';more.hidden=true}
else{let r=P.filter(o=>(S.cat==='all'||o.cats.includes(S.cat))&&(!S.sub||o.subs[S.cat]===S.sub)&&(!S.fav||favs.has(o.id))&&(o.n+' '+(o.d||'')).toLowerCase().includes(S.q));
if(S.sort!=='def')r=r.slice().sort((a,b)=>S.sort==='lo'?a.p[0]-b.p[0]:b.p[0]-a.p[0]);
const sh=r.slice(0,S.n);h=sh.map(card).join('')||'<p class="empty">'+T('مفيش نتائج. جرّب كلمة تانية أو قسم تاني.')+'</p>';
$('#res').textContent=LANG==='en'?'Showing '+sh.length+' of '+r.length+' items':'عرض '+sh.length+' من '+r.length+' صنف';more.hidden=r.length<=S.n;more.textContent=LANG==='en'?'Show more ('+(r.length-S.n)+' left)':'عرض المزيد ('+(r.length-S.n)+' صنف متبقي)'}
g.className=ovw?'':'grid';g.innerHTML=h;{const ch=$('#cathead'),show=!ovw&&S.cat!=='all'&&!S.q&&!S.fav;ch.hidden=!show;ch.textContent=show?LBL[S.cat]:'';ch.classList.remove('shake');if(show){void ch.offsetWidth;ch.classList.add('shake')}}$('#fc').textContent=favs.size;document.querySelectorAll('.nfc').forEach(e=>e.textContent=favs.size||'');
const sb=S.cat==='all'?[]:[...new Set(P.filter(o=>o.cats.includes(S.cat)).map(o=>o.subs[S.cat]).filter(Boolean))];
$('#subs').innerHTML=sb.length>1?['',...sb].map(s=>'<button data-sub="'+esc(s)+'" aria-pressed="'+(s===S.sub)+'">'+(s||T('الكل'))+'</button>').join(''):'';
document.querySelectorAll('#tabs button').forEach(b=>b.setAttribute('aria-selected',b.dataset.k===S.cat))}
$('#tabs').innerHTML=CATS.map(([k,t])=>'<button role="tab" data-k="'+k+'">'+t+'<i>'+(k==='all'?P.length:P.filter(o=>o.cats.includes(k)).length)+'</i></button>').join('');
function draw(){let c=0,t=0;const k=Object.keys(cart);
$('#items').innerHTML=k.length?k.map(id=>{const i=cart[id];c+=i.q;t+=i.q*i.p;return'<li><span class="th">'+''+'</span><div><b dir="ltr">'+esc(i.n)+'</b><small>'+T(i.c)+' · '+i.p+' '+T('ج.م')+(i.note?' · '+esc(i.note):'')+'</small></div><div class="qty"><button data-a="-1" data-c="'+esc(id)+'" aria-label="'+T('إنقاص')+'">−</button><span>'+i.q+'</span><button data-a="1" data-c="'+esc(id)+'" aria-label="'+T('زيادة')+'">+</button></div></li>'}).join(''):'<li class="empty">'+T('السلة فاضية. اختار من المتجر وهتظهر هنا.')+'</li>';
$('#cnt').textContent=c;$('#mc').textContent=c;$('#total').textContent=$('#mt').textContent=t.toLocaleString('en-US');
$('#send').disabled=!c;$('#mbar').classList.toggle('on',c>0);ls('bc-cart',cart);render()}
const drawer=$('#cart'),ov=$('#ov'),pm=$('#pm');
const toggle=o=>{drawer.classList.toggle('open',o);ov.classList.toggle('open',o);drawer.inert=!o;if(o)$('#close').focus()};
let tm;const toast=m=>{const t=$('#toast');t.textContent=m;t.classList.add('show');clearTimeout(tm);tm=setTimeout(()=>t.classList.remove('show'),1500)};
function put(o,j,q,note){const p=o.p[j],id=o.n+'|'+p+(note?'|'+note:'');cart[id]=cart[id]||{n:o.n,p,q:0,c:LBL[o.cats[0]],e:emo(o),note};cart[id].q+=q;draw();toast(T('تمت الإضافة')+': '+o.n)}
const shareP=i=>{const d={title:P[i].n,url:location.href.split('#')[0]+'#p='+i};navigator.share?navigator.share(d).catch(()=>{}):navigator.clipboard&&navigator.clipboard.writeText(d.url).then(()=>toast(T('تم نسخ الرابط')))};
/* product details */
let V={};
function showP(i){const o=P[i];if(!o)return;const c=o.cats[0],sub=o.subs[c],ing=o.d?o.d.split(' - '):[],same=P.filter(x=>x!==o&&x.cats[0]===c),sim=same.concat(P.filter(x=>x!==o&&x.cats[0]!==c)).slice(0,Math.min(6,Math.max(4,same.length)));V={o,j:0,q:1,note:''};
pm.innerHTML='<div class="pmt"><div class="pmi c-'+c+'"'+picDS(o)+'>'+picD(o)+'<button class="x" data-x aria-label="'+T('إغلاق')+'">✕</button></div><div class="pmb"><p class="cr">'+LBL[c]+(sub?' › '+esc(sub):'')+'</p><h2 dir="ltr">'+esc(o.n)+'</h2><p class="pr"></p>'+(o.p.length>1?'<div class="sz">'+o.p.map((x,j)=>'<button data-pj="'+j+'">'+x+'</button>').join('')+'</div>':'')+(ing.length?'<h4>'+T('المكونات')+'</h4><ul class="ing">'+ing.map(x=>'<li>'+x+'</li>').join('')+'</ul>':'')+'<div class="pa"><div class="qty"><button data-pq="-1" aria-label="'+T('إنقاص')+'">−</button><span id="pq">1</span><button data-pq="1" aria-label="'+T('زيادة')+'">+</button></div><button class="btn dark" data-pa></button></div><div class="pt"><button data-pf aria-pressed="'+favs.has(o.id)+'">♥ '+T('المفضلة')+'</button><button data-psh>'+T('مشاركة')+'</button></div><ul class="inf"><li>'+T('ديليفري لحد باب البيت')+'</li><li>'+T('الطلب بيتأكد على واتساب')+'</li></ul></div></div>'+(sim.length?'<div class="sim"><h4>'+T('ممكن يعجبك كمان')+'</h4><div class="rail">'+sim.map(card).join('')+'</div></div>':'');
updP();pm.scrollTop=0;if(!pm.open){pm.showModal();history.pushState({p:i},'','#p='+i)}else history.replaceState({p:i},'','#p='+i)}
function updP(){const{o,j,q}=V,pr=o.p[j];pm.querySelector('.pr').innerHTML=priceH(o,j)+offH(o,j);pm.querySelector('#pq').textContent=q;pm.querySelector('[data-pa]').textContent=T('أضف للسلة')+' · '+pr*q+' '+T('ج.م');pm.querySelectorAll('[data-pj]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.pj===j))}
pm.onclick=e=>{if(e.target===pm)pm.close()};pm.onclose=()=>{if(history.state&&history.state.p!=null)history.back()};
addEventListener('popstate',()=>{if(pm.open)pm.close()});
pm.addEventListener('input',e=>{if(e.target.id==='pn')V.note=e.target.value.trim()});
document.addEventListener('hero-shop',e=>{const o=P.find(x=>x.n===e.detail);if(o)showP(o.i)});
document.addEventListener('click',e=>{const t=e.target,g=s=>t.closest(s);let b;
if(b=g('.add')){const o=idx[b.dataset.o];put(o,sel[o.id]||0,1)}
else if(b=g('[data-a]')){const i=cart[b.dataset.c];i.q+=+b.dataset.a;if(i.q<1)delete cart[b.dataset.c];draw()}
else if(b=g('[data-s]')){sel[b.dataset.s]=+b.dataset.j;render()}
else if(b=g('[data-f]')){const id=b.dataset.f;favs.has(id)?favs.delete(id):favs.add(id);ls('bc-fav',[...favs]);render()}
else if(b=g('[data-sh]')){shareP(+b.dataset.sh)}
else if(b=g('[data-pj]')){V.j=+b.dataset.pj;updP()}
else if(b=g('[data-pq]')){V.q=Math.max(1,V.q+ +b.dataset.pq);updP()}
else if(g('[data-pa]')){put(V.o,V.j,V.q,V.note);pm.close();toggle(true)}
else if(b=g('[data-pf]')){const id=V.o.id;favs.has(id)?favs.delete(id):favs.add(id);ls('bc-fav',[...favs]);b.setAttribute('aria-pressed',favs.has(id));render()}
else if(g('[data-psh]'))shareP(V.o.i)
else if(g('[data-x]'))pm.close();
else if(b=g('#tabs button')){S.cat=b.dataset.k;S.sub='';S.n=CFG.step;render()}
else if(b=g('.rh button')){S.cat=b.dataset.k;S.n=CFG.step;render();$('#shop').scrollIntoView()}
else if(b=g('[data-sub]')){S.sub=b.dataset.sub;S.n=CFG.step;render()}
else if(g('#more')){S.n+=CFG.step;render()}
else if(b=g('.p'))showP(+b.dataset.v)});
$('#q').oninput=e=>{S.q=e.target.value.trim().toLowerCase();S.n=CFG.step;render()};
$('#sort').onchange=e=>{S.sort=e.target.value;S.n=CFG.step;render()};
$('#favtog').onclick=e=>{S.fav=!S.fav;S.n=CFG.step;e.currentTarget.setAttribute('aria-pressed',S.fav);render()};
$('#open').onclick=$('#mopen').onclick=()=>toggle(true);$('#close').onclick=ov.onclick=()=>toggle(false);
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)});
$('#clear').onclick=()=>{cart={};draw()};
const mn=$('#mnav'),bg=$('#bg'),closeM=()=>{mn.classList.remove('open');mn.inert=true;bg.setAttribute('aria-expanded',false)};
bg.onclick=()=>{const o=!mn.classList.contains('open');mn.classList.toggle('open',o);mn.inert=!o;bg.setAttribute('aria-expanded',o)};
mn.onclick=e=>{const t=e.target.closest('a,button');if(t&&!t.closest('.mn-set'))closeM()};
document.addEventListener('click',e=>{if(!e.target.closest('#mnav,#bg'))closeM()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeM()});
document.querySelectorAll('[data-srch]').forEach(b=>b.addEventListener('click',()=>{$('#shop').scrollIntoView();setTimeout(()=>$('#q').focus({preventScroll:true}),500)}));
document.querySelectorAll('[data-fav]').forEach(b=>b.addEventListener('click',()=>{S.fav=true;S.n=CFG.step;$('#favtog').setAttribute('aria-pressed',true);render();$('#shop').scrollIntoView()}));
const spy=[...document.querySelectorAll('.dnav a,#mnav a,.dnav [data-fav],#mnav [data-fav]')],ft=$('#favtog');
const mark=()=>{let c='#hero';['#shop','#contact'].forEach(s=>{if($(s).getBoundingClientRect().top<innerHeight*.4)c=s});
const fav=c==='#shop'&&ft.getAttribute('aria-pressed')==='true';
spy.forEach(a=>{const on=a.hasAttribute('data-fav')?fav:(a.getAttribute('href')===c&&!fav);on?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current')})};
addEventListener('scroll',mark,{passive:true});addEventListener('resize',mark);addEventListener('hashchange',mark);addEventListener('load',mark);
new MutationObserver(mark).observe(ft,{attributes:true,attributeFilter:['aria-pressed']});mark();
const info=ls('bc-info')||{};['nm','ph','ad'].forEach(k=>$('#'+k).value=info[k]||'');
$('#send').onclick=()=>{const v=k=>$('#'+k).value.trim();
for(const[k,m]of[['nm',T('اكتب اسمك')],['ph',T('اكتب رقم الموبايل')],['ad',T('اكتب العنوان')]])if(!v(k)){$('#'+k).focus();return toast(m)}
ls('bc-info',{nm:v('nm'),ph:v('ph'),ad:v('ad')});let t=0;
const L=Object.values(cart).map(i=>{t+=i.q*i.p;return'- '+i.q+'× '+i.n+' ('+i.p+')'+(i.note?' ['+i.note+']':'')+' = '+i.q*i.p+' ج.م'});
const msg='طلب جديد من الموقع:\n'+L.join('\n')+'\nالإجمالي: '+t+' ج.م\nالاسم: '+v('nm')+'\nالموبايل: '+v('ph')+'\nالعنوان: '+v('ad')+(v('note')?'\nملاحظات: '+v('note'):'');
window.open('https://wa.me/'+CFG.wa+'?text='+encodeURIComponent(msg),'_blank','noopener')};
document.querySelectorAll('[data-theme-toggle]').forEach(b=>b.onclick=()=>{const t=document.documentElement.dataset.theme==='dark'?'light':'dark';document.documentElement.dataset.theme=t;try{localStorage.setItem('bc-theme',t)}catch(e){}const m=document.querySelector('meta[name=theme-color]');if(m)m.content=t==='dark'?'#3a2a20':'#251710'});
drawer.inert=true;draw();
{const m=/^#p=(\d+)/.exec(location.hash);if(m)showP(+m[1])}
