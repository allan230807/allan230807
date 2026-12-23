import React,{useEffect,useRef,useState} from 'react';
import sprite from './lynx.png';

// The first row of the original 13 × 13 sprite sheet contains neutral,
// happy, thinking, alert and blinking poses. Isolate the head above row 8.
export default function Mascot({en,still}){
  const ref=useRef(null),timer=useRef();
  const [pose,setPose]=useState(0);
  useEffect(()=>{
    if(still)return;
    const element=ref.current;
    let frame,timeout,visible=false;
    const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting});
    observer.observe(element);
    const move=(e)=>{
      if(!visible||e.pointerType==="touch")return;
      const box=element.getBoundingClientRect();
      if(box.bottom<0||box.top>innerHeight)return;
      cancelAnimationFrame(frame);
      frame=requestAnimationFrame(()=>{
        const x=Math.tanh((e.clientX-box.left-box.width*.36)/240);
        const y=Math.tanh((e.clientY-box.top-box.height*.4)/175);
        element.style.setProperty('--look','translate('+x*5+'%,'+y*3+'%) rotate('+x*8+'deg) rotateY('+x*18+'deg) rotateX('+(-y*14)+'deg)');
      });
    };
    const blink=setInterval(()=>{
      if(!visible)return;
      setPose(p=>p===0?4:p);
      timeout=setTimeout(()=>setPose(p=>p===4?0:p),165);
    },4200);
    window.addEventListener('pointermove',move,{passive:true});
    return ()=>{observer.disconnect();window.removeEventListener('pointermove',move);clearInterval(blink);clearTimeout(timeout);cancelAnimationFrame(frame)};
  },[still]);
  useEffect(()=>()=>clearTimeout(timer.current),[]);
  function react(){
    clearTimeout(timer.current);setPose(1);
    timer.current=setTimeout(()=>setPose(0),1150);
  }
  const sheet={backgroundImage:'url('+sprite+')'};
  return <button ref={ref} className="mascot" onClick={react} aria-label={en?'Pet Lynx':'Acariciar a Lynx'}>
    <span className="shadow"/>
    {pose===1?<><span className="pixel happy" style={sheet}/><b>♥</b></>:<>
      <span className="pixel body" style={sheet}/>
      <span className="pixel head" style={{...sheet,backgroundPosition:pose===4?'100% 0':'0 0'}}/>
    </>}
  </button>
}
