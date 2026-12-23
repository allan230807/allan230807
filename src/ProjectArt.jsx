import React,{useEffect,useRef,useState} from 'react';
import sprite from './lynx.png';

const clamp=n=>Math.min(1,Math.max(0,n));

// Draw the original mascot on a low-resolution court. The camera follows
// document scroll in both directions. A tap launches a separate shot.
export function Court({en,still}){
  const canvas=useRef(null),play=useRef(null);
  useEffect(()=>{
    const el=canvas.current,ctx=el.getContext('2d');
    const image=new Image();
    let pending=false,frame,visible=false,last=-1,shot=null,scroll=.5,dirty=true;
    const rect=(x,y,w,h,ink)=>{
      ctx.fillStyle=ink;ctx.fillRect(Math.round(x),Math.round(y),w,h);
    };
    function line(x1,y1,x2,y2,ink){
      const n=Math.max(1,Math.abs(x1-x2),Math.abs(y1-y2));
      for(let i=0;i<=n;i++)rect(x1+(x2-x1)*i/n,y1+(y2-y1)*i/n,1,1,ink);
    }
    function ball(x,y,spin){
      ctx.save();ctx.translate(Math.round(x),Math.round(y));
      for(let j=-7;j<=7;j++)for(let i=-7;i<=7;i++){
        const r=i*i+j*j;
        if(r>55)continue;
        const a=i*Math.cos(spin)+j*Math.sin(spin),b=j*Math.cos(spin)-i*Math.sin(spin);
        let color=(r>41||Math.abs(a)<.65||Math.abs(b)<.65||Math.abs(Math.abs(b)-4.7+.05*a*a)<.58)?'#582731':j-i>5?'#db552e':'#ff933f';
        if(i===-3&&j===-4)color='#ffda87';
        rect(i,j,1,1,color);
      }
      ctx.restore();
    }
    function render(time){
      const t=still?0:time/1000;
      const replay=shot!==null?clamp((time-shot)/1650):null;
      const p=replay===null?scroll:.42+replay*.33;
      ctx.clearRect(0,0,144,104);
      // Basketball court, key, rim and backboard.
      for(let k=0;k<23;k++){
        const x=3+6*k;
        const h=6+Math.round(4*Math.sin(k*1.7)+Math.cos(k)*3);
        rect(x,85-h,5,h,'#332845');
        if(k%3===1)rect(x+1,85-h,2,1,'#87527c');
      }
      rect(2,84,140,11,'#5b354b');rect(2,84,140,2,'#ef996c');
      for(let j=0;j<13;j++)rect(4+j*11,90,8,1,'#98525c');
      rect(16,96,112,1,'#462b43');
      rect(132,28,4,56,'#564667');rect(128,21,6,31,'#a693b8');
      rect(127,20,4,31,'#ffedcf');rect(127,32,2,10,'#fa9471');
      rect(126,81,14,3,'#987597');
      for(let j=0;j<5;j++){
        line(104+j*5,43,110+j*2,56,'#c6b6da');
      }
      line(106,48,122,48,'#fff1dc');line(109,53,119,53,'#cfadd4');
      // Enter on the left, hold center while the project is being read, then exit.
      const x= -50+87*clamp((p-.025)/.32)+117*clamp((p-.755)/.23);
      const u=replay===null?clamp((p-.54)/.21):clamp((replay-.12)/.78);
      const shooting=u>0&&u<1;
      const bounce=1-(2*((t*1.55)%1)-1)**2;
      const jump=shooting?Math.sin(Math.PI*clamp(u*1.65))*13:0;
      const y=48-(shooting?jump:Math.round(bounce*2));
      rect(x+5,85,30,2,'#332033');
      if(image.naturalWidth){
        ctx.save();ctx.imageSmoothingEnabled=false;
        ctx.translate(Math.round(x)+39,Math.round(y));ctx.scale(-1,1);
        const pose=shooting?1:Math.sin(t*3)>.985?4:0;
        ctx.drawImage(image,pose*13,0,13,13,0,0,39,39);
        ctx.restore();
      }
      if(shooting){
        const a=clamp(u/.74);
        const bx=77+37*a;
        const by=60-19*a-4*36*a*(1-a)+36*clamp((u-.74)/.26)**1.7;
        ball(bx,by,u*7);
      }else{
        const by=still?65:77-24*bounce;
        rect(x+36,85,12,1,'#382134');ball(x+42,by,t*3.6);
        rect(x+29,y+22,10,3,'#ffb766');rect(x+36,y+24,4,2,'#fffcd2');
      }
      rect(102,41,27,3,'#fa6655');rect(102,41,26,1,'#ffb277');
      if((u>.7&&shooting)||(replay!==null&&replay>.84)){
        ctx.font='bold 12px monospace';ctx.fillStyle='#8aefbf';ctx.fillText('+3',104,26);
      }
      if(replay===1)shot=null;
    }
    function measure(){
      const r=el.getBoundingClientRect();
      scroll=still?.45:clamp((innerHeight-r.top)/(innerHeight+r.height));
      dirty=true;
    }
    function tick(time){
      if(!visible)return;
      if(pending){pending=false;measure()}
      if(dirty||time-last>32){render(time);last=time;dirty=false}
      if(!still||shot!==null)frame=requestAnimationFrame(tick);
    }
    function queue(){if(visible&&!still)pending=true}
    function refresh(){
      cancelAnimationFrame(frame);if(!visible)return;
      measure();tick(performance.now());
    }
    play.current=()=>{shot=performance.now();refresh()};
    image.onload=refresh;image.src=sprite;
    const watcher=new IntersectionObserver(([e])=>{visible=e.isIntersecting;refresh()});
    watcher.observe(el);
    window.addEventListener('scroll',queue,{passive:true});
    window.addEventListener('resize',refresh);
    return ()=>{visible=false;watcher.disconnect();cancelAnimationFrame(frame);image.onload=null;window.removeEventListener('scroll',queue);window.removeEventListener('resize',refresh)};
  },[still]);
  return <button className="artButton court" onClick={()=>play.current?.()} aria-label={en?'Shoot a three-pointer with Lynx':'Lanzar un triple con Lynx'}>
    <canvas ref={canvas} width="144" height="104" aria-hidden="true"/>
    <span>{en?'Shoot':'Lanzar'} +3 ↗</span>
  </button>
}

export function AlertArt({en}){
  const [pulse,trigger]=useState(0);
  return <button className="artButton robot" onClick={()=>trigger(p=>p+1)} aria-label={en?'Simulate a notification':'Simular una notificación'}>
    <svg viewBox="0 0 144 102" aria-hidden="true" shapeRendering="crispEdges">
      <ellipse cx="71" cy="94" rx="31" ry="3" fill="#0d0c15"/>
      <g className="botFloat">
        <path d="M69 24V10h5v14" fill="#a28ad3"/>
        <rect className="led" x="67" y="6" width="9" height="8" fill="#ff9c98"/>
        <path d="M33 35h78v27H33z" fill="#584486"/>
        <path d="M39 28h6v-6h54v6h6v38h-6v5H45v-5h-6z" fill="#a28bd1"/>
        <path d="M39 28h6v-6h54v6h6v5H39Z" fill="#dfc2fb"/>
        <path d="M45 33h54v27H45Z" fill="#171429"/>
        <path d="M50 54h45M50 45h45M60 37v20M72 37v20M84 37v20" stroke="#30294a" strokeWidth="1"/>
        <path className="ticker" d="M49 51h6v-4h6v-6h5v8h7v5h5v-8h6v-5h5v-4h6" fill="none" stroke="#88eeb9" strokeWidth="2"/>
        <path d="M65 72h14v5H65z" fill="#725e9d"/>
        <path d="M51 76h42v10H51zM45 64h15v2H45z" fill="#b69dda"/>
        <path d="M78 65h4m3 0h4m3 0h4" stroke="#442d64" strokeWidth="2"/>
        <path className="radio" d="M29 34h-5v6h-4v13h4v5h5M18 28h-5v7H9v23h4v6h5" fill="none" stroke="#ffcf8f" strokeWidth="2"/>
      </g>
      <g key={pulse} className={pulse?'mail sent':'mail'}>
        <path d="M96 10h34v22H96Z" fill="#ffb59b"/>
        <path d="m96 10 17 13 17-13" stroke="#a64f66" fill="#ffe4b2" strokeWidth="2"/>
        <path d="M123 4h13v12H123Z" fill="#fa646e"/>
        <path d="M128 8h2v5" fill="none" stroke="white" strokeWidth="2"/>
      </g>
    </svg>
    <span key={pulse}>{pulse?(en?'Test alerts':'Alertas de prueba')+' · '+pulse:(en?'Simulate alert':'Simular alerta')} ↗</span>
  </button>
}
