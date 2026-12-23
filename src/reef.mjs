// Positions are relative to the glass so rotating a phone preserves the round.
export const fishCount=5;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
export function reef(){
  const fish=[.21,.69,.42,.82,.29].map((x,i)=>({
    x,y:.19+i*.125,dir:i%2?-1:1,meal:null,full:false,glow:0
  }));
  let time=0,score=0;
  function feed(x,width,height,still=false){
    x=clamp(x,.12,.88);
    if(still)settle();
    const hungry=fish.filter(f=>!f.full&&!f.meal);
    if(!hungry.length)return;
    const distance=f=>Math.hypot((f.x-x)*width,f.y*height);
    const f=hungry.reduce((a,b)=>distance(a)<distance(b)?a:b);
    if(still){f.full=true;score++}
    else f.meal={x,y:.064};
  }
  function settle(){
    for(const f of fish){
      if(f.meal){f.meal=null;f.full=true;score++}
      f.glow=0;
    }
  }
  function advance(dt,w,h){
    time+=dt;
    fish.forEach((f,i)=>{
      f.glow=Math.max(0,f.glow-dt);
      const b=f.meal;
      if(b){
        b.y=Math.min(.76,b.y+dt*.155);
        const dx=(b.x-f.x)*w,dy=(b.y-f.y)*h;
        if(Math.abs(dx)>2)f.dir=Math.sign(dx);
        const d=Math.hypot(dx,dy);
        const step=Math.min(1,dt*(w*.46+22)/Math.max(d,.01));
        f.x=clamp(f.x+dx*step/w,.09,.91);
        f.y=clamp(f.y+dy*step/h,.135,.8);
        if(d<9){f.full=true;f.meal=null;f.glow=1;score++}
      }else{
        f.x+=dt*f.dir*(8+i*1.4+Math.sin(time*2+i)*2)/w;
        f.y+=(.19+i*.125+.038*Math.sin(time*1.8+i*3)-f.y)*Math.min(1,dt*2);
        if(f.x<.105)f.dir=1;
        if(f.x>.895)f.dir=-1;
      }
    });
  }
  return {fish,feed,advance,settle,get score(){return score},get time(){return time}};
}
