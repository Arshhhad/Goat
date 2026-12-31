/* A small software 3D renderer. The bridge, traveler and snowfall are modelled in
   world space, in metres. Perspective projection onto Canvas keeps the same
   scene running in browsers without a GPU context. */
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),mix=(a,b,t)=>a+(b-a)*t,
  smooth=(a,b,x)=>{let t=clamp((x-a)/(b-a));return t*t*(3-2*t)};
const {sin,cos,sqrt,PI,pow,abs}=Math;
let weather = 0;
function makeValley(root,end=false){
 const canvas=root.querySelector('canvas'),ctx=canvas.getContext('2d'),plate=root.querySelector('.plate');
 let W,H,viewW,viewH,offset,ratio,scale,cs,ss,tilt,up,left,drop,lens,progress,t,track,depth;
 let seed=16503;
 const rand=()=>((seed=(seed*16807)%2147483647)/2147483647);
 const mist=Array.from({length:9},()=>[rand(),rand(),rand()]);
 const flakes=Array.from({length:2220},()=>[rand(),rand(),rand(),rand(),rand()]);
 const streaks=[];
 for(let i=0;i<4;i++){
  const fl=document.createElement('canvas');fl.width=64;fl.height=32;
  const pen=fl.getContext('2d');
  pen.translate(32,16);pen.rotate(.36);pen.scale(1.45+i*.32,1);
  const light=pen.createRadialGradient(0,0,0,0,0,9);
  light.addColorStop(0,'#fff');light.addColorStop(i===3?.37:.59,'rgba(255,255,251,.93)');light.addColorStop(1,'rgba(255,255,255,0)');
  pen.fillStyle=light;pen.fillRect(-12,-12,24,24);streaks.push(fl);
 }
 const grad=document.createElement('canvas');grad.width=192;grad.height=192;
 const gc=grad.getContext('2d'),fog=gc.createRadialGradient(96,96,1,96,96,96);
 fog.addColorStop(0,'#fff9e7');fog.addColorStop(1,'rgba(255,249,231,0)');gc.fillStyle=fog;gc.fillRect(0,0,192,192);
 function size(){
  W=root.clientWidth;H=root.clientHeight;
  const tall=1-smooth(.75,1.37,W/H);
  viewW=Math.max(W,Math.min(W*2.18,H*1.23));viewH=H*(1-tall*.183);offset=H-viewH;
  ratio=Math.min(2,window.devicePixelRatio||1,2100/Math.max(W,H));
  const w=Math.round(W*ratio),h=Math.round(H*ratio);
  if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}
  ctx.setTransform(ratio,0,0,ratio,0,0);
  Object.assign(plate.style,{width:viewW+'px',height:viewH+'px',bottom:0,left:(W-viewW)/2+'px'});
 }
 size();
 function proj(x,y,z) {
  x-=track;
  const X=x*cs+z*ss,Z=-x*ss+z*cs;
  const d=depth-Z*up-y*tilt;
  const f=lens/d;
  return [left+X*f,drop-(y*up-Z*tilt)*f,d,f];
 }
 function polygon(p,col,edge,w=1){
  ctx.beginPath();ctx.moveTo(...p[0].slice(0,2));for(let i=1;i<p.length;i++)ctx.lineTo(p[i][0],p[i][1]);ctx.closePath();
  ctx.fillStyle=col;ctx.fill();if(edge){ctx.strokeStyle=edge;ctx.lineWidth=w;ctx.stroke()}
 }
 function line(p,q,c,w){
  ctx.strokeStyle=c;ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(p[0],p[1]);ctx.lineTo(q[0],q[1]);ctx.stroke();
 }
 function dot(p,r,c){
  ctx.beginPath();ctx.arc(p[0],p[1],Math.max(.06,r),0,2*PI);ctx.fillStyle=c;ctx.fill();
 }
 function deck(x){return (x*.129+x*x*.00125)*clamp(viewH*1.6/viewW,.73,1.28)}
 function pt(x,y,z){return proj(x,deck(x)+y,z)}
 function rail(z,front){
  for(let h of [.31,.56,.84]){
   let p=pt(-19,h,z);
   for(let i=1;i<=38;i++){
    let q=pt(i-19,h,z);
    line(p,q,h===.84?(front?'#82220d':'#653320'):(front?'#542115bf':'#7525128c'), Math.max(.36,(h===.84?.039:.012)*q[3]));p=q;
   }
  }
  for(let i=-19;i<=19;i++){
   let b=pt(i,0,z),e=pt(i,.84,z);line(b,e,front?'#552011':'#84341b',Math.max(.44,b[3]*.034));if(front)dot(e,b[3]*.021,'#f1b684');
  }
 }
 function bridge(){
  ctx.lineJoin='round';ctx.lineCap='round';
  for(let j of [-1,1]){
   let x=j*17.8;
   for(let z of [-.48,.48]){
    let Q=(dx,y)=>pt(x+dx*j,y,z);
    polygon([Q(-.26,0),Q(.26,0),Q(.06,-2.85),Q(-.09,-2.85)],z>0?'#551b0e':'#29110c');
    for(let dir of [-1,1])polygon([Q(dir*1.18,0),Q(0,-1.4),Q(.06*dir,-.74),Q(.65*dir,-.19)],'#41170f');
    line(Q(-.22,0),Q(-.06,-2.84),'#cc6235',.65);
   }
  }
  let row=(h,z)=>Array.from({length:39},(_,i)=>pt(i-19,h,z));
  polygon(row(-.31,.62).concat(row(-.31,-.62).reverse()),'#261913');
  polygon(row(0,-.63).concat(row(0,.63).reverse()),'#ae5735');
  polygon(row(-.31,.63).concat(row(0,.63).reverse()),'#471406');
  for(let i=-19;i<19;i++){
   let p=pt(i,0,.63),q=pt(i+1,0,.63);
   line(p,q,'#9e3519',p[3]*.095);
   line(pt(i,.043,.63),pt(i+1,.043,.63),'#ffecd8',p[3]*.027);
   line(pt(i,-.314,.63),pt(i+1,-.314,.63),'#231208',p[3]*.042);
   if(i%2===0)line(pt(i,-.28,.65),pt(i,0,.65),'#361307',p[3]*.045);
  }
  rail(-.58,false);
 }
 // Footfalls are planted in world space. Two-link legs meet the slope with an IK knee.
 function traveler(x,phase,face,stride){
   let k=cos(phase*2), hip=.904+.029*k*stride, h=deck(x)+hip, yaw=face, sl=sin(phase);
   let dir=sqrt(Math.max(0,1-face*face));
   let P=(dx,dy,z=0)=>proj(x+dx*yaw-z*dir,h+dy,dx*dir+z*yaw);
   let l=proj(x,h,0)[3];
   function capsule(a,b,w,c){line(a,b,c,w*l)}
   function shape(verts,z,c){polygon(verts.map(([u,v])=>P(u,v,z)),c)}
   function leg(s){
    let d=((phase/PI/2+(s>0?.5:0))%1+1)%1;
    let f=(d<.5?.335-d*1.34:-.335+.67*smooth(.5,1,d))*stride+s*.148*(1-stride);
    let lift=d<.5?0:.187*sin((d-.5)*PI*2)*stride;
    let footY=deck(x+f*face)-h+lift+.078;
    let span=Math.hypot(f,footY),bow=sqrt(Math.max(.004,.448*.448-.25*span*span));
    let knee=P(f*.5-bow*footY/span,.5*footY+bow*f/span,s*.102),boot=P(f,footY,s*.115);
    let c=s*yaw>0?'#312921':'#191811';
    capsule(P(-.02,0,s*.083),knee,.166,c);capsule(knee,boot,.12,c);
    capsule(boot,P(f+.153,footY-.026,s*.115),.109,'#211509');
    capsule(P(f-.038,footY-.055,s*.115),P(f+.186,footY-.056,s*.115),.035,'#0b100d');
   }
   function arm(s){
    let sw=s*.189*sin(phase-PI*.5)*stride,e=P(.09+sw,.24,s*.18),d=P(.21+sw*1.55,-.002+abs(sw)*.4,s*.205);
    capsule(P(.121,.546,s*.16),e,.14,s*yaw>0?'#842012':'#411409');
    capsule(e,d,.113,s*yaw>0?'#681c0b':'#39160d');dot(d,l*.057,'#341711');
   }
   let front=face>0?1:-1;leg(-front);leg(front);arm(-front);
   shape([[-.185,-.01],[-.13,.49],[.06,.685],[.24,.55],[.22,.3],[.181,.01]],0,'#691400');
   capsule(P(.007,.19),P(.099,.534),.323,'#811f0c');
   capsule(P(-.174,.177),P(-.097,.498),.31,'#371609');
   capsule(P(-.235,.185),P(-.168,.475),.155,'#5a1708');
   capsule(P(-.28,.208),P(-.211,.519),.043,'#b65525');
   capsule(P(-.17,.57),P(.113,.636),.083,'#bf411b');
   capsule(P(.159,.58),P(.201,.696),.202,'#481a0c');
   dot(P(.208,.718),.133*l,'#391a11');
   shape([[.19,.79],[.319,.76],[.36,.681],[.29,.605],[.19,.64]],.04,'#542711');
   capsule(P(.107,.70),P(.195,.764),.205,'#891407');
   capsule(P(.14,.85),P(.235,.846),.043,'#ef6333');
   capsule(P(-.047,.23),P(.011,.48),.17,'#bf310e');
   capsule(P(.123,.528),P(.21,.496),.048,'#e86a32');
   let flap=.036*sin(t*7)+.021*sin(t*11);
   shape([[.13,.64],[-.24,.665+flap],[-.41,.56+flap],[-.65,.66+flap*1.5],[-.48,.48+flap*.92],[-.29,.56],[.14,.58]],.07,'#b82610');
   arm(front);
 }
 // Layered flurries. Each particle follows a continuous gust field. Depth changes
 // apparent speed, streak size, focus and the camera's parallax.
 function snow(front,pan,amount){
  if(weather===2)return;
  const active=weather===0,whiteout=active?1:.38;
  const count=Math.min(flakes.length,Math.ceil(W*H/956+265))*(active?1:.55)*(end?.48:1);
  const wind=(t*122+24*sin(1.2*t)+45*sin(t*.78))*(active?1:.22);
  const gust=.5+.5*sin(t*.83+1.56);
  const unit=Math.min(1.55,Math.max(.85,H/750));
  const bands=Array.from({length:15},()=>[]);
  for(let i=front?1:0;i<count;i+=2){
   let [u,v,n,d,p]=flakes[i],z=front?.37+.63*n:n*.38;
   let k=.34+1.92*z*z;
   let y=(v*(H+62)+t*(23+d*24)*k+(8*sin(1.07*t+u*33)+5*cos(.6*t+v*11))*k+62)%(H+62)-31;
   let x=(u*(W+88)+wind*k*(1+p*.19)+12*cos(t*1.43+u*10+v*80)*k+y*.22+100-pan*z*24)%(W+88)-44;
   let hot=smooth(.23,.57,y/H);
   let mask=Math.max(hot,.72*smooth(.28,.5,abs(x/W-.5)));
   const size=unit*(.93+2.59*z*z)*(1+.32*sin(n*20+t))*(active?1:.86);
   const strength=clamp((.35+d*.78)*(.22+.78*mask)*(.70+.40*gust)*whiteout*(1-.59*amount*(1-hot)));
   if(strength<.07)continue;
   if(z>.96 && i%5===0){
    ctx.globalAlpha=strength;ctx.drawImage(streaks[3],x-size*2.6,y-size*1.32,size*5.2,size*2.64);
   }else{
    const layer=Math.min(4,Math.floor(strength*5)),band=layer*3+Math.floor(z*2.999);
    let dx=size*(active?.67+gust*.85:.45);
    bands[band].push(x,y,x+dx,y+size*(.37+.24*d))
   }
  }
  ctx.strokeStyle='#fff';ctx.lineCap='round';
  bands.forEach((bucket,i)=>{
    if(!bucket.length)return;
    ctx.lineWidth=unit*[.79,1.19,1.8][i%3];ctx.globalAlpha=.125+Math.floor(i/3)*.19;ctx.beginPath();
    for(let j=0;j<bucket.length;j+=4){ctx.moveTo(bucket[j],bucket[j+1]);ctx.lineTo(bucket[j+2],bucket[j+3])}
    ctx.stroke()
  });
  if(front&&active){
   for(let i=0;i<10;i++){
    let [u,v,n,p]=flakes[i],phase=(t*.16+v)%1;
    let x=((u+phase*.25)%1)*W,y=H*(.46+p*.518-.06*phase+cos(t*1.8+i)*.016);
    ctx.globalAlpha=.21*sin(phase*PI)*(.7+.3*gust);
    ctx.drawImage(grad,x-.19*W,y-.048*H,W*.39,H*(.069+n*.072));
   }
  }
  ctx.globalAlpha=1;
 }
 function draw(time,panX,panY,amount,step){
  t=time;progress=amount;
  if(!W||!H)return;
  ctx.clearRect(0,0,W,H);
  let move=smooth(.015,.44,progress),travel=smooth(.04,.865,progress);
  if(end){move=0;travel=0}
  const bob=sin(t*.34)*.55;
  let idle=5.5*sin(t*.142),walk=mix(idle,4.2,travel);
  let tx=mix(0,walk,move);
  let frameZoom=1.028+move*.14+travel*.30+cos(t*.25)*.006;
  let drift=panX*-viewW*.009+sin(t*.23)*viewW*.003;
  let driftY=panY*-viewH*.009+bob*viewH*.003;
  let shift=-travel*viewW*.181+drift;
  if(end)shift-=Math.max(0,viewW*.38-W*.393)*amount;
  if(end){frameZoom+=Math.max(0,viewW*.38-W*.393)*amount*2/viewW}
  plate.style.transform='translate3d('+shift+'px,'+driftY+'px,0) scale('+frameZoom+')';
  let baseX=W*.5+shift;
  let baseY=offset+viewH*.697+driftY;
  // Move the eye down the span, with a sideways orbit around the traveller.
  track=tx+panX*.08;
  let turn=-.08+panX*.09+sin(t*.21)*.024+move*(.41-.76*travel);
  cs=cos(turn);ss=sin(turn);
  tilt=-.078+panY*.026+.32*move-.26*travel;up=Math.sqrt(1-tilt*tilt);
  const unit=viewW*.01593;
  scale=unit*(1+.56*move+.85*travel)*(1+.005*cos(t*.24));
  lens=unit*61;depth=lens/scale;
  left=baseX+track*unit*frameZoom+drift*.42;
  drop=baseY-deck(track)*unit*frameZoom*.65+deck(track)*scale + move*viewH*.01;
  for(let i=0;i<mist.length;i++){
   let [mx,my,mz]=mist[i];let dx=baseX+((mx-.5)*.49+.074*cos(.14*t+i))*viewW;
   let dy=baseY+(.24*my-.125+.026*sin(t*.25+i))*viewH;
   ctx.globalAlpha=.045+mz*.16;ctx.drawImage(grad,dx-.182*viewW,dy-.051*viewH,viewW*.364,viewH*.108);
  }
  ctx.globalAlpha=1;
  snow(false,panX,move);
  bridge();
  // Gentle idle walk, then follow the visitor's journey across the five stops.
  let a=t*.142;
  let blend=move;
  let x=end?mix(10,18.65,amount):walk;
  let face=end?1:mix(Math.tanh(9*cos(a)),1,smooth(0,.22,travel));
  let swing=(end?x:walk)*(2*PI/1.34);
  let phase=blend>0?x*2*PI/1.34+1:swing+1;
  let walking=end?1-smooth(.89,1,amount):mix(.96*clamp(4*abs(cos(a))),1,move);
  traveler(x,phase,face,walking);
  rail(.58,true);
  snow(true,panX,move);
 }
 return {size,draw};
}
