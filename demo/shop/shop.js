(()=>{'use strict';
const $=i=>document.getElementById(i),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const P=window.SN_P||[],CATS=window.SN_CATS||[],REV=window.SN_REV||[];
const byId=id=>P.find(p=>p.id===id);
const tk=n=>'৳'+Math.round(n).toLocaleString('en-IN');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ls={get(k,d){try{const v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
let cart=ls.get('sn_cart',[]),wish=ls.get('sn_wish',[]),cmp=ls.get('sn_cmp',[]),recent=ls.get('sn_recent',[]);
const off=p=>Math.round((1-p.p/p.o)*100);
const stars=r=>'<span class="stars" aria-label="'+r+' out of 5">'+'★'.repeat(Math.round(r))+'<i>'+'★'.repeat(5-Math.round(r))+'</i></span>';
const HEART='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z"/></svg>';

/* ---------- shared ---------- */
function counts(){const n=cart.reduce((a,l)=>a+l.qty,0);$$('[data-cc]').forEach(e=>{e.textContent=n;e.classList.toggle('z',!n)});$$('[data-wc]').forEach(e=>{e.textContent=wish.length;e.classList.toggle('z',!wish.length)})}
function saveCart(){ls.set('sn_cart',cart);counts()}
let tt;function toast(msg,link){const t=$('toast');t.innerHTML=esc(msg)+(link?' <a href="'+link[1]+'">'+esc(link[0])+'</a>':'');t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),2600)}
function add(id,op,qty){const p=byId(id);if(!p)return;op=op||p.op[0];qty=qty||1;const l=cart.find(x=>x.id===id&&x.op===op);if(l)l.qty=Math.min(10,l.qty+qty);else cart.push({id,op,qty});saveCart();toast('Added to cart: '+p.n,['View cart','cart.html']);$$('.ib[href="cart.html"], .tabs [data-tab="cart"]').forEach(e=>{e.classList.remove('bump');void e.offsetWidth;e.classList.add('bump')})}
function toggleWish(id,btn){const i=wish.indexOf(id);if(i>-1)wish.splice(i,1);else wish.push(id);ls.set('sn_wish',wish);counts();const on=wish.includes(id);if(btn)btn.classList.toggle('on',on);toast(on?'Saved to your list':'Removed from saved items',on?['See saved','wishlist.html']:null)}
function card(p){return '<article class="pc"><div class="pw"><a class="pim" href="product.html?id='+p.id+'"><img src="img/'+p.id+'.jpg" alt="'+esc(p.n)+'" loading="lazy">'+(p.o>p.p?'<span class="off">-'+off(p)+'%</span>':'')+(p.tag&&p.tag!=='Flash'?'<span class="tg">'+p.tag+'</span>':'')+'</a><button class="qv" data-qv="'+p.id+'">Quick view</button></div><button class="wb'+(wish.includes(p.id)?' on':'')+'" data-w="'+p.id+'" aria-label="Save">'+HEART+'</button><div class="pin"><a class="pn" href="product.html?id='+p.id+'">'+esc(p.n)+'</a><div class="rt">'+stars(p.r)+'<small>('+p.v+')</small></div><div class="pp"><b>'+tk(p.p)+'</b>'+(p.o>p.p?'<s>'+tk(p.o)+'</s>':'')+'</div><div class="pcb"><button class="qa" data-a="'+p.id+'">Add to cart</button><label class="cmpb"><input type="checkbox" data-cmp="'+p.id+'"'+(cmp.includes(p.id)?' checked':'')+'> Compare</label></div></div></article>'}
document.addEventListener('click',e=>{const w=e.target.closest('[data-w]');if(w){e.preventDefault();toggleWish(w.dataset.w,w);return}const a=e.target.closest('[data-a]');if(a){e.preventDefault();add(a.dataset.a);a.textContent='Added ✓';setTimeout(()=>a.textContent='Add to cart',1400)}});
/* header */
const sf=$('sf');if(sf)sf.addEventListener('submit',e=>{e.preventDefault();const v=$('q').value.trim();location.href='category.html'+(v?'?q='+encodeURIComponent(v):'')});
const dr=$('dr'),scr=$('scrim');const openDr=o=>{dr.classList.toggle('on',o);scr.classList.toggle('on',o);document.body.classList.toggle('lock',o)};
if($('mb'))$('mb').addEventListener('click',()=>openDr(true));if($('drx'))$('drx').addEventListener('click',()=>openDr(false));if(scr)scr.addEventListener('click',()=>{openDr(false);const f=$('fil');if(f){f.classList.remove('on')}});
const hd=$('hd');const hs=()=>hd&&hd.classList.toggle('sc',scrollY>60);addEventListener('scroll',hs,{passive:true});hs();
const nf=$('nf');if(nf)nf.addEventListener('submit',e=>{e.preventDefault();nf.querySelector('input').value='';toast('Thanks! This is a demo, so no email is saved.')});
const pg=document.body.dataset.page;const tabMap={home:'home',cat:'cat',item:'cat',wish:'wish',cart:'cart',check:'cart',order:'track',track:'track'};$$('.tabs a').forEach(a=>a.classList.toggle('on',a.dataset.tab===tabMap[pg]));
counts();
const qs=new URLSearchParams(location.search);

/* ---------- home ---------- */
if(pg==='home'){
 const sl=$$('.slide'),dots=$$('#dots button');let si=0,timer;const go=i=>{si=(i+sl.length)%sl.length;sl.forEach((s,k)=>s.classList.toggle('on',k===si));dots.forEach((d,k)=>d.classList.toggle('on',k===si))};
 const auto=()=>{clearInterval(timer);timer=setInterval(()=>go(si+1),5500)};dots.forEach((d,k)=>d.addEventListener('click',()=>{go(k);auto()}));auto();
 let sx=0;const sw=$('slider');sw.addEventListener('touchstart',e=>{sx=e.touches[0].clientX},{passive:true});sw.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-sx;if(Math.abs(dx)>40){go(si+(dx<0?1:-1));auto()}});
 $('cats').innerHTML=CATS.map(c=>'<a class="cat" href="category.html?c='+encodeURIComponent(c.k)+'"><span><img src="img/'+c.i+'.jpg" alt="" loading="lazy"></span><b>'+esc(c.k)+'</b><small>'+P.filter(p=>p.c===c.k).length+' items</small></a>').join('');
 $('flashrow').innerHTML=P.filter(p=>p.tag==='Flash').map(p=>card(p).replace('<div class="pin">','<div class="pin"><div class="sold"><i data-s="'+Math.min(92,Math.round(p.s/25)+40)+'"></i><small>'+Math.min(92,Math.round(p.s/25)+40)+'% sold</small></div>')).join('');
 $$('.sold i').forEach(i=>i.style.width=i.dataset.s+'%');
 const cd=$('cd').children;const tick=()=>{const n=new Date(),e=new Date(n);e.setHours(23,59,59,999);let s=Math.max(0,Math.floor((e-n)/1000));const h=Math.floor(s/3600),m=Math.floor(s%3600/60);s%=60;[h,m,s].forEach((v,k)=>cd[k].textContent=String(v).padStart(2,'0'))};tick();setInterval(tick,1000);
 const best=c=>{$('best').innerHTML=P.filter(p=>c==='All'||p.c===c).sort((a,b)=>b.s-a.s).slice(0,8).map(card).join('')};best('All');
 $$('#bst button').forEach(b=>b.addEventListener('click',()=>{$$('#bst button').forEach(x=>x.classList.toggle('on',x===b));best(b.dataset.c)}));
 $('newrow').innerHTML=P.filter(p=>p.tag==='New').map(card).join('');
}

/* ---------- category ---------- */
if(pg==='cat'){
 const st={c:qs.get('c')?[qs.get('c')]:[],q:(qs.get('q')||'').toLowerCase(),sale:qs.get('sale')==='1',nw:qs.get('new')==='1',r45:false,min:'',max:'',sort:'pop'};
 $('fcat').innerHTML=CATS.map(c=>'<label class="ck"><input type="checkbox" value="'+esc(c.k)+'"'+(st.c.includes(c.k)?' checked':'')+'> '+esc(c.k)+' <small>'+P.filter(p=>p.c===c.k).length+'</small></label>').join('');
 $('fsale').checked=st.sale;$('fnew').checked=st.nw;if(st.q)$('q').value=qs.get('q');
 const read=()=>{st.c=$$('#fcat input:checked').map(i=>i.value);st.sale=$('fsale').checked;st.nw=$('fnew').checked;st.r45=$('r45').checked;st.min=$('pmin').value;st.max=$('pmax').value};
 const render=()=>{let L=P.filter(p=>(!st.c.length||st.c.includes(p.c))&&(!st.q||(p.n+' '+p.c).toLowerCase().includes(st.q))&&(!st.sale||p.tag==='Flash')&&(!st.nw||p.tag==='New')&&(!st.r45||p.r>=4.5)&&(st.min===''||p.p>=+st.min)&&(st.max===''||p.p<=+st.max));
  const so={pop:(a,b)=>b.s-a.s,new:(a,b)=>(b.tag==='New')-(a.tag==='New'),lo:(a,b)=>a.p-b.p,hi:(a,b)=>b.p-a.p,off:(a,b)=>off(b)-off(a)}[st.sort];L.sort(so);
  $('cgrid').innerHTML=L.map(card).join('');$('cempty').hidden=L.length>0;
  const title=st.q?'Results for "'+qs.get('q')+'"':st.c.length===1?st.c[0]:st.sale?'Flash sale':st.nw?'New arrivals':'All products';
  $('ch').textContent=title;$('ct').textContent=title;document.title=title+' | ShopNest (demo shop)';$('cn').textContent=L.length+' product'+(L.length===1?'':'s');
  $$('.cn a').forEach(a=>a.classList.toggle('on',(st.c.length===1&&a.dataset.nav===st.c[0])||(!st.c.length&&!st.q&&!st.sale&&!st.nw&&a.dataset.nav==='All')));
  const ch=[];st.c.forEach(c=>ch.push(['c',c,c]));if(st.q)ch.push(['q','','Search: '+qs.get('q')]);if(st.sale)ch.push(['sale','','Flash sale']);if(st.nw)ch.push(['nw','','New']);if(st.r45)ch.push(['r45','','4.5★ and up']);if(st.min||st.max)ch.push(['pr','','৳'+(st.min||0)+' to '+(st.max||'any')]);
  $('chips').innerHTML=ch.map((c,i)=>'<button data-ch="'+i+'">'+esc(c[2])+' ×</button>').join('');
  $$('#chips button').forEach(b=>b.addEventListener('click',()=>{const c=ch[+b.dataset.ch];if(c[0]==='c')$$('#fcat input').forEach(i=>{if(i.value===c[1])i.checked=false});if(c[0]==='q')st.q='';if(c[0]==='sale')$('fsale').checked=false;if(c[0]==='nw')$('fnew').checked=false;if(c[0]==='r45')$('r45').checked=false;if(c[0]==='pr'){$('pmin').value='';$('pmax').value=''}read();render()}));
 };
 $('fil').addEventListener('change',()=>{if(innerWidth>900){read();render()}});$('pmin').addEventListener('input',()=>{if(innerWidth>900){read();render()}});$('pmax').addEventListener('input',()=>{if(innerWidth>900){read();render()}});
 $('sort').addEventListener('change',e=>{st.sort=e.target.value;render()});
 const fil=$('fil');$('fopen').addEventListener('click',()=>{fil.classList.add('on');scr.classList.add('on');document.body.classList.add('lock')});
 const closeF=()=>{fil.classList.remove('on');scr.classList.remove('on');document.body.classList.remove('lock')};$('fclose').addEventListener('click',closeF);
 $('fapply').addEventListener('click',()=>{read();render();closeF();scrollTo({top:0,behavior:'smooth'})});
 $('freset').addEventListener('click',()=>{$$('#fil input[type=checkbox]').forEach(i=>i.checked=false);$('pmin').value='';$('pmax').value='';st.q='';read();render();closeF()});
 render();
}

/* ---------- product ---------- */
if(pg==='item'){
 const p=byId(qs.get('id'))||P[0];document.title=p.n+' | ShopNest (demo shop)';
 $('pcrumb').innerHTML='<a href="index.html">Home</a><span>/</span><a href="category.html?c='+encodeURIComponent(p.c)+'">'+esc(p.c)+'</a><span>/</span><b>'+esc(p.n)+'</b>';
 let op=p.op[0],qty=1;
 $('pd').innerHTML='<div class="gal"><div class="gm"><img id="gmi" src="img/'+p.id+'.jpg" alt="'+esc(p.n)+'">'+(p.o>p.p?'<span class="off">-'+off(p)+'%</span>':'')+'</div><div class="gt"><button class="on" data-v="v0"><img src="img/'+p.id+'.jpg" alt=""></button><button data-v="v1"><img class="v1" src="img/'+p.id+'.jpg" alt=""></button><button data-v="v2"><img class="v2" src="img/'+p.id+'.jpg" alt=""></button><button data-v="v3"><img class="v3" src="img/'+p.id+'.jpg" alt=""></button></div></div>'+
 '<div class="info">'+(p.tag?'<span class="badge">'+(p.tag==='Flash'?'⚡ Flash sale':p.tag)+'</span>':'')+'<h1>'+esc(p.n)+'</h1><div class="rt big">'+stars(p.r)+'<a href="#ptn" id="rlink">'+p.r+' · '+p.v+' ratings</a><span class="dotsep">•</span><span>'+p.s.toLocaleString('en-IN')+'+ sold</span></div>'+
 '<div class="price"><b>'+tk(p.p)+'</b>'+(p.o>p.p?'<s>'+tk(p.o)+'</s><em>Save '+tk(p.o-p.p)+'</em>':'')+'</div><p class="pdsc">'+esc(p.d)+'</p>'+
 '<div class="opt"><h4>'+(/^\d/.test(p.op[0])&&p.op[0].length<4?'Size':/GB|ml|Set/.test(p.op[0])?'Option':'Colour')+': <span id="opn">'+esc(op)+'</span></h4><div class="ops">'+p.op.map((o,i)=>'<button class="'+(i?'':'on')+'" data-o="'+esc(o)+'">'+esc(o)+'</button>').join('')+'</div></div>'+
 '<div class="buy"><div class="qty"><button id="qm" aria-label="Less">−</button><span id="qv">1</span><button id="qp" aria-label="More">+</button></div><button class="btn ghost" id="padd">Add to cart</button><button class="btn" id="pbuy">Buy now</button><button class="wb big'+(wish.includes(p.id)?' on':'')+'" data-w="'+p.id+'" aria-label="Save">'+HEART+'</button></div>'+
 '<p class="stock">✓ In stock. Order in the next few hours for dispatch today.</p>'+
 '<div class="dlv"><div><b>Inside Dhaka</b><span>৳60 · 1 to 2 days · free over ৳1,500</span></div><div><b>Outside Dhaka</b><span>৳120 · 3 to 5 days</span></div><div><b>Cash on delivery</b><span>Check the item, then pay the rider</span></div><div><b>7 day returns</b><span>Easy returns if you change your mind</span></div></div></div>';
 $$('.gt button').forEach(b=>b.addEventListener('click',()=>{$$('.gt button').forEach(x=>x.classList.toggle('on',x===b));$('gmi').className=b.dataset.v}));
 $$('.ops button').forEach(b=>b.addEventListener('click',()=>{$$('.ops button').forEach(x=>x.classList.toggle('on',x===b));op=b.dataset.o;$('opn').textContent=op}));
 const sq=()=>{$('qv').textContent=qty};$('qm').addEventListener('click',()=>{qty=Math.max(1,qty-1);sq()});$('qp').addEventListener('click',()=>{qty=Math.min(10,qty+1);sq()});
 const doAdd=()=>add(p.id,op,qty),doBuy=()=>{add(p.id,op,qty);location.href='checkout.html'};
 $('padd').addEventListener('click',doAdd);$('pbuy').addEventListener('click',doBuy);$('bbadd').addEventListener('click',doAdd);$('bbbuy').addEventListener('click',doBuy);$('bbp').textContent=tk(p.p);
 $('t1').innerHTML='<p>'+esc(p.d)+'</p><ul class="fl2">'+p.f.map(f=>'<li>'+esc(f)+'</li>').join('')+'</ul><p class="note">Product photos are free stock photos for this demo. On your shop, your own product photos go here.</p>';
 $('t2').innerHTML='<table class="spec"><tr><th>Category</th><td>'+esc(p.c)+'</td></tr><tr><th>Options</th><td>'+p.op.map(esc).join(', ')+'</td></tr>'+p.f.map((f,i)=>'<tr><th>Feature '+(i+1)+'</th><td>'+esc(f)+'</td></tr>').join('')+'<tr><th>Warranty</th><td>7 day return, replacement for damaged items</td></tr></table>';
 const dist=[78,15,5,1,1];$('t3').innerHTML='<div class="rvs"><div class="rvt"><b>'+p.r+'</b>'+stars(p.r)+'<small>'+p.v+' ratings (sample)</small>'+dist.map((d,i)=>'<div class="bar"><span>'+(5-i)+'★</span><i><u data-w="'+d+'"></u></i><small>'+d+'%</small></div>').join('')+'</div><div class="rvl">'+REV.map(r=>'<div class="rv"><div class="rvh"><b>'+esc(r[0])+'</b>'+stars(r[1])+'</div><p>'+esc(r[2])+'</p><small>Sample review for this demo</small></div>').join('')+'</div></div>';
 $$('.bar u').forEach(u=>u.style.width=u.dataset.w+'%');
 $$('#ptn button').forEach(b=>b.addEventListener('click',()=>{$$('#ptn button').forEach(x=>x.classList.toggle('on',x===b));$$('.ptc').forEach(c=>c.classList.toggle('on',c.id===b.dataset.t))}));
 $('rlink').addEventListener('click',()=>$$('#ptn button')[2].click());
 $('rel').innerHTML=P.filter(x=>x.c===p.c&&x.id!==p.id).concat(P.filter(x=>x.c!==p.c).slice(0,3)).slice(0,8).map(card).join('');
}

/* ---------- cart & checkout maths ---------- */
const coupon=()=>ls.get('sn_coupon','');
function totals(zone){const sub=cart.reduce((a,l)=>{const p=byId(l.id);return a+(p?p.p*l.qty:0)},0);const disc=coupon()==='NEST10'?Math.round(sub*.1):0;const net=sub-disc;let del=zone==='out'?120:60;if(zone!=='out'&&net>=1500)del=0;if(!cart.length)del=0;return{sub,disc,del,tot:net+del}}
if(pg==='cart'){
 const render=()=>{cart=cart.filter(l=>byId(l.id));$('cartempty').hidden=cart.length>0;$('sumbox').classList.toggle('dim',!cart.length);
  $('lines').innerHTML=cart.map((l,i)=>{const p=byId(l.id);return '<div class="line"><a href="product.html?id='+p.id+'"><img src="img/'+p.id+'.jpg" alt=""></a><div class="li"><a href="product.html?id='+p.id+'">'+esc(p.n)+'</a><small>'+esc(l.op)+'</small><b>'+tk(p.p)+'</b><div class="lia"><div class="qty sm"><button data-q="'+i+'" data-d="-1" aria-label="Less">−</button><span>'+l.qty+'</span><button data-q="'+i+'" data-d="1" aria-label="More">+</button></div><button class="lnk" data-sv="'+i+'">Save for later</button><button class="lnk red" data-rm="'+i+'">Remove</button></div></div><b class="lt">'+tk(p.p*l.qty)+'</b></div>'}).join('');
  const t=totals('in');$('s1').textContent=tk(t.sub);$('s4').textContent=t.disc?'−'+tk(t.disc):'৳0';$('s3').textContent=tk(t.sub-t.disc);$('tock').classList.toggle('off',!cart.length);
  const c=coupon();$('coupon').value=c;$('cmsg').textContent=c?'Code '+c+' applied: 10% off.':'';
 };
 $('lines').addEventListener('click',e=>{const q=e.target.closest('[data-q]'),r=e.target.closest('[data-rm]'),s=e.target.closest('[data-sv]');
  if(q){const l=cart[+q.dataset.q];l.qty=Math.max(1,Math.min(10,l.qty+ +q.dataset.d))}
  if(r){cart.splice(+r.dataset.rm,1);toast('Removed from cart')}
  if(s){const l=cart.splice(+s.dataset.sv,1)[0];if(!wish.includes(l.id))wish.push(l.id);ls.set('sn_wish',wish);toast('Moved to saved items',['See saved','wishlist.html'])}
  if(q||r||s){saveCart();render()}});
 $('capply').addEventListener('click',()=>{const v=$('coupon').value.trim().toUpperCase();if(v==='NEST10'){ls.set('sn_coupon','NEST10');toast('Coupon applied: 10% off')}else{ls.set('sn_coupon','');$('cmsg').textContent=v?'This code is not valid. Try NEST10.':''; if(!v)toast('Coupon removed')}render();if(v&&v!=='NEST10')$('cmsg').textContent='This code is not valid. Try NEST10.'});
 render();
}
if(pg==='check'){
 if(!cart.length){$('cf').innerHTML='<div class="empty"><b>Your cart is empty.</b><p>Add a product first, then come back to checkout.</p><a class="btn" href="category.html">Start shopping</a></div>'}
 const up=()=>{const z=$('zone')?$('zone').value:'in',t=totals(z);$('mini').innerHTML=cart.map(l=>{const p=byId(l.id);return p?'<div class="mi"><img src="img/'+p.id+'.jpg" alt=""><span>'+esc(p.n)+'<small>'+esc(l.op)+' × '+l.qty+'</small></span><b>'+tk(p.p*l.qty)+'</b></div>':''}).join('');
  $('k1').textContent=tk(t.sub);$('k4').textContent=t.disc?'−'+tk(t.disc):'৳0';$('k2').textContent=t.del?tk(t.del):'Free';$('k3').textContent=tk(t.tot)};
 if($('zone'))$('zone').addEventListener('change',up);up();
 if($('place'))$('place').addEventListener('click',()=>{const n=$('cn2').value.trim(),ph=$('cp2').value.replace(/\D/g,''),ad=$('ca2').value.trim();
  if(!n||!/^01\d{9}$/.test(ph)||!ad){$('cerr').textContent=!n?'Please enter your name.':!/^01\d{9}$/.test(ph)?'Please enter an 11 digit phone number starting with 01.':'Please enter your full address.';return}
  const z=$('zone').value,t=totals(z),id='SN-'+(10000+Math.floor(Math.random()*89999));const pm=($$('input[name=pm]').find(i=>i.checked)||{}).value;
  const orders=ls.get('sn_orders',{});orders[id]={n,ph,ad,city:$('city').value.trim(),z,pm,t,items:cart.slice(),at:Date.now()};ls.set('sn_orders',orders);
  cart=[];saveCart();ls.set('sn_coupon','');location.href='order.html?id='+id});
}
/* ---------- order & tracking ---------- */
const STEPS=['Order placed','Confirmed by phone','Packed and checked','On the way','Delivered'];
function timeline(el,cur,times){el.innerHTML=STEPS.map((s,i)=>'<div class="ts'+(i<cur?' dn':i===cur?' cu':'')+'"><i>'+(i<cur?'✓':i+1)+'</i><div><b>'+s+'</b><small>'+(times[i]||(i<=cur?'':'Pending'))+'</small></div></div>').join('')}
const fmt=d=>d.toLocaleString('en-GB',{day:'numeric',month:'short',hour:'numeric',minute:'2-digit'});
if(pg==='order'){
 const id=qs.get('id'),o=(ls.get('sn_orders',{}))[id];
 if(!o){$('oid').textContent='Not found';$('oline').textContent='We could not find this order on this device. Try the sample ID on the tracking page.';$('tl').remove()}
 else{$('oid').textContent=id;$('oline').textContent='Thanks, '+o.n+'. We will call '+o.ph+' shortly to confirm. Payment: '+o.pm+'.';timeline($('tl'),0,[fmt(new Date(o.at))]);
  $('osum').innerHTML='<div class="os">'+o.items.map(l=>{const p=byId(l.id);return p?'<div class="mi"><img src="img/'+p.id+'.jpg" alt=""><span>'+esc(p.n)+'<small>'+esc(l.op)+' × '+l.qty+'</small></span><b>'+tk(p.p*l.qty)+'</b></div>':''}).join('')+'<div class="sl"><span>Delivery</span><b>'+(o.t.del?tk(o.t.del):'Free')+'</b></div><div class="sl tot"><span>Total to pay</span><b>'+tk(o.t.tot)+'</b></div><p class="note">Delivering to: '+esc(o.ad)+(o.city?', '+esc(o.city):'')+'</p></div>';
  $('otrack').href='track.html?id='+encodeURIComponent(id)}
}
if(pg==='track'){
 const show=id=>{id=id.trim().toUpperCase();$('terr').textContent='';const orders=ls.get('sn_orders',{});let cur,times,exp;
  if(orders[id]){const o=orders[id],t=new Date(o.at);cur=0;times=[fmt(t)];const e=new Date(o.at+(o.z==='out'?4:2)*864e5);exp=e.toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short'})}
  else if(id==='SN-24816'){const n=Date.now();cur=3;times=[fmt(new Date(n-864e5*1.2)),fmt(new Date(n-864e5)),fmt(new Date(n-864e5*.6)),fmt(new Date(n-36e5*3))+', rider has your parcel'];exp='Today, by 8 PM'}
  else{$('tres').hidden=true;$('terr').textContent='No order found with that ID. Try the sample ID SN-24816.';return}
  $('tro').textContent=id;$('tre').textContent=exp;timeline($('ttl'),cur,times);$('tres').hidden=false};
 $('tf').addEventListener('submit',e=>{e.preventDefault();show($('tid').value||'SN-24816')});
 if(qs.get('id')){$('tid').value=qs.get('id');show(qs.get('id'))}
}
if(pg==='wish'){const r=()=>{const L=wish.map(byId).filter(Boolean);$('wgrid').innerHTML=L.map(card).join('');$('wempty').hidden=L.length>0};r();document.addEventListener('click',e=>{if(e.target.closest('[data-w]'))setTimeout(r,0)})}
if(pg==='contact'){$('ctb').addEventListener('click',()=>{$('ctb').textContent='Demo only, nothing was sent';$('ctn').textContent='On your real website this form sends the message to your email or WhatsApp.'})}
/* quick view */
const qvm=document.createElement('div');qvm.className='qvm';qvm.id='qvm';document.body.appendChild(qvm);
function quick(id){const p=byId(id);if(!p)return;let op=p.op[0];
 qvm.innerHTML='<div class="qvb" role="dialog" aria-modal="true" aria-label="Quick view"><button class="qvx" aria-label="Close">×</button><img src="img/'+p.id+'.jpg" alt="'+esc(p.n)+'"><div class="qvi"><span class="badge">'+esc(p.c)+'</span><h3>'+esc(p.n)+'</h3><div class="rt">'+stars(p.r)+'<small>'+p.r+' · '+p.v+' ratings</small></div><div class="pp"><b>'+tk(p.p)+'</b>'+(p.o>p.p?'<s>'+tk(p.o)+'</s>':'')+'</div><p class="pdsc">'+esc(p.d)+'</p><div class="ops">'+p.op.map((o,i)=>'<button class="'+(i?'':'on')+'" data-o="'+esc(o)+'">'+esc(o)+'</button>').join('')+'</div><button class="btn" id="qvadd">Add to cart</button><a class="lnk" href="product.html?id='+p.id+'">See full details</a></div></div>';
 qvm.classList.add('on');document.body.classList.add('lock');
 $$('.ops button',qvm).forEach(b=>b.addEventListener('click',()=>{$$('.ops button',qvm).forEach(x=>x.classList.toggle('on',x===b));op=b.dataset.o}));
 $('qvadd').addEventListener('click',()=>{add(p.id,op,1);closeQ()});qvm.querySelector('.qvx').addEventListener('click',closeQ)}
function closeQ(){qvm.classList.remove('on');document.body.classList.remove('lock')}
qvm.addEventListener('click',e=>{if(e.target===qvm)closeQ()});addEventListener('keydown',e=>{if(e.key==='Escape')closeQ()});
document.addEventListener('click',e=>{const b=e.target.closest('[data-qv]');if(b){e.preventDefault();quick(b.dataset.qv)}});
/* compare */
const cb=document.createElement('div');cb.className='cmpbar';cb.innerHTML='<span id="cmpn"></span><button class="lnk" id="cmpclr">Clear</button><a class="btn" href="compare.html">Compare now</a>';document.body.appendChild(cb);
const cmpUI=()=>{$('cmpn').textContent=cmp.length+' of 3 selected';cb.classList.toggle('on',cmp.length>0&&pg!=='compare'&&pg!=='check');$$('[data-cmp]').forEach(i=>i.checked=cmp.includes(i.dataset.cmp))};
document.addEventListener('change',e=>{const i=e.target.closest('[data-cmp]');if(!i)return;const id=i.dataset.cmp;if(i.checked){if(cmp.length>=3){i.checked=false;toast('You can compare up to 3 products');return}cmp.push(id)}else cmp=cmp.filter(x=>x!==id);ls.set('sn_cmp',cmp);cmpUI();if(pg==='compare')renderCmp()});
$('cmpclr').addEventListener('click',()=>{cmp=[];ls.set('sn_cmp',cmp);cmpUI();if(pg==='compare')renderCmp()});
function renderCmp(){const L=cmp.map(byId).filter(Boolean);$('cmpempty').hidden=L.length>0;$('cmpw').hidden=!L.length;if(!L.length)return;
 const rows=[['',p=>'<img src="img/'+p.id+'.jpg" alt=""><a href="product.html?id='+p.id+'"><b>'+esc(p.n)+'</b></a>'],['Price',p=>'<b class="cpr">'+tk(p.p)+'</b>'+(p.o>p.p?' <s>'+tk(p.o)+'</s>':'')],['Rating',p=>stars(p.r)+' '+p.r+' ('+p.v+')'],['Category',p=>esc(p.c)],['Options',p=>p.op.map(esc).join(', ')],['Features',p=>p.f.map(esc).join('<br>')],['Sold',p=>p.s.toLocaleString('en-IN')+'+'],['',p=>'<button class="btn sm" data-a="'+p.id+'">Add to cart</button> <button class="lnk" data-rmc="'+p.id+'">Remove</button>']];
 $('cmpt').innerHTML=rows.map(r=>'<tr><th>'+r[0]+'</th>'+L.map(p=>'<td>'+r[1](p)+'</td>').join('')+'</tr>').join('')}
if(pg==='compare'){renderCmp();document.addEventListener('click',e=>{const r=e.target.closest('[data-rmc]');if(r){cmp=cmp.filter(x=>x!==r.dataset.rmc);ls.set('sn_cmp',cmp);renderCmp();cmpUI()}})}
/* recently viewed */
if(pg==='item'){const id=(byId(qs.get('id'))||P[0]).id;recent=[id].concat(recent.filter(x=>x!==id)).slice(0,12);ls.set('sn_recent',recent)}
const rv=$('recent');if(rv){const L=recent.map(byId).filter(p=>p&&!(pg==='item'&&p.id===qs.get('id')));if(L.length){rv.hidden=false;$('recentrow').innerHTML=L.map(card).join('');$('rvclr').addEventListener('click',()=>{ls.set('sn_recent',[]);rv.hidden=true})}}
cmpUI();

})();
