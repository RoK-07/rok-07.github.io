(()=>{
const A=window.APP,$=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const KEY='app-bookings';const order=A.mode==='order';
document.title=A.name;$('#title').textContent=A.short||A.name;$('#sample').hidden=!A.sample;
$('#book-h').textContent=order?'Place an order':'Book a visit';
$('#i-phone').textContent=A.phone;$('#i-addr').textContent=A.address;$('#i-hours').textContent=A.hours;
$('#call').href='tel:'+String(A.phone).replace(/[^+\d]/g,'');
const toast=t=>{const e=$('#toast');e.textContent=t;e.classList.add('on');setTimeout(()=>e.classList.remove('on'),2200)};
// tabs
$$('.tabs button').forEach(b=>b.addEventListener('click',()=>{const go=()=>{$$('.tabs button').forEach(x=>x.classList.toggle('on',x===b));$$('.view').forEach(v=>v.classList.toggle('on',v.id==='v-'+b.dataset.v));if(b.dataset.v==='mine')renderMine()};document.startViewTransition?document.startViewTransition(go).ready.catch(()=>{}):go()}));
// state
const st={pick:null,qty:{},day:null,slot:null};
const money=n=>n.toLocaleString('en-US')+' '+A.currency;
const items=$('#items');
A.items.forEach((it,i)=>{const c=document.createElement(order?'div':'button');c.className='card';
 const l=document.createElement('span');l.textContent=it.name;const p=document.createElement('small');p.textContent=money(it.price);l.append(document.createElement('br'),p);c.append(l);
 if(order){const q=document.createElement('div');q.className='qty';const m=document.createElement('button'),n=document.createElement('span'),pl=document.createElement('button');m.textContent='\u2212';pl.textContent='+';m.setAttribute('aria-label','Less '+it.name);pl.setAttribute('aria-label','More '+it.name);n.textContent='0';
  const set=d=>{st.qty[i]=Math.max(0,Math.min(20,(st.qty[i]||0)+d));n.textContent=st.qty[i];cart()};m.addEventListener('click',()=>set(-1));pl.addEventListener('click',()=>set(1));q.append(m,n,pl);c.append(q)}
 else{c.type='button';c.setAttribute('aria-pressed','false');c.addEventListener('click',()=>{st.pick=i;$$('#items .card').forEach(x=>x.setAttribute('aria-pressed',x===c))})}
 items.append(c)});
function cart(){const t=Object.entries(st.qty).reduce((s,[i,q])=>s+A.items[i].price*q,0);const c=$('#cart');c.hidden=!t;c.textContent='Total: '+money(t)}
// days
const days=$('#days');const now=new Date();
for(let d=0;d<14;d++){const dt=new Date(now.getFullYear(),now.getMonth(),now.getDate()+d);const b=document.createElement('button');b.type='button';
 const w=document.createElement('span');w.textContent=dt.toLocaleDateString('en-GB',{weekday:'short'});const n=document.createElement('b');n.textContent=dt.getDate();b.append(w,n);
 b.dataset.d=`${dt.getFullYear()}-${String(dt.getMonth()+1).padStart(2,'0')}-${String(dt.getDate()).padStart(2,'0')}`;b.setAttribute('aria-label',dt.toDateString());
 if(A.closedDays.includes(dt.getDay()))b.disabled=true;b.setAttribute('aria-pressed','false');
 b.addEventListener('click',()=>{st.day=b.dataset.d;$$('#days button').forEach(x=>x.setAttribute('aria-pressed',x===b))});days.append(b)}
const slots=$('#slots');(A.slots||[]).forEach(s=>{const b=document.createElement('button');b.type='button';b.textContent=s;b.setAttribute('aria-pressed','false');b.addEventListener('click',()=>{st.slot=s;$$('#slots button').forEach(x=>x.setAttribute('aria-pressed',x===b))});slots.append(b)});
if(order){$('#addr-l').hidden=false;$('#slots').hidden=true}
// steps
const err=$('#err');const step=n=>{err.textContent='';$$('.step').forEach((s,i)=>s.classList.toggle('on',i===n-1));$$('.stepper li').forEach((l,i)=>l.classList.toggle('on',i<n));scrollTo({top:0,behavior:'smooth'})};
$$('[data-back]').forEach(b=>b.addEventListener('click',()=>step(+b.dataset.back)));
$('#n1').addEventListener('click',()=>{if(order?!Object.values(st.qty).some(Boolean):st.pick===null)return err.textContent=order?'Add at least one item.':'Please choose a service.';step(2)});
$('#n2').addEventListener('click',()=>{if(!st.day)return err.textContent='Please pick a day.';if(!order&&A.slots.length&&!st.slot)return err.textContent='Please pick a time.';if(order&&$('#addr').value.trim().length<8)return err.textContent='Please write the full delivery address.';step(3)});
$('#n3').addEventListener('click',()=>{const name=$('#name').value.trim(),ph=$('#phone').value.trim(),note=$('#note').value.trim();
 if(name.length<2)return err.textContent='Please write your name.';if(!/^[+0-9 ()-]{7,20}$/.test(ph))return err.textContent='Please write a phone number we can call.';
 const what=order?Object.entries(st.qty).filter(([,q])=>q).map(([i,q])=>`${q} x ${A.items[i].name}`).join(', '):A.items[st.pick].name;
 const lines=[`Hello ${A.name}, I would like to ${order?'order':'book'}.`,`${order?'Items':'Service'}: ${what}`,`${order?'Delivery day':'Date'}: ${st.day}`];
 if(!order&&st.slot)lines.push('Time: '+st.slot);if(order)lines.push('Address: '+$('#addr').value.trim());lines.push('Name: '+name,'Phone: '+ph);if(note)lines.push('Note: '+note);
 const msg=lines.join('\n');const list=load();list.unshift({t:Date.now(),what,day:st.day,slot:order?'':st.slot||''});localStorage.setItem(KEY,JSON.stringify(list.slice(0,30)));
 localStorage.setItem('app-me',JSON.stringify({name,ph}));
 window.open('https://wa.me/'+String(A.whatsapp).replace(/\D/g,'')+'?text='+encodeURIComponent(msg),'_blank','noopener');toast('Saved in My bookings');step(1)});
// remember name and phone on this device
try{const me=JSON.parse(localStorage.getItem('app-me')||'{}');if(typeof me.name==='string')$('#name').value=me.name.slice(0,60);if(typeof me.ph==='string')$('#phone').value=me.ph.slice(0,20)}catch{}
function load(){try{const v=JSON.parse(localStorage.getItem(KEY)||'[]');return Array.isArray(v)?v.filter(x=>x&&typeof x.what==='string'&&typeof x.day==='string').slice(0,30):[]}catch{return[]}}
function renderMine(){const ul=$('#mine');ul.replaceChildren();const l=load();if(!l.length){const li=document.createElement('li');li.textContent='Nothing yet. Your bookings appear here after you send them.';ul.append(li);return}
 l.forEach(x=>{const li=document.createElement('li');const b=document.createElement('b');b.textContent=x.what.slice(0,200);li.append(b,document.createTextNode(x.day.slice(0,10)+(x.slot?' at '+String(x.slot).slice(0,12):'')+'\nSent on WhatsApp, waiting for the shop to confirm.'));ul.append(li)})}
// install + offline
let ev;addEventListener('beforeinstallprompt',e=>{e.preventDefault();ev=e;$('#install').hidden=false});
$('#install').addEventListener('click',async()=>{if(!ev)return;ev.prompt();await ev.userChoice;ev=null;$('#install').hidden=true});
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
})();
document.querySelectorAll('[data-go]').forEach(b=>b.addEventListener('click',()=>{const t=document.querySelector('.tabs button[data-v="'+b.dataset.go+'"]');if(t){t.click();scrollTo({top:0,behavior:'smooth'})}}));

(()=>{const T=[{img:'clean',t:'45 min',x:'A full check of teeth and gums, then a gentle clean and polish. Good every six months.',s:['Quick chat about any pain or worries','Check-up with a small mirror and light','Cleaning, polish and simple tips for home']},
{img:'fill',t:'30 min',x:'A small hole is cleaned and filled with a tooth-coloured filling, so nobody can tell.',s:['Numbing gel, then a small injection if needed','The decay is cleaned out','Tooth-coloured filling, shaped and polished']},
{img:'canal',t:'2 visits',x:'Saves a badly hurt tooth instead of pulling it. Done in two calm visits.',s:['X-ray and numbing','The inside of the tooth is cleaned and sealed','Second visit: final filling or cap']},
{img:'white',t:'1 hour',x:'Brightens teeth by a few shades in one visit, with care for sensitive teeth.',s:['Shade check and gum protection','Whitening gel in short rounds','Before and after shade, plus aftercare tips']}];
const q=s=>document.querySelector(s);let cur=0;const show=v=>{const t=document.querySelector('.tabs button[data-v="'+v+'"]');if(t)t.click();else{document.querySelectorAll('.view').forEach(x=>x.classList.toggle('on',x.id==='v-'+v))}scrollTo(0,0)};
document.querySelectorAll('[data-t]').forEach(b=>b.addEventListener('click',()=>{cur=+b.dataset.t;const it=window.APP.items[cur],d=T[cur];q('#d-img').src='img/'+d.img+'.jpg';q('#d-name').textContent=it.name;q('#d-price').textContent=it.price.toLocaleString('en-IN')+' '+window.APP.currency;q('#d-time').textContent=d.t;q('#d-text').textContent=d.x;const ol=q('#d-steps');ol.replaceChildren(...d.s.map(x=>{const li=document.createElement('li');li.textContent=x;return li}));show('detail')}));
q('#d-book').addEventListener('click',()=>{show('book');const c=document.querySelectorAll('#items .card')[cur];if(c)c.click()});
document.querySelectorAll('.dback').forEach(b=>b.addEventListener('click',()=>show('home')));})();
