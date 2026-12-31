'use strict';
const $=(q,b=document)=>b.querySelector(q),$$=(q,b=document)=>Array.from(b.querySelectorAll(q)),root=document.documentElement;
const intro=$('#intro'),home=$('#home'),screenEl=$('.screen'),field=$('#field'),cross=$('#cross'),contact=$('#contact'),mast=$('#mast');
const projects=$('#projects'),route=relief($('#map')),rmarks=$('.routemark'),cloud=$('#cloud');
const indexDialog=$('#index'),story=$('#story'),gallery=$('#gallery'),night=$('#work');
let reduce=matchMedia('(prefers-reduced-motion: reduce)'),paused=reduce.matches;
const sequence=[controlData.validation,controlData.risk,controlData.ownership,controlData.escalation,controlData.dependencies];
const two=n=>String(n).padStart(2,'0');
$('.steps').innerHTML=sequence.map(([name],i)=>'<button data-n="'+two(i+1)+'" aria-label="'+name+'">'+name+'</button>').join('');
const ridge=$('#ridge'),desk=$('#desk'),quiz=$('#decision'),room=$('.studio'),computer=$('#computer'),lab=$('.lab');
const morning=makeValley($('#morning')),evening=makeValley($('#evening'),true),table=makeTable($('#pieces')),blizzard=makeAir(ridge,true),breeze=makeAir(room,false);
let resolved=0,verdict=0,arrival=0,routeIn=false,routePose=1,mapTop=0,ridgeStep=0,out=0;
let activeIndex=-1,openedAt,photoIndex,lastPoint=-1,dragX=0,dragY=0,mx=0,my=0;
let lastTime=0,clock=0,progress=0,running=0,stopSeek=0,needsPaint=true,heroIn=true,eveningIn=false,deskIn=false,quizIn=false;
let span,viewH,homeEnd,workStart,workEnd,contactStart,sp=0,quizPose=1,deskPose=0;
const motionEase='cubic-bezier(.22,.78,.21,1)';
const artHTML=i=>'<div aria-hidden="true" class="art print'+i+'"><i></i></div>';
$('#covers').innerHTML=order.map((i,number)=>{let [l1,l2,short]=leads[i];return '<button class="cover reveal" data-case="'+i+'">'+artHTML(i)+'<span class="folio"><span>'+two(number+1)+'</span> '+['Escalation','Validation','Planning'][i]+'</span><h3>'+l1+'<br> <em>'+l2+'</em></h3><p>'+short+'</p><span class="under">Open notebook ↗</span></button>'}).join('');
printSheet.src=getComputedStyle($('.cover .art')).backgroundImage.slice(4,-1).replace(/^["']|["']$/g,'');
function animate(el,k,d=630,ease=motionEase){
 if(paused||!el.animate)return;
 return el.animate(k,{duration:d,easing:ease});
}
const entries=new WeakMap();
function enter(el){
 entries.get(el)?.cancel();
 const a=animate(el,[{opacity:.23,transform:'translateY(9px)'},{opacity:1,transform:'translateY(0)'}],410,'cubic-bezier(.2,.68,.21,1)');
 if(a)entries.set(el,a);
}
function active(el,sel){$$(sel).forEach(b=>b.setAttribute('aria-pressed',String(el===b)))}
function wake(){if(!running&&!document.hidden)running=requestAnimationFrame(frame)}
function redraw(){needsPaint=true;wake()}
function setMotion(state,chosen=false){
 paused=state;root.classList.toggle('still',paused);
 if(chosen)root.classList.toggle('override',!state);
 $$('.motion').forEach(b=>{b.setAttribute('aria-label',state?'Resume motion':'Pause motion');b.lastElementChild.textContent=state?'Resume':'Motion'});
 if(paused){stopSeek++;document.getAnimations().forEach(a=>{if(a.effect?.getComputedTiming().endTime!==Infinity)try{a.finish()}catch{}})}
 lastTime=0;redraw();
}
$$('.motion').forEach(b=>b.addEventListener('click',()=>{setMotion(!paused,true);flow()}));
reduce.addEventListener?.('change',e=>{setMotion(e.matches);flow()});
setMotion(paused);
function frame(ms){
 running=0;let dt=lastTime?clamp((ms-lastTime)/1000,0,.085):0;lastTime=ms;
 if(!paused){clock+=dt;let f=1-Math.exp(-dt*4.4);mx+=(dragX-mx)*f;my+=(dragY-my)*f}
 const modal=story.open||gallery.open||indexDialog.open||projects.open;
 if((!paused||needsPaint)&&!modal){
  if(heroIn&&sp<1)morning.draw(clock,mx,my,paused?0:progress,lastPoint);
  if(heroIn&&sp>0){
   blizzard.draw(clock);
   ridgeStep=paused?lastPoint:mix(ridgeStep,lastPoint,1-Math.exp(-dt*5.8));
   let depth=1+(paused?0:.22*(1-sp)+ridgeStep*.031+out*.18+.003*(1+sin(clock*.57)));
   ridge.style.transform=paused?'none':'translate3d('+(-mx*.7)+'%, '+(-my*.5+out*3)+'%,0) scale('+depth+')';
  }
  if(eveningIn){
    arrival=paused?1:clamp(arrival+dt*.18);
    evening.draw(clock,mx,my,paused?1:1-(1-arrival)**1.23,0);
  }
  if(routeIn)route.render(clock,routePose,mx,paused);
  if(quizIn){
   resolved=paused?verdict:clamp(resolved+dt*(verdict?1.14:-1.55));
   table.draw(clock,mx,my,quizPose,resolved);
  }
  if(deskIn){
    breeze.draw(clock);
    room.style.transform=paused?'none':'perspective(1800px) scale('+(1.018+.064*(1-deskPose))+') rotateY('+(-mx*.84)+'deg) rotateX('+(my*.58)+'deg) translate3d('+(-mx*.29)+'%,0,0)';
  }
 }
 needsPaint=false;
 if(!paused&&!modal&&(eveningIn||heroIn||quizIn||deskIn||routeIn))wake()
}
document.addEventListener('visibilitychange',()=>{if(!document.hidden){lastTime=0;redraw()}});
addEventListener('pointermove',e=>{if(e.pointerType!=='touch'){dragX=e.clientX/innerWidth*2-1;dragY=e.clientY/innerHeight*2-1}},{passive:true});
document.addEventListener('pointerleave',()=>{dragX=dragY=0});
const points=[
 ['A stop before','the summit.','On day one, an invoice wouldn’t save. That left two more checks waiting.'],
 ['What can','wait?','Search came back empty while the index was still rebuilding. I scheduled another check for when it finished.'],
 ['Who makes','the call?','When I handed over seven engagements, I listed each open decision and the person who would follow up.'],
 ['When to','escalate.','A familiar migration error appeared in another environment. I compared the two reports before taking it to Product Engineering.'],
 ['After the','refresh.','The refresh was complete, but a file transfer still failed. I traced it to a configuration issue and fixed it.']
];
function pointAt(i,notify=true){
 if(i===lastPoint)return;lastPoint=i;
 let [title,italic,copy]=points[i],label=sequence[i][0];
 $('#fieldStory .kicker').textContent=two(i+1)+'   /   '+label;
 $('#fieldStory h2').innerHTML=title+' <em>'+italic+'</em>';$('#fieldStory p').textContent=copy;
 $('#field .forward').textContent=['How would you report it? ↓','Try the invoice case ↓','Try the invoice case ↓','Try the invoice case ↓','Try the invoice case ↓'][i];
 $('#position').textContent=two(i+1);$('#point').textContent=label;
 active($$('.steps button')[i],'.steps button');
 routeMarkers();if(notify)enter($('#fieldStory'));redraw();
}
pointAt(0,false);
const sectionLinks=$$('#mast nav a').map(a=>[a,$(a.hash)]);
const rolls=$$('.pad');
function flow(){
 const y=Math.max(0,scrollY),vh=viewH;
 heroIn=y<homeEnd+6;eveningIn=y+vh>contactStart+vh*.18;
 if(!eveningIn)arrival=0;
 routeIn=mapTop<y+vh && mapTop+$('#map').offsetHeight>y;
 if(routeIn)routePose=paused?1:smooth(.95,.33,(mapTop-y)/vh);

 const dTop=desk.offsetTop-y,qTop=quiz.offsetTop-y;
 deskIn=dTop<vh&&dTop>-desk.offsetHeight;quizIn=qTop<vh&&qTop>-quiz.offsetHeight;
 mast.classList.toggle('filled',y>40);
 for(let [a,n] of sectionLinks){if(y+vh*.35>=n.offsetTop&&y+vh*.35<(n===quiz?workEnd:n.offsetTop+n.offsetHeight))a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')}
 const p=progress=clamp(y/span);
 sp=paused?(p>.48?1:0):smooth(.30,.88,p);
 out=paused?0:smooth(1,.18,qTop/vh);
 cloud.style.opacity=paused?0:(.38*sin(PI*sp)).toFixed(3);
 cloud.style.transform='translate3d('+((sp-.5)*30)+'%,0,0) scale('+(1+.3*sp)+')';
 cross.hidden=p<.56;$('.quick').hidden=p>=.56;
 const v=paused?1-sp:1-smooth(.07,.405,p),r=paused?sp:smooth(.503,.885,p);
 intro.inert=v<.25;field.inert=r<.25;
 intro.style.opacity=v;intro.style.transform=paused?'none':'translateY('+(-36*(1-v))+'px)';
 field.style.opacity=r*(1-out);field.style.transform=paused?'none':'translateX('+(-23*(1-r))+'px)';
 ridge.style.opacity=sp;
 if(heroIn){$('.low').style.opacity=(1-smooth(1,.87,qTop/vh))*(paused?1:1-smooth(.44,.56,p)+smooth(.56,.72,p));$('.low').inert=qTop<.95*vh}
 if(quizIn||heroIn){
   const edge=paused?0:46*(1-smooth(.99,.14,qTop/vh));
   quiz.style.borderRadius=edge+'% '+edge+'% 0 0 / '+(edge*.15)+'% '+(edge*.15)+'% 0 0';
 }
 if(quizIn)quizPose=paused?1:smooth(.9,.11,qTop/vh);
 if(deskIn)deskPose=paused?1:smooth(.96,.16,dTop/vh);
 const rect=lab.getBoundingClientRect();
 if(rect.bottom>0&&rect.top<vh){
  const pose=paused||projects.open?1:smooth(.94,.33,rect.top/vh);
  computer.style.setProperty('--open',(-64*(1-pose))+'deg')
 }
 if(!paused){
  for(let node of rolls){
    let z=node.offsetTop-y;
    if(z<vh+100&&z>-node.offsetHeight){
     let f=smooth(vh,vh*.43,z);
     node.style.setProperty('--lift',(32*(1-f))+'px')
    }
  }
 }
 cross.setAttribute('aria-label',p<.75?'Cross to validation':lastPoint<4?'Next checkpoint':'Go to the decision room');
 redraw()
}
function measure(){
 viewH=innerHeight;homeEnd=home.offsetHeight;span=Math.max(1,homeEnd-screenEl.offsetHeight);
 home.style.top=-span+'px';if(rmarks.parentNode!==ridge)ridge.appendChild(rmarks);
 mapTop=$('#map').getBoundingClientRect().top+scrollY;route.size();routeMarkers();
 workStart=night.offsetTop;workEnd=workStart+night.offsetHeight;contactStart=contact.offsetTop;
 [morning,evening,table,blizzard,breeze].forEach(a=>a.size());
 flow();
}
// Combine wheel and touch events into one layout update for each frame.
let queued=false;
function scheduleFlow(){
 if(queued)return;
 queued=true;
 requestAnimationFrame(()=>{queued=false;flow()})
}
window.addEventListener('scroll',scheduleFlow,{passive:true});window.addEventListener('resize',measure);
document.fonts.ready.then(measure);
function go(y,duration=850){
 const id=++stopSeek;
 let start=scrollY,dist=y-start,begin;
 if(paused||Math.abs(dist)<3){scrollTo(0,y);flow();return}
 function tick(t){
  if(id!==stopSeek)return;
  if(begin===undefined)begin=t;
  let v=clamp((t-begin)/duration);
  const eased=v*v*v*(10+v*(6*v-15));
  scrollTo(0,start+dist*eased);
  if(v<1)requestAnimationFrame(tick);else flow()
 }
 requestAnimationFrame(tick)
}
function jump(hash){
 if(hash==='#control'){go(span,2000);return}
 const node=document.getElementById(hash.slice(1));if(!node)return;
 let to=node===home?0:node===contact?contact.offsetTop:node.getBoundingClientRect().top+scrollY-mast.offsetHeight+1;
 if(Math.abs(to-scrollY)>viewH*2.04&&!paused){
  // A turn of the paper hides fast scrolling through unrelated chapters.
  let mask=document.createElement('div');mask.className='passage';
  document.body.appendChild(mask);
  const down=to>scrollY;
  let offset=down?104:-104;
  const id=++stopSeek;
  const a=animate(mask,[{transform:'translateY('+offset+'%) rotateX(-9deg)'},{transform:'translateY(0) rotateX(0deg)'}],380,'cubic-bezier(.53,.02,.36,1)');
  const finish=()=>{mask.remove()};
  a.oncancel=finish;
  a.onfinish=()=>{
   if(stopSeek===id){scrollTo(0,Math.max(0,to));flow()}
   const v=animate(mask,[{transform:'translateY(0)'},{transform:'translateY('+(-offset)+'%)'}],490);
   if(v){v.onfinish=finish;v.oncancel=finish}else finish();
  };return
 }
 go(Math.max(0,to),clamp(Math.abs(to-scrollY)/1.5,760,1350));
}
for(let k of ['wheel','touchstart','pointerdown'])addEventListener(k,()=>stopSeek++,{passive:true});
addEventListener('keydown',e=>{if(['ArrowDown','ArrowUp','PageDown','PageUp','Home','End',' '].includes(e.key))stopSeek++});
$$('.steps button').forEach((b,i)=>b.onclick=()=>pointAt(i));
cross.onclick=()=>progress<.75?jump('#control'):lastPoint===4?jump('#decision'):pointAt(lastPoint+1);
$$('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{
 if(e.ctrlKey||e.metaKey||e.altKey||e.shiftKey)return;
 e.preventDefault();const dest=a.getAttribute('href');
 if(a.id==='laptop'){launchProjects();return}
 if(projects.open){closeDialog(projects);return}
 if(indexDialog.open)indexDialog.close();
 jump(dest);
 let target=dest==='#control'?home:$(dest);
 target.setAttribute('tabindex','-1');target.focus({preventScroll:true});
}));
if('IntersectionObserver' in window){
 const reveal=new IntersectionObserver(entries=>{for(let entry of entries)if(entry.isIntersecting){entry.target.classList.add('seen');reveal.unobserve(entry.target)}},{rootMargin:'0px 0px 1% 0px'});
 $$('.reveal').forEach(n=>reveal.observe(n));document.body.classList.add('alive');
}
$('#menuToggle').onclick=()=>{
 indexDialog.showModal();indexDialog.scrollTop=0;
 animate(indexDialog,[{clipPath:'inset(0 0 100% 0)'},{clipPath:'inset(0 0 0% 0)'}],560);enter($('#contents'))
};
let closing=false;
function closeDialog(d){
 if(closing)return;
 const finish=()=>{d.close();closing=false;redraw()};
 if(d===story)$('#paper').abortTurn?.();
 for(const animation of d.getAnimations())if(animation.playState==='running'&&animation.effect?.getComputedTiming().endTime!==Infinity)animation.finish();
 let anim=d===indexDialog?animate(d,[{opacity:1},{opacity:0,transform:'translateY(14px)'}],230):portal(openedAt,d,true);
 if(anim){closing=true;anim.onfinish=finish;anim.oncancel=finish}else finish()
}
$$('dialog').forEach(d=>{
 $('.close',d).onclick=()=>closeDialog(d);
 d.addEventListener('cancel',e=>{e.preventDefault();closeDialog(d)});
 d.addEventListener('close',()=>{if(d===projects){
   $('#innovation').insertBefore(lab,$('#innovation .return'));
   measure()
  }
  if(d!==indexDialog)openedAt?.focus({preventScroll:true});redraw()});
});
const titles=['The same error <em>turned up again.</em>','One failure. <em>Two blocked checks.</em>','Three apps. <em>One brief.</em>'];
const shortText=['I compared the migration steps and the point of failure across environments. Product Engineering accepted the pattern for formal tracking.','I logged 17 checks on day one. When an invoice wouldn’t save, I had to explain why two more tests would have to wait.','A meeting could move in my calendar while the reason sat in a Teams chat. I wanted everything I needed for the next call on one page.'];
const lessons=['One record for the recurring defect.','Create → Route → Approve','Two teams now use the workflow.'];
 
function openStory(i,button){
 stopSeek++;
 const c=cases[i],prev=activeIndex,orig=order.indexOf(i),next=order[(orig+1)%3];
 const sheet=$('#paper');sheet.abortTurn?.();
 const old=$('#heroArt .printwrap')?.cloneNode(true);
 activeIndex=i;story.dataset.page=orig+1;
 if(button)openedAt=button;
 $('#storyNo').textContent=two(orig+1)+' / 03';
 $('#heroArt').innerHTML='<div class="printwrap">'+artHTML(i)+'<h3>'+c.title+'</h3><p>'+c.sector+'</p></div>';
 $('#reading').innerHTML='<div class="kicker">Decision &nbsp; / &nbsp; '+['Escalation','Validation','Planning'][i]+'</div><h2 id="case-title">'+titles[i]+'</h2><p>'+shortText[i]+'</p><p class="lesson">'+lessons[i]+'</p><button class="forward" id="inDepth" aria-expanded="false">Read full story ↓</button><div id="fullCase" hidden><h4>What was at stake</h4><p>'+c.challenge+'</p><h4>What I did</h4><p>'+c.responsibility+'</p><h4>The result</h4><p>'+c.outcome+'</p><h4>What I took with me</h4><p>'+c.lesson+'</p><button class="pager"><span>Next</span><span>'+cases[next].title+' →</span></button></div>';
 $('#fullCase').setAttribute('aria-label','Full case study');
 $('#inDepth').setAttribute('aria-controls','fullCase');
 $('#inDepth').onclick=()=>{
  const part=$('#fullCase'),b=$('#inDepth');part.hidden=!part.hidden;
  b.setAttribute('aria-expanded',!part.hidden);b.textContent=part.hidden?'Read full story ↓':'Hide full story ↑';
  if(!part.hidden){enter(part);story.scrollTo({top:story.scrollTop+b.getBoundingClientRect().top-$('.storybar').offsetHeight-20,behavior:paused?'instant':'smooth'})}
 };
 $('.pager').onclick=()=>openStory(next);
 if(!story.open)story.showModal();
 story.scrollTop=0;
 $('.storybar .close').textContent=openedAt?.id==='book'?'← Back to desk':'← Back';
 if(button){portal(button,story);$('.close',story).focus({preventScroll:true})}
 else $('#turnPage').focus({preventScroll:true});
 const backwards=prev!==-1 && ((order.indexOf(prev)-orig+3)%3===1);
 if(!button&&old&&!paused&&innerWidth>780&&!backwards){
  old.classList.add('outgoing');old.setAttribute('aria-hidden','true');$('#heroArt').appendChild(old);
  animate(old,[{opacity:1},{opacity:1,offset:.55},{opacity:0,offset:.89},{opacity:0}],930,'linear');
 }
 flipSheet(sheet,!!button,prev,i,()=>old?.remove(),backwards);redraw()
}
function turn(step){openStory(order[(order.indexOf(activeIndex)+step+3)%3])}
let swipeStart;
story.addEventListener('touchstart',e=>{swipeStart=e.touches.length===1?[e.touches[0].clientX,e.touches[0].clientY]:null},{passive:true});
story.addEventListener('touchend',e=>{
 if(!swipeStart||!e.changedTouches[0])return;
 const dx=e.changedTouches[0].clientX-swipeStart[0],dy=e.changedTouches[0].clientY-swipeStart[1];swipeStart=null;
 if(abs(dx)>80&&abs(dx)>abs(dy)*2.4)turn(dx<0?1:-1)
},{passive:true});
$('#turnPage').onclick=()=>turn(1);
story.addEventListener('keydown',e=>{if(['ArrowRight','ArrowLeft'].includes(e.key))turn(e.key==='ArrowRight'?1:-1)});
$$('[data-case]').forEach(b=>b.onclick=()=>openStory(+b.dataset.case,b));
function answer(value){
 verdict=1;quiz.classList.add('solved');
 $('#feedback').textContent=value===1?'That’s how I recorded it.':value===3?'Two of those tests never ran.':'My decision';
 $('#pick').hidden=true;$('#explanation').hidden=false;$('#again').hidden=false;
 $('#solve').textContent='Open my notes ↗';
 $('#solve').focus({preventScroll:true});
 enter($('#explanation'));measure();
}
$$('[data-answer]').forEach(b=>b.onclick=()=>answer(+b.dataset.answer));
$('#solve').onclick=e=>verdict?openStory(1,e.currentTarget):answer(0);
$('#again').onclick=()=>{
 verdict=0;quiz.classList.remove('solved');
 $('#pick').hidden=false;$('#explanation').hidden=true;$('#again').hidden=true;
 $('#solve').textContent='My answer →';$('[data-answer]').focus({preventScroll:true});measure()
};
$('#book').onclick=e=>openStory(1,e.currentTarget);
$('#camera').onclick=e=>{openedAt=e.currentTarget;showPhoto(0);portal(openedAt,gallery)};
function launchProjects(){
 openedAt=$('#laptop');$('#workspace').appendChild(lab);projects.showModal();projects.scrollTop=0;lab.classList.add('seen');
 computer.style.setProperty('--open','0deg');
 portal(openedAt,projects);
}
let milestone=2;
function career(i){
 milestone=i;route.select(i);
 active($$('.stations button')[i],'.stations button');
 $$('.journey article').forEach((a,j)=>{a.hidden=j!==i;if(i===j)enter(a)});
 $('#nextStop').textContent=i===3?'Back to Jio ↺':'Next stop →';measure()
}
$$('.stations button').forEach((b,i)=>b.onclick=()=>career(i));
$('#nextStop').onclick=()=>career((milestone+1)%4);
$$('details').forEach(d=>d.addEventListener('toggle',()=>{measure()}));
let selectedNote=0;
$$('.results button').forEach((b,i)=>b.onclick=()=>{
 active(b,'.results button');selectedNote=i;
 const [label,title,body,link]=proof[i];
 $('#noteNo').textContent=label;$('#noteTitle').textContent=title;$('#noteBody').textContent=body;$('#noteLink').textContent=link+' ↗';
 enter($('.fieldnote'));measure();
 if(innerWidth<=780&&$('.fieldnote').getBoundingClientRect().bottom>innerHeight-10){
  go($('.results').getBoundingClientRect().top+scrollY-mast.offsetHeight-22,560)
 }
});
$('#noteLink').onclick=()=>{
 const dest=proof[selectedNote][4];
 if(typeof dest==='number'){openStory(dest,$('#noteLink'));return}
 if(dest==='experience')career(2);
 if(dest==='innovation'){
   active($('[data-idea="0"]'),'[data-idea]');$('#brief').hidden=false;$('#radar').hidden=true;
   switchBrief(0);
 }
 jump('#'+dest);
 const focusTarget=dest==='experience'?$('.stations [aria-pressed=true]'):$('[data-idea="0"]');
 focusTarget.focus({preventScroll:true});
};
const sky=['Storm','Light snow','Clear'];
function showWeather(){
 const b=$('.snow');$('span',b).textContent=sky[weather];
 b.title='Change snowfall to '+sky[(weather+1)%3].toLowerCase();
 b.setAttribute('aria-label','Weather, '+sky[weather]+'. '+b.title);redraw()
}
$('.snow').onclick=()=>{weather=(weather+1)%3;showWeather()};showWeather();
function showPhoto(i){
 photoIndex=(i+2)%2;
 let b=$$('[data-photo]')[photoIndex],img=$('img',b);
 if(!gallery.open)gallery.showModal();
 $('#photoName').textContent=$('span',b).firstChild.textContent;$('#photoNum').textContent=two(photoIndex+1)+' / 02';
 $('#bigPhoto').src=img.src;$('#bigPhoto').alt=img.alt;enter($('#bigPhoto'));
}
$$('[data-photo]').forEach((b,i)=>b.onclick=()=>{openedAt=b;showPhoto(i);portal(b,gallery)});
$$('.switch button').forEach((b,i)=>b.onclick=()=>showPhoto(photoIndex+(i?1:-1)));
gallery.onkeydown=e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight')showPhoto(photoIndex+1)};
const scenarios=[
 ['Access after a change to single sign-on','Have a business user sign in to the test environment.','Confirm the user can sign in and reach their usual workspace.'],
 ['A change to invoice validation','Create a test invoice before checking routing and approval.','Record the invoice ID or the exact point where the save failed.'],
 ['Search after an environment refresh','Confirm that indexing has finished, then search for a known record.','Check the matching record opens and the expected fields are present.']
];
function risk(i){
 let s=scenarios[i];active($$('[data-risk]')[i],'[data-risk]');
 if($('#recommendation')){
   active(null,'[data-result]');$('#recommendation').textContent='';
 }
 $('#validation').innerHTML='<dt>Area to review</dt><dd>'+s[0]+'</dd><dt>Suggested check</dt><dd>'+s[1]+'</dd><dt>Evidence to collect</dt><dd>'+s[2]+'</dd>';enter($('#validation'));measure()
}
$$('[data-risk]').forEach((b,i)=>b.onclick=()=>risk(i));
$$('[data-idea]').forEach((b,i)=>b.onclick=()=>{
 active(b,'[data-idea]');$('#brief').hidden=!!i;$('#radar').hidden=!i;measure();
 enter(i?$('#radar'):$('#brief'));
 if(projects.open&&innerWidth<=780)projects.scrollTo({top:projects.scrollTop+computer.getBoundingClientRect().top-mast.offsetHeight-16,behavior:paused?'instant':'smooth'});
 else if(innerWidth<=780)go($('.notebook').getBoundingClientRect().top+scrollY-mast.offsetHeight-24,630)
});
function switchBrief(i){
 active($$('[data-view]')[i],'[data-view]');$$('#brief dl').forEach((dl,k)=>dl.hidden=k!==i);$('#summarise').textContent=i?'View original messages ←':'Build the brief →';
 const blocks=$$('#brief dl:not([hidden]) dd');
 blocks.forEach((el,n)=>{
   for(const item of [el.previousElementSibling,el]){
     let a=animate(item,[{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'translateY(0)'}],450);
     if(a)a.effect.updateTiming({delay:78*n,fill:'backwards'});
   }
 });
 measure();
}
$$('[data-view]').forEach((b,i)=>b.onclick=()=>switchBrief(i));$('#summarise').onclick=()=>switchBrief(+!$('#brief dl').hidden);
risk(0);measure();table.draw(0,0,0,1,0);
if('ResizeObserver' in window){let box=new ResizeObserver(measure);box.observe($('main'))}
addEventListener('load',()=>{measure();let c=cases.findIndex(c=>'#case-'+c.id===location.hash);if(c>=0)openStory(c,$('[data-case="'+c+'"]'));else if(location.hash==='#control')jump('#control')});
