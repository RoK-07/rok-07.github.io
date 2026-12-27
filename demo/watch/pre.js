/* Runs before the page is drawn, so nothing flashes. The opening plays once per visit. */
(()=>{['pageswap','pagereveal'].forEach(t=>addEventListener(t,e=>{const v=e.viewTransition;if(v)[v.ready,v.finished,v.updateCallbackDone].forEach(x=>x?.catch(()=>{}))}));
const c=document.documentElement.classList;c.add('js');
if(matchMedia('(prefers-reduced-motion:reduce)').matches){c.add('seen');return}
c.add('mo');
try{if(sessionStorage.getItem('wh:seen'))c.add('seen');else sessionStorage.setItem('wh:seen','1')}catch{c.add('seen')}})();
