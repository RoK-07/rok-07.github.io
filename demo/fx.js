(()=>{const d=document,R=matchMedia('(prefers-reduced-motion:reduce)').matches;d.documentElement.classList.add('fxjs');
const $$=(s,r=d)=>[...r.querySelectorAll(s)];
function words(h){if(!h||h.dataset.fxd||getComputedStyle(h).animationName!=='none'||h.closest('.rv'))return;h.dataset.fxd=1;let i=0;const walk=n=>{[...n.childNodes].forEach(c=>{if(c.nodeType===3){const f=d.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(w=>{if(!w)return;if(/^\s+$/.test(w)){f.append(w);return}const s=d.createElement('span');s.className='fx-w';s.style.animationDelay=(120+i++*70)+'ms';s.textContent=w;f.append(s)});c.replaceWith(f)}else if(c.nodeType===1&&!/^(BR|IMG|SVG)$/.test(c.tagName))walk(c)})};walk(h);return i}
function run(){
 const h1=d.querySelector('h1');const n=words(h1)||0;
 if(h1){let el=h1.nextElementSibling,k=0;while(el&&k<4){if(!el.classList.contains('rv')&&getComputedStyle(el).animationName==='none'&&!el.querySelector('.rv')){el.classList.add('fx-up');el.style.animationDelay=(300+n*70+k*140)+'ms'}el=el.nextElementSibling;k++}}
 $$('a,button').forEach(b=>{const cs=getComputedStyle(b);const bg=cs.backgroundColor,bd=parseFloat(cs.borderTopWidth);if(b.closest('nav')&&!/btn|bk|book|cta/i.test(b.className))return;if(/fixed|absolute|sticky/.test(cs.position))return;if((bg!=='rgba(0, 0, 0, 0)'&&bg!=='transparent')||bd>0){if(b.offsetWidth<520)b.classList.add('fx-btn')}});
 const cta=$$('.fx-btn').find(b=>h1&&h1.parentElement&&h1.parentElement.contains(b));if(cta)cta.classList.add('fx-cta');
 $$('img').forEach(im=>{const p=im.parentElement;if(p&&p!==d.body&&im.offsetWidth>60&&!p.closest('header')&&p.children.length<=3)p.classList.add('fx-img')});
 const pick=$$('main section > *, section > *, .grid > *, [class*=card], [class*=room], footer, h2').filter(e=>!e.closest('.rv,.clip,header,.hero,nav')&&!e.classList.contains('rv')&&!e.querySelector('h1')&&e.offsetHeight>0);
 const seen=new Set();const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('fx-in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -6% 0px'});
 pick.forEach(e=>{if(seen.has(e)||[...seen].some(s=>s.contains(e)))return;seen.add(e);e.classList.add('fx');const sib=[...e.parentElement.children].filter(x=>x.classList.contains('fx'));e.style.transitionDelay=Math.min(sib.indexOf(e),5)*90+'ms';io.observe(e)});
 setTimeout(()=>$$('.fx').forEach(e=>e.classList.add('fx-in')),9000);
}
if(d.readyState==='loading')d.addEventListener('DOMContentLoaded',()=>setTimeout(run,30));else setTimeout(run,30);})();
/* phone menu: Escape, tabbing away, or widening the window closes it and gives scrolling back */
(()=>{const mb=document.getElementById('mb'),ln=document.getElementById('ln');if(!mb||!ln)return;
const isOpen=()=>ln.classList.contains('op');
const close=()=>{ln.classList.remove('op');mb.setAttribute('aria-expanded','false');document.body.classList.remove('mo');document.body.style.overflow=''};
mb.setAttribute('aria-controls','ln');
mb.addEventListener('click',e=>{if(isOpen()&&e.detail===0)ln.querySelector('a').focus()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&isOpen()){close();mb.focus()}});
document.addEventListener('focusin',e=>{if(isOpen()&&e.target!==mb&&!ln.contains(e.target))close()});
ln.addEventListener('click',e=>{if(e.target.closest('a'))close()});
matchMedia('(min-width:761px)').addEventListener('change',e=>{if(e.matches)close()});
addEventListener('pageshow',e=>{if(e.persisted)close()})})();
