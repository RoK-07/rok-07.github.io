(()=>{'use strict';
const D=document,$=(s,r=D)=>r.querySelector(s),$$=(s,r=D)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const get=(k,d)=>{try{return JSON.parse(localStorage.getItem('bagdemo:'+k))??d}catch{return d}};
const set=(k,v)=>{try{localStorage.setItem('bagdemo:'+k,JSON.stringify(v));return true}catch{return false}};
const base=window.MR_DATA;let saved=get('shop',null);if(saved?.v!==base.v)saved=null;
// Owner changes replace the starting data. The finished site loads the same shape from the shop's online sheet.
const data={...base,...(saved||{}),shop:{...base.shop,...(saved?.shop||{})}};
const P=data.products,S=data.shop,page=D.body.dataset.page,U=new URLSearchParams(location.search);
const tk=n=>'৳'+Math.round(n).toLocaleString('en-IN');
const src=i=>/^data:image\/(jpeg|png|webp);base64,/.test(i)?i:'img/'+encodeURIComponent(i)+'.jpg';
const find=id=>P.find(p=>p.id===id);
// stock: one number for each colour and size; products made to order can be sold past it
const cols=p=>p.col?.length?p.col.map(c=>c.n):[''],sizes=p=>p.sz?.length?p.sz:[''],key=(c,z)=>c+'|'+z;
const stock=(p,c,z)=>p.q?.[key(c,z)]||0,left=p=>cols(p).reduce((a,c)=>a+sizes(p).reduce((b,z)=>b+stock(p,c,z),0),0);
const ok=p=>p.mto||left(p)>0,can=(p,c,z)=>p.mto||stock(p,c,z)>0,most=(p,c,z)=>p.mto?10000:stock(p,c,z);
const dots=r=>$$('[data-dot]',r).forEach(e=>{const h=data.colours[e.dataset.dot];e.hidden=!h;e.style.background=h||''});
const variant=l=>[l.c,l.z&&'size '+l.z].filter(Boolean).join(', ');
const pcs=n=>n+(n===1?' piece':' pieces');
const clampQ=(v,m=10000)=>Math.max(1,Math.min(m,parseInt(v,10)||1));
const waURL=t=>`https://wa.me/${S.wa}?text=${encodeURIComponent(t)}`;
const openWA=()=>toast('Demo only: on a real shop this opens WhatsApp with the message ready.');
const phone=v=>{const d=String(v).replace(/\D/g,'').replace(/^88/,'');return /^01[3-9]\d{8}$/.test(d)?d:null};
let tm;const toast=(t,link)=>{const e=$('#toast');e.textContent=t;if(link){const a=D.createElement('a');a.href='cart.html';a.textContent='View cart';e.append(a)}e.classList.add('on');clearTimeout(tm);tm=setTimeout(()=>e.classList.remove('on'),2800)};
/* cart */
let cart=get('cart',[]).filter(l=>{const p=find(l.id);return p&&cols(p).includes(l.c)&&sizes(p).includes(l.z)&&can(p,l.c,l.z)}).map(l=>({...l,q:clampQ(l.q,most(find(l.id),l.c,l.z))}));
const count=()=>cart.reduce((a,l)=>a+l.q,0);
const badge=b=>$$('[data-cc]').forEach(e=>{e.textContent=count();e.hidden=!count();if(b){e.classList.remove('bump');void e.offsetWidth;e.classList.add('bump')}});
const save=b=>{set('cart',cart);badge(b)};
const add=(id,q,c,z)=>{const p=find(id),m=most(p,c,z),l=cart.find(l=>l.id===id&&l.c===c&&l.z===z),had=l?.q||0,q2=clampQ(had+q,m);l?l.q=q2:cart.push({id,q:q2,c,z});save(true);D.dispatchEvent(new CustomEvent('mr:added'));toast(q2-had<q?`Only ${m} in stock.`:'Added to cart.',true)};
const wish=()=>get('wish',[]).filter(find);
const totals=()=>{let sub=0;cart.forEach(l=>{sub+=find(l.id).p*l.q});
 const code=get('coupon','');const c=data.coupons.find(c=>c.on&&c.code===code);let off=0,why='';
 if(code&&!c)why='This code is not active.';else if(c&&sub<c.min)why=`${c.code} works on orders of ${tk(c.min)} or more.`;else if(c){off=Math.min(sub,c.type==='percent'?Math.round(sub*c.value/100):c.value);why=`${c.code} applied. You save ${tk(off)}.`}
 return{sub,off,why,code:off?c.code:''}};
const row=(a,b,c='')=>`<div class="rw ${c}"><span>${esc(a)}</span><span>${esc(b)}</span></div>`;
const delivery=z=>S.freeOver&&totals().sub-totals().off>=S.freeOver?0:S[z];
const totHTML=z=>{const t=totals();let h=row('Products',tk(t.sub));if(t.off)h+=row('Coupon '+t.code,'- '+tk(t.off));const d=z?delivery(z):0;if(z)h+=row('Delivery',d?tk(d):'Free');return h+row('Total',tk(t.sub-t.off+d),'t')};
/* product card */
const off=p=>p.o>p.p?Math.round((1-p.p/p.o)*100):0;
const HOV=matchMedia('(hover:hover)').matches;
const HEART='<svg width="22" height="22" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="M20.800 4.600a5.500 5.500 0 0 0-7.800 0L12 5.700l-1-1.100a5.500 5.500 0 0 0-7.800 7.800L12 21l8.800-8.600a5.500 5.500 0 0 0 0-7.800z"/></svg>';
const card=p=>{const u=`product.html?id=${encodeURIComponent(p.id)}`,many=cols(p).length*sizes(p).length>1,w=wish().includes(p.id),t=!ok(p)?'Out of stock':off(p)?off(p)+'% off':p.tag;
 return `<article class="pc ${ok(p)?'':'off'}"><a class="ph" href="${u}" tabindex="-1" aria-hidden="true"><img src="${src(p.img[0])}" alt="" width="800" height="1000" loading="lazy">${HOV&&p.img[1]?`<img class="alt" src="${src(p.img[1])}" alt="" loading="lazy">`:''}${t?`<span class="tag">${esc(t)}</span>`:''}</a><button class="ht2" data-wish="${esc(p.id)}" aria-pressed="${w}" aria-label="Save ${esc(p.n)}">${HEART}</button><h3><a href="${u}">${esc(p.n)}</a></h3><p class="pr1"><b>${tk(p.p)}</b>${off(p)?`<s>${tk(p.o)}</s>`:''}</p><p class="wh">${!ok(p)?'':cols(p).length>1?cols(p).length+' colours':left(p)?left(p)+' in stock':'Made to order'}</p>${!ok(p)?'<button class="btn sm" disabled>Out of stock</button>':many?`<a class="btn line sm" href="${u}">Choose ${p.sz?.length?'size':'colour'}</a>`:`<button class="btn sm" data-add="${esc(p.id)}">Add to cart</button>`}</article>`};
const stepper=(q,l,m=10000)=>`<div class="qt"><button type="button" data-d="-1" aria-label="One less">−</button><input type="number" inputmode="numeric" min="1" max="${m}" value="${q}" aria-label="${esc(l)}"><button type="button" data-d="1" aria-label="One more">+</button></div>`;
const bindStep=(el,cb)=>{const i=$('input',el);$$('[data-d]',el).forEach(b=>b.onclick=()=>{i.value=clampQ(+i.value+ +b.dataset.d,+i.max);cb(+i.value)});i.onchange=()=>{i.value=clampQ(i.value,+i.max);cb(+i.value)}};
const chips=(cur,cb)=>{const w=$('#chips');['All',...data.cats.map(c=>c.k)].forEach(k=>{const b=D.createElement('button');b.type='button';b.textContent=k;const m=()=>{$$('button',w).forEach(x=>{const o=x.textContent===cur;x.classList.toggle('on',o);x.setAttribute('aria-pressed',o)})};b.onclick=()=>{cur=k;m();cb(k)};w.append(b);m()})};
D.addEventListener('click',e=>{const b=e.target.closest('[data-add]');if(b){const p=find(b.dataset.add);add(p.id,1,cols(p)[0],sizes(p)[0])}
 const h=e.target.closest('[data-wish]');if(h){const id=h.dataset.wish,l=wish(),on=!l.includes(id);set('wish',on?[...l,id]:l.filter(x=>x!==id));$$(`[data-wish="${CSS.escape(id)}"]`).forEach(x=>x.setAttribute('aria-pressed',on));toast(on?'Saved.':'Removed from saved items.')}});
const V={
home(){
 $('#cats').innerHTML=data.cats.map(c=>`<a href="shop.html?c=${encodeURIComponent(c.k)}"><div><img src="${src(c.i)}" alt="" width="800" height="1000" loading="lazy"></div><h3>${esc(c.k)}</h3><p>${esc(c.t)}</p></a>`).join('');
 const hot=P.filter(p=>p.hot&&ok(p)&&p.c!=='Kids shoes & sandals');$('#hot').innerHTML=(hot.length>3?hot:P).slice(0,8).map(card).join('');
 $('#kids').innerHTML=P.filter(p=>p.c==='Kids shoes & sandals'&&ok(p)).slice(0,4).map(card).join('');},
shop(){
 let c=data.cats.some(x=>x.k===U.get('c'))?U.get('c'):'All';const q=(U.get('q')||'').trim().slice(0,60),sale=U.has('sale'),sv=U.has('saved');
 const f=()=>{const ws=q.toLowerCase().split(/\s+/).filter(Boolean);let l=P.filter(p=>(c==='All'||p.c===c)&&(!sale||off(p))&&(!sv||wish().includes(p.id))&&ws.every(w=>`${p.n} ${p.c} ${p.d}`.toLowerCase().includes(w.length>3?w.replace(/s$/,''):w)));const s=$('#sort').value;
  if(s)l=[...l].sort((a,b)=>s==='lo'?a.p-b.p:s==='hi'?b.p-a.p:off(b)-off(a));
  $('#sh').textContent=q?`Results for "${q}"`:sv?'Saved items':sale?'Discounted items':c==='All'?'All products':c;$('#sn').textContent=`${l.length} ${l.length===1?'product':'products'}`;$('#list').innerHTML=l.map(card).join('');$('#none').hidden=!!l.length};
 $('#q').value=q;$('#sort').onchange=f;chips(c,k=>{c=k;f()});f()},
product(){
 const p=find(U.get('id')),w=$('#pd');if(!p){w.innerHTML='<h1>Product not found</h1><p>It may have been removed.</p><a class="btn" href="shop.html">Shop all products</a>';$('#rel').innerHTML=P.slice(0,4).map(card).join('');return}
D.title=p.n+' | '+S.name;const C=cols(p),Z=sizes(p);let q=1,z=Z.length>1?'':Z[0],c=C.find(c=>Z.some(z=>can(p,c,z)))??C[0];
 w.className='pd';w.innerHTML=`<div class="gal"><img id="gm" src="${src(p.img[0])}" alt="${esc(p.n)}" width="800" height="1000">${p.img.length>1?`<div class="th">${p.img.map((i,n)=>`<button aria-label="Photo ${n+1}"><img src="${src(i)}" alt=""></button>`).join('')}</div>`:''}</div>
 <div><a class="mut" href="shop.html?c=${encodeURIComponent(p.c)}">${esc(p.c)}</a><h1>${esc(p.n)}</h1><p class="pr1 big"><b>${tk(p.p)}</b>${off(p)?`<s>${tk(p.o)}</s><span class="save">${off(p)}% off</span>`:''}</p><p>${esc(p.d)}</p>${p.s?`<p class="mut">${esc(p.s)}.</p>`:''}
 ${C[0]?`<h2>Colour: <span id="cn"></span></h2>${C.length>1?`<div class="opt" id="co">${C.map(x=>`<button type="button"><i class="dot" data-dot="${esc(x)}"></i>${esc(x)}</button>`).join('')}</div>`:''}`:''}
 ${Z[0]?`<h2>Size</h2><div class="opt" id="sz">${Z.map(x=>`<button type="button">${esc(x)}</button>`).join('')}</div>`:''}
 <p class="stk" id="sk"></p>
 <p class="ln2" id="ln" role="status"></p><p class="err" id="pe" role="alert"></p>${ok(p)?`<div class="buy">${stepper(1,'Quantity')}<button class="btn" id="ad">Add to cart</button></div><button class="btn wa wide" id="wo">Order on WhatsApp</button>`:'<button class="btn wide" disabled>Out of stock</button>'}
 <div class="und"><p class="mut sml">Cash on delivery. ${tk(S.in)} inside Dhaka, ${tk(S.out)} outside Dhaka.</p><button class="lk" data-wish="${esc(p.id)}" aria-pressed="${wish().includes(p.id)}">Save for later</button></div></div>`;
 const pic=n=>{$('#gm').src=src(p.img[n]||p.img[0]);$$('.th button').forEach((x,k)=>x.classList.toggle('on',k===n))};
 const mark=(sel,v,dis)=>$$(sel+' button').forEach(b=>{const o=b.textContent===v;b.classList.toggle('on',o);b.setAttribute('aria-pressed',o);b.disabled=dis(b.textContent)});
 const f=()=>{if(z&&!can(p,c,z))z='';mark('#co',c,x=>!Z.some(z=>can(p,x,z)));mark('#sz',z,x=>!can(p,c,x));if($('#cn'))$('#cn').textContent=c;
  const pick=Z.length===1||z,n=pick?stock(p,c,z):0,i=$('.buy input');if(i){i.max=pick?most(p,c,z):10000;if(q>+i.max){q=+i.max;i.value=q}}
  $('#sk').textContent=!ok(p)||!pick?'':p.mto?(q>n?`${n} ready now. We make the rest for you and confirm the date on WhatsApp.`:`${n} in stock`):n<=5?`Only ${n} left`:`${n} in stock`;
  $('#ln').textContent=q>1?`${q} pieces × ${tk(p.p)} = ${tk(p.p*q)}`:''};
 dots(w);const cp=()=>pic(p.col?.find(x=>x.n===c)?.i||0);cp();f();
 $$('.th button').forEach((b,n)=>b.onclick=()=>pic(n));$$('#co button').forEach(b=>b.onclick=()=>{c=b.textContent;cp();f()});$$('#sz button').forEach(b=>b.onclick=()=>{z=b.textContent;$('#pe').textContent='';f()});
 const need=()=>{if(Z.length>1&&!z){$('#pe').textContent='Please choose a size first.';return true}};
 if(ok(p)){bindStep($('.buy .qt'),v=>{q=v;f()});$('#ad').onclick=()=>{if(!need())add(p.id,q,c,z)};
 $('#wo').onclick=()=>{if(need())return;const v=variant({c,z});openWA(`Assalamu alaikum, I want to order:\n${p.n}${v?`, ${v}`:''}\nQuantity: ${q}\nPrice: ${tk(p.p)} each, total ${tk(p.p*q)} + delivery\n\nName:\nAddress:`)}}
 $('#rel').innerHTML=[...P.filter(x=>x.c===p.c),...P].filter((x,i,a)=>x.id!==p.id&&ok(x)&&a.indexOf(x)===i).slice(0,4).map(card).join('')},
cart(){
 const f=()=>{$('#none').hidden=!!cart.length;$('#cw').hidden=!cart.length;
  $('#lines').innerHTML=cart.map((l,i)=>{const p=find(l.id),u=p.p;return `<div class="li" data-i="${i}"><img src="${src(p.img[0])}" alt="" width="96" height="112"><div><h2><a href="product.html?id=${encodeURIComponent(p.id)}">${esc(p.n)}</a></h2><p class="mut sml">${variant(l)?esc(variant(l))+'. ':''}${tk(u)} each</p>${stepper(l.q,'Quantity of '+p.n,most(p,l.c,l.z))}</div><div class="r"><span>${tk(u*l.q)}</span><button class="lk" aria-label="Remove ${esc(p.n)}">Remove</button></div></div>`}).join('');
  $$('.li').forEach(e=>{const i=+e.dataset.i;bindStep($('.qt',e),v=>{cart[i].q=v;save();f()});$('.lk',e).onclick=()=>{cart.splice(i,1);save();f()}});
  $('#tot').innerHTML=totHTML();$('#cpm').textContent=totals().why};
 $('#cpn').value=get('coupon','');$('#cpf').onsubmit=e=>{e.preventDefault();set('coupon',$('#cpn').value.trim().toUpperCase());f()};f()},
checkout(){
 if(!cart.length){$('#main').innerHTML='<section class="wrap sec top"><h1>Checkout</h1><div class="empty"><h2>Your cart is empty</h2><p>Add a bag or a pair of shoes to start.</p><a class="btn" href="shop.html">Shop all products</a></div></section>';return}
 const z=()=>$('[name=z]:checked').value,f=()=>{$('#tot').innerHTML=totHTML(z());$$('[data-z]').forEach(b=>b.textContent=delivery(b.dataset.z)?tk(delivery(b.dataset.z)):'Free')};
 $('#mini').innerHTML=cart.map(l=>{const p=find(l.id);return row(`${l.q} × ${p.n}${variant(l)?`, ${variant(l)}`:''}`,tk(p.p*l.q))}).join('');$$('[name=z]').forEach(r=>r.onchange=f);f();
 $('#cf').onsubmit=e=>{e.preventDefault();const n=$('#fn').value.trim(),ph=phone($('#fp').value),a=$('#fa').value.trim();
  const bad=n.length<2?['#fn','Please write your name.']:!ph?['#fp','Please write an 11 digit mobile number, like 01712345678.']:a.length<8?['#fa','Please write your full address.']:null;
  if(bad){$('#fe').textContent=bad[1];$(bad[0]).focus();return}
  const t=totals(),d=delivery(z()),o={id:'DM-'+Date.now().toString().slice(-6),at:new Date().toISOString(),n,ph,a,z:z(),note:$('#fo').value.trim(),lines:cart.map(l=>{const p=find(l.id);return{id:p.id,n:p.n,v:variant(l),k:key(l.c,l.z),q:l.q,took:Math.min(l.q,stock(p,l.c,l.z)),u:p.p}}),sub:t.sub,off:t.off,code:t.code,d,st:'New',u:window.MR.auth.user.me()?.ph||'',total:t.sub-t.off+d};
  if(!set('orders',[o,...get('orders',[])].slice(0,50))){$('#fe').textContent='The order could not be saved on this phone. Please order on WhatsApp.';return}
  move(o,-1);saveShop();cart=[];set('coupon','');save();location.href='order.html?id='+o.id}},
order(){
 const my=get('me',''),all=get('orders',[]).filter(o=>!o.u||o.u===my),o=all.find(o=>o.id===U.get('id')),w=$('#od');if(!U.get('id')&&all.length){D.title='Your orders | '+S.name;w.innerHTML='<h1>Your orders</h1><p>Orders placed on this device.</p>'+all.map(o=>`<a class="rw ord" href="order.html?id=${esc(o.id)}"><span><b>${esc(o.id)}</b><br>${pcs(o.lines.reduce((a,l)=>a+l.q,0))}, ${esc(o.st)}</span><span>${tk(o.total)}</span></a>`).join('');return}
 if(!o){w.innerHTML='<h1>No orders here yet</h1><p>Orders you place on this device show on this page.</p><a class="btn" href="shop.html">Shop all products</a>';return}
 w.innerHTML=`<svg class="done" viewBox="0 0 60 60" aria-hidden="true"><circle cx="30" cy="30" r="26" pathLength="1"/><path d="M19 31l8 8 15-17" pathLength="1"/></svg><h1>One last step, ${esc(o.n.split(' ')[0])}</h1><p>Send your order to us on WhatsApp. We reply there to confirm it and tell you the delivery day.</p><a class="btn wa wide" target="_blank" rel="noopener" href="${esc(waURL(orderText(o)))}">Send order on WhatsApp</a><div class="box"><h2>Order ${esc(o.id)}</h2>${o.lines.map(l=>row(`${l.q} × ${l.n}${l.v?`, ${l.v}`:''}`,tk(l.u*l.q))).join('')}${o.off?row('Coupon '+o.code,'- '+tk(o.off)):''}${row('Delivery',o.d?tk(o.d):'Free')}${row('Pay on delivery',tk(o.total),'t')}<p>${esc(o.n)}, ${esc(o.ph)}<br>${esc(o.a)}</p></div><a class="btn line" href="shop.html">Continue shopping</a>`},
wholesale(){
 let c='All';const Q={},V2=p=>cols(p).flatMap(c=>sizes(p).map(z=>({c,z}))),qk=(id,v)=>id+'~'+key(v.c,v.z),sumP=p=>V2(p).reduce((a,v)=>a+(Q[qk(p.id,v)]||0),0);
 const inp=(p,v,l)=>`<input type="number" min="0" max="${most(p,v.c,v.z)}" inputmode="numeric" placeholder="0" data-k="${esc(qk(p.id,v))}" value="${Q[qk(p.id,v)]||''}" aria-label="${esc(l)}" ${can(p,v.c,v.z)?'':'disabled'}>`;
 const rows=()=>{$('#wt').innerHTML=P.filter(p=>ok(p)&&(c==='All'||p.c===c)).map(p=>{const vs=V2(p);return `<div class="wr" data-id="${esc(p.id)}"><img src="${src(p.img[0])}" alt="" width="64" height="64" loading="lazy"><div class="wn"><a href="product.html?id=${encodeURIComponent(p.id)}">${esc(p.n)}</a><small>${left(p)} in stock${p.mto?', more made to order':''}</small></div><div class="ws"><i>Retail price</i>${tk(p.p)}</div>${vs.length>1?`<button class="btn line sm" aria-expanded="false" data-open>Choose ${sizes(p).length>1?'sizes':'colours'}</button><div class="wv" hidden>${vs.map(v=>`<label>${esc([cols(p).length>1||!v.z?v.c:'',v.z&&'Size '+v.z].filter(Boolean).join(', '))}<small>${can(p,v.c,v.z)?stock(p,v.c,v.z)+' in stock':'Out of stock'}</small>${inp(p,v,'Pieces of '+p.n+', '+variant(v))}</label>`).join('')}</div>`:inp(p,vs[0],'Pieces of '+p.n)}</div>`}).join('');
  $$('.wr').forEach(r=>{const p=find(r.dataset.id),o=$('[data-open]',r),m=()=>{const n=sumP(p);if(o&&n)o.textContent=pcs(n)};
   if(o)o.onclick=()=>{const v=$('.wv',r);v.hidden=!v.hidden;o.setAttribute('aria-expanded',!v.hidden)};
   $$('input',r).forEach(i=>i.oninput=()=>{let v=Math.max(0,parseInt(i.value,10)||0);if(v>+i.max){v=+i.max;i.value=v;toast(`Only ${v} in stock.`)}v?Q[i.dataset.k]=v:delete Q[i.dataset.k];m();sum()});m()})};
 const all=()=>P.flatMap(p=>V2(p).map(v=>({p,...v,q:Q[qk(p.id,v)]||0}))).filter(x=>x.q),sum=()=>{const l=all(),n=l.reduce((a,x)=>a+x.q,0),k=new Set(l.map(x=>x.p.id)).size;$('#wsum').textContent=`${pcs(n)} of ${k} ${k===1?'product':'products'}`;$('#wbar').hidden=!n};
 chips('All',k=>{c=k;rows()});rows();sum();
 $('#wsend').onclick=()=>openWA(`Assalamu alaikum, wholesale order list:\n${all().map(x=>`${x.q} pcs ${x.p.n}${variant(x)?`, ${variant(x)}`:''}`).join('\n')}\n\nPlease tell me your wholesale price.\n\nShop name:\nAddress:`);
 $('#a3').innerHTML=[...data.cats.map(c=>c.k),'My own design'].map(k=>`<option>${esc(k)}</option>`).join('');
 $('#af').onsubmit=e=>{e.preventDefault();const ph=phone($('#a2').value),q=parseInt($('#a4').value,10);const bad=!ph?['#a2','Please write an 11 digit mobile number.']:!(q>0)?['#a4','Please write how many pieces you need.']:null;$('#ae').textContent=bad?bad[1]:'';if(bad){$(bad[0]).focus();return}
  openWA(`Assalamu alaikum, I need a wholesale quote.\nName: ${$('#a1').value.trim()||'-'}\nMobile: ${ph}\nProduct: ${$('#a3').value}\nPieces: ${q}\nLogo printing: ${$('#a5').checked?'yes':'no'}\nDetails: ${$('#a6').value.trim()||'-'}`)}},
print(){
 const B=[['Cotton tote','tote',.497,.63,.5,.34,1],['Navy backpack','navy',.44,.45,.32,.2,0],['Black backpack','black',.52,.43,.3,.16,0]],C=[['Black','#191713'],['Red','#b3261e'],['Green','#0a6b3c'],['Yellow','#ffc21a'],['White','#ffffff']];let b=0,c=1,url='';
 const pa=$('#pa'),tx=$('#ptx'),lg=$('#plg'),f=()=>{const x=B[b],k=$('#ps').value/100;$('#pvi').src=src(x[1]);$('#pvi').alt=x[0]+' preview';pa.style.left=x[2]*100+'%';pa.style.top=x[3]*100+'%';pa.style.width=x[4]*k*100+'%';pa.style.height=x[5]*k*100+'%';pa.classList.toggle('mul',!!x[6]&&c!==4);
  $$('#pb button').forEach((e,i)=>{e.classList.toggle('on',i===b);e.setAttribute('aria-pressed',i===b)});$$('#pc button').forEach((e,i)=>{e.classList.toggle('on',i===c);e.setAttribute('aria-pressed',i===c)});
  lg.hidden=!url;tx.hidden=!!url;$('#pr').hidden=!url;tx.style.color=C[c][1];tx.textContent=$('#pn').value.trim().split(/\s+/).join('\n');let s=90;tx.style.fontSize=s+'px';while(s>9&&(tx.offsetWidth>pa.clientWidth||tx.offsetHeight>pa.clientHeight))tx.style.fontSize=--s+'px'};
 $('#pb').innerHTML=B.map(x=>`<button type="button">${x[0]}</button>`).join('');$('#pc').innerHTML=C.map(x=>`<button type="button" class="sw" aria-label="${x[0]}"></button>`).join('');
 $$('#pb button').forEach((e,i)=>e.onclick=()=>{b=i;if(i&&c<3)c=4;if(!i&&c>2)c=1;f()});$$('#pc button').forEach((e,i)=>{e.style.background=C[i][1];e.onclick=()=>{c=i;f()}});
 $('#pn').oninput=$('#ps').oninput=f;$('#pf').onchange=e=>{const x=e.target.files[0];if(!x)return;if(!/^image\/(png|jpeg|webp)$/.test(x.type)||x.size>8e6){toast('Use a PNG or JPG picture under 8 MB.');e.target.value='';return}if(url)URL.revokeObjectURL(url);url=URL.createObjectURL(x);lg.src=url;f()};
 $('#pr').onclick=()=>{URL.revokeObjectURL(url);url='';lg.removeAttribute('src');$('#pf').value='';f()};addEventListener('resize',f);D.fonts?.ready.then(f);f();
 $('#psend').onclick=()=>openWA(`Assalamu alaikum, I want bags with printing.\nBag: ${B[b][0]}\nPieces: ${clampQ($('#pq').value)}\nPrint: ${url?'my logo (I will attach the file)':`"${$('#pn').value.trim()}" in ${C[c][0].toLowerCase()}`}\nPlease tell me the price.`)},
contact(){$('#dl').textContent=`${tk(S.in)} inside Dhaka and ${tk(S.out)} outside Dhaka. For big wholesale orders we agree the delivery cost with you.`}
};
// takes the ordered pieces out of the stock, or puts them back when an order is cancelled
function move(o,d){o.lines.forEach(l=>{const p=find(l.id);if(p?.q&&l.k in p.q)p.q[l.k]=Math.max(0,p.q[l.k]+d*l.took)})}
function saveShop(){return set('shop',{v:base.v,products:data.products,coupons:data.coupons,shop:data.shop})}
const orderText=o=>`Assalamu alaikum, new order ${o.id}\n\n${o.lines.map(l=>`${l.q} x ${l.n}${l.v?`, ${l.v}`:''} = ${tk(l.u*l.q)}`).join('\n')}\n${o.off?`Coupon ${o.code}: -${tk(o.off)}\n`:''}Delivery: ${o.d?tk(o.d):'Free'}\nTotal: ${tk(o.total)} (cash on delivery)\n\nName: ${o.n}\nMobile: ${o.ph}\nAddress: ${o.a}${o.note?`\nNote: ${o.note}`:''}`;
window.MR={$,$$,esc,get,set,data,base,tk,src,toast,row,off,orderText,cols,sizes,key,left,move,phone,pcs,dots,saveShop};
/* page frame */
if($('#mb'))$('#mb').onclick=e=>{const o=$('#nv').classList.toggle('on');e.currentTarget.setAttribute('aria-expanded',o);e.currentTarget.setAttribute('aria-label',o?'Close menu':'Open menu')};
if($('#sf'))$('#sf').onsubmit=e=>{e.preventDefault();location.href='shop.html?q='+encodeURIComponent($('#q').value.trim())};
$$('[data-wa]').forEach(a=>{a.href='#';a.onclick=e=>{e.preventDefault();openWA()}});
$$('.nv a').forEach(a=>{const u=new URL(a.href);if(u.pathname===location.pathname&&(u.searchParams.get('c')||'')===(U.get('c')||''))a.classList.add('on')});
$$(`.tb [data-t="${page==='product'?'shop':page==='checkout'?'cart':page}"]`).forEach(a=>a.classList.add('on'));
V[page]?.();badge();
})();
