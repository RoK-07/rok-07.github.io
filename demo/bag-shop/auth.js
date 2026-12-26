/* Sign-in for the draft. Accounts stay on this device, so this shows how sign-in works but does not protect a live shop.
   The live site must check passwords and permissions on a server; the page may only ask. */
(()=>{'use strict';
const {get,set}=window.MR,ROUNDS=310000,TRIES=5,WAIT=5*60e3,IDLE=20*60e3;
const hex=b=>[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('');
async function hash(pw,salt){const e=new TextEncoder(),k=await crypto.subtle.importKey('raw',e.encode(pw),'PBKDF2',false,['deriveBits']);return hex(await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:e.encode(salt),iterations:ROUNDS},k,256))}
const make=async pw=>{const salt=hex(crypto.getRandomValues(new Uint8Array(16)));return{salt,hash:await hash(pw,salt)}};
// the same answer for a wrong name and a wrong password, and a wait after five wrong tries
// mode: 'free' = admin, no block; 'hard' = owner, blocked until a new password is set; default = wait 5 minutes
async function check(slot,rec,pw,mode){
 if(mode==='free'){const h=await hash(pw,rec?.salt||'none');return rec&&h===rec.hash?{ok:true}:{ok:false,msg:'The details are not correct.'}}
 const g=get('try:'+slot,{n:0,at:0});if(g.n>=TRIES&&mode==='hard')return{ok:false,msg:'Too many wrong tries. This login is blocked. Use "Forgot password" to set a new password.'};if(g.n>=TRIES&&Date.now()-g.at<WAIT)return{ok:false,msg:`Too many wrong tries. Wait ${Math.ceil((WAIT-(Date.now()-g.at))/60e3)} minutes and try again.`};
 const h=await hash(pw,rec?.salt||'none');if(rec&&h===rec.hash){set('try:'+slot,{n:0,at:0});return{ok:true}}
 const n=(g.n>=TRIES?0:g.n)+1;set('try:'+slot,{n,at:Date.now()});return{ok:false,msg:n>=TRIES?(mode==='hard'?'Too many wrong tries. This login is blocked. Use "Forgot password" to set a new password.':'Too many wrong tries. Wait 5 minutes and try again.'):'The details are not correct.'}}
const weak=(pw,min)=>pw.length<min?`Use at least ${min} characters.`:!/[a-z]/i.test(pw)||!/\d/.test(pw)?'Use letters and numbers together.':/^(.)\1+$|password|12345678|qwerty/i.test(pw)?'This password is easy to guess. Try another one.':'';
const owner={
 exists:()=>!!get('owner',null),
 open:()=>{const t=+sessionStorage.getItem('bagdemo:owner')||0;return owner.exists()&&Date.now()-t<IDLE},
 touch:()=>sessionStorage.setItem('bagdemo:owner',Date.now()),
 enter:who=>{who?sessionStorage.setItem('bagdemo:who',who):sessionStorage.removeItem('bagdemo:who');owner.touch()},
 who:()=>sessionStorage.getItem('bagdemo:who')||'',
 async create(pw,user=get('owner',{}).user||'owner'){if(!set('owner',{user,...(await make(pw))}))throw new Error('storage');owner.enter('')},
 async login(pw,name){const o=get('owner',null),r=await check('owner',o&&(name===undefined||name===o.user)?o:null,pw,'hard');if(r.ok)owner.enter('');return r},
 blocked:()=>get('try:owner',{n:0}).n>=TRIES,
 async reset(pw){const o=get('owner',null);if(!o||!set('owner',{user:o.user,...(await make(pw))}))throw new Error('storage');set('try:owner',{n:0,at:0})},
 logout:()=>['owner','who'].forEach(k=>sessionStorage.removeItem('bagdemo:'+k))};
const users=()=>get('users',{}),me=()=>{const u=users()[get('me','')];return u?{ph:get('me',''),n:u.n,a:u.a||''}:null};
const user={me,
 async create(n,ph,pw){const l=users();if(Object.hasOwn(l,ph))return{ok:false,msg:'This number already has an account. Please sign in.'};l[ph]={n,a:'',...(await make(pw))};if(!set('users',l))return{ok:false,msg:'The account could not be saved on this device.'};set('me',ph);return{ok:true}},
 async login(ph,pw){const l=users(),r=await check('u'+ph,Object.hasOwn(l,ph)?l[ph]:null,pw);if(r.ok)set('me',ph);return r},
 save(n,a){const l=users(),k=get('me','');if(l[k]){l[k].n=n;l[k].a=a;set('users',l)}},
 logout:()=>set('me','')};
const cleanUser=v=>String(v).trim().toLowerCase(),userOk=v=>/^[a-z0-9._-]{3,20}$/.test(v);
window.MR.auth={cleanUser,userOk,owner,user,weak,make,check};
})();
