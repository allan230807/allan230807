import React,{useEffect,useRef,useState} from 'react';
import {tokenize} from './tokenize.mjs';

export default function TokenMeter({en,still}){
  const [total,setTotal]=useState(0),[shown,display]=useState(0);
  const [visible,setVisible]=useState(false),[round,replay]=useState(0);
  const footer=useRef(null),last=useRef(0);
  useEffect(()=>{
    const watch=new IntersectionObserver(([entry])=>setVisible(entry.isIntersecting));
    watch.observe(footer.current);
    return ()=>watch.disconnect();
  },[]);
  useEffect(()=>{
    if(!visible)return;
    const root=document.querySelector('main');
    const compute=()=>setTotal(tokenize(root.innerText).length);
    let timer;
    const observer=new MutationObserver(()=>{
      clearTimeout(timer);timer=setTimeout(compute,220);
    });
    observer.observe(root,{characterData:true,childList:true,subtree:true});compute();
    return ()=>{clearTimeout(timer);observer.disconnect()};
  },[visible]);
  useEffect(()=>{
    if(!visible){last.current=0;display(0);return}
    if(still){display(total);return}
    const start=performance.now(),from=last.current;
    let frame;
    function tick(now){
      const pct=Math.min(1,(now-start)/(from===0?1400:460));
      last.current=Math.round(from+(total-from)*(1-(1-pct)**3));
      display(last.current);
      if(pct<1)frame=requestAnimationFrame(tick);
    }
    frame=requestAnimationFrame(tick);
    return ()=>cancelAnimationFrame(frame);
  },[total,visible,still,round]);
  return <footer ref={footer} className="meter">
    <div className="meterText">
      <h3>{en?'Tokens on this page':'Tokens en esta página'}</h3>
      <span>{en?'Plus the ones I spent asking “why?”':'Y eso sin contar los «¿por qué no funciona?»'}</span>
      <small>{en?'Counted locally by Lynx':'Contados aquí mismo por Lynx'}</small>
    </div>
    <button className="readTokens" onClick={()=>{last.current=0;replay(r=>r+1)}} aria-label={(en?'Count again. Tokens: ':'Volver a contar. Tokens: ')+total}>
      <span className="digits" aria-hidden="true">{String(shown).padStart(Math.max(5,String(total).length),'0').split('').map((d,i)=>
        <span key={i}><b key={d}>{d}</b></span>)}</span>
      <span className="meterLine"><i style={{transform:'scaleX('+shown/Math.max(1,total)+')'}}/></span>
      <small>↻ {en?'Count again':'Volver a contar'}</small>
    </button>
    <a href="#inicio">↑ {en?'Back to top':'Volver arriba'}</a>
  </footer>
}
