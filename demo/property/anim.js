/* Motion only. The site works the same without this file. Nothing here is tied to scroll position. */
(()=>{'use strict';
const D=document,R=D.documentElement,$=(s,r=D)=>r.querySelector(s),$$=(s,r=D)=>[...r.querySelectorAll(s)],pg=D.body.dataset.page,mo=R.classList.contains('mo'),E='cubic-bezier(.2,.8,.2,1)';
const hd=$('#hd'),bar=$('#bar');let ly=0;const sc=()=>{const y=scrollY;hd.classList.toggle('sol',y>40);bar?.classList.toggle('on',y>520);if(Math.abs(y-ly)>8){hd.classList.toggle('up',y>ly&&y>300&&!D.body.classList.contains('mo-n'));ly=y}};addEventListener('scroll',sc,{passive:true});sc();
if(!mo)return;
const h=$('.ht h1,.top h1,.sht h1,.abt h1,.bt2 h1');if(h&&!h.children.length){const t=h.textContent.trim(),late=pg==='home'&&!R.classList.contains('seen')?350:60;h.setAttribute('aria-label',t);h.textContent='';t.split(/\s+/).forEach((x,i)=>{const o=D.createElement('span'),n=D.createElement('span');o.className='hw';o.setAttribute('aria-hidden','true');n.textContent=x;n.style.animationDelay=late+i*60+'ms';o.append(n);h.append(o,' ')})}
const io=new IntersectionObserver(es=>{let k=0;es.forEach(e=>{if(!e.isIntersecting)return;io.unobserve(e.target);e.target.style.transitionDelay=Math.min(k++,4)*80+'ms';e.target.classList.add('in')})},{rootMargin:'0px 0px -7% 0px'});
const watch=l=>l.forEach(e=>{e.classList.add('rv');io.observe(e)});
watch($$('.uv,.now .fc,.sh,.bl,.stx,.hpay>div,.rc,.br,.hs li,#sg li,.cost>div,.yr>*,.how h2,.how p,.ft .fg>div,.ct>div,#rel .fc'));
/* walls draw themselves when the plan is reached or changed */
const pio=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;pio.unobserve(e.target);e.target.classList.remove('wait');e.target.classList.add('draw')}),{threshold:.25}),pl=()=>$$('.plan').forEach(p=>{if(p.dataset.w)return;p.dataset.w=1;p.classList.add('wait');pio.observe(p)});pl();D.addEventListener('dp:plan',pl);D.addEventListener('dp:pick',pl);
/* flats for sale light up from the ground */
const f=$('#face');if(f){const b=$$('button',f).reverse();b.forEach((x,i)=>x.style.setProperty('--i',i));new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){o.disconnect();f.classList.add('lit')}},{threshold:.2}).observe(f)}
/* filtering moves cards to their new place */
D.addEventListener('dp:list',e=>{const old=e.detail;$$('#list .fc').forEach((c,i)=>{const a=old.get(c.dataset.id),z=c.getBoundingClientRect();if(z.top>innerHeight*1.5)return;if(a){const x=a.left-z.left,y=a.top-z.top;if(x||y)c.animate([{transform:`translate(${x}px,${y}px)`},{transform:'none'}],{duration:480,easing:E})}else c.animate([{opacity:0,transform:'scale(.95)'},{opacity:1,transform:'none'}],{duration:380,easing:E,delay:Math.min(i,6)*35,fill:'backwards'})})});
const gal=()=>$$('#gg button').slice(0,40).forEach(b=>{const r=b.getBoundingClientRect();if(r.top<innerHeight)b.animate([{opacity:0,transform:'translateY(40px)'},{opacity:1,transform:'none'}],{duration:650,easing:E,delay:Math.max(0,r.top)/3,fill:'backwards'})});gal();D.addEventListener('dp:gal',gal);
D.addEventListener('dp:photo',e=>$('img',e.target).animate([{opacity:.2,transform:'scale(1.05)'},{opacity:1,transform:'none'}],{duration:480,easing:E}));
D.addEventListener('click',e=>{const s=e.target.closest('[data-save]');if(s)$('svg',s)?.animate([{transform:'scale(.6)'},{transform:'scale(1.3)'},{transform:'none'}],{duration:380,easing:E});
 const a=e.target.closest('a[href^="apartment.html"]');if(!a||e.ctrlKey||e.metaKey||e.shiftKey)return;const i=$('.ph',a.closest('.fc')||D.createElement('i'));if(i)i.style.viewTransitionName='flat'});
addEventListener('pageshow',e=>{if(e.persisted)$$('.ph').forEach(i=>i.style.viewTransitionName='')});
$$('details').forEach(d=>d.addEventListener('toggle',()=>{if(d.open)$('p',d)?.animate([{opacity:0,transform:'translateY(-8px)'},{opacity:1,transform:'none'}],{duration:300,easing:E})}));
})();
