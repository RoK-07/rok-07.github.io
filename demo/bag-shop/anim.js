/* Motion. Everything here is decoration: the shop works the same without this file. */
(()=>{'use strict';
const D=document,R=D.documentElement,$=(s,r=D)=>r.querySelector(s),$$=(s,r=D)=>[...r.querySelectorAll(s)];
if(!R.classList.contains('mo'))return;
const OUT='cubic-bezier(.23,1,.32,1)',fine=matchMedia('(hover:hover) and (pointer:fine)').matches,page=D.body.dataset.page;
/* headline: words rise one after another */
const h=page==='home'&&$('.ht h1');
if(h){const w=h.textContent.trim().split(/\s+/);h.textContent='';w.forEach((t,i)=>{const o=D.createElement('span'),n=D.createElement('span');o.className='wd';n.textContent=t;n.style.animationDelay=`calc(var(--go) + ${i*55}ms)`;o.append(n);h.append(o,' ')})}
/* content rises in as it is reached; neighbours follow each other */
const io=new IntersectionObserver(es=>{let k=0;es.forEach(e=>{if(!e.isIntersecting)return;io.unobserve(e.target);e.target.style.transitionDelay=Math.min(k++,5)*70+'ms';e.target.classList.add('in');setTimeout(()=>{e.target.classList.remove('rv','in');e.target.style.transitionDelay=''},1300)})},{rootMargin:'0px 0px -6% 0px'});
const rise=l=>l.forEach(e=>{if(e.closest('.rv'))return;e.classList.add('rv');io.observe(e)});
if(page!=='owner'){
 rise($$('.pc,.cats a,.sh,.bg2>*,.prv,.pr>div:last-child,.how h2,.how li,.wr,.faq details,.ask>*,.ct>*,.box,.ord,.fg>div'));
 $$('.grid').forEach(g=>new MutationObserver(m=>rise(m.flatMap(x=>[...x.addedNodes]).filter(n=>n.classList?.contains('pc')))).observe(g,{childList:true}));
 const wt=$('#wt');if(wt)new MutationObserver(m=>rise(m.flatMap(x=>[...x.addedNodes]).filter(n=>n.classList?.contains('wr')))).observe(wt,{childList:true})}
/* the product photo you tap grows into the product page */
D.addEventListener('click',e=>{const a=e.target.closest('a[href^="product.html"]');if(!a||e.ctrlKey||e.metaKey||e.shiftKey)return;const im=$('.ph img',a.closest('.pc')||a)||$('img',a);if(im)im.style.viewTransitionName='prod'});
addEventListener('pageshow',e=>{if(e.persisted)$$('img').forEach(i=>i.style.viewTransitionName='')});
/* added to cart: the photo flies to the cart and the button confirms */
let btn=null;D.addEventListener('click',e=>{btn=e.target.closest('button')},true);
D.addEventListener('mr:added',()=>{
 const im=btn?.closest('.pc')?$('.ph img',btn.closest('.pc')):$('#gm'),to=$('.hd a[href="cart.html"]');
 if(im&&to){const a=im.getBoundingClientRect(),b=to.getBoundingClientRect(),c=im.cloneNode(),s=Math.min(150,a.width)/a.width,w=a.width*s,hh=a.height*s,x=a.left+(a.width-w)/2,y=Math.max(70,a.top)+(a.height-hh)/2;c.removeAttribute('id');c.alt='';c.className='fly';Object.assign(c.style,{left:x+'px',top:y+'px',width:w+'px',height:hh+'px',viewTransitionName:'none'});D.body.append(c);
  const dx=b.left+b.width/2-x-w/2,dy=b.top+b.height/2-y-hh/2;c.animate([{transform:'none',opacity:.95},{transform:`translate(${dx*.55}px,${dy*.75-40}px) scale(.6)`,opacity:.95,offset:.55},{transform:`translate(${dx}px,${dy}px) scale(.12)`,opacity:.3}],{duration:620,easing:'cubic-bezier(.5,0,.3,1)'}).finished.finally(()=>{c.remove();to.animate([{transform:'none'},{transform:'scale(1.22) rotate(-6deg)'},{transform:'none'}],{duration:320,easing:OUT})})}
 if(btn&&(btn.id==='ad'||btn.dataset.add)&&!btn.dataset.was){const b=btn;b.dataset.was=b.textContent;b.style.minWidth=b.offsetWidth+'px';b.classList.add('okd');b.textContent='Added';setTimeout(()=>{b.textContent=b.dataset.was;delete b.dataset.was;b.classList.remove('okd');b.style.minWidth=''},1300)}});
/* saved heart */
D.addEventListener('click',e=>{const b=e.target.closest('.ht2');if(b)$('svg',b).animate([{transform:'scale(.7)'},{transform:'scale(1.3)'},{transform:'none'}],{duration:360,easing:OUT})});
/* product page: look closer with the mouse, soft change between photos */
const gm=$('#gm');
if(gm){const box=D.createElement('div');box.className='zm';gm.before(box);box.append(gm);
 if(fine){box.addEventListener('pointermove',e=>{const r=box.getBoundingClientRect();gm.style.transformOrigin=`${(e.clientX-r.left)/r.width*100}% ${(e.clientY-r.top)/r.height*100}%`});box.classList.add('fine')}
 new MutationObserver(()=>gm.animate([{opacity:.25,transform:'scale(1.03)'},{opacity:1,transform:'none'}],{duration:420,easing:OUT})).observe(gm,{attributes:true,attributeFilter:['src']})}
/* numbers that change give a small nudge */
['#ln','#wsum','#tot'].forEach(s=>{const e=$(s);if(e)new MutationObserver(()=>e.animate([{opacity:.35,transform:'translateY(4px)'},{opacity:1,transform:'none'}],{duration:260,easing:OUT})).observe(e,{childList:true})});
/* cart line closes before it goes */
D.addEventListener('click',e=>{const b=e.target.closest('.li .lk');if(!b||b.dataset.go)return;e.stopPropagation();e.preventDefault();b.dataset.go=1;b.closest('.li').animate([{opacity:1,transform:'none'},{opacity:0,transform:'translateX(24px)'}],{duration:200,easing:OUT}).finished.finally(()=>b.click())},true);
/* questions open softly */
$$('details').forEach(d=>d.addEventListener('toggle',()=>{if(d.open)$('p',d)?.animate([{opacity:0,transform:'translateY(-6px)'},{opacity:1,transform:'none'}],{duration:260,easing:OUT})}));
})();
