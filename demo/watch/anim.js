/* Motion only. The shop works the same without this file. */
(()=>{'use strict';
const D=document,R=D.documentElement,$=(s,r=D)=>r.querySelector(s),$$=(s,r=D)=>[...r.querySelectorAll(s)],pg=D.body.dataset.page,mo=R.classList.contains('mo'),E='cubic-bezier(.2,.8,.2,1)';
/* minute track: sixty marks round a circle */
$$('.ring').forEach(r=>{let h='<svg viewBox="0 0 400 400">';for(let i=0;i<60;i++)h+=`<path d="M200 6V${i%5?14:26}" transform="rotate(${i*6} 200 200)"${i%5?'':' class="h"'}/>`;r.innerHTML=h+'</svg>'});
$$('.sp .ring path').forEach((p,i)=>p.style.animationDelay=i*11+'ms');
const sp=$('.sp');if(sp){if(R.classList.contains('seen'))sp.remove();else setTimeout(()=>sp.remove(),2300)}
/* header hides on the way down, returns on the way up */
const hd=$('#hd');let ly=0;addEventListener('scroll',()=>{const y=scrollY;hd.classList.toggle('sol',y>40);if(Math.abs(y-ly)>8){hd.classList.toggle('up',y>ly&&y>300&&!D.body.classList.contains('mo-n'));ly=y}},{passive:true});
/* the loupe on the product photo */
const lp=$('#lp');if(lp){const l=$('.loupe',lp),g=$('#gm'),Z=2.6;const mv=e=>{const r=lp.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top,s=l.offsetWidth/2;if(x<0||y<0||x>r.width||y>r.height)return l.classList.remove('on');l.classList.add('on');l.style.transform=`translate(${x-s}px,${y-s}px)`;l.style.backgroundImage=`url("${g.src}")`;l.style.backgroundSize=`${r.width*Z}px ${r.height*Z}px`;l.style.backgroundPosition=`${s-x*Z}px ${s-y*Z}px`};
 lp.addEventListener('pointermove',e=>{if(e.pointerType==='mouse'||l.classList.contains('hold'))mv(e)});lp.addEventListener('pointerleave',()=>l.classList.remove('on','hold'));
 let t;lp.addEventListener('touchstart',e=>{const p=e.touches[0];t=setTimeout(()=>{l.classList.add('hold');mv(p)},180)},{passive:true});lp.addEventListener('touchmove',e=>{if(l.classList.contains('hold')){e.preventDefault();const p=e.touches[0];mv({clientX:p.clientX,clientY:p.clientY-70})}else clearTimeout(t)},{passive:false});['touchend','touchcancel'].forEach(n=>lp.addEventListener(n,()=>{clearTimeout(t);l.classList.remove('on','hold')}));lp.addEventListener('contextmenu',e=>e.preventDefault());
 if(mo)new MutationObserver(()=>g.animate([{opacity:.2,transform:'scale(1.04)'},{opacity:1,transform:'none'}],{duration:500,easing:E})).observe(g,{attributes:true,attributeFilter:['src']})}
/* labels sit on the parts they name, whatever the screen shape */
const bk=$('#back'),pin=()=>{if(!bk)return;const im=$('img',bk),w=bk.clientWidth,h=bk.clientHeight,ar=2000/1125,cw=Math.max(w,h*ar),ch=cw/ar,ox=(w-cw)*(w<760?.19:.5),oy=(h-ch)/2;im.style.width=cw+'px';im.style.height=ch+'px';im.style.left=ox+'px';im.style.top=oy+'px';$$('.pt').forEach(p=>{const x=ox+cw*p.dataset.x,y=oy+ch*p.dataset.y;p.hidden=x<16||x>w-16;p.style.left=x+'px';p.style.top=y+'px';p.classList.toggle('lf',x+28+p.lastElementChild.offsetWidth>w)})};
pin();addEventListener('resize',pin);
if(!mo)return;
/* opening scene: the dial opens like a case back and shows the movement */
const op=$('#open');if(op){const st=$('.stage',op),fc=$('.face',op),im=$('img',fc),ot=$('.ot',op),rim=$('#rim'),pts=$$('.pt'),bt=$('.bk',op);let cx,cy,r0,full,jx,jy;
 const cl=(v,a,z)=>Math.min(1,Math.max(0,(v-a)/(z-a))),ez=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;
 const ms=()=>{im.style.transform='none';const s=st.getBoundingClientRect(),f=fc.getBoundingClientRect(),nw=1500,nh=2250,k=Math.max(f.width/nw,f.height/nh),iw=nw*k,ih=nh*k,pos=getComputedStyle(im).objectPosition.split(' ').map(parseFloat);cx=f.left-s.left+(f.width-iw)*pos[0]/100+iw*.497;cy=f.top-s.top+(f.height-ih)*pos[1]/100+ih*.497;r0=iw*.165;full=Math.hypot(Math.max(cx,s.width-cx),Math.max(cy,s.height-cy))+20;im.style.transformOrigin=`${cx-(f.left-s.left)}px ${cy-(f.top-s.top)}px`;const W=bk.clientWidth,Hh=bk.clientHeight,cw=Math.max(W,Hh*2000/1125),ch=cw*1125/2000;jx=(W-cw)*(W<760?.19:.5)+cw*.46;jy=(Hh-ch)/2+ch*.55;$('img',bk).style.transformOrigin='46% 55%'};
 let q=0;const dr=()=>{q=0;const H=op.offsetHeight-innerHeight,p=cl(scrollY-op.offsetTop,0,H),a=ez(cl(p,.04,.5)),r=p<.03?0:r0*cl(p,.03,.1)+(full-r0)*a;
  im.style.transform=`scale(${1+a*.5})`;bk.style.clipPath=`circle(${r}px at ${cx}px ${cy}px)`;$('img',bk).style.transform=`translate(${(cx-jx)*(1-a)}px,${(cy-jy)*(1-a)}px) scale(${1.35-.35*ez(cl(p,.05,.95))}) rotate(${(1-cl(p,.05,.9))*-7}deg)`;
  const rr=Math.max(r,r0)*1.04;rim.style.width=rim.style.height=rr*2+'px';rim.style.transform=`translate(${cx-rr}px,${cy-rr}px) rotate(${p*200}deg)`;rim.style.opacity=cl(p,.02,.08)*(1-cl(p,.4,.5));
  ot.style.opacity=1-cl(p,.08,.24);ot.style.transform=`translateY(${-cl(p,.05,.3)*60}px)`;ot.inert=p>.24;
  bt.style.opacity=cl(p,.46,.56);bt.style.transform=`translateY(${(1-cl(p,.46,.58))*30}px)`;pts.forEach((x,i)=>x.classList.toggle('on',p>.58+i*.1));hd.classList.toggle('clr',scrollY<op.offsetTop+H)};
 const go=()=>{q||=requestAnimationFrame(dr)};ms();dr();addEventListener('scroll',go,{passive:true});addEventListener('resize',()=>{ms();pin();go()});addEventListener('load',()=>{ms();dr()});
 st.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;fc.style.setProperty('--gx',e.clientX/innerWidth*100+'%')})}
/* headline words rise in order */
const h=$('.top h1,.wt h1,.ot h1');if(h&&!h.children.length){const w=h.textContent.trim().split(/\s+/);h.setAttribute('aria-label',h.textContent.trim());h.textContent='';const late=pg==='home'&&!R.classList.contains('seen')?1500:80;w.forEach((t,i)=>{const o=D.createElement('span'),n=D.createElement('span');o.className='hw';o.setAttribute('aria-hidden','true');n.textContent=t;n.style.animationDelay=late+i*70+'ms';o.append(n);h.append(o,' ')})}
/* photos uncover from the bottom, text blocks follow */
const io=new IntersectionObserver(es=>{let k=0;es.forEach(e=>{if(!e.isIntersecting)return;io.unobserve(e.target);e.target.style.transitionDelay=Math.min(k++,4)*80+'ms';e.target.classList.add('in')})},{rootMargin:'0px 0px -8% 0px'});
$$('.win .pc,.grid .pc,.uv,.sh,.bx>*,.vis>*,.fx,.sv1,.mv>div,#kinds li,.pf,.ft .fg>div').forEach(e=>{e.classList.add('rv');io.observe(e)});
/* the kinds list shows its photo beside the pointer */
const kp=$('#kp');if(kp&&matchMedia('(hover:hover) and (min-width:900px)').matches){const li=$$('#kinds a');const on=a=>{li.forEach(x=>x.classList.toggle('on',x===a));$$('img',kp).forEach(i=>i.classList.toggle('on',i.dataset.i===a.dataset.i))};li.forEach(a=>{a.addEventListener('pointerenter',()=>on(a));a.addEventListener('focus',()=>on(a))});on(li[0]);const s=$('.kinds');s.addEventListener('pointermove',e=>{const r=s.getBoundingClientRect();kp.style.setProperty('--ry',((e.clientX-r.left)/r.width-.5)*10+'deg');kp.style.setProperty('--rx',-((e.clientY-r.top)/r.height-.5)*8+'deg')})}
/* workshop: the photo changes with the step being read */
const ss=$('#steps');if(ss){const im=$$('.svi img',ss),li=$$('li',ss);const s=()=>{const m=innerHeight*(innerWidth<800?.72:.5);let k=0;li.forEach((l,i)=>{if(l.getBoundingClientRect().top<m)k=i});im.forEach((x,i)=>x.classList.toggle('on',i<=k));li.forEach((x,i)=>x.classList.toggle('on',i===k))};s();addEventListener('scroll',s,{passive:true})}
/* tapped photo grows into the product page */
D.addEventListener('click',e=>{const a=e.target.closest('a[href^="watch.html"]');if(!a||e.ctrlKey||e.metaKey||e.shiftKey)return;const im=$('.ph img',a.closest('.pc')||a)||$('img',a);if(im)im.style.viewTransitionName='prod'});
addEventListener('pageshow',e=>{if(e.persisted)$$('img').forEach(i=>i.style.viewTransitionName='')});
D.addEventListener('click',e=>{const b=e.target.closest('.hb');if(b)$('svg',b).animate([{transform:'scale(.6)'},{transform:'scale(1.25)'},{transform:'none'}],{duration:380,easing:E})});
/* added: the photo flies to the cart */
D.addEventListener('wh:added',()=>{const im=$('#gm'),to=$('#ci');if(!im)return;hd.classList.remove('up');const a=im.getBoundingClientRect(),b=to.getBoundingClientRect(),c=D.createElement('img'),s=130,x=a.left+a.width/2-s/2,y=Math.max(80,Math.min(innerHeight-200,a.top+a.height/2-s/2));c.src=im.src;c.alt='';c.className='fly';c.style.left=x+'px';c.style.top=y+'px';D.body.append(c);c.animate([{transform:'none',opacity:1},{transform:`translate(${(b.left-x)*.5}px,${(b.top-y)*.7-30}px) scale(.6)`,opacity:1,offset:.55},{transform:`translate(${b.left+b.width/2-x-s/2}px,${b.top+b.height/2-y-s/2}px) scale(.1)`,opacity:.2}],{duration:750,easing:'cubic-bezier(.5,0,.3,1)'}).finished.finally(()=>{c.remove();to.animate([{transform:'none'},{transform:'scale(1.25)'},{transform:'none'}],{duration:340,easing:E})})});
$$('details').forEach(d=>d.addEventListener('toggle',()=>{if(d.open)$('p,.egb',d)?.animate([{opacity:0,transform:'translateY(-8px)'},{opacity:1,transform:'none'}],{duration:300,easing:E})}));
/* guide: mark the section being read */
const gn=$('#gn');if(gn){const a=$$('a',gn),s=()=>{let k=0;a.forEach((x,i)=>{if($(x.hash).getBoundingClientRect().top<innerHeight*.4)k=i});a.forEach((x,i)=>x.classList.toggle('on',i===k))};s();addEventListener('scroll',s,{passive:true})}
})();
