import React,{useEffect,useRef,useState} from 'react';
import lynx from './lynx.png';

const goal=10;
const bound=n=>Math.max(12,Math.min(188,n));

// One falling item per lane at a time. All game coordinates are in a fixed
// 200 × 100 space, independent of the CRT's CSS size and device pixel ratio.
export default function TokenDrop({en,onExit,gameKey}){
  const canvas=useRef(null),player=useRef({}),button=useRef(null);
  const [mode,setMode]=useState('intro'),[score,setScore]=useState(0),[lives,setLives]=useState(3);
  const playing=mode==='play';
  useEffect(()=>{
    if(!playing){button.current?.focus({preventScroll:true});return}
    const screen=canvas.current,ctx=screen.getContext('2d');
    const avatar=new Image();avatar.src=lynx;
    const control=player.current={x:100,target:100,dir:0};
    let last=0,frame,points=0,health=3,step=0,flash=0,visible=true;
    function spawn(){
      const x=18+Math.floor(Math.random()*165);
      return {x,y:3,bad:++step%3===0};
    }
    let item=spawn();
    function rectangle(x,y,w,h,color){
      ctx.fillStyle=color;ctx.fillRect(Math.round(x),Math.round(y),w,h);
    }
    function paint(time){
      const dt=last?Math.min(.045,(time-last)/1000):0;
      last=time;
      if(!visible||document.hidden){frame=requestAnimationFrame(paint);return}
      if(control.dir)control.target=bound(control.x+160*control.dir*dt);
      control.x+=Math.sign(control.target-control.x)*Math.min(Math.abs(control.target-control.x),dt*220);
      item.y+=dt*(46+points*3);
      if(item.y>=72&&item.y<=94&&Math.abs(item.x-control.x)<14){
        if(item.bad){setLives(--health);flash=time+220}
        else setScore(++points);
        if(!health||points===goal){setMode(health?'won':'lost');return}
        item=spawn();
      }else if(item.y>100)item=spawn();
      ctx.clearRect(0,0,200,100);
      if(flash>time)rectangle(0,0,200,100,'#692d3c');
      for(let i=0;i<27;i++)rectangle(i*61%200,i*73%90,1,1,'#49675a');
      rectangle(0,96,200,1,'#99cda9');
      for(let j=0;j<20;j++)rectangle(j*11,98,6,1,'#49675a');
      const {x,y,bad}=item;
      if(bad){
        for(let j=-4;j<=4;j++){
          rectangle(x+j,y+j,2,2,'#ff8785');rectangle(x-j,y+j,2,2,'#ff8785');
        }
      }else{
        rectangle(x-4,y-5,9,11,'#ffbc5b');rectangle(x-5,y-3,11,7,'#ffbc5b');
        rectangle(x-2,y-3,5,7,'#956135');rectangle(x-1,y-3,2,6,'#ffe29b');
      }
      if(avatar.naturalWidth){
        ctx.imageSmoothingEnabled=false;
        ctx.drawImage(avatar,0,0,13,13,Math.round(control.x-13),71,26,26);
      }
      frame=requestAnimationFrame(paint);
    }
    screen.focus({preventScroll:true});
    const watch=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;last=0});
    watch.observe(screen);
    frame=requestAnimationFrame(paint);
    return ()=>{watch.disconnect();cancelAnimationFrame(frame)};
  },[playing]);
  useEffect(()=>{
    gameKey.current=key=>{
      if(!playing){if(key==='Enter'||key===' ')start();return}
      const direction=['a','A','ArrowLeft'].includes(key)?-1:['d','D','ArrowRight'].includes(key)?1:0;
      if(direction){const c=player.current;c.dir=0;c.target=bound(c.target+direction*26)}
    };
    return ()=>{gameKey.current=null};
  },[playing,gameKey]);
  function position(e){
    const box=e.currentTarget.getBoundingClientRect();
    player.current.target=bound(200*(e.clientX-box.left)/box.width);player.current.dir=0;
  }
  function key(e){
    if(['ArrowLeft','ArrowRight','a','d','A','D'].includes(e.key)){
      e.preventDefault();player.current.dir=['ArrowLeft','a','A'].includes(e.key)?-1:1;
    }
  }
  function start(){setLives(3);setScore(0);setMode('play')}
  return <div className="drop" onKeyDown={e=>{if(e.key==='Escape')onExit()}}>
    {playing?<><div className="hud"><span>{score} / {goal}</span><span>{'♥'.repeat(lives)}</span></div>
      <canvas tabIndex="0" aria-label={en?'Move Lynx with the arrow keys or drag':'Mueve a Lynx con las flechas o arrastra'} width={200} height={100} ref={canvas} onPointerDown={position} onPointerMove={position} onKeyDown={key} onKeyUp={()=>player.current.dir=0} onBlur={()=>player.current.dir=0}/>
    </>:<>
      <h4>{mode==='intro'?'TOKEN DROP':mode==='won'?(en?'YOU WIN!':'¡GANASTE!'):(en?'GAME OVER':'FIN DEL JUEGO')}</h4>
      {mode!=='intro'&&<div>{score} / {goal} tokens</div>}
      <p>{en?'Catch 10 coins with Lynx. Dodge the red X.':'Atrapa 10 monedas con Lynx. Esquiva las X rojas.'}</p>
      <small>{en?'← → · mouse · touch':'← → · ratón · táctil'}</small>
      <button ref={button} onClick={start}>{mode==='intro'?(en?'Start':'Jugar'):(en?'Play again':'Otra partida')} ▶</button>
    </>}
  </div>
}
