/* Customer account. It is optional: every order can be placed without one. */
(()=>{'use strict';
const {$,esc,get,tk,phone,pcs,toast,auth}=window.MR,user=auth.user,page=document.body.dataset.page;
if(page==='checkout'&&$('#cf')){
 const m=user.me();if(m){$('#fn').value=m.n;$('#fp').value=m.ph;$('#fa').value=m.a;$('#gs').textContent=`Signed in as ${m.n}.`}
 else $('#gs').innerHTML='You can order without an account. <a href="account.html">Sign in</a> if you have one.'}
if(page==='order'&&!user.me()&&$('#od .btn.wa'))$('#od').insertAdjacentHTML('beforeend','<p class="mut">Want to see your orders and save your address? <a href="account.html?new=1">Create an account</a>. It is optional.</p>');
if(page!=='account')return;
const w=$('#ac');
function sign(fresh){
 w.innerHTML=`<form class="form lg" id="uf" novalidate><h1>${fresh?'Create an account':'Sign in'}</h1><p class="mut">An account is optional. It saves your address and shows your orders.</p>${fresh?'<label>Your name<input id="u0" autocomplete="name" maxlength="60"></label>':''}<label>Mobile number<input id="u1" type="tel" inputmode="tel" autocomplete="username" placeholder="01XXXXXXXXX" maxlength="17"></label><label>Password<input id="u2" type="password" autocomplete="${fresh?'new':'current'}-password" maxlength="100"></label>${fresh?'<p class="mut sml">At least 8 characters, with letters and numbers. Draft: the account is saved only on this device, so do not use a password you use anywhere else.</p>':''}<p class="err" id="ue" role="alert"></p><button class="btn wide">${fresh?'Create account':'Sign in'}</button><button type="button" class="lk" id="sw">${fresh?'I already have an account':'Create a new account'}</button><a class="btn line wide" href="shop.html">Shop without an account</a></form>`;
 $('#sw').onclick=()=>sign(!fresh);
 $('#uf').onsubmit=async e=>{e.preventDefault();const n=fresh?$('#u0').value.trim():'',ph=phone($('#u1').value),pw=$('#u2').value,b=$('#uf .btn');
  const bad=fresh&&n.length<2?'Please write your name.':!ph?'Please write an 11 digit mobile number.':fresh?auth.weak(pw,8):pw?'':'Please write your password.';if(bad){$('#ue').textContent=bad;return}
  $('#ue').textContent='';b.disabled=true;const r=fresh?await user.create(n,ph,pw):await user.login(ph,pw);b.disabled=false;if(r.ok)home();else $('#ue').textContent=r.msg}}
function home(){
 const m=user.me(),l=get('orders',[]).filter(o=>!o.u||o.u===m.ph);
 w.innerHTML=`<h1>Hello, ${esc(m.n.split(' ')[0])}</h1><h2 class="mt">Your orders</h2>${l.length?l.map(o=>`<a class="rw ord" href="order.html?id=${esc(o.id)}"><span><b>${esc(o.id)}</b><br>${pcs(o.lines.reduce((a,x)=>a+x.q,0))}, ${esc(o.st)}</span><span>${tk(o.total)}</span></a>`).join(''):'<p>You have no orders yet.</p>'}
 <form class="form mt" id="mf" novalidate><h2>Your details</h2><label>Name<input id="nm" autocomplete="name" maxlength="60" value="${esc(m.n)}"></label><label>Delivery address<textarea id="ad2" rows="3" autocomplete="street-address" maxlength="300">${esc(m.a)}</textarea></label><button class="btn">Save details</button></form><button class="btn line" id="out">Log out</button>`;
 $('#mf').onsubmit=e=>{e.preventDefault();const n=$('#nm').value.trim();if(n.length<2){toast('Please write your name.');return}user.save(n,$('#ad2').value.trim());toast('Details saved.')};
 $('#out').onclick=()=>{user.logout();sign(false)}}
user.me()?home():sign(new URLSearchParams(location.search).has('new'));
})();
