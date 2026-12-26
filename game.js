/* Skyline Relay, original 2D platformer. Engine uses feet coordinates in world pixels. */
(function(root){
'use strict';
const W=1024,H=576,DT=1/120,G=1750,JUMP=690,MAX=326;
const roofs=[
 [0,424,410],[514,368,286],[910,316,300],[1330,385,450],
 [1900,315,245],[2280,276,270],[2688,342,326],[3150,415,440],
 [3720,334,220],[4080,270,260],[4470,346,315],[4925,393,430],
 [5480,306,205],[5815,260,465]
].map(([x,y,w],id)=>({x,y,w,id,end:x+w}));
const pins=[2,6,10].map((id,i)=>({id,x:roofs[id].x+126,y:roofs[id].y,i}));
const traps=[3,7,11].map(id=>({id,x:roofs[id].x+195,y:roofs[id].y,w:54,h:23}));
const width=roofs.at(-1).end,goal={x:6100,y:260};
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const approach=(v,target,d)=>v<target?Math.min(v+d,target):Math.max(v-d,target);
function create(){
 return {p:{x:92,y:roofs[0].y,vx:0,vy:0,face:1,ground:0,age:0},ticks:0,cam:0,lit:0,
         deaths:0,checkpoint:0,coyote:12,buffer:0,pressed:false,jumps:0,won:false,
         flash:0,memo:'',memoTicks:0,pulse:0,lastEvent:'',stamp:0};
}
function message(s,text,time=150){s.memo=text;s.memoTicks=time;}
function emit(s,e){s.lastEvent=e;s.stamp++}
function respawn(s,type){
 const r=roofs[s.checkpoint];
 Object.assign(s.p,{x:r.x+(s.checkpoint?126:92),y:r.y,vx:0,vy:0,ground:r.id,face:1,age:0});
 s.cam=clamp(s.p.x-300,0,width-W);s.deaths++;s.flash=24;s.coyote=12;s.buffer=0;
 message(s,type==='spike'?'避开红色电刺 · 已返回存档点':'失足 · 已返回存档点',112);emit(s,type);
}
function step(s,input={}){
 if(s.won)return s;
 const p=s.p;
 ++s.ticks; ++p.age;
 for(const f of ['flash','memoTicks','pulse'])if(s[f]>0)--s[f];
 if(input.jump&&!s.pressed)s.buffer=15;
 else if(s.buffer>0)s.buffer--;
 s.pressed=!!input.jump;
 const dir=Number(!!input.right)-Number(!!input.left);
 if(dir)p.face=dir;
 p.vx=approach(p.vx,dir*MAX,(dir?(p.ground>=0?2280:1570):(p.ground>=0?2800:1060))*DT);
 if(p.ground>=0)s.coyote=12;else if(s.coyote>0)--s.coyote;
 if(s.buffer>0&&s.coyote>0){
  p.vy=-JUMP;p.ground=-1;s.buffer=s.coyote=0;s.jumps++;emit(s,'jump');
 }
 const prev=p.y;
 p.x=clamp(p.x+p.vx*DT,12,width-12);
 p.vy=Math.min(1020,p.vy+G*DT);p.y+=p.vy*DT;p.ground=-1;
 for(const r of roofs){
  if(p.vy>=0&&prev<=r.y+.001&&p.y>=r.y&&p.x+10>r.x&&p.x-10<r.end){
   p.y=r.y;p.vy=0;p.ground=r.id;break;
  }
 }
 for(const a of traps){
  if(p.x+9>a.x+3&&p.x-9<a.x+a.w-3&&p.y>a.y-a.h+4&&p.y-34<a.y){
   respawn(s,'spike');return s;
  }
 }
 if(p.y>H+64){respawn(s,'fall');return s;}
 for(const b of pins){
  if(Math.abs(p.x-b.x)<32&&p.y<=b.y+4&&p.y>=b.y-111&&!(s.lit&(1<<b.i))){
   s.lit|=1<<b.i;s.pulse=60;
   if(b.id>s.checkpoint)s.checkpoint=b.id;
   message(s,'信标 '+(b.i+1)+' 已接通 · 进度已保存');emit(s,'beacon');
  }
 }
 if(p.x>=goal.x-8&&p.ground===roofs.length-1){
  if(s.lit===7){s.won=true;emit(s,'won');}
  else if(!s.memoTicks){message(s,'还有信标未点亮 · 向左返回收集');emit(s,'locked')}
 }
 const target=clamp(p.x-310,0,width-W);
 s.cam+=clamp((target-s.cam)*.095,-7,7);
 return s;
}
function count(s){return (s.lit&1)+((s.lit>>1)&1)+((s.lit>>2)&1)}
function score(s){return count(s)*100+(s.won?500:0)}
// A replay is just normal left/right/jump input at 120 Hz. It never changes the world.
const takeoffs=[355,746,1155,1435,1725,2090,2495,2959,3255,3540,3890,4285,4730,5030,5304,5630];
function guide(s){
 return {right:true,jump:takeoffs.some(x=>s.p.x>=x&&s.p.x<x+6)};
}
const core={W,H,DT,roofs,pins,traps,goal,width,create,step,guide,count,score,clamp,MAX,JUMP,G,takeoffs};
root.Skyline=core;
if(typeof module!=='undefined')module.exports=core;
})(typeof window==='undefined'?globalThis:window);
