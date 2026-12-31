'use strict';
// Cut-paper mountain relief. A projected height field is painted as inked
// cross sections. The path and marker anchors use the same world coordinates.
function relief(el) {
 const cv=el.querySelector('canvas'),g=cv.getContext('2d'),pins=[...el.querySelectorAll('button')];
 const nodes=[[-.81,.24],[-.31,-.04],[.21,.11],[.758,-.175]];
 const {exp,hypot}=Math;
 const peaks=[...nodes,[-.62,-.23],[.08,-.33],[.48,-.32],[.8,.07],[-.17,.05],[.32,.25]];
 const heights=[.239,.436,.592,.74,.304,.377,.451,.39,.264,.341];
 function mountain(x,z){
  const X=x+.021*sin(z*21+3*x)+.012*cos(z*46-5*x),Z=z+.024*cos(x*23-z*5)+.009*sin(x*61+z*25);
  let h=0;
  for(let j=0;j<peaks.length;j++){
   const [a,b]=peaks[j];
   const d=hypot((X-a)*.9,Z-b);
   h=Math.max(h,heights[j]*exp(-d*(j<4?3.46:4.4)));
  }
  const ice=.044*(abs(sin(18*x-8*z+1.5*sin(z*11)))*cos(z*24-x*3))+.021*sin(x*39+sin(11*z))*cos(z*33)+.011*sin(z*77+sin(x*69))+.006*cos(131*x-98*z);
  return Math.max(0,(.055+.053*x+h+ice)*smooth(1.073,.88,abs(x)+.027*sin(z*32))*smooth(.607,.295,abs(z)+.04*cos(18*x)));
 }
 const cols=146,rows=70;
 const grid=Array.from({length:rows+1},(_,r)=>Array.from({length:cols+1},(_,j)=>{
   const x=2.14*(j/cols-.5),z=1.25*(r/rows-.5);
   return [x,mountain(x,z),z]
 }));
 const track=[];
 for(let j=0;j<=180;j++){
    const i=Math.min(2,Math.floor(j/60)),u=j/60-i;
    const x=mix(nodes[i][0],nodes[i+1][0],u)+.036*sin(u*PI*2),z=mix(nodes[i][1],nodes[i+1][1],u)+.065*sin(3*PI*u);
    track.push([x,mountain(x,z)+.018,z]);
 }
 // Smooth just the path so the line bridges small notches in the terrain.
 const profile=track.map(p=>p[1]);
 track.forEach((p,i)=>{if(i%60&&i>2&&i<178)p[1]=(profile[i-2]+2*profile[i-1]+3*profile[i]+2*profile[i+1]+profile[i+2])/9});
 const cache=document.createElement('canvas'),ctx=cache.getContext('2d');
 let width,height,prev=-50,stage=2,tween=2,turn=-1,angle=.12,lastAngle=0,paint=-1,dpr=1;
 function size(){
   width=el.clientWidth;height=el.clientHeight;
   dpr=Math.min(devicePixelRatio||1,2,1320/Math.max(width,1));
   const w=Math.round(width*dpr),h=Math.round(height*dpr);
   if(cv.width!==w||cv.height!==h){
    cv.width=cache.width=w;cv.height=cache.height=h;
    g.setTransform(dpr,0,0,dpr,0,0);ctx.setTransform(dpr,0,0,dpr,0,0);paint=-1;turn=-1;
    // Reproject offscreen labels too when viewport orientation changes.
    render(Math.max(0,prev),1,0,true)
   }
 }
 function select(i){stage=i;paint=-1}
 function landscape(project){
  ctx.clearRect(0,0,width,height);
  const sun=ctx.createRadialGradient(width*.67,height*.35,0,width*.67,height*.35,height*.355);
  sun.addColorStop(0,'#edbb74a0');sun.addColorStop(.57,'#efc38758');sun.addColorStop(1,'#ffdda900');
  ctx.fillStyle=sun;ctx.fillRect(0,0,width,height);
  const surface=grid.map(row=>row.map(project));
  const path=(points)=>{
   ctx.beginPath();ctx.moveTo(...points[0]);
   for(let i=1;i<points.length;i++)ctx.lineTo(...points[i])
  };
  ctx.lineJoin='round';
  // Layers face the light on their western edge. Slopes on the other side
  // receive blue hatching. Every sixth cut is a darker contour.
  for(let r=1;r<rows;r++){
    const top=surface[r],prior=surface[r-1],z=r/rows;
    let ink=ctx.createLinearGradient(0,0,0,height);
    ink.addColorStop(.18,'#fff9e8');ink.addColorStop(.4,'#f9ecce');ink.addColorStop(.7,'#b8c4c4');ink.addColorStop(1,'#fff0d9');
    path(prior);for(let j=cols;j>=0;j--)ctx.lineTo(...top[j]);ctx.closePath();
    ctx.fillStyle=ink;ctx.fill();ctx.strokeStyle=ink;ctx.lineWidth=1;ctx.stroke();
    ctx.globalAlpha=.93*smooth(0,.13,z)*(1-smooth(.78,1,z));
    for(let level=0;level<3;level++){
     ctx.beginPath();
     for(let j=0;j<cols;j++){
       let h=grid[r][j][1],slope=(h-grid[r][j+1][1])*45+(grid[r-1][j][1]-h)*13;
       if((slope>.66?2:slope>.16?1:0)!==level||h<.025)continue;
       ctx.moveTo(...prior[j]);ctx.lineTo(...prior[j+1]);ctx.lineTo(...top[j+1]);ctx.lineTo(...top[j]);ctx.closePath();
     }
     ctx.fillStyle=['#fff7e779','#42617ca1','#123252e5'][level];ctx.fill();
    }
    path(top);ctx.strokeStyle=r%6?'#18375456':'#162d49b5';ctx.lineWidth=r%6?.52:.86;ctx.stroke();
    ctx.globalAlpha=1;
  }
  // Feather the cut edges into the paper.
  ctx.globalCompositeOperation='destination-in';
  let edge=ctx.createLinearGradient(0,0,0,height);
  edge.addColorStop(.58,'black');edge.addColorStop(.91,'transparent');
  ctx.fillStyle=edge;ctx.fillRect(0,0,width,height);
  edge=ctx.createLinearGradient(0,0,width,0);
  edge.addColorStop(.012,'transparent');edge.addColorStop(.163,'black');edge.addColorStop(.83,'black');edge.addColorStop(.996,'transparent');
  ctx.fillStyle=edge;ctx.fillRect(0,0,width,height);
  ctx.globalCompositeOperation='source-over'
 }
 function render(t,focus,dx,fixed){
   if(!width||!height)return;
   let target=.07-.119*dx+.084*(stage-1.5)+.037*sin(t*.51);
   if(fixed){tween=stage;angle=.07+.084*(stage-1.5);focus=1}
   else{let rate=1-exp(-Math.min(.064,Math.max(0,t-prev))*5.9);angle+=(target-angle)*rate;tween+=(stage-tween)*rate}
   prev=t;
   const pick=Math.round(tween*120);
   let rebuild=abs(lastAngle-angle)>.0028||abs(turn-focus)>.003;
   if(paint===pick&&!rebuild)return;
   if(rebuild){lastAngle=angle;turn=focus}
   paint=pick;
   const c=cos(lastAngle),s=sin(lastAngle),tilt=.465-.135*(1-turn),sy=cos(tilt),cy=sin(tilt);
   function project([x,h,z]){
     h*=.61+.39*turn;
     const a=c*x+s*z,b=c*z-s*x,k=4.6/(4.6-b*sy-h*cy);
     return [width*(.50+.411*a*k),height*(.699+.535*(cy*b-sy*h)*k)]
   }
   if(rebuild)landscape(project);
   g.clearRect(0,0,width,height);g.drawImage(cache,0,0,width,height);
   g.save();g.lineJoin='round';g.lineCap='round';
   let route=track.map(project),idx=clamp(pick*.5,0,180);
   function line(n){
     g.beginPath();g.moveTo(...route[0]);for(let i=1;i<=n;i++)g.lineTo(...route[i])
   }
   line(180);g.strokeStyle='#fff5dff0';g.lineWidth=width<440?4:5.6;g.stroke();
   g.setLineDash([3,5]);g.strokeStyle='#943d26';g.lineWidth=1.8;g.stroke();g.setLineDash([]);
   line(idx);g.strokeStyle='#b53316';g.lineWidth=width<440?2.2:3.15;g.stroke();
   pins.forEach((pin,i)=>{
     const [x,y]=route[i*60];
     pin.style.transform='translate3d('+x+'px,'+(y-13)+'px,0) translate(-50%,-100%)';
     g.fillStyle='#9e2e18';g.strokeStyle='#fffbee';g.lineWidth=2;
     g.beginPath();g.arc(x,y,5,0,2*PI);g.fill();g.stroke()
   });
   const [x,y]=route[Math.round(idx)];
   g.beginPath();g.arc(x,y,8,0,2*PI);g.strokeStyle='#ab3118';g.stroke();g.restore();
 }
 return {size,render,select}
}
// Turn a flexible sheet around the spine. Its cross-section is a line of
// short hinged segments. The outer edge trails the spine during the turn.
function flipSheet(sheet,opening,prev,next,cb,backwards=false){
 if(sheet.abortTurn)sheet.abortTurn();
 if(paused){cb();return}
 const rect={width:sheet.parentNode.offsetWidth,height:sheet.parentNode.offsetHeight},mobile=innerWidth<=780;
 const half=mobile?rect.width:rect.width/2,H=Math.min(rect.height,innerHeight),W=half*(mobile?1:2),O=mobile?0:half;
 const reverse=!opening&&backwards&&!mobile;
 const frontPage=reverse?next:prev,illustration=opening?next:(mobile||reverse?prev:next);
 let ratio=Math.min(devicePixelRatio,1.6),pad=half*.38;
 sheet.width=(W+2*pad)*ratio;sheet.height=(H+2*pad)*ratio;
 Object.assign(sheet.style,{width:(W+2*pad)+'px',height:(H+2*pad)+'px',left:-pad+'px',top:-pad+'px',display:'block'});
 let g=sheet.getContext('2d');g.setTransform(ratio,0,0,ratio,pad*ratio,pad*ratio);
 const texture=(back)=>{
  let cv=document.createElement('canvas'),ctx=cv.getContext('2d');
  cv.width=800;cv.height=Math.round(800*H/half);let h=cv.height;
  let cover=opening&&!back;
  const ground=ctx.createLinearGradient(0,0,800,0);
  const stops=cover?['#731e10','#9f301e','#892513']:back?['#fffdf6','#fffaf1','#ecd9bf']:['#e4c8aa','#fffaf2','#fffcf4'];
  for(let j=0;j<3;j++)ground.addColorStop([0,.52,1][j],stops[j]);
  ctx.fillStyle=ground;ctx.fillRect(0,0,800,h);
  ctx.fillStyle=cover?'#ffe29b1b':'#79501b14';
  let state=171;for(let i=0;i<3200;i++){
    state=state*16807%2147483647;
    ctx.fillRect(state%800,(state>>>6)%h,1+(state%4),1)
  }
  if(cover){
   ctx.strokeStyle=ctx.fillStyle='#ebc994';ctx.lineWidth=2;
   ctx.strokeRect(29,29,742,h-58);ctx.strokeRect(38,38,724,h-76);
   ctx.beginPath();ctx.moveTo(315,h*.49-103);ctx.lineTo(376,h*.49-159);ctx.lineTo(402,h*.49-130);ctx.lineTo(427,h*.49-177);ctx.lineTo(489,h*.49-103);ctx.stroke();
   ctx.textAlign='center';ctx.font='italic 76px Display,serif';ctx.fillText('Arshad Khan',400,h*.49);
   ctx.font='bold 19px Sans';ctx.fillText('D E C I S I O N    N O T E S',400,h*.49+71);
  }else if(back||mobile){
   if(printSheet.naturalWidth){
    let sw=printSheet.naturalWidth/3,sh=printSheet.naturalHeight/3;
    ctx.drawImage(printSheet,sw*illustration+1,sh*2+1,sw-2,sh-2,50,h*.45-233,700,466);
   }
   ctx.fillStyle='#162336';ctx.textAlign='center';ctx.font='48px Display,serif';ctx.fillText(cases[illustration].title,400,h*.45+310,715)
  }else{
   let y=h*.20;
   ctx.fillStyle='#9e2c17';ctx.font='bold 18px Sans';ctx.fillText('DECISION     /     '+['ESCALATION','VALIDATION','PLANNING'][frontPage],77,y);
   let title=titles[frontPage].replace('</em>','').split('<em>');
   y+=124;ctx.fillStyle='#142035';ctx.font='71px Display,serif';ctx.fillText(title[0],77,y,660);
   y+=87;ctx.fillStyle='#9e2c17';ctx.font='italic 72px Display,serif';ctx.fillText(title[1],77,y,660);
   y+=89;ctx.fillStyle='#142035';ctx.font='29px Sans';let line='';
   for(let word of shortText[frontPage].split(' ')){
    if(ctx.measureText(line+word).width>639){ctx.fillText(line,77,y);line='';y+=41}line+=word+' ';
   }
   ctx.fillText(line,77,y);ctx.font='bold 26px Sans';ctx.fillText(lessons[frontPage],77,y+79,650);
  }
  return cv
 };
 const front=texture(false),rear=texture(true);
 let job,t0=null,done=false;
 const cancel=()=>{if(done)return;done=true;cancelAnimationFrame(job);sheet.style.display='none';sheet.abortTurn=null;cb()};
 sheet.abortTurn=cancel;
 function step(t){
  t0??=t;
  let p=clamp((t-t0)/(opening?1040:930)),turn=smooth(0,1,p),u=reverse?1-turn:turn;
  if(p>=1||paused){cancel();return}
  g.clearRect(-pad,-pad,W+pad*2,H+pad*2);
  let bend=sin(PI*u),L=mobile?96:156,verts=[[O,0,H]],x=0,z=0;
  for(let j=1;j<=L;j++){
   let v=j/L,ang=PI*u+(opening?.051:.97)*bend*(.50-v+.26*sin(PI*v));
   x+=half*cos(ang)/L;z+=half*sin(ang)/L;
   let k=(5.7*half)/(5.7*half-z);
   verts.push([O+(x+(mobile?-.09*z:0))*k,H*(1-k)/2+.056*z*v-.052*bend*v*v*half,H*k]);
  }
  let ix=verts[L][0];g.save();
  const spread=half*(.033+.23*bend),shadeX=ix+half*.125*bend;
  let sg=g.createLinearGradient(shadeX-spread,0,shadeX+spread,0);
  sg.addColorStop(0,'#592c0a00');sg.addColorStop(.5,'#3516025f');sg.addColorStop(1,'#592c0a00');
  g.globalAlpha=sqrt(bend);g.fillStyle=sg;g.fillRect(shadeX-spread,0,2*spread,H);g.restore();
  // Hide seams where neighbouring strips share a sloped edge.
  g.imageSmoothingEnabled=true;
  const draw=j=>{
   let [a,y,h]=verts[j],[b,ny,nh]=verts[j+1],f=b>a,tx=f?front:rear;
   if(mobile&&!f)return;
   let sx=(f?j:L-j-1)*800/L,dx=Math.min(a,b),dw=abs(b-a)+.87;
   g.drawImage(tx,sx,0,800/L,tx.height,dx,y,dw,h);
   const edge=1-clamp(abs(a-b)*L/half);
   const shade=(.026+.31*edge+.055*cos(PI*j/L))*bend;
   g.fillStyle='rgba(57,29,14,'+Math.max(0,shade)+')';
   g.fillRect(dx,y,dw,h)
  };
  for(let j=0;j<L;j++)draw(j);
  job=requestAnimationFrame(step);
 }
 job=requestAnimationFrame(step)
}
const printSheet=new Image();
// Each portal starts at the corresponding object on the desk. The dialog is
// composited above the photographic layer so the same motion works offline.
const targets={book:[.198,.808,.29,.172,-7,56],laptop:[.583,.49,.286,.307,2,6],camera:[.848,.646,.065,.10,0,0]};
function portal(btn,d,back=false){
 if(paused||!btn)return;
 const location=targets[btn.id];
 let r=btn.getBoundingClientRect(),x=r.left+r.width*.5,y=r.top+r.height*.5,sx=.26,sy=.26,spin=-6,rot=30;
 if(location){
  const [a,b,u,v,R,T]=location,deskBox=room.getBoundingClientRect();
  x=deskBox.left+deskBox.width*a;y=deskBox.top+deskBox.height*b;
  sx=deskBox.width*u/innerWidth;sy=deskBox.height*v/innerHeight;spin=R;rot=T;
 }
 const dx=x-innerWidth/2,dy=y-innerHeight/2,from='translate3d('+dx+'px,'+dy+'px,0) rotateZ('+spin+'deg) perspective(1500px) rotateX('+rot+'deg) scale('+sx+','+sy+')';
 const style0={transform:from,opacity:0,borderRadius:btn.id==='camera'?'50%':'12px'};
 const style1={transform:'translate3d('+(dx*.71)+'px,'+(dy*.71)+'px,0) rotateZ('+(spin*.7)+'deg) perspective(1500px) rotateX('+(rot*.68)+'deg) scale('+(sx+.16)+','+(sy+.16)+')',opacity:1,borderRadius:btn.id==='camera'?'40%':'18px',offset:back?.66:.34};
 const end={transform:'translate3d(0px,0px,0) rotateZ(0deg) perspective(1500px) rotateX(0deg) scale(1,1)',opacity:1,borderRadius:'0px'};
 const dur=back?480:760;
 if(location){
   const node=$('#desk'),bb=node.getBoundingClientRect();
   const z=[{transform:'scale(1)',transformOrigin:(x-bb.x)+'px '+(y-bb.y)+'px'},{transform:'scale('+(btn.id==='camera'?1.82:1.32)+')',transformOrigin:(x-bb.x)+'px '+(y-bb.y)+'px'}];
   animate(node,back?z.reverse():z,dur,'cubic-bezier(.46,0,.26,1)');
 }
 if(btn.id==='camera')animate(d,back?[{clipPath:'circle(82% at 50% 50%)'},{clipPath:'circle(15% at 50% 50%)'}]:[{clipPath:'circle(15% at 50% 50%)'},{clipPath:'circle(82% at 50% 50%)'}],dur);
 return animate(d,back?[end,style1,style0]:[style0,style1,end],dur,'cubic-bezier(.4,0,.2,1)');
}
// Match the rope position in the ridge photograph after its cover crop.
const routePts=[[.665,.88],[.745,.786],[.806,.688],[.763,.572],[.79,.477]];
function routeMarkers(){
 const image=document.querySelector('#ridge img'),bw=image.offsetWidth,bh=image.offsetHeight;
 const k=Math.max(bw/1586,bh/992),w=1586*k,h=992*k;
 const [ax,ay]=getComputedStyle(image).objectPosition.split(' ').map(n=>parseFloat(n)*.01);
 let at=i=>[routePts[i][0]*w+(bw-w)*ax,routePts[i][1]*h+(bh-h)*ay+image.offsetTop];
 const marks=[...document.querySelectorAll('.routemark i')];
 for(let i=0;i<5;i++){
  let [x,y]=at(i);
  marks[i].style.left=x+'px';marks[i].style.top=y+'px';
  marks[i].classList.toggle('current',i===lastPoint)
 }
}
