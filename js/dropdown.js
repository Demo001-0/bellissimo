/* Custom dropdown for the shop sort (#sort). The real <select> stays in the DOM (hidden) and keeps driving app.js: we set its value and fire 'change'. */
(()=>{const src=document.getElementById('sort');if(!src)return;
const chev='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>',tick='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
const dd=document.createElement('div');dd.className='dd';
const b=document.createElement('button');b.type='button';b.className='dd-b';b.setAttribute('aria-haspopup','listbox');b.setAttribute('aria-expanded','false');b.setAttribute('aria-label',src.getAttribute('aria-label')||'');
const m=document.createElement('ul');m.className='dd-m';m.setAttribute('role','listbox');m.tabIndex=-1;m.setAttribute('aria-label',src.getAttribute('aria-label')||'');
const opts=[...src.options];
m.innerHTML=opts.map((o,i)=>`<li class="dd-o" role="option" data-i="${i}" id="ddo${i}">${o.textContent}${tick}</li>`).join('');
src.classList.add('dd-src');src.after(dd);dd.append(b,m);
const li=[...m.children];let hl=0;
const paint=()=>{b.innerHTML=`<span>${opts[src.selectedIndex].textContent}</span>${chev}`;li.forEach((e,i)=>e.setAttribute('aria-selected',i===src.selectedIndex))};
const mark=i=>{hl=(i+li.length)%li.length;li.forEach((e,k)=>e.classList.toggle('hl',k===hl));b.setAttribute('aria-activedescendant','ddo'+hl)};
const open=o=>{dd.classList.toggle('open',o);b.setAttribute('aria-expanded',o);if(o)mark(src.selectedIndex);else{li.forEach(e=>e.classList.remove('hl'));b.removeAttribute('aria-activedescendant')}};
const pick=i=>{if(i!==src.selectedIndex){src.selectedIndex=i;src.dispatchEvent(new Event('change',{bubbles:true}))}paint();open(false);b.focus()};
b.onclick=()=>open(!dd.classList.contains('open'));
m.onclick=e=>{const o=e.target.closest('.dd-o');if(o)pick(+o.dataset.i)};
m.onpointermove=e=>{const o=e.target.closest('.dd-o');if(o)mark(+o.dataset.i)};
document.addEventListener('click',e=>{if(!dd.contains(e.target))open(false)});
b.addEventListener('keydown',e=>{const o=dd.classList.contains('open');
 if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();o?mark(hl+(e.key==='ArrowDown'?1:-1)):open(true)}
 else if(e.key==='Enter'||e.key===' '){if(o){e.preventDefault();pick(hl)}}
 else if(e.key==='Escape'&&o){e.stopPropagation();open(false)}
 else if(e.key==='Tab')open(false)});
src.addEventListener('change',paint);paint();
})();
