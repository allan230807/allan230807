import React,{useEffect,useRef,useState} from 'react';
import {reef,fishCount} from './reef.mjs';
import './aquarium.css';

// Each palette has a belly, scales, fins and a contrasting stripe.
const palettes=[
  ['#fff1ae','#ff9a40','#ea5144','#fff8dc'],
  ['#d0faff','#55cefb','#4762ce','#233997'],
  ['#fff4be','#ffcf52','#f48238','#573467'],
  ['#ffdeea','#fa91b7','#bd477f','#ffeae6'],
  ['#d6ffca','#55e1b6','#1b949d','#f8e56c']
];
function aquarium(canvas,world,setScore,still){
  const ctx=canvas.getContext('2d'),back=document.createElement('canvas');
  let w,h,frame,last=0,visible=false,score=world.score;
  if(still){world.settle();setScore(world.score)}
  let draw=ctx;
  function rect(x,y,a,b,color){
    draw.fillStyle=color;draw.fillRect(Math.round(x),Math.round(y),a,b);
  }
  function landscape(){
    back.width=w;back.height=h;
    draw=back.getContext('2d');
    let seed=497;
    const rand=n=>Math.floor((seed=seed*16807%2147483647)/2147483647*n);
    const sea=draw.createLinearGradient(0,0,0,h);
    ['#47beb9','#208aa2','#185985','#223968','#252348'].forEach((c,i)=>sea.addColorStop(i/4,c));
    rect(0,0,w,h,sea);
    for(let x=-8;x<w+60;x+=26+rand(60)){
      const size=6+rand(21);
      for(let y=0;y<h*.76;y++){
        rect(x-y*.47,y,size+Math.floor(y*.09),1,'rgba(149,255,221,'+(.115*(1-y/h))+')');
        rect(x-y*.47-5,y,2,1,'#acffe612');
      }
    }
    for(let i=0;i<w;i+=2){
      const y=h*(.74+.06*Math.sin(i*.12)+.07*Math.sin(i*.033))+rand(4);
      rect(i,y,2,h,'#1d325c');
      if(rand(4)===0)rect(i,y-rand(14),2,14,'#1d325c');
    }
    for(let i=0;i<w/6;i++){
      const x=rand(w),a=rand(14)+4,y=h*.86-rand(9);
      rect(x,y,a,16,'#3d426e');rect(x+2,y-2,a-4,4,'#5b5885');
      rect(x+1,y+1,2,5,'#7b6591');
    }
    for(let i=0;i<w;i+=2){
      const y=Math.round(h*.89+2*Math.sin(i*.1)+1.4*Math.sin(i*.24));
      rect(i,y,2,h,'#aa646d');rect(i,y,2,6,'#e59476');rect(i,y,2,2,'#ffce92');
      rect(i,y+rand(11),2,1,rand(2)?'#864c68':'#ffda99');
    }
    for(let i=0;i<w/14;i++){
      const x=rand(w),y=h*.94+rand(5);
      rect(x,y,6,2,'#653e67');rect(x+1,y-1,4,2,'#925479');rect(x+1,y-1,2,1,'#e08b96');
    }
    // A small stepped stone arch on the seabed.
    const x=Math.round(.58*w),y=Math.round(.89*h);
    for(const k of [0,1]){
      for(let j=0;j<4;j++){
        const a=x+k*18,b=y-j*4;
        rect(a,b-3,8,4,'#393256');rect(a,b-3,6,3,'#8b6d90');rect(a,b-3,2,3,'#bc8d93');
      }
    }
    rect(x-2,y-18,30,5,'#4a395e');rect(x,y-20,26,5,'#86658a');rect(x+2,y-21,22,2,'#bd909e');
    rect(x-1,y-20,9,2,'#5db895');rect(x+1,y-19,3,5,'#288482');
    rect(x+17,y-22,8,2,'#62d6a5');rect(x+21,y-20,3,3,'#3e987e');
    draw=ctx;
  }
  function kelp(x,y,n,t,red){
    const colors=red?['#973d71','#e76481','#ffa791']:['#156277','#209e8a','#69d49d'];
    for(let j=0;j<n;j++){
      const a=x+Math.sin(t*1.5+j*.4+x)*j*.3,b=y-2*j;
      rect(a,b,2,3,colors[1]);rect(a+1,b,1,3,colors[0]);
      if(j%3===0){
        const d=j%2?1:-1;
        rect(a+(d>0?1:-3),b-1,4,2,colors[1]);
        rect(a+(d>0?4:-5),b-3,3,3,colors[1]);rect(a+(d>0?5:-5),b-4,2,2,colors[2]);
      }
    }
  }
  function heart(x,y){
    rect(x-2,y-1,2,1,'#ffc0d0');rect(x+1,y-1,2,1,'#ffc0d0');
    rect(x-3,y,7,2,'#ff6593');rect(x-2,y+2,5,1,'#ff6593');
    rect(x-1,y+3,3,1,'#ff6593');rect(x,y+4,1,1,'#fb4079');rect(x-2,y,1,1,'#fff');
  }
  function sprite(f,i,t){
    const [light,body,fin,stripe]=palettes[i],outline='#19203e';
    const x=Math.round(f.x*w),y=Math.round(f.y*h);
    const phase=Math.sin(t*10+i*2),flap=Math.round(phase*1.4),tall=i===2?2:0;
    ctx.save();ctx.translate(x,y);ctx.scale(f.dir,1);
    // Moving tail lobes, dorsal and pelvic fins behind the body.
    for(let k=0;k<5;k++){
      const depth=2+k+((i===3||i===1)?1:0),a=-5-k,b=Math.round(flap*k/4);
      rect(a,b-depth,1,depth*2,outline);
      if(k<4)rect(a,b-depth+1,1,depth*2-2,k===3?light:fin);
    }
    rect(-4,-6-tall,7,4,outline);rect(-4,-6-tall,5,2,fin);rect(-3,-6-tall,3,1,light);
    rect(-3,3+tall,5,3,fin);rect(-3,5+tall,3,1,outline);
    for(let k=-6;k<=7;k++){
      const r=[1,2,3,4,4,4,4,4,4,4,4,3,2,1][k+6]+(Math.abs(k)<5?tall:0);
      rect(k,-r-1,1,2*r+2,outline);
      const band=i===0?(k===-4||k===-3||k===2):i===2?(k===-2||k===1):i===3?(k===-2||k===-1):false;
      rect(k,-r,1,r*2,band?stripe:body);
      rect(k,-r,1,1,band?stripe:light);
      rect(k,r-2,1,2,band?stripe:light);
      if(i===1||i===4)rect(k,-1,1,2,stripe);
    }
    rect(-3,flap,4,2,fin);rect(-4,flap,2,1,light);
    rect(3,-3,3,4,'#fff8dc');rect(4,-2,2,3,outline);rect(5,-2,1,1,'#fff');
    rect(6,1,2,1,outline);rect(3,1,2,1,'#ff8778');
    ctx.restore();
    if(f.full)heart(x,Math.max(3,Math.round(y-13-tall-f.glow*4)));
    if(f.meal){
      const a=Math.round(f.meal.x*w),b=Math.round(f.meal.y*h);
      rect(a-2,b-1,5,3,'#7d4034');rect(a-1,b-2,3,5,'#ff9d43');rect(a-1,b-2,2,2,'#fff6a1');
    }
  }
  function paint(){
    const t=world.time;
    ctx.drawImage(back,0,0);
    for(let i=0;i<w;i+=4){
      const y=2+Math.round(Math.sin(t*2+i*.21));
      rect(i,0,4,y,'#b1f5d7');rect(i,y,4,2,'#62ded1');
      if(i%12===0)rect(i,y+4,4,1,'#88e8dd');
    }
    for(let i=0;i<w/9;i++){
      const y=Math.round(h*.87-(i*27+t*(7+i%5))%(h*.8));
      const x=Math.round((i*43+3*Math.sin(t+i)+6)%w);
      rect(x,y,1,1,'#bcf5ec');
      if(i%3===1){rect(x+1,y-1,2,1,'#87d5e3');rect(x+3,y,1,2,'#5cb0cd');rect(x+1,y+2,2,1,'#67cbd5')}
    }
    for(const [x,n,c] of [[.02,23],[.075,14],[.125,8,1],[.35,7],[.39,10,1],[.77,7],[.89,13,1],[.94,19],[.99,26]])
      kelp(x*w,h*.91,n,t,c);
    world.fish.forEach((f,i)=>sprite(f,i,t));
    if(score!==world.score){score=world.score;setScore(score)}
  }
  function loop(now){
    if(!visible||still)return;
    if(now-last>=32){world.advance(Math.min(.06,(now-last)/1000),w,h);last=now;paint()}
    frame=requestAnimationFrame(loop);
  }
  function size(){
    w=canvas.width=Math.max(134,Math.round(canvas.clientWidth/2.8));
    h=canvas.height=Math.max(96,Math.round(canvas.clientHeight/2.8));
    landscape();paint();
  }
  size();
  const resize=new ResizeObserver(size);
  resize.observe(canvas);
  const io=new IntersectionObserver(([e])=>{
    visible=e.isIntersecting;cancelAnimationFrame(frame);
    if(visible){last=performance.now();paint();loop(last)}
  });
  io.observe(canvas);
  return {feed(x){world.feed(x,w,h,still);paint()},
    close(){visible=false;resize.disconnect();io.disconnect();cancelAnimationFrame(frame)}};
}

export default function Aquarium({en,still}){
  const canvas=useRef(null),tank=useRef(null);
  const [world,reset]=useState(reef),[score,setScore]=useState(0);
  useEffect(()=>{
    const game=aquarium(canvas.current,world,setScore,still);
    tank.current=game;
    return ()=>{game.close();tank.current=null};
  },[world,still]);
  const done=score===fishCount;
  const label=en?'Feed the fish':'Dar comida';
  function drop(x){
    if(done){reset(reef);setScore(0)}
    else tank.current?.feed(x);
  }
  return <section id="pecera">
    <h2>{en?'The aquarium':'La pecera'}</h2>
    <p>{en?'Tap the water to drop food. Can you earn a heart from each fish?':'Toca el agua para soltar comida. ¿Puedes conseguir un corazón de cada pez?'}</p>
    <div className="fishFrame">
      <button className="glass" aria-label={done?(en?'Play again':'Otra partida'):label} onClick={e=>{
        const b=e.currentTarget.getBoundingClientRect();
        drop(e.detail?(e.clientX-b.left)/b.width:.5);
      }}>
        <canvas ref={canvas} aria-hidden="true"/>
        {done&&<strong>{en?'All five fed!':'¡Los cinco comieron!'}</strong>}
      </button>
      <div className="fishPanel">
        <span role="status" aria-label={en?'Fish fed':'Peces alimentados'}><b aria-hidden="true">♥</b> {score} / {fishCount}</span>
        <button onClick={()=>drop(.2+Math.random()*.6)}>{done?(en?'Play again':'Otra partida'):label}</button>
      </div>
    </div>
  </section>
}
