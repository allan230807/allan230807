import React, {useEffect, useRef} from 'react';

// A small, seeded pixel landscape. The skyline remains the same at every visit.
function landscape(canvas, night, still) {
  const c=canvas.getContext('2d');
  let width, height, frame, last=-1000, active=true;
  let sky, stars, lights, cat, sun;
  let seed;
  const rnd=()=> (seed=seed*16807%2147483647)/2147483647;
  const int=n=>Math.floor(rnd()*n);
  function rect(x,y,w,h,ink) {
    c.fillStyle=ink; c.fillRect(Math.round(x),Math.round(y),w,h);
  }
  function build() {
    const box=canvas.getBoundingClientRect();
    width=canvas.width=Math.max(145,Math.round(box.width/2.55));
    height=canvas.height=Math.round(box.height*width/Math.max(1,box.width));
    seed=12345; stars=[]; lights=[];
    const w=width,h=height,small=w<290;
    const horizon=Math.floor(h*(small?.78:.68));
    const sx=Math.floor(w*(small?.72:.77));
    const sy=horizon-(small?22:27);
    const colors=night?['#11142e','#212354','#423867','#99587b','#d4858f']:['#251e49','#4d316c','#99518a','#ea7980','#ffb973'];
    const grad=c.createLinearGradient(0,0,0,horizon);
    colors.forEach((color,i)=>grad.addColorStop([0,.29,.58,.8,1][i],color));
    rect(0,0,w,h,grad);
    // A little ordered dithering softens the bands between sky colors.
    for(let y=0;y<horizon;y++)for(let x=y%2;x<w;x+=2)
      if(rnd()<.34) rect(x,y,1,1,'#fff4ca0a');
    for(let i=0;i<w*.45;i++){
      const x=int(w),y=int(sy*.87);
      stars.push([x,y,rnd()*7,i%14===0]);
    }
    const r=small?15:23;
    sun=[sx,sy,r];
    let glow=c.createRadialGradient(sx,sy,r*.75,sx,sy,r*3.5);
    glow.addColorStop(0,night?'#cbe8ff47':'#ffad6288');glow.addColorStop(1,'#ffcf8a00');
    rect(sx-r*4,sy-r*4,r*8,r*8,glow);
    for(let dy=-r;dy<=r;dy++){
      const dx=Math.round(Math.sqrt(r*r-dy*dy));
      if(!night&&dy>6&&(dy%5===0||dy>15&&dy%5===1))continue;
      const clip=night?Math.abs(dy+5)>r?-dx:Math.round(Math.sqrt(Math.max(0,r*r-(dy+5)**2)))-6:-dx;
      rect(sx-dx,sy+dy,Math.max(0,dx-Math.max(-dx,clip)+1),1,night?'#f9ecd9':dy>12?'#ffb473':dy>4?'#ffd483':'#fff0b6');
    }
    // Broken ribbons of cloud.
    for(let i=0;i<18;i++){
      let x=int(w+50)-25,y=sy+int(41)-27;
      const ink=night?'#9671ac45':y>sy?'#ffb59191':'#f391ad65';
      for(let j=0;j<7;j++)rect(x+int(36),y+int(5),3+int(32),1+int(2),ink);
    }
    function ridge(offset,scale,ink,shade){
      let drift=0;
      for(let x=0;x<w;x++){
        drift=drift*.85+rnd()*2.6-1.3;
        const y=horizon+offset+drift-scale*(.53*Math.sin(x/29+offset)+.23*Math.sin(x/8)+.1*Math.sin(x/3)+.5*Math.cos(x/65));
        rect(x,y,1,h,ink);
        for(let k=0;k<6;k++)if(rnd()<.6)rect(x,y+int(9),1,1,shade);
      }
    }
    ridge(-5,13,night?'#4d396a':'#a05079','#fca98b43');
    ridge(3,13,night?'#342952':'#673967','#cc79a340');
    ridge(10,10,night?'#221d40':'#452955','#191b4033');
    // Distant buildings, lit windows and roof antennas.
    for(let layer=0;layer<3;layer++){
      let x=-3;
      while(x<w){
        const bw=3+int(6+layer*6);
        const by=horizon+9+layer*13-int(14+layer*6)-Math.round(5*Math.cos(x/42));
        const ink=['#452954','#2e2145','#1c182f'][layer];
        rect(x,by,bw,h,ink);rect(x,by,bw,1,'#f68a9b59');
        rect(x+bw-2,by+1,2,h,'#100f244a');
        if(int(3)===0)rect(x+1,by-2,Math.floor(bw*.47),2,ink);
        if(int(11)===0){rect(x+2,by-8,1,9,ink);rect(x,by-6,5,1,ink);rect(x+2,by-9,1,1,'#ffa59f')}
        for(let yy=by+2;yy<h;yy+=3+layer) for(let xx=x+1;xx<x+bw-2;xx+=3+layer){
          if(int(5)<2)continue;
          const color=['#ffc680','#ff9670','#f5798b','#eb7b98','#715386','#ffe49a'][int(6)];
          rect(xx,yy,layer===2?2:1,1,color);
          if(int(12)===1)lights.push([xx,yy,color,rnd()*8]);
        }
        x+=bw+int(2);
      }
    }
    const black='#100f20';
    const roof=h-14;
    rect(0,h-5,w,5,black);
    rect(w*.68,roof,Math.ceil(w*.4),16,black); rect(w*.68,roof,Math.ceil(w*.4),1,'#754461');
    rect(0,h-10,Math.ceil(w*.24),11,black);
    // Paired wires, TV aerials and a cat on the roof.
    const pole=w-17;
    rect(pole,roof-49,2,50,black);rect(pole-5,roof-46,12,2,black);rect(pole-3,roof-41,8,1,black);
    for(let x=0;x<=w;x++){
      const d=(pole-x)/Math.min(120,w*.62);
      if(d>1.35)continue;
      for(let k=0;k<2;k++)rect(x,roof-45+k*5+Math.sin(d*2.1)*22+d*9,1,1,black);
    }
    cat=[Math.floor(w*.825),roof];
    sky=c.getImageData(0,0,w,h);
  }
  function draw(t) {
    c.putImageData(sky,0,0);
    const [sx,sy,r]=sun;
    for(const [x,y,p,big] of stars){
      if(Math.hypot(x-sx,y-sy)<r+2)continue;
      const light=Math.sin(t*.0018+p);
      rect(x,y,1,1,light>.28?'#ffe3b8':'#bc97c4');
      if(big&&light>-.2){rect(x-1,y,3,1,'#ffd4bb');rect(x,y-1,1,3,'#ffd4bb')}
    }
    for(const [x,y,ink,p] of lights)rect(x,y,1,1,Math.sin(t*.002+p)>.78?'#493453':ink);
    for(let j=0;j<4;j++){
      const x=(width*.60+t*.004+j*8)%(width+20)-10, y=sy-13+Math.abs(j-2)*3+Math.sin(t*.001+j)*2;
      rect(x,y,2,1,'#34213c');const flap=Math.sin(t*.009+j)>0?-1:0;
      rect(x-1,y+flap,1,1,'#34213c');rect(x+2,y+flap,1,1,'#34213c');
    }
    const [cx,cy]=cat;
    const body=['#     #','##   ##','#######','#######','#######',' ##### ','  #### ',' ######',' ######','#######','########','########','########'];
    body.forEach((line,y)=>[...line].forEach((ch,x)=>{if(ch==='#')rect(cx+x,cy-body.length+y,1,1,'#100f20')}));
    for(let i=0;i<13;i++)rect(cx+7+i,cy-2+Math.sin(i*.43+t*.003)*i*.21,1,2,'#100f20');
    if(Math.sin(t*.0008)>.82){rect(cx+1,cy-10,1,1,'#ffdf87');rect(cx+4,cy-10,1,1,'#ffdf87')}
  }
  function loop(time){
    if(!active||still)return;
    if(time-last>70){draw(time);last=time}
    frame=requestAnimationFrame(loop);
  }
  const size=new ResizeObserver(()=>{build();draw(0)});
  const visibility=new IntersectionObserver(([entry])=>{
    active=entry.isIntersecting;cancelAnimationFrame(frame);if(active)loop(performance.now());
  });
  build();draw(0);size.observe(canvas);visibility.observe(canvas);
  return ()=>{active=false;cancelAnimationFrame(frame);size.disconnect();visibility.disconnect()};
}
export default function Skyline({still,en,night,setNight}) {
  const ref=useRef(null);

  useEffect(()=>landscape(ref.current,night,still),[night,still]);
  return <header id="inicio">
    <canvas ref={ref} aria-hidden="true"/>
    <div className="welcome">
      <div className="greeting">{en?"Hi, I’m":"¡Hola! Soy"}</div>
      <h1>Allan Arcia<span aria-hidden="true">_</span></h1>
      <p>{en?'Creator of Lynx-80M':'Creador de Lynx-80M'}</p>
      <p className="interest">{en?'Applied AI · Automation':'IA aplicada · Automatización'}<i> · </i><span>{en?'Web development':'Desarrollo web'}</span></p>
    </div>
    <button className="skyControl" aria-pressed={night} onClick={()=>setNight(!night)}>{night?(en?'☀ Sunset':'☀ Atardecer'):(en?'☾ Night':'☾ Anochecer')}</button>
    <a href="#proyectos" className="down">↓ {en?'Explore':'Explorar'}</a>
  </header>
}
