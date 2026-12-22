(()=>{
 const $=selector=>document.querySelector(selector);
 const menu=$('.menu'), nav=$('.nav'), anchors=[...nav.querySelectorAll('a')], items=anchors.map(a=>$(a.hash)), header=$('header');
 function toggle(open){
   menu.setAttribute('aria-expanded',String(open));
   menu.setAttribute('aria-label',open?'Close navigation':'Open navigation');
   nav.classList.toggle('is-open',open);
 }
 menu.addEventListener('click',()=>toggle(!nav.classList.contains('is-open')));
 document.addEventListener('click',e=>{if(!menu.contains(e.target))toggle(false)});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('is-open')){toggle(false);menu.focus()}});
 document.addEventListener('focusin',e=>{if(!header.contains(e.target))toggle(false)});
 let current=-1, scheduled=false;
 function update(){
   scheduled=false;
   let next=0,atEnd=scrollY+innerHeight>=document.documentElement.scrollHeight-6;
   items.forEach((el,i)=>{if(el.getBoundingClientRect().top<=header.offsetHeight+Math.min(170,innerHeight*.22))next=i});
   if(atEnd)next=items.length-1;
   if(current===next)return;
   current=next;
   anchors.forEach((a,i)=>{if(i===next)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')});
 }
 window.addEventListener('scroll',()=>{if(!scheduled){scheduled=true;requestAnimationFrame(update)}},{passive:true});
 window.addEventListener('resize',()=>{if(innerWidth>760)toggle(false);update()});
 window.addEventListener('load',update);update();
 const dest=$('.email'),copy=$('.copy'),msg=$('.message');
 let timer;
 copy.addEventListener('click',async()=>{
   const address=dest.textContent.trim();
   let ok=false;
   try{await navigator.clipboard.writeText(address);ok=true}catch{}
   if(!ok){
     const range=document.createRange();
     range.selectNodeContents(dest);
     const selection=window.getSelection();selection.removeAllRanges();selection.addRange(range);
     try{ok=document.execCommand('copy')}catch{}
     if(ok)selection.removeAllRanges();
   }
   clearTimeout(timer);copy.classList.toggle('copied',ok);msg.textContent=ok?'Email copied':'Email selected. Copy it from the selection.';
   timer=setTimeout(()=>{msg.textContent='';copy.classList.remove('copied')},2600)
 });
 const hero=$('.hero'),visual=$('.current'),motion=matchMedia('(prefers-reduced-motion:no-preference) and (pointer:fine) and (min-width:761px)');
 hero.addEventListener('pointermove',e=>{if(!motion.matches)return;
   let b=hero.getBoundingClientRect();
   visual.style.setProperty('--x',((e.clientX-b.left)/b.width-.5)*16+'px');
   visual.style.setProperty('--y',((e.clientY-b.top)/b.height-.5)*15+'px');
 });
 hero.addEventListener('pointerleave',()=>{visual.style.removeProperty('--x');visual.style.removeProperty('--y')});
})();

