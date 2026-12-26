(()=>{const $=i=>document.getElementById(i),$$=q=>[...document.querySelectorAll(q)];
const mb=$('mb'),ln=$('ln');mb.addEventListener('click',()=>{const o=!ln.classList.contains('op');ln.classList.toggle('op',o);mb.setAttribute('aria-expanded',o);document.body.style.overflow=o?'hidden':''});
const fab=document.querySelector('.fab');if(fab&&!location.pathname.endsWith('contact.html')){const f=()=>fab.classList.toggle('on',scrollY>500);addEventListener('scroll',f,{passive:true});f()}
$$('#flt button').forEach(b=>b.addEventListener('click',()=>{$$('#flt button').forEach(x=>x.classList.toggle('on',x===b));$$('[data-k]').forEach(w=>w.classList.toggle('hide',b.dataset.f!=='all'&&w.dataset.k!==b.dataset.f))}));
const lb=$('lb');if(lb){$$('.gi').forEach(g=>g.addEventListener('click',()=>{$('lbi').src=g.querySelector('img').src;lb.hidden=false}));lb.addEventListener('click',e=>{if(e.target!==$('lbi'))lb.hidden=true})}
if($('of')){const u=()=>{const v=i=>$(i).value.trim();$('om').textContent=`Hello Sample Frame Studio,\nI would like to book a shoot.\nPackage: ${v('os')}\n${v('od')?'Date: '+v('od')+'\n':''}Time: ${v('ot')}${v('on')?'\nName: '+v('on'):''}${v('op')?'\nPhone: '+v('op'):''}${v('ox')?'\nNote: '+v('ox'):''}`};$('of').addEventListener('input',u);u();$('ob').addEventListener('click',()=>{$('ob').textContent='Demo only, nothing was sent'})}
})();
