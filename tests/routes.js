(function(root){
'use strict';
const g=typeof module!=='undefined'?require('../game.js'):root.Skyline;
function runTests(){
 const rows=[];
 const check=(name,test)=>{if(!test)throw Error('FAIL '+name);rows.push('PASS  '+name)};
 const sim=(s,n,input)=>{for(let i=0;i<n;i++)g.step(s,input(s,i));return s};
 let s=g.create();
 check('spawn and first roof are visible',s.p.x>=12&&s.p.x<g.W&&s.p.y-43>0&&s.p.y===g.roofs[0].y&&s.p.y<g.H);
 sim(s,120,()=>({}));check('idle is stable for a full second',s.p.y===424&&s.p.ground===0&&s.deaths===0);
 let min=s.p.y;
 for(let i=0;i<115;i++){g.step(s,{jump:true});min=Math.min(min,s.p.y)}
 check('held jump never repeats on landing',s.jumps===1&&s.p.ground===0);
 check('jump height covers highest rise with a margin',424-min>125&&Math.max(...g.roofs.slice(1).map((r,i)=>g.roofs[i].y-r.y))<95);
 s=g.create();while(s.p.ground>=0&&s.ticks<200)g.step(s,{right:true});
 sim(s,5,()=>({right:true}));g.step(s,{right:true,jump:true});
 check('late jump recovers within coyote window',s.jumps===1&&s.p.vy<0);
 s=g.create();sim(s,200,()=>({right:true}));
 check('a missed gap restores spawn and counts one fall',s.deaths===1&&s.checkpoint===0&&s.p.y===424&&s.p.x<410);
 s=g.create();while(!s.deaths&&s.ticks<700){
  const input=g.guide(s);if(s.p.x>1220)input.jump=false;g.step(s,input);
 }
 check('first electrical strip restores the lit relay',s.lastEvent==='spike'&&s.checkpoint===2&&s.lit===1&&s.p.x===1036&&s.p.y===316);
 sim(s,45,()=>({}));check('saved beacon does not award twice',g.score(s)===100);
 // Isolated unit setup for the locked finish only. The full run below never injects state.
 s=g.create();Object.assign(s.p,{x:g.goal.x,y:g.goal.y,ground:13});g.step(s,{});
 check('finish stays locked without the three relays',!s.won&&s.lastEvent==='locked');
 s=g.create();const landed=new Set([0]),events=[],inputTrace=[];
 while(!s.won&&s.ticks<3600){
  const before=s.stamp;const action=g.guide(s);inputTrace.push(action.jump?3:1);g.step(s,action);
  if(before!==s.stamp)events.push([s.ticks,s.lastEvent]);
  if(s.p.ground>=0)landed.add(s.p.ground);
  if(s.p.y>g.H||s.p.y<45||s.p.x-s.cam<0||s.p.x-s.cam>g.W)throw Error('camera lost the player at '+s.ticks);
 }
 check('whole route stays in view and lands on all 14 roofs',landed.size===14&&s.deaths===0);
 check('normal inputs light all relays and finish in 2217 ticks',s.won&&s.ticks===2217&&s.lit===7&&s.jumps===16&&g.score(s)===800);
 check('exactly three beacon events',events.filter(e=>e[1]==='beacon').length===3);
 const end=JSON.stringify(s);g.step(s,{left:true});check('win freezes the result',end===JSON.stringify(s));
 for(const fps of [30,60,120,144]){
  const t=g.create();let frame=0;
  while(!t.won&&frame<25*fps){
   const limit=Math.floor(++frame*120/fps);
   while(t.ticks<limit&&!t.won){const mask=inputTrace[t.ticks];g.step(t,{right:!!(mask&1),jump:!!(mask&2)})}
  }
  check('same replay at '+fps+' Hz',JSON.stringify(t)===end);
 }
 return {rows,events,ticks:s.ticks,seconds:s.ticks/120,score:g.score(s),deaths:s.deaths,jumps:s.jumps};
}
if(typeof module!=='undefined'){
 module.exports=runTests;
 if(require.main===module){const r=runTests();console.log(r.rows.join('\n'));console.log(JSON.stringify({...r,rows:r.rows.length}))}
}else root.runRouteTests=runTests;
})(typeof window==='undefined'?globalThis:window);
