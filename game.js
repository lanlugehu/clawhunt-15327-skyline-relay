/* Skyline Relay, an original procedural Canvas 2D game.
 * No external assets or libraries are used.  All shapes are rendered from code.
 */
(function(global){
  const W=960,H=540,GRAVITY=1800,MAX_SPEED=330,JUMP=-650;
  const level={width:5200,height:1800,spawn:{x:100,y:1370},goal:{x:4980,y:380},
    platforms:[
      [0,1500,760,80],[900,1410,360,50],[1390,1290,320,50],[1810,1150,360,50],[2210,1010,360,50],
      [2650,900,330,50],[3070,760,360,50],[3490,650,300,50],[3850,540,340,50],[4300,440,360,50],[4820,370,320,50],
      [1220,1560,170,38],[1700,1430,140,38],[2520,1210,180,38],[2980,1080,160,38],[3380,950,170,38],[3750,820,150,38],[4200,690,180,38]
    ],
    beacons:[{x:1060,y:1350},{x:2360,y:950},{x:3980,y:475}],
    hazards:[[760,1540,140,40],[1260,1450,130,40],[1710,1330,100,40],[2170,1190,100,40],[2530,940,120,40],[2990,800,80,40],[3370,690,110,40],[4190,480,110,40]],
    checkpoints:[{x:100,y:1370},{x:2150,y:1060},{x:3830,y:450}]
  };
  function clamp(v,a,b){return Math.max(a,Math.min(b,v));}
  function overlap(a,b){return a.x<b.x+b.w&&a.x+a.w>b.x&&a.y<b.y+b.h&&a.y+a.h>b.y;}
  function makeState(){return {player:{x:level.spawn.x,y:level.spawn.y,w:30,h:42,vx:0,vy:0,onGround:false},cameraX:0,beacons:[false,false,false],checkpoint:0,score:0,deaths:0,won:false,time:0};}
  function respawn(s){const cp=level.checkpoints[s.checkpoint];s.player.x=cp.x;s.player.y=cp.y;s.player.vx=0;s.player.vy=0;s.deaths++;}
  function step(s,input,dt){
    if(s.won)return s; s.time+=dt; const p=s.player;
    const left=!!input.left,right=!!input.right,jump=!!input.jump;
    if(left)p.vx-=1700*dt;if(right)p.vx+=1700*dt;if(!left&&!right)p.vx*=Math.pow(.0008,dt);
    p.vx=clamp(p.vx,-MAX_SPEED,MAX_SPEED); if(jump&&p.onGround){p.vy=JUMP;p.onGround=false;}
    p.vy+=GRAVITY*dt; p.x+=p.vx*dt; p.y+=p.vy*dt; p.onGround=false;
    for(const q of level.platforms){const r={x:q[0],y:q[1],w:q[2],h:q[3]};if(overlap(p,r)&&p.vy>=0&&p.y+p.h-p.vy*dt<=r.y){p.y=r.y-p.h;p.vy=0;p.onGround=true;}}
    for(const q of level.hazards){const r={x:q[0],y:q[1],w:q[2],h:q[3]};if(overlap(p,r)){respawn(s);break;}}
    if(p.y>level.height||p.x<0)respawn(s); p.x=clamp(p.x,0,level.width-p.w);
    level.beacons.forEach((b,i)=>{if(!s.beacons[i]&&Math.hypot((p.x+p.w/2)-b.x,(p.y+p.h/2)-b.y)<42){s.beacons[i]=true;s.score+=100;}});
    level.checkpoints.forEach((c,i)=>{if(p.x>c.x&&i>s.checkpoint)s.checkpoint=i;});
    if(p.x+p.w>level.goal.x&&p.y+p.h>level.goal.y-80&&s.beacons.every(Boolean)){s.won=true;s.score+=500;}
    s.cameraX=clamp(p.x-W*.35,0,level.width-W);return s;
  }
  function draw(ctx,s){
    const cx=s.cameraX;ctx.clearRect(0,0,W,H);let g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,'#142b4b');g.addColorStop(1,'#07101d');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
    ctx.fillStyle='#1c385b';for(let i=0;i<28;i++){let x=((i*251-cx*.16)%1200+1200)%1200;let h=50+(i*37)%170;ctx.fillRect(x,H-70-h,60,h);}
    ctx.save();ctx.translate(-cx,0); for(const q of level.platforms){ctx.fillStyle='#3d6a99';ctx.fillRect(q[0],q[1],q[2],q[3]);ctx.fillStyle='#71b7e9';ctx.fillRect(q[0],q[1],q[2],6);} for(const q of level.hazards){ctx.fillStyle='#e34d6b';ctx.beginPath();for(let x=q[0];x<q[0]+q[2];x+=20){ctx.moveTo(x,q[1]+q[3]);ctx.lineTo(x+10,q[1]);ctx.lineTo(x+20,q[1]+q[3]);}ctx.fill();}
    level.beacons.forEach((b,i)=>{if(!s.beacons[i]){ctx.fillStyle='#ffd66b';ctx.beginPath();ctx.arc(b.x,b.y,13,0,Math.PI*2);ctx.fill();ctx.strokeStyle='#fff3b3';ctx.stroke();}});ctx.fillStyle=s.beacons.every(Boolean)?'#72f0ad':'#6b7894';ctx.fillRect(level.goal.x,level.goal.y-65,18,65);ctx.fillStyle='#f5f7ff';ctx.fillRect(level.goal.x+18,level.goal.y-65,70,28);
    const p=s.player;ctx.fillStyle='#8ce4ff';ctx.fillRect(p.x,p.y,p.w,p.h);ctx.fillStyle='#102238';ctx.fillRect(p.x+7,p.y+10,6,6);ctx.fillRect(p.x+19,p.y+10,6,6);ctx.restore();
    ctx.fillStyle='#d8e7ff';ctx.font='16px system-ui';ctx.fillText(`信标 ${s.beacons.filter(Boolean).length}/3   得分 ${s.score}   失误 ${s.deaths}`,18,28);if(s.won){ctx.fillStyle='#0a1829cc';ctx.fillRect(220,180,520,150);ctx.fillStyle='#9ff2bf';ctx.font='bold 34px system-ui';ctx.fillText('验收完成',380,240);ctx.font='18px system-ui';ctx.fillStyle='#e8f0ff';ctx.fillText('全部信标已收集，已抵达终点。按 R 可重玩。',286,278);}
  }
  function run(canvas,status){const ctx=canvas.getContext('2d');let s=makeState(),keys={};addEventListener('keydown',e=>{if(['ArrowLeft','ArrowRight',' ','a','d','A','D'].includes(e.key))e.preventDefault();keys[e.key.toLowerCase()]=true;if(e.key.toLowerCase()==='r')s=makeState();});addEventListener('keyup',e=>keys[e.key.toLowerCase()]=false);let last=performance.now();function frame(now){const dt=Math.min(.033,(now-last)/1000);last=now;step(s,{left:keys.a||keys.arrowleft,right:keys.d||keys.arrowright,jump:keys[' ']||keys.w||keys.arrowup},dt);draw(ctx,s);status.textContent=s.won?'验收完成：已收集全部信标并抵达终点。':'目标：穿过三段高空平台，收集 3 个信标并抵达终点。';requestAnimationFrame(frame);}requestAnimationFrame(frame);return s;}
  function selfTest(){const s=makeState(),out=[];out.push(['spawn',s.player.x===100&&s.player.y===1370]);for(let i=0;i<240;i++)step(s,{right:true},1/60);out.push(['movement',s.player.x>100]);for(let i=0;i<30;i++)step(s,{right:true,jump:i===0},1/60);out.push(['jump',s.player.y<1370]);out.push(['level-platforms',level.platforms.length>=10]);out.push(['beacons',level.beacons.length===3]);return out;}
  global.PlatformerCore={level,makeState,step,draw,run,selfTest};
  const c=document.getElementById('game'),status=document.getElementById('status'),tr=document.getElementById('test-result');if(location.search.includes('test=1')){c.style.display='none';tr.style.display='block';const r=selfTest();tr.textContent=r.map(x=>`${x[1]?'PASS':'FAIL'}  ${x[0]}`).join('\n');}else if(c&&status)run(c,status);
})(window);

