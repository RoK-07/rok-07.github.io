(()=>{const $=i=>document.getElementById(i),$$=q=>[...document.querySelectorAll(q)];
const mb=$('mb'),ln=$('ln');mb.addEventListener('click',()=>{const o=!ln.classList.contains('op');ln.classList.toggle('op',o);mb.setAttribute('aria-expanded',o);document.body.style.overflow=o?'hidden':'';document.body.classList.toggle('mo',o)});
const top=document.querySelector('.top');if(document.body.classList.contains('home')){const f=()=>top.classList.toggle('scr',scrollY>80);addEventListener('scroll',f,{passive:true});f()}
const N={'#c8a97e':'Sand','#7d9a8c':'Sage','#4f6d8f':'Harbour blue','#b46a55':'Terracotta','#e8e2d6':'Chalk'};
$$('#sw button').forEach(b=>b.addEventListener('click',()=>{$$('#sw button').forEach(x=>x.classList.toggle('on',x===b));$('tint').style.background=b.dataset.c;$('swn').textContent=N[b.dataset.c]}));
$$('#flt button').forEach(b=>b.addEventListener('click',()=>{$$('#flt button').forEach(x=>x.classList.toggle('on',x===b));$$('.wk').forEach(w=>w.classList.toggle('hide',b.dataset.f!=='all'&&w.dataset.k!==b.dataset.f))}));
if($('price')){let p=450;const u=()=>{const r=+$('rooms').value;$('rn').textContent=r;const t=r*p+($('trim').checked?r*60:0);const e=$('price');e.textContent='$'+t.toLocaleString('en-US');e.classList.add('bump');setTimeout(()=>e.classList.remove('bump'),200)};
$$('#job button').forEach(b=>b.addEventListener('click',()=>{$$('#job button').forEach(x=>x.classList.toggle('on',x===b));p=+b.dataset.p;u()}));$('rooms').addEventListener('input',u);$('trim').addEventListener('change',u);u()}
if($('of')){const u=()=>{const v=i=>$(i).value.trim();$('om').textContent=`Hello Sample Street Painters,\nI would like a quote.\n${v('on')?'Name: '+v('on')+'\n':''}${v('oa')?'Address: '+v('oa')+'\n':''}Job: ${v('ow')}\nRooms: ${v('or')||'-'}${v('ox')?'\nNote: '+v('ox'):''}`};$('of').addEventListener('input',u);u();$('ob').addEventListener('click',()=>{$('ob').textContent='Demo only, nothing was sent'})}
})();
