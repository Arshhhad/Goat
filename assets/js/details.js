'use strict';
// These controls model the effect of changing the evidence in a fictional brief.
const confirmed=$('#confirmed');
function updateBrief(){
 const received=$$('#brief dl:first-child dd'),plan=$$('#brief dl:nth-child(2) dd');
 const ok=confirmed.checked;
 received[1].textContent=ok?'“Refresh complete. Sign-in passed with a test user.”':'“The test refresh is done. Sign-in still needs a check.”';
 plan[1].previousElementSibling.textContent=ok?'Ready for testing':'Blocker';
 plan[1].textContent=ok?'Invite the business testers and share the test plan.':'Validate sign-in before inviting business testers.';
 plan[2].textContent=ok?'Bring the test schedule and the approver’s name to the review.':'Bring sign-in results and the approver’s name to the review.';
 $('#brief').classList.toggle('verified',ok);
 enter($('#brief dl:not([hidden]) dd:nth-of-type(2)'));measure();
}
confirmed.addEventListener('change',updateBrief);
const resultPlans=[
 ['Hold access testing. Record the error and confirm the sign-in configuration with the technical team.','Check that the user can open the matters their role permits.'],
 ['Log one save error. Leave routing and approval blocked until the invoice saves.','Route the saved invoice, then ask the approver to verify it.'],
 ['Confirm the index is ready and check the user’s permissions before raising a defect.','Check a second record with a different search term.']
];
$$('[data-result]').forEach(b=>b.addEventListener('click',()=>{
 active(b,'[data-result]');
 let output=$('#recommendation');
 output.textContent=resultPlans[+$('#radar [data-risk][aria-pressed=true]').dataset.risk][+b.dataset.result];
 enter(output);measure();
 const bottom=output.getBoundingClientRect().bottom;
 if(bottom>innerHeight-14){
   const dy=bottom-innerHeight+28;
   if(projects.open)projects.scrollBy({top:dy,behavior:paused?'instant':'smooth'});
   else go(scrollY+dy,450)
 }
}));
// Light on the desk follows the selected object. Focus works from a keyboard, too.
for(const b of $$('.hot')){
 const light=()=>{
  const [x,y]=targets[b.id];
  room.style.setProperty('--dx',100*x+'%');room.style.setProperty('--dy',100*y+'%');
  room.classList.add('lighting')
 };
 const dim=()=>room.classList.remove('lighting');
 b.addEventListener('pointerenter',light);b.addEventListener('pointerleave',dim);
 b.addEventListener('focus',light);b.addEventListener('blur',dim)
}
// Gentle perspective on the actual printed folios, with a moving reflection at the edge.
for(const b of $$('.cover')){
 let x=.5,y=.5,raf;
 const place=()=>{
   raf=null;
   b.style.setProperty('--rx',(1.6-y*3.2)+'deg');b.style.setProperty('--ry',(x*5-2.5)+'deg');
   b.style.setProperty('--light',x*86+7+'%');
 };
 b.addEventListener('pointermove',e=>{
  if(paused||e.pointerType==='touch')return;
  const box=b.getBoundingClientRect();x=clamp((e.clientX-box.left)/box.width);y=clamp((e.clientY-box.top)/box.height);
  if(!raf)raf=requestAnimationFrame(place)
 });
 b.addEventListener('pointerleave',()=>{x=y=.5;place()});
}
// A small line of tally marks under each figure uses the actual number as its length.
for(const btn of $$('.results button')){
 const tally=document.createElement('span');tally.className='tally';tally.setAttribute('aria-hidden','true');
 const n=parseInt($('b',btn).textContent,10);
 tally.innerHTML=Array.from({length:n},(_,j)=>'<i style="--n:'+j+'"></i>').join('');
 btn.appendChild(tally)
}
measure();
// Generate the paper grain once. Repeated filters are expensive when the camera moves.
{
 const paper=document.createElement('canvas');
 paper.width=paper.height=112;
 const pen=paper.getContext('2d');
 let seed=477;
 for(let i=0;i<112*112;i++){
   seed=(seed*16807)%2147483647;
   pen.fillStyle='rgba(48,33,14,'+(seed/2147483647)**4*.67+')';
   pen.fillRect(i%112,Math.floor(i/112),1,1);
 }
 root.style.setProperty('--tooth','url("'+paper.toDataURL()+'")')
}
