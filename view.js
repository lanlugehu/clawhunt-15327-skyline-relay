(() => {
'use strict';
const g=window.Skyline,{W,H}=g,$=id=>document.getElementById(id);
const canvas=$('game'),ctx=canvas.getContext('2d',{alpha:false});
ctx.setTransform(canvas.width/W,0,0,canvas.height/H,0,0);
const tau=Math.PI*2, {sin,cos,abs,floor,round}=Math;
let c=ctx;
const rect=(x,y,w,h,col,r=0)=>{c.fillStyle=col;if(r){c.beginPath();c.roundRect(x,y,w,h,r);c.fill()}else c.fillRect(x,y,w,h)};
const dot=(x,y,r,col)=>{c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,tau);c.fill()};
function line(x,y,X,Y,col,w=1){c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.stroke()}
function poly(pts,col){c.fillStyle=col;c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fill()}
function label(t,x,y,size,col='#fff9ed',align='left',weight=700,font='"Segoe UI","Microsoft Yahei",sans-serif'){
 c.fillStyle=col;c.textAlign=align;c.textBaseline='middle';c.font=weight+' '+size+'px '+font;c.fillText(t,x,y);
}
function grad(y,Y,stops){const a=c.createLinearGradient(0,y,0,Y);stops.forEach(([p,k])=>a.addColorStop(p,k));return a}
function glow(x,y,r,col){const a=c.createRadialGradient(x,y,0,x,y,r);a.addColorStop(0,col);a.addColorStop(1,'#ffed9b00');dot(x,y,r,a)}
function random(i){const v=sin(93.137*i+12.83)*43758.5453;return v-floor(v)}
function layer(w,h,draw){const a=document.createElement('canvas');a.width=w;a.height=h;c=a.getContext('2d');draw();c=ctx;return a}
const sky=layer(W,H,()=>{
 rect(0,0,W,H,grad(0,H,[[0,'#485694'],[.22,'#9879a2'],[.48,'#f09985'],[.76,'#ffce93'],[1,'#ed8c71']]));
 for(let i=0;i<95;i++){const x=random(i)*W,y=random(500+i)*196;dot(x,y,random(700+i)*1.08,'#fffbdd7a')}
 glow(724,221,259,'#ffd899a6');
 dot(724,223,92,'#fff1b9');
 c.save();c.clip();for(let i=0;i<7;i++)rect(585,240+i*11,280,1+i*.85,'#f9ac89');c.restore();
 for(let i=0;i<23;i++){
  const x=random(i+6)*1300-135,y=82+random(430+i)*230,w=34+random(i+711)*184;
  c.globalAlpha=.14+random(i+777)*.24;
  const col=y>200?'#ffd0a5':'#ffc3b0';
  poly([[x,y],[x+w*.15,y-3],[x+w*.23,y-3],[x+w*.28,y-9],[x+w*.52,y-9],[x+w*.59,y-12],[x+w*.68,y-7],[x+w*.84,y-6],[x+w,y]],col);
  rect(x-w*.06,y+3,w*.64,1.5,col);c.globalAlpha=1;
 }
});
function skyline(k,w,base,low,high,col,light){
 return layer(w,H,()=>{
  let x=-40,i=0;
  while(x<w){const seed=i+100*k,r=random(seed+863),bw=round(low+random(seed+980)*(high-low)),y=round(base-r*122-(i%9===4?55:0));
   rect(x,y,bw,H-y,col);rect(x,y,3,H-y,light);
   if(i%4===1){rect(x+6,y-10,bw*.55,12,col);rect(x+10,y-17,bw*.33,8,col)}
   if(i%7===2){line(x+bw*.44,y,x+bw*.44,y-42,col,2);dot(x+bw*.44,y-43,2,'#ffdfad');rect(x+bw*.3,y-11,bw*.28,12,col)}
   if(i%5===0){for(let a=0;a<3;a++)rect(x+7+a*9,y-5,5,6,col)}
   for(let j=0;j<14;j++){
    if(y+12+j*13>H)break;
    if(i%3===0)rect(x+6,y+10+j*13,bw-12,3,random(seed*133+j)>.68?'#ffdb9f70':light);
    else for(let t=0;t<floor((bw-8)/10);t++)if(random(seed*279+j*17+t)>.42)rect(x+7+t*10,y+10+j*13,5,5,random(seed*193+j+t*3)>.78?'#ffeab276':light);
   }
   x+=bw+floor(random(seed+72)*8);i++;
  }
 })
}
const far=skyline(1,1700,404,30,66,'#986885','#b77a8b');
const mid=skyline(2,1900,485,42,93,'#564b72','#706080');
const close=skyline(3,2048,577,68,130,'#303656','#45445f');
function parallax(a,off){let start=-(off%a.width);c.drawImage(a,start,0);if(start+a.width<W)c.drawImage(a,start+a.width,0)}
function bridge(x,y){
 c.save();c.translate(x,y);c.strokeStyle='#855e79';c.lineWidth=2.5;
 for(const u of [0,330]){
  poly([[u-11,170],[u-5,-80],[u+5,-80],[u+11,170]],'#795873');
  rect(u-7,-77,14,4,'#ffc795');rect(u-8,-50,16,3,'#ad7482');
  line(u,-82,u,-102,'#795873',2);dot(u,-103,2,'#fed79c');
 }
 for(let u=-330;u<660;u+=330){
  c.beginPath();c.moveTo(u,-67);c.quadraticCurveTo(u+165,78,u+330,-67);c.stroke();
  for(let a=15;a<330;a+=15){let t=a/330;line(u+a,-67+290*t*(1-t),u+a,27,'#865f7966',1.6)}
 }
 rect(-350,26,1040,9,'#805a72');rect(-350,24,1040,2,'#f3ab89');c.restore()
}
function backdrop(s,t){
 const cam=s.cam;c.drawImage(sky,0,0);
 for(let i=0;i<6;i++){
  const x=1070-((i*38+180+t*19+cam*.1)%1160),y=135+sin(i*2)*11+i*5;
  const flap=sin(t*4+i)*3;
  line(x-6,y-2-flap,x,y,'#544362',1.6);line(x,y,x+6,y-2-flap,'#544362',1.6)
 }
 parallax(far,cam*.12);bridge(182-cam*.18,285);bridge(1510-cam*.18,296);
 parallax(mid,cam*.29);
 const tx=((t*62+cam*.12)%1590)-480;
 rect(0,448,1024,7,'#453958');
 for(let k=0;k<5;k++){const x=tx+k*92;rect(x,427,90,21,'#443956',5);rect(x+3,429,84,2,'#feb584');
  for(let j=0;j<6;j++)rect(x+6+j*13,434,9,6,j===1?'#fff1bd':'#f29779',1)
 }
 parallax(close,cam*.47);
 rect(0,398,W,180,grad(398,H,[[0,'#181f3800'],[1,'#152039c2']]));
}
function roof(r){
 const {x,y,w,id}=r;
 if(id%3===0){
  const sx=x+w-125;
  line(sx,y,sx,y-94,'#282f48',4);line(sx+6,y-25,sx+6,y-61,'#282f48',2);
  for(let i=0;i<4;i++)line(sx-6,y-78+i*6,sx+7,y-78+i*6,'#282f48',2);
  dot(sx,y-94,3.5,'#ff735e');dot(sx,y-94,1.5,'#fff6cd');
  c.beginPath();c.moveTo(x+6,y-29);c.quadraticCurveTo(sx-90,y+12,sx,y-60);c.lineWidth=2;c.strokeStyle='#313550';c.stroke();
 }
 if(id%3===1){rect(x+30,y-24,69,25,'#323c55',3);rect(x+26,y-28,78,4,'#43506a',2);for(let a=0;a<5;a++)line(x+39,y-19+a*3,x+86,y-19+a*3,'#171e37',1.4)}
 rect(x,y,w,H-y+18,'#17243c');rect(x+5,y+12,w-10,H-y,'#22314a');
 rect(x+3,y+16,w-6,10,'#0d1b32');rect(x,y,w,12,'#3d5366',3);
 rect(x-2,y-1,w+4,5,'#8df7db',2);rect(x+4,y+5,w-8,3,'#458d90');
 for(let a=0;a<w-20;a+=45){rect(x+9+a,y+13,25,3,'#344e62');rect(x+10+a,y+24,3,H-y,'#17243c')}
 for(let a=0;a<w-51;a+=55){const u=x+18+a;rect(u,y+41,38,62,'#132137',3);for(let j=0;j<4;j++)rect(u+5,y+47+j*13,28,7,random(id*176+a+j)>.67?'#ffbb7977':'#30475f',1)}
 for(const u of [x+5,x+w-10]){rect(u,y+10,5,H-y,'#121f36');rect(u,y+23,5,8,'#6acfbb')}
 rect(x+15,y+28,26,11,'#1b2941');label(String(id+1).padStart(2,'0'),x+17,y+33,10,'#91b4be','left',650,'monospace');
 for(const j of g.takeoffs)if(j>x&&j<r.end){
  rect(j-15,y-3,32,7,'#ffcf61',2);
  for(let v=0;v<2;v++)poly([[j-8+v*10,y-10],[j-3+v*10,y-15],[j+1+v*10,y-15],[j-4+v*10,y-10]],'#ffe6a6')
 }
}
function relay(b,s,t){
 const lit=s.lit&(1<<b.i),x=b.x,y=b.y,k=lit?'#6bf7cb':'#ffdb77';
 rect(x-10,y-8,20,8,'#14273e',2);rect(x-3,y-62,6,58,'#273e55');rect(x-1,y-54,2,43,k);
 dot(x,y-64,23,'#192c47');dot(x,y-64,19,k);dot(x,y-64,16,'#223753');
 if(lit){line(x-8,y-64,x-2,y-58,k,3);line(x-2,y-58,x+9,y-71,k,3)}
 else{glow(x,y-64,43,'#ffe78b88');label(String(b.i+1),x,y-64,18,k,'center',800)}
 if(lit&&s.pulse>0&&s.checkpoint===b.id)for(let i=0;i<15;i++){
  const q=1-s.pulse/60,r=22+q*63;c.globalAlpha=1-q;dot(x+cos(i*2.4)*r,y-60+sin(i*2.4)*r+q*q*42,2.6,i%2?'#fff3af':k);c.globalAlpha=1;
 }
}
function runner(p,t){
 const ground=p.ground>=0,moving=ground&&abs(p.vx)>30,phase=moving?sin(t*20):0;
 const bob=ground?(moving?abs(phase)*3:sin(t*3)*1.25):1;
 c.save();c.translate(p.x,p.y-bob);c.scale(p.face,1);
 const leg=(x,y,col)=>{rect(x-4,y-10,8,10,col,3);rect(x-4,y-4,11,5,'#141d34',2);rect(x-2,y-4,8,2,'#e8b360',1)};
 leg(-6-phase*6,ground?0:-4,'#304759');leg(5+phase*6,ground?0:-1,'#516680');
 poly([[-8,-25],[-22,-27+sin(t*8)*3],[-36,-22+sin(t*9)*5],[-30,-30+sin(t*9)*5],[-36,-34+sin(t*9)*4],[-20,-33],[-8,-30]],'#f44547');
 rect(-14,-26,23,19,'#142039',6);rect(-10,-26,18,16,'#fd764b',5);
 rect(-15,-25,9,13,'#93384c',3);rect(-13,-24,7,6,'#f3ac65',2);rect(3,-22,8,13,'#ffe1a6',4);
 rect(-14,-43,29,23,'#15253e',9);rect(-12,-43,26,20,'#fff4ce',7);rect(-5,-39,20,13,'#14273b',6);
 rect(1,-35,3,6,'#81f8d7',1.4);rect(9,-35,3,6,'#81f8d7',1.4);rect(-14,-35,5,9,'#ff8f60',2);
 rect(-11,-25,22,5,'#fa534c',2);line(-4,-42,-8,-50,'#202a40',2);dot(-8,-50,3,'#ef554d');c.restore()
}
function gate(s,t){
 const {x,y}=g.goal,ok=s.lit===7,k=ok?'#78ffce':'#e0bd94';
 rect(x-21,y-120,43,120,'#15263b',8);rect(x-16,y-111,32,111,k,5);
 rect(x-10,y-105,20,105,'#263453',3);
 for(let i=0;i<3;i++)dot(x,y-88+i*24,7,s.lit&(1<<i)?'#70fcc8':'#9b7687');
 rect(x-44,y-145,88,29,'#16283f',7);label(ok?'终点':'待接通',x,y-130,15,k,'center');
 if(ok)glow(x,y-82,65,'#69fad063');
}
function draw(s,t){
 backdrop(s,t);c.save();c.translate(-round(s.cam),0);
 for(const r of g.roofs)if(r.end>s.cam-24&&r.x<s.cam+W+20)roof(r);
 for(const a of g.traps){
  rect(a.x-3,a.y-3,a.w+6,7,'#fb5055',2);
  for(let i=0;i<3;i++){let x=a.x+i*18;poly([[x,a.y],[x+9,a.y-24],[x+18,a.y]],'#ff5355');poly([[x+5,a.y-13],[x+9,a.y-24],[x+13,a.y-13]],'#fff0cc')}
 }
 for(const b of g.pins)relay(b,s,t);
 gate(s,t);
 if(s.p.ground>=0){c.beginPath();c.ellipse(s.p.x,s.p.y+1,17,3,0,0,tau);c.fillStyle='#0c1d3880';c.fill()}
 runner(s.p,t);c.restore();
 if(s.flash)rect(0,0,W,H,'rgba(255,105,97,'+(s.flash/100)+')');
 rect(25,23,169,50,'#101d35da',14);label('信标',45,48,16,'#cedce6');
 for(let i=0;i<3;i++){const x=105+i*31;dot(x,48,10,s.lit&(1<<i)?'#73f5c7':'#61718a');dot(x,48,6,s.lit&(1<<i)?'#baffdc':'#27364e')}
 rect(746,23,253,50,'#101d35da',14);label('失误',766,48,15,'#bcc8db');label(String(s.deaths).padStart(2,'0'),811,48,18,'#fff5da','left',700,'monospace');
 line(856,36,856,60,'#ffffff32');label((s.ticks/120).toFixed(2)+' s',978,48,20,'#fff5da','right',700,'monospace');
 const a=242,b=698,fill=v=>a+(b-a)*g.clamp((v-92)/(g.goal.x-92),0,1);
 rect(a-12,35,b-a+24,26,'#1a264075',13);rect(a,46,b-a,4,'#ffffff48',2);rect(a,46,fill(s.p.x)-a,4,'#80fbd3',2);
 for(const p of g.pins){dot(fill(p.x),48,5,s.lit&(1<<p.i)?'#84ffdf':'#ffdfa2')}
 dot(fill(s.p.x),48,6,'#fff9df');
 if(!started&&!s.won){
  rect(38,276,188,66,'#14213edf',13);label('向右出发  →',56,298,19,'#fff5dd');
  label('在黄线附近起跳',56,323,14,'#9cf5d6');
  poly([[84,342],[99,342],[92,351]],'#14213edf');
 }
 if(demo&&!s.won){rect(27,H-53,245,32,'#111d36eb',9);label('通关演示   /   按方向键接手',44,H-37,15,'#a3f7e2')}
 if(s.memoTicks&&started&&!s.won){rect(347,91,330,38,'#112039db',10);label(s.memo,512,110,16,'#fff2ce','center')}
 if(paused||s.won){
  rect(0,0,W,H,'#0b112b80');rect(280,145,464,283,'#111e35f2',22);
  label(s.won?'RELAY COMPLETE':'ON HOLD',512,193,15,'#7cf1d1','center',700,'monospace');
  label(s.won?'三座信标已接通':'已暂停',512,243,36,'#fff3d9','center',800);
  label(s.won?'得分  '+g.score(s)+'     ·     失误  '+s.deaths+'     ·     '+(s.ticks/120).toFixed(3)+' 秒':'按 P 或点继续返回',512,298,19,'#d2dbe9','center');
 }
}
let s=g.create(),demo=false,paused=false,started=false,last=0,acc=0,clock=0;
const held=new Set(),touch=new Map(),buttons={ArrowRight:'right',KeyD:'right',ArrowLeft:'left',KeyA:'left',Space:'jump',ArrowUp:'jump',KeyW:'jump'};
let queued=false;
function input(){const a={};for(const code of held)a[buttons[code]]=true;for(const v of touch.values())a[v]=true;if(queued)a.jump=true;queued=false;return a}
function clear(){held.clear();touch.clear();queued=false;for(const k of ['left','right','jump'])$(k).classList.remove('down')}
function refresh(){
 $('demo').setAttribute('aria-pressed',String(demo));$('demo').querySelector('span').textContent=demo?'退出演示':'通关演示';
 $('pause').querySelector('span').textContent=paused?'继续':'暂停';
 $('try').hidden=!s.won;$('try').textContent=demo?'亲自挑战':'再跑一次';
 const msg=s.won?(demo?'演示通关':'接力完成')+' · '+g.score(s)+' 分 · '+s.deaths+' 次失误 · '+(s.ticks/120).toFixed(3)+' 秒':paused?'已暂停，点继续或按 P 返回。':!started?'向右出发，点亮三座信标。黄线附近起跳。':s.memoTicks?s.memo:(demo?'演示中 · ':'')+'信标 '+g.count(s)+'/3 · '+g.score(s)+' 分 · 避开红色电刺，抵达终点。';
 if($('status').textContent!==msg)$('status').textContent=msg;
}
function reset(auto=false){clear();s=g.create();demo=auto;started=auto;paused=false;acc=0;clock=0;last=0;refresh();draw(s,0)}
function toggle(){if(s.won)return;if(!started)started=true;paused=!paused;clear();last=0;refresh();draw(s,clock)}
function setAction(a){if(s.won)return;started=true;if(paused){paused=false;last=0}if(demo)demo=false;if(a==='jump')queued=true;refresh()}
addEventListener('keydown',e=>{
 if(e.altKey||e.metaKey||e.ctrlKey)return;
 if((e.code==='Space'||e.code==='Enter')&&e.target.tagName==='BUTTON'&&e.target.matches(':focus-visible'))return;
 if(e.code==='KeyR'){if(!e.repeat)reset();return}
 if(e.code==='KeyP'||e.code==='Escape'){if(!e.repeat)toggle();return}
 if(!buttons[e.code])return;e.preventDefault();
 if(!e.repeat){setAction(buttons[e.code]);held.add(e.code)}
});
addEventListener('keyup',e=>held.delete(e.code));
for(const k of ['left','right','jump']){
 const b=$(k);
 b.addEventListener('pointerdown',e=>{e.preventDefault();b.setPointerCapture(e.pointerId);setAction(k);touch.set(e.pointerId,k);b.classList.add('down')});
 const up=e=>{touch.delete(e.pointerId);b.classList.remove('down')};
 for(const ev of ['pointerup','pointercancel','lostpointercapture'])b.addEventListener(ev,up)
}
for(const [id,fn] of Object.entries({demo:()=>reset(!demo),pause:toggle,restart:()=>reset(),try:()=>reset()})){
 $(id).addEventListener('click',()=>{fn();canvas.focus({preventScroll:true})})
}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&started&&!s.won&&!paused)toggle();last=0});
addEventListener('blur',()=>{clear();if(started&&!demo&&!s.won&&!paused)toggle()});
function frame(now){
 const elapsed=last?Math.min(.12,(now-last)/1000):0;last=now;
 if(!paused&&!s.won){
  clock+=elapsed;
  if(started){
   acc+=elapsed;
   while(acc>=g.DT&&!s.won){g.step(s,demo?g.guide(s):input());acc-=g.DT}
   refresh()
  }
  draw(s,clock)
 }
 requestAnimationFrame(frame);
}
reset();requestAnimationFrame(frame);
})();
