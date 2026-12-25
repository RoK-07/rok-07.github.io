(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const C=window.SITE||{};
// mobile menu
const mb=$('.mb'),nav=$('nav');if(mb)mb.addEventListener('click',()=>{const o=nav.classList.toggle('open');mb.setAttribute('aria-expanded',o)});
// reveal
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});
$$('.rv,.clip').forEach((el,i)=>{el.style.transitionDelay=(el.dataset.d||0)+'ms';io.observe(el)});
// count up
$$('[data-count]').forEach(el=>{const n=+el.dataset.count,suf=el.dataset.suf||'';const o=new IntersectionObserver(([e])=>{if(!e.isIntersecting)return;o.disconnect();if(matchMedia('(prefers-reduced-motion:reduce)').matches){el.textContent=n+suf;return}const t0=performance.now();const f=t=>{const p=Math.min(1,(t-t0)/1200);el.textContent=Math.round(n*(1-Math.pow(1-p,3)))+suf;if(p<1)requestAnimationFrame(f)};requestAnimationFrame(f)});o.observe(el)});
// gallery filter + lightbox
const chips=$('.chips');if(chips){chips.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const go=()=>{$$('button',chips).forEach(x=>x.setAttribute('aria-pressed',x===b));$$('.grid .ph').forEach(p=>p.hidden=!(b.dataset.f==='all'||p.dataset.cat===b.dataset.f))};document.startViewTransition?document.startViewTransition(go).ready.catch(()=>{}):go()})}
const dlg=$('#lb');if(dlg){$$('.grid .ph').forEach(p=>p.addEventListener('click',()=>{const t=$('.ph',dlg);t.replaceChildren(...[...p.childNodes].map(n=>n.cloneNode(true)));t.dataset.label=p.dataset.label||'';dlg.showModal()}));$('button',dlg).addEventListener('click',()=>dlg.close());dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()})}
// booking / contact form -> WhatsApp text
const f=$('#book');if(!f)return;
const svc=$('#svc'),q=new URLSearchParams(location.search).get('s');
if(q&&[...svc.options].some(o=>o.value===q))svc.value=q;
const dt=$('#date');const today=new Date();today.setMinutes(today.getMinutes()-today.getTimezoneOffset());dt.min=today.toISOString().slice(0,10);
let slot='';const sl=$('.slots');if(sl)sl.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;slot=b.textContent;$$('button',sl).forEach(x=>x.setAttribute('aria-pressed',x===b))});
f.addEventListener('submit',e=>{e.preventDefault();const err=$('.err',f);const name=$('#name').value.trim(),ph=$('#phone').value.trim(),note=$('#note').value.trim();
 if(name.length<2)return err.textContent='Please write your name.';
 if(!/^[+0-9 ()-]{7,20}$/.test(ph))return err.textContent='Please write a phone number we can call.';
 if(!dt.value||dt.value<dt.min)return err.textContent='Please pick a date from today onwards.';
 if(sl&&!slot)return err.textContent='Please pick a time.';
 err.textContent='';
 const msg=`Hello ${C.name}, I would like to book.\nService: ${svc.value}\nDate: ${dt.value}${slot?'\nTime: '+slot:''}\nName: ${name}\nPhone: ${ph}${note?'\nNote: '+note:''}`;
 $('#out').textContent=msg;$('#outw').hidden=false;
 const a=$('#wa');a.href='https://wa.me/'+String(C.whatsapp).replace(/\D/g,'')+'?text='+encodeURIComponent(msg);
 $('#outw').scrollIntoView({behavior:'smooth',block:'center'});
});
})();
