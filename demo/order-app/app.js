(()=>{const $=i=>document.getElementById(i),$$=q=>[...document.querySelectorAll(q)];
const M=[{id:'kacchi',n:'Kacchi biryani',c:'Biryani',p:320,d:'Mutton, potato and saffron rice, slow cooked in a sealed pot.',t:'Best seller',m:'25 min'},
{id:'polao',n:'Chicken biryani',c:'Biryani',p:240,d:'Fragrant rice with tender chicken and a boiled egg.',m:'20 min'},
{id:'bhuna',n:'Beef kala bhuna',c:'Bangla',p:260,d:'Beef cooked down until dark, Chattogram style.',t:'Spicy',m:'25 min'},
{id:'roast',n:'Chicken roast',c:'Bangla',p:180,d:'Wedding-style roast in a rich, mild gravy.',m:'20 min'},
{id:'prawn',n:'Prawn malai curry',c:'Bangla',p:340,d:'Golda prawns in coconut milk.',m:'30 min'},
{id:'burger',n:'Double beef burger',c:'Fast food',p:290,d:'Two patties, cheese, lettuce and our house sauce.',t:'New',m:'15 min'},
{id:'pizza',n:'Chicken pizza, 10 inch',c:'Fast food',p:520,d:'Thin crust, mozzarella, grilled chicken and peppers.',m:'25 min'},
{id:'fries',n:'Loaded fries',c:'Fast food',p:150,d:'Crispy fries with cheese sauce and spices.',m:'10 min'},
{id:'kebab',n:'Kebab platter',c:'Grill',p:380,d:'Seekh and chicken tikka with naan and salad.',m:'25 min'},
{id:'samosa',n:'Beef samosa, 4 pcs',c:'Snacks',p:80,d:'Crisp pastry with spiced beef filling.',m:'10 min'},
{id:'shake',n:'Chocolate shake',c:'Drinks',p:180,d:'Thick shake with cookie crumbs.',m:'5 min'}];
const cats=['All',...new Set(M.map(x=>x.c))];let cat='All',cart={},pay='Cash on delivery',timer,fav=new Set(),hist=[];
const tk=n=>'৳'+n.toLocaleString('en-IN');
function toast(t){const e=$('toast');e.textContent=t;e.classList.add('on');clearTimeout(e._t);e._t=setTimeout(()=>e.classList.remove('on'),1600)}
function go(v){$$('.view').forEach(x=>x.classList.toggle('on',x.id==='v-'+v));$$('.tabs button').forEach(b=>b.classList.toggle('on',b.dataset.go===v));scrollTo(0,0);if(v==='cart')renderCart();if(v==='profile')prof();if(v==='search')srch();syncBar(v)}
function syncBar(v){const n=Object.values(cart).reduce((a,b)=>a+b,0);$('hcount').textContent=n;const cur=v||($$('.view.on')[0]||{}).id?.slice(2);$('cartbar').hidden=!n||cur==='cart'||cur==='track'||cur==='item';$('cb-n').textContent=n+' item'+(n>1?'s':'');$('cb-t').textContent=tk(sub())}
function sub(){return Object.entries(cart).reduce((a,[k,q])=>a+M.find(x=>x.id===k).p*q,0)}
function add(id,q=1){cart[id]=(cart[id]||0)+q;if(cart[id]<=0)delete cart[id];const i=$('hcount');i.classList.add('pop');setTimeout(()=>i.classList.remove('pop'),250);syncBar()}
function chips(){$('chips').innerHTML='';cats.forEach(c=>{const b=document.createElement('button');b.textContent=c;b.className=c===cat?'on':'';b.onclick=()=>{cat=c;chips();grid()};$('chips').append(b)})}
function grid(){const L=M.filter(x=>cat==='All'||x.c===cat);$('cnt').textContent=L.length+' dishes';fill($('grid'),L)}
function fill(G,L){G.innerHTML='';L.forEach((x,i)=>{const d=document.createElement('div');d.className='it';d.style.animationDelay=i*60+'ms';
d.innerHTML=`<div class="im"><img src="img/${x.id}.jpg" alt="" loading="lazy">${x.t?`<span class="tag">${x.t}</span>`:''}</div><div class="tx"><b></b><small>${x.m} · ${x.c}</small><div class="pr"><span>${tk(x.p)}</span><button class="add" aria-label="Add">+</button></div></div>`;d.querySelector('b').textContent=x.n;
d.onclick=e=>{if(e.target.classList.contains('add')){add(x.id);toast(x.n+' added');return}item(x)};G.append(d)})}
function item(x){let q=1;const v=$('v-item');v.innerHTML=`<div class="big"><button class="back" id="ib">←</button><button class="fav" id="fv">♡</button><img src="img/${x.id}.jpg" alt=""></div><div class="in"><h2></h2><p></p><div class="meta"><span>⏱ ${x.m}</span><span>${x.c}</span><span>★ 4.8 sample</span></div><div class="qrow"><b class="bp">${tk(x.p)}</b><div class="q"><button id="qm">−</button><b id="qn">1</b><button id="qp">+</button></div></div><button class="cta" id="ia">Add to cart · ${tk(x.p)}</button></div>`;
v.querySelector('h2').textContent=x.n;v.querySelector('p').textContent=x.d;const u=()=>{$('qn').textContent=q;$('ia').textContent='Add to cart · '+tk(x.p*q)};
$('qm').onclick=()=>{q=Math.max(1,q-1);u()};$('qp').onclick=()=>{q++;u()};$('ib').onclick=()=>go('home');const fv=$('fv'),fs=()=>{fv.classList.toggle('on',fav.has(x.id));fv.textContent=fav.has(x.id)?'♥':'♡'};fs();fv.onclick=()=>{fav.has(x.id)?fav.delete(x.id):fav.add(x.id);fs();toast(fav.has(x.id)?'Saved to favourites':'Removed')};$('ia').onclick=()=>{add(x.id,q);toast(q+' × '+x.n+' added');go('home')};go('item')}
function renderCart(){const L=$('lines');L.innerHTML='';const e=Object.entries(cart);if(!e.length){L.innerHTML='<p class="empty">Your cart is empty.<br>Add something tasty from the menu.</p>'}
e.forEach(([k,q],i)=>{const x=M.find(m=>m.id===k);const d=document.createElement('div');d.className='line';d.style.animationDelay=i*60+'ms';d.innerHTML=`<img src="img/${k}.jpg" alt=""><div><b></b><small>${tk(x.p*q)}</small></div><div class="q"><button>−</button><b>${q}</b><button>+</button></div>`;d.querySelector('div b').textContent=x.n;
const [m,p]=d.querySelectorAll('.q button');m.onclick=()=>{add(k,-1);renderCart()};p.onclick=()=>{add(k,1);renderCart()};L.append(d)});
const s=sub(),dl=s>=500||!s?0:40;$('sub').textContent=tk(s);$('del').textContent=dl?tk(dl):'Free';$('tot').textContent=tk(s+dl)}
$$('.pm').forEach(b=>b.onclick=()=>{$$('.pm').forEach(x=>x.classList.toggle('on',x===b));pay=b.dataset.p});
$('place').onclick=()=>{const s=sub();if(!s){$('err').textContent='Add at least one dish first.';return}if(!$('addr').value.trim()){$('err').textContent='Please add a delivery address.';return}if(!/^01\d{9}$/.test($('phone').value.trim())){$('err').textContent='Please add an 11-digit phone number.';return}$('err').textContent='';
const dl=s>=500?0:40;$('msg').textContent='New order (demo)\n'+Object.entries(cart).map(([k,q])=>`${q} × ${M.find(x=>x.id===k).n}`).join('\n')+`\nTotal: ${tk(s+dl)} (${pay})\nAddress: ${$('addr').value.trim()}\nPhone: ${$('phone').value.trim()}`;hist.unshift({t:new Date().toLocaleTimeString([],{hour:'numeric',minute:'2-digit'}),n:Object.values(cart).reduce((a,b)=>a+b,0),tot:s+dl});cart={};track()};
function track(){go('track');const li=$$('#steps li');let i=0;clearInterval(timer);li.forEach(l=>l.classList.remove('done'));const st=()=>{li.forEach((l,j)=>l.classList.toggle('done',j<=i));$('pb').style.width=[8,40,75,100][i]+'%';$('eta').textContent=['30 min','22 min','8 min','Delivered'][i];if(++i>3)clearInterval(timer)};st();timer=setInterval(st,2600)}
$$('[data-go]').forEach(b=>b.addEventListener('click',()=>go(b.dataset.go)));$('hcart').onclick=()=>go('cart');$('cb-go').onclick=()=>go('cart');
function srch(){const q=$('q').value.trim().toLowerCase();fill($('sgrid'),M.filter(x=>!q||(x.n+' '+x.c).toLowerCase().includes(q)))}
$('q').addEventListener('input',srch);['Biryani','Burger','Kebab','Shake','Pizza'].forEach(t=>{const b=document.createElement('button');b.textContent=t;b.onclick=()=>{$('q').value=t;srch()};$('tags').append(b)});
function prof(){$('st-o').textContent=hist.length;$('st-f').textContent=fav.size;const F=M.filter(x=>fav.has(x.id));fill($('fgrid'),F);$('fempty').hidden=!!F.length;
const H=$('hist');if(hist.length){H.innerHTML='';hist.forEach(h=>{const d=document.createElement('div');d.className='rowc';d.innerHTML='<i>✓</i><div><b></b><span></span></div>';d.querySelector('b').textContent=h.n+' items · '+tk(h.tot);d.querySelector('span').textContent='Today, '+h.t+' · Delivered (demo)';H.append(d)})}}
$$('[data-cat]').forEach(b=>b.onclick=()=>{cat=b.dataset.cat;chips();grid();go('home');setTimeout(()=>$('chips').scrollIntoView({behavior:'smooth'}),200)});
$('copy').onclick=()=>toast('Code copied (demo)');
chips();grid();syncBar('home');})();
