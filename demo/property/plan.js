/* Draws a floor plan from data.js and works out where direct sun falls on the floor. */
(()=>{'use strict';
const P=DP.plans,W=.55,rad=Math.PI/180,LAT=24.4*rad,FACE={North:0,East:90,South:180,West:270};
const r=(x,y,w,h,c)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" class="${c}"/>`;
const bed=(x,y,s)=>`<g class="fu">${r(x+.4,y,6.2,5.8,'f')}${s==='l'?r(x+.7,y+.5,1.4,2.1,'f')+r(x+.7,y+3.2,1.4,2.1,'f'):r(x+4.7,y+.5,1.4,2.1,'f')+r(x+4.7,y+3.2,1.4,2.1,'f')}<path class="f" d="M${s==='l'?x+2.7:x+4.2} ${y}v5.8"/></g>`;
const bath=([,,x,y,w,h])=>`<g class="fu"><ellipse class="f" cx="${x+1.3}" cy="${y+1.7}" rx=".75" ry="1"/>${r(x+.6,y+.4,1.4,.6,'f')}${r(x+w-2.300,y+.4,1.9,1.4,'f')}<circle class="f" cx="${x+w-1.350}" cy="${y+1.100}" r=".4"/></g>`;
const kit=([,,x,y,w,h])=>`<g class="fu">${r(x+.3,y+.3,w-.6,2,'f')}${r(x+w-2.300,y+2.300,2,h-5.500,'f')}<circle class="f" cx="${x+2}" cy="${y+1.3}" r=".5"/><circle class="f" cx="${x+3.400}" cy="${y+1.3}" r=".5"/>${r(x+w/2,y+.7,2,1.200,'f')}</g>`;
const sofa=([x,y])=>`<g class="fu">${r(x,y,2.6,7,'f')}${r(x,y,.8,7,'f')}${r(x+4,y+1.700,2,3.600,'f')}</g>`;
const din=([x,y])=>`<g class="fu">${r(x,y,5,2.800,'f')}${[0,1,2].map(i=>r(x+.3+i*1.600,y-1.200,1.2,.9,'f')+r(x+.3+i*1.600,y+3.100,1.2,.9,'f')).join('')}</g>`;
const door=([d,x,y,w,e,s])=>{const h=d==='h',ax=h?x+(e?w:0):x,ay=h?y:y+(e?w:0),lx=h?ax:ax+s*w,ly=h?ay+s*w:ay,ox=h?x+(e?0:w):x,oy=h?y:y+(e?0:w);
 const cr=(lx-ax)*(oy-ay)-(ly-ay)*(ox-ax);return`<path class="gp" d="M${x} ${y}${h?'h':'v'}${w}"/><path class="dr" d="M${ax} ${ay}L${lx} ${ly}A${w} ${w} 0 0 ${cr>0?1:0} ${ox} ${oy}"/>`};
let N=0;
/* sun position: hour, season (summer 1, winter -1). Azimuth in degrees from north, clockwise. */
const sun=(h,s)=>{const d=23.4*s*rad,H=(h-12)*15*rad,a=Math.asin(Math.sin(LAT)*Math.sin(d)+Math.cos(LAT)*Math.cos(d)*Math.cos(H)),z=Math.atan2(Math.sin(H),Math.cos(H)*Math.sin(LAT)-Math.tan(d)*Math.cos(LAT))/rad+180;return{alt:a,az:z}};
const dir=(az,face)=>{const f=FACE[face];return[Math.cos((az-(f-90))*rad),Math.cos((az-f)*rad)]};
const OUT={t:[0,-1],b:[0,1],l:[-1,0],r:[1,0]};
const roomAt=(p,x,y)=>p.rooms.find(q=>x>=q[2]&&x<=q[2]+q[4]&&y>=q[3]&&y<=q[3]+q[5]);
const light=(p,face,h,s)=>{const u=sun(h,s),out=[];if(u.alt<=.035)return out;const[sx,sy]=dir(u.az,face),t=Math.tan(u.alt);
 for(const[x1,y1,x2,y2,sd,sill,ver]of p.win){const o=OUT[sd],c=o[0]*sx+o[1]*sy;if(c<.06)continue;let head=7;if(ver)head=Math.min(7,9.5-4*t/c);if(head<=sill+.3)continue;
  const room=roomAt(p,(x1+x2)/2-o[0]*.5,(y1+y2)/2-o[1]*.5);if(!room)continue;const a=sill/t,b=Math.min(head/t,40),q=(x,y,k)=>`${(x-sx*k).toFixed(2)},${(y-sy*k).toFixed(2)}`;
  /* only count light that still falls inside the room */
  if(a*c>(o[0]?room[4]:room[5]))continue;out.push({room,pts:[q(x1,y1,a),q(x2,y2,a),q(x2,y2,b),q(x1,y1,b)].join(' ')})}return out};
const draw=(key,face)=>{const p=P[key],id='pl'+(++N),M=5.5,vb=[-M,-M,p.w+2*M,p.h+4+2*M-1];
 const lab=p.rooms.filter(q=>q[1]).map(q=>{const s=q[4]<8&&q[5]<=9,cx=q[2]+q[4]/2,cy=q[3]+q[5]/2+(q[0].startsWith('bath')||q[0]==='kit'?1.100:0),two=q[1].split(' and ');
  return`<text class="${s?'s':''}" x="${cx}" y="${cy}">${two.length>1?`<tspan x="${cx}" dy="-.6">${two[0]} and</tspan><tspan x="${cx}" dy="1.6">${two[1]}</tspan>`:q[1]}${s?'':`<tspan class="dm" x="${cx}" dy="1.7">${q[4]}′ × ${q[5]}′</tspan>`}</text>`}).join('');
 return`<svg class="plan" viewBox="${vb.join(' ')}" role="img" aria-label="Floor plan, ${p.n}, facing ${face}" data-plan="${key}" data-face="${face}"><defs>${p.rooms.map((q,i)=>`<clipPath id="${id}-${i}"><rect x="${q[2]}" y="${q[3]}" width="${q[4]}" height="${q[5]}"/></clipPath>`).join('')}</defs>
<circle class="orb" cx="${p.w/2}" cy="${p.h/2+1}" r="${Math.min(p.w,p.h)/2}"/>
<g>${p.ver.map(v=>r(...v,'ve')).join('')}${p.rooms.map(q=>`<rect data-r="${q[0]}" x="${q[2]}" y="${q[3]}" width="${q[4]}" height="${q[5]}" class="rm"/>`).join('')}</g>
<g class="sun">${p.rooms.map((q,i)=>`<g clip-path="url(#${id}-${i})" data-l="${q[0]}"></g>`).join('')}</g>
<g>${p.beds_.map(b=>bed(...b)).join('')}${p.rooms.filter(q=>q[0].startsWith('bath')).map(bath).join('')}${kit(p.rooms.find(q=>q[0]==='kit'))}${sofa(p.sofa)}${din(p.din)}</g>
<g class="wl">${p.rooms.map(q=>`<rect pathLength="1" x="${q[2]}" y="${q[3]}" width="${q[4]}" height="${q[5]}"/>`).join('')}</g>
<g class="gps">${p.gap.map(([d,x,y,w])=>`<path class="gp" d="M${x} ${y}${d==='h'?'h':'v'}${w}"/>`).join('')}${p.win.map(([a,b,c,d])=>`<path class="wi" d="M${a} ${b}L${c} ${d}"/><path class="wg" d="M${a} ${b}L${c} ${d}"/>`).join('')}${p.doors.map(door).join('')}<text class="s en" x="${p.doors[0][1]+1.5}" y="-1.600">Entrance</text></g>
<g>${lab}${p.ver.map(v=>`<text class="s" x="${v[0]+v[2]/2}" y="${v[1]+2}">Veranda</text>`).join('')}</g>
<g class="sm"><circle r="1.500"/><path d="M0-2.200V-3M0 2.200V3M2.200 0H3M-2.200 0H-3M1.560 1.560 2.100 2.100M-1.560-1.560-2.100-2.100M1.560-1.560 2.100-2.100M-1.560 1.560-2.100 2.100"/></g></svg>`};
const paint=(svg,h,s)=>{const p=P[svg.dataset.plan],f=svg.dataset.face,L=light(p,f,h,s);svg.querySelectorAll('[data-l]').forEach(g=>{const q=L.filter(l=>l.room[0]===g.dataset.l);while(g.children.length<q.length)g.append(document.createElementNS('http://www.w3.org/2000/svg','polygon'));while(g.children.length>q.length)g.lastChild.remove();q.forEach((l,i)=>g.children[i].setAttribute('points',l.pts))});
 const u=sun(h,s),[x,y]=dir(u.az,f),R=[p.w/2+3.300,p.h/2+4.800],k=1/Math.max(Math.abs(x)*(1/R[0]),Math.abs(y)*(1/R[1]),1e-6);svg.querySelector('.sm').setAttribute('transform',`translate(${(p.w/2+x*k).toFixed(2)} ${(p.h/2+1.800+y*k*.97).toFixed(2)})`);svg.querySelector('.sm').classList.toggle('dn',u.alt<=.035);
 return[...new Set(L.map(l=>l.room[1]).filter(Boolean))]};
const clock=h=>{const H=Math.floor(h),m=Math.round((h-H)*60),n=H%12||12;return`${n}:${String(m).padStart(2,'0')} ${H<12?'am':'pm'}`};
const span=(key,face,s)=>{const o={};for(let h=5;h<=19;h+=.25)light(P[key],face,h,s).forEach(l=>{const n=l.room[1];if(n)(o[n]??=[h,h])[1]=h});return o};
let U=0;
/* a full widget: plan, time slider, season, and the rooms with sun right now */
window.sunPlan=(el,key,face,h=8)=>{const n='se'+(++U);el.innerHTML=`<div class="pw">${draw(key,face)}<svg class="cmpss" viewBox="-20 -20 40 40" aria-hidden="true"><g><path d="M0-13 5 9 0 5-5 9z"/><text y="-14.500">N</text></g></svg></div><div class="sc"><div class="st"><output class="sk"></output><p class="sr" aria-live="polite"></p></div><label class="sld"><span class="vh">Time of day</span><input type="range" min="5.5" max="18.5" step="0.25" value="${h}"></label><div class="sb"><div class="sg" role="radiogroup" aria-label="Season"><label><input type="radio" name="${n}" value="-1" checked><span>December</span></label><label><input type="radio" name="${n}" value="1"><span>June</span></label></div><button type="button" class="lk play">Play the day</button></div></div>`;
 const svg=el.querySelector('.plan'),g=el.querySelector('input[type=range]'),k=el.querySelector('.sk'),t=el.querySelector('.sr'),b=el.querySelector('.play');el.querySelector('.cmpss g').setAttribute('transform',`rotate(${180-FACE[face]})`);
 let raf=0,last='';const bar=()=>g.style.setProperty('--p',(g.value-g.min)/(g.max-g.min)*100+'%');const S=()=>+el.querySelector('[type=radio]:checked').value,go=()=>{const v=+g.value,a=paint(svg,v,S());k.textContent=clock(v);bar();g.setAttribute('aria-valuetext',clock(v));const m=a.length?'Direct sun in: '+a.join(', ')+'.':'No direct sun in the rooms at this hour.';if(m!==last)t.textContent=last=m;el.dispatchEvent(new CustomEvent('sun',{detail:v,bubbles:true}))};
 const stop=()=>{cancelAnimationFrame(raf);raf=0;b.textContent='Play the day'};
 g.addEventListener('input',()=>{stop();go()});el.addEventListener('change',e=>{if(e.target.type==='radio')go()});
 b.onclick=()=>{if(raf)return stop();let v=5.5,t0=performance.now();b.textContent='Stop';const f=n=>{v=5.5+(n-t0)/9000*13;if(v>=18.5)return stop();g.value=v;const a=paint(svg,v,S());k.textContent=clock(+g.value);bar();const m=a.length?'Direct sun in: '+a.join(', ')+'.':'No direct sun in the rooms at this hour.';if(m!==last)t.textContent=last=m;raf=requestAnimationFrame(f)};raf=requestAnimationFrame(f)};
 go();return svg};
window.PLAN={draw,paint,span,clock,sun};
})();
