const menu=document.querySelector('#menu-toggle');const nav=document.querySelector('#main-nav');menu?.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu?.setAttribute('aria-expanded','false')}));document.querySelector('#year').textContent=String(new Date().getFullYear());
/* Unified product showcase: category filters, keyboard navigation and touch swipe. */
(() => {
 const root=document.querySelector('#showcase');if(!root)return;
 const slides=[...root.querySelectorAll('.showcase-slide')],dots=[...root.querySelectorAll('[data-slide-dot]')],filters=[...root.querySelectorAll('[data-showcase-filter]')];
 const count=root.querySelector('#showcase-current'),total=root.querySelector('#showcase-total');
 const prev=root.querySelector('[data-slide-prev]'),next=root.querySelector('[data-slide-next]');
 let active=slides.map((_,i)=>i),current=0;
 const pad=n=>String(n).padStart(2,'0');
 function show(position,focus=false){
   current=(position+active.length)%active.length;
   const index=active[current];
   slides.forEach((slide,j)=>{slide.hidden=j!==index;slide.classList.toggle('is-active',j===index)});
   dots.forEach((dot,j)=>{dot.hidden=!active.includes(j);dot.setAttribute('aria-selected',String(j===index));dot.tabIndex=j===index?0:-1});
   count.textContent=pad(current+1);total.textContent=pad(active.length);
   prev.disabled=next.disabled=active.length<2;
   const kicker=slides[index].querySelector('.showcase-kicker');
   if(!kicker.dataset.label)kicker.dataset.label=kicker.textContent.split(' · ').slice(1).join(' · ');
   kicker.textContent=pad(current+1)+' / '+pad(active.length)+' · '+kicker.dataset.label;
   if(focus)dots[index].focus();
 }
 filters.forEach(btn=>btn.addEventListener('click',()=>{
   const group=btn.dataset.showcaseFilter;
   active=slides.map((_,i)=>i).filter(i=>group==='All'||slides[i].dataset.category===group);
   filters.forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));
   show(0);
 }));
 prev.addEventListener('click',()=>show(current-1));
 next.addEventListener('click',()=>show(current+1));
 dots.forEach((dot,i)=>{
   dot.addEventListener('click',()=>show(active.indexOf(i)));
   dot.addEventListener('keydown',ev=>{
     if(['ArrowRight','ArrowLeft','Home','End'].includes(ev.key)){ev.preventDefault();show(ev.key==='Home'?0:ev.key==='End'?active.length-1:current+(ev.key==='ArrowRight'?1:-1),true)}
   });
 });
 let x=0,y=0;
 const viewport=root.querySelector('.showcase-viewport');
 viewport.addEventListener('touchstart',e=>{x=e.changedTouches[0].clientX;y=e.changedTouches[0].clientY},{passive:true});
 viewport.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-x,dy=e.changedTouches[0].clientY-y;if(Math.abs(dx)>65&&Math.abs(dx)>Math.abs(dy)*1.5)show(current+(dx<0?1:-1))},{passive:true});
 root.querySelectorAll('.showcase-media img').forEach(img=>{
   const fail=()=>{img.closest('a').hidden=true;img.closest('.showcase-media').querySelector('.showcase-fallback').hidden=false};
   img.addEventListener('error',fail);if(img.complete&&!img.naturalWidth)fail();
 });
 show(0);
})();
