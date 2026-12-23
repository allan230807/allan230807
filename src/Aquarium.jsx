import React,{useEffect,useRef,useState} from 'react';

const species=[
  ['><(((°>','<°)))><','#ffae71'],['><o>','<o><','#ffe497'],['>==(:>','<:)==<','#e5a1e5'],
  ['><((@>','<@))><','#87e8cc'],['>--(°>','<°)--<','#ff9292']
];

function game(canvas,score,food,paused){
  let frame,last=0,seen=false,w,h,elapsed=0,bits=[],count=0;
  const ctx=canvas.getContext('2d');
  const fish=species.map((s,i)=>({x:.16+i*.17,y:.20+.105*i,dir:i%2?-1:1,eaten:false}));
  const limit=(x,a,b)=>Math.min(b,Math.max(a,x));
  food.current=x=>{
    if(paused.current||count===fish.length||bits.length>=8)return;
    bits.push({x:limit(x,.13,.87),y:.045});
  };
  function print(s,x,y,ink,size=16){
    ctx.fillStyle=ink;ctx.font='bold '+size+'px "IBM Plex Mono",monospace';
    ctx.textAlign='center';ctx.fillText(s,x*w,y*h);
  }
  function paint(dt){
    elapsed+=dt;
    const t=elapsed;
    ctx.clearRect(0,0,w,h);
    for(let n=0;n<w/12+1;n++){
      print(n%3?'~':'≈',n*12/w,.052+Math.sin(t*2+n*.5)*.008,'#68b3be',18);
      print('.,:·'[n%4],n*12/w,.981-Math.sin(n*.44)*.015,'#cc9978',18);
    }
    for(let n=0;n<18;n++){
      const x=(.08+n*.221+.015*Math.sin(t*1.6+n))%1,y=.93-(n*.21+t*.07)%.88;
      print(n%2?'o':'°',x,y,'#548ba7',11);
    }
    for(const [x,amount] of [[.048,6],[.092,4],[.28,2],[.67,4],[.72,2],[.93,7],[.964,3]]){
      for(let j=0;j<amount;j++)print((j%2?'(' : ')')+'|',x+.005*Math.sin(t*2+j),.93-j*.053,j%2?'#49a293':'#77c49f');
    }
    print('_.-^^-._',.18,.95,'#786892');print('/__\\',.53,.94,'#a48ab3');
    print('(_/\\_)',.83,.96,'#9c7f9d');
    for(const b of bits){
      b.y+=dt*.105;
      print('*',b.x,b.y,'#ffcb78',20);
    }
    bits=bits.filter(b=>b.y<.86);
    for(let i=0;i<fish.length;i++){
      const f=fish[i],s=species[i];
      const target=!f.eaten&&bits[0];
      if(target){
        const dx=(target.x-f.x)*w,dy=(target.y-f.y)*h;
        const d=Math.hypot(dx,dy);
        const step=Math.min(1,dt*(172+i*13)/Math.max(d,.1));
        f.x+=dx*step/w;f.y+=dy*step/h;
        if(Math.abs(dx)>2)f.dir=Math.sign(dx);
        if(d<14){bits.shift();f.eaten=true;score(++count);if(count===fish.length)bits=[]}
      }else{
        f.x+=dt*f.dir*(30+5*i)/w;
        f.y+=(.21+i*.122+.05*Math.sin(t+i)-f.y)*Math.min(1,dt*2);
        if(f.x<.13)f.dir=1;
        if(f.x>.87)f.dir=-1;
      }
      const size=w<500?14:19;
      print(s[f.dir===1?0:1],f.x,f.y,s[2],size);
      if(f.eaten)print('♥',f.x,f.y-.063,'#ff91ac',14);
    }
  }
  function loop(time){
    if(!seen)return;
    if(!paused.current&&time-last>=25){paint(Math.min(.05,(time-last)/1000));last=time}
    frame=requestAnimationFrame(loop);
  }
  const resize=new ResizeObserver(()=>{
    w=canvas.clientWidth;h=canvas.clientHeight;
    const dpr=Math.min(2,window.devicePixelRatio||1);
    canvas.width=w*dpr;canvas.height=h*dpr;ctx.scale(dpr,dpr);paint(0);
  });
  const watch=new IntersectionObserver(([entry])=>{
    seen=entry.isIntersecting;cancelAnimationFrame(frame);if(seen)loop(performance.now());
  });
  resize.observe(canvas);watch.observe(canvas);
  return ()=>{seen=false;cancelAnimationFrame(frame);resize.disconnect();watch.disconnect()};
}
export default function Aquarium({still}){
  const canvas=useRef(),food=useRef(),paused=useRef(still);
  const [score,setScore]=useState(0),[round,reset]=useState(0),[stop,pause]=useState(still);
  useEffect(()=>game(canvas.current,setScore,food,paused),[round]);
  useEffect(()=>{paused.current=still;pause(still)},[still]);
  function toggle(){paused.current=!paused.current;pause(paused.current)}
  const done=score===species.length;
  return <section id="pecera">
    <h2>La pecera</h2>
    <p>Toca el agua para soltar comida. Cada pez que coma gana un corazón.</p>
    <div className="tank">
      <canvas ref={canvas} aria-label="Pecera de cinco peces. Pulsa el botón de comida o toca el agua." onClick={e=>{
        const box=e.currentTarget.getBoundingClientRect();
        food.current?.((e.clientX-box.left)/box.width);
      }}/>
      {(done||stop)&&<strong className="message">{done?'¡Todos comieron! ♥':'En pausa'}</strong>}
    </div>
    <div className="tools">
      <span role="status">♥ {score} / 5</span>
      {done?<button onClick={()=>{setScore(0);reset(r=>r+1)}}>Otra partida</button>:<>
        <button disabled={stop} onClick={()=>food.current?.(.25+Math.random()*.5)}>Dar comida</button>
        <button onClick={toggle}>{stop?'Jugar':'Pausar'}</button></>}
    </div>
  </section>
}
