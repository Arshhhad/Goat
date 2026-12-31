/* Perspective projection with a movable eye, rounded box meshes, projected
 * pips, highlights and plane shadows. Units are local to the table. */
function makeTable(el){
 const cv=el.querySelector('canvas'),ctx=cv.getContext('2d'),hand=el.querySelector('img');
 let w=0,h=0;
 function size(){
  w=el.clientWidth;h=el.clientHeight;
  const r=Math.min(devicePixelRatio||1,2,1760/Math.max(w,h));
  if(cv.width!==Math.round(w*r)||cv.height!==Math.round(h*r)){cv.width=Math.round(w*r);cv.height=Math.round(h*r)}
  ctx.setTransform(cv.width/800,0,0,cv.height/660,0,0);
 }
 const grain=document.createElement('canvas');grain.width=grain.height=200;
 let g=grain.getContext('2d'),seed=77;const rand=()=>((seed=16807*seed%2147483647)/2147483647);
 for(let i=0;i<6900;i++){
   g.fillStyle=rand()<.61?'#fff3d5':'#061a32';
   g.globalAlpha=rand()*.7;g.fillRect(rand()*200,rand()*200,rand()*2+.7,rand()*2+.5)
 }
 const pattern=ctx.createPattern(grain,'repeat');
 function draw(t,px,py,u,shown){
  if(w===0)return;
  ctx.clearRect(0,0,800,660);
  // Pull the eye back to keep the fallen piece in the composition.
  const pull=smooth(.08,.8,shown),zoom=1-.202*pull;
  const yaw=-.28+sin(t*.64)*.042+px*.104+.35*(1-u)+.093*pull,a=cos(yaw),b=sin(yaw);
  const tilt=.128+.031*sin(t*.6)+py*.05+.14*(1-u),c=cos(tilt),d=sin(tilt);
  function proj(x,y,z){
   const X=x*a+z*b,Z=-x*b+z*a,dy=y-146;
   const k=1540/(1540-Z*c-dy*d);
   return [396+pull*123+X*k*zoom,417+pull*19-(dy*c-Z*d)*k*zoom]
  }
  function face(points,color,stripe=false,line=''){
   ctx.beginPath();ctx.moveTo(...points[0]);for(let p of points.slice(1))ctx.lineTo(...p);ctx.closePath();
   ctx.fillStyle=color;ctx.fill();
   if(stripe){ctx.fillStyle=pattern;ctx.globalAlpha=.43;ctx.fill();ctx.globalAlpha=1}
   if(line){ctx.strokeStyle=line;ctx.lineWidth=1.6;ctx.stroke()}
  }
  const r=.168+.061*sin(t*1.23)+.013*sin(2*t)+.051*px;
  // The hand releases the tile just past its balance point. The lower
  // left edge stays planted during the fall and the short rebound.
  const easeOut=smooth(.0,.24,shown);
  const tau=clamp((shown-.24)/.543);
  const fall=(.27*tau+.73*tau*tau);
  const bounce=.056*sin(PI*clamp((shown-.783)/.133))+.012*sin(PI*clamp((shown-.916)/.084));
  const roll=mix(mix(-.24,r,u),-.22,easeOut)*(1-fall)-fall*PI/2+bounce;
  const tiles=[-231,-10,205].map((x,i)=>{
   if(i===0&&roll<0)x+=54*(cos(roll)-1);
   let rot=i===0?roll:.009*sin(t*1.05+i)*(1-shown),ct=cos(rot),st=sin(rot),sp=sin(.18*i+.047*sin(t+.9*i)*(1-shown)),cp=sqrt(1-sp*sp);
   let high=(1-u)*(i*92+32),base=abs(st)*54+high;
   let xyz=(x0,y,z)=>[x+(x0*ct+y*st)*cp+z*sp,base+y*ct-x0*st,z*cp-(x0*ct+y*st)*sp-(i-1)*32];
   return {P:(...args)=>proj(...xyz(...args)),xyz};
  });
  for(let {xyz} of tiles){
   let points=[];
   for(let q of [[-54,0,-25],[54,0,-25],[54,0,25],[54,275,25],[54,275,-25],[-54,275,-25],[-54,275,25],[-54,0,25]]){
    let [x,y,z]=xyz(...q);points.push(proj(x+y*.54,0,z+y*.32))
   }
   const cross=(o,a,b)=>(a[0]-o[0])*(b[1]-o[1])-(a[1]-o[1])*(b[0]-o[0]);
   function chain(arr){let h=[];for(let p of arr){while(h.length>1&&cross(h[h.length-2],h[h.length-1],p)<=0)h.pop();h.push(p)}h.pop();return h}
   points.sort((a,b)=>a[0]-b[0]);
   const foot=xyz(0,0,0),[cx,cy]=proj(foot[0],0,foot[2]);
   let ink=ctx.createLinearGradient(cx,cy,cx+178,cy+38);
   ink.addColorStop(0,'#142d47b9');ink.addColorStop(.38,'#172f4f89');ink.addColorStop(1,'#15345323');
   face(chain(points).concat(chain(points.reverse())),ink,true)
  }
  for(let i=0;i<3;i++){
   let {P}=tiles[i];
   let red=i===0,ink=red?'#961900':'#071d38',top=red?'#ef6242':'#53728d';
   let right=P(54,130,25)[0]<P(54,130,-25)[0],v=right?54:-54;
   face([P(v,1,-25),P(v,272,-25),P(v,272,25),P(v,1,25)],ink,true);
   const endY=red&&roll<-1.22?0:274;
   face([P(-53,endY,-25),P(53,endY,-25),P(53,endY,25),P(-53,endY,25)],top,true);
   const corner=[];
   for(let j=0;j<4;j++)for(let k=0;k<=6;k++){
    let th=(j+k/6)*PI/2;
    corner.push(P((j===0||j===3?46:-46)+8*cos(th),(j<2?266:8)+8*sin(th),25.5))
   }
   face(corner,red?'#c83110':'#153355',true,red?'#ffb996':'#b9c5c4');
   for(let y of [53,137,221]){
    const loop=Array.from({length:28},(_,n)=>P(cos(n*PI/14)*16,y+sin(n*PI/14)*16,26));
    face(loop,'#fff0d0',false,ink)
   }
  }
  if(shown>0){
   ctx.globalAlpha=smooth(.57,.99,shown);
   ctx.textAlign='center';ctx.font='bold '+(w<470?25:17)+'px Sans, sans-serif';
   for(let i=0;i<3;i++){
    const box=tiles[i].P(0,i===0?137:0,14),x=box[0];
    ctx.fillStyle=i===0?'#a4220c':'#142e4a';
    ctx.fillText(['FAILED','BLOCKED','BLOCKED'][i],x,629);
    if(i){
      const [a,y]=tiles[i].P(0,138,33);
      ctx.fillStyle='#fff7e6';ctx.beginPath();ctx.arc(a,y,25,0,2*PI);ctx.fill();
      ctx.strokeStyle='#102940';ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(a-11,y);ctx.lineTo(a+11,y);ctx.stroke()
    }
   }
   ctx.globalAlpha=1;
  }
  const grip=tiles[0].P(-8,284,23);
  const hw=(865-grip[0])/.812;
  hand.style.opacity=1-smooth(.21,.53,shown);
  if(shown<.54 && w>0){
   // The pinch follows the tile without reflowing the image element on every frame.
   hand.style.transform='translate3d('+((grip[0]-.189*hw+smooth(.176,.56,shown)*150)/8)+'%, '+((grip[1]-.58*hw-(1-u)*95-smooth(.176,.56,shown)*330)/5.333333)+'%,0) scale('+(hw/800)+')';
  }
 }
 return {draw,size}
}
function makeAir(zone,isSnow){
 const canvas=zone.querySelector('canvas'),g=canvas.getContext('2d');
 let W,H;
 const particles=Array.from({length:isSnow?630:68},(_,i)=>[(i*.145129)%1,(i*.648391)%1,(i*.704017)%1]);
 function size(){
  W=canvas.clientWidth;H=canvas.clientHeight;
  let r=Math.min(1.5,devicePixelRatio||1);
  if(canvas.width!==Math.round(W*r)||canvas.height!==Math.round(H*r)){canvas.width=Math.round(W*r);canvas.height=Math.round(H*r)}
  g.setTransform(r,0,0,r,0,0);
 }
 function draw(t){
  g.clearRect(0,0,W,H);g.lineCap='round';
  if(!isSnow){
   for(let j=0;j<4;j++){
    g.beginPath();for(let k=0;k<23;k++){
     let r=k/22;
     g.lineTo(W*(.211+.003*j+.012*sin(6*r-1.6*t+j*.35)*r+.019*r*r),H*(.588-r*.133))
    }
    g.strokeStyle='rgba(255,255,255,.12)';g.lineWidth=4;g.stroke()
   }
  }
  if(isSnow&&weather===2)return;
  let gust=isSnow?(weather===0?1:.3):.05;
  g.strokeStyle='#fff';
  for(let i=0;i<particles.length*(isSnow&&weather===1?.46:1);i++){
   const [x,y,z]=particles[i],speed=(.18+z*z)*gust;
   const X=(x*(W+40)+speed*(146*t+21*sin(t*1.2+y*12))+10)%(W+40)-20;
   const Y=(y*(H+40)+speed*72*t+12*cos(x*7+t))%(H+40)-20;
   g.globalAlpha=(isSnow?.55:.46)*(.75+.25*sin(i+t*2));g.lineWidth=(isSnow?2.4:3.2)*z+.3;g.beginPath();g.moveTo(X,Y);g.lineTo(X+speed*6,Y+speed*2.9);g.stroke();
  }
  g.globalAlpha=1
 }
 return {size,draw};
}
