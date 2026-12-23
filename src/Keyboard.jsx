import React,{useEffect,useRef,useState} from 'react';

const numberRow=[...'1234567890'];
const symbols=[...'!@#$%&*()_'];
const marks=[...'-./,:;?=+~'];
const labels={
  Shift:['⇧','Mayúsculas','Shift'],Backspace:['⌫','Borrar','Backspace'],
  ArrowLeft:['←','Izquierda','Left'],ArrowRight:['→','Derecha','Right'],
  ArrowUp:['↑','Anterior','Previous'],ArrowDown:['↓','Siguiente','Next'],
  Escape:['esc','Escape','Escape'],Tab:['tab','Completar','Complete'],
  Enter:['↵','Intro','Enter'],' ':['␣','Espacio','Space'],Symbols:['.?/','Símbolos','Symbols']
};

// Only listen inside the Macintosh, never to typing elsewhere on the site.
export default function Keyboard({en,host,press,game}){
  const keys=useRef(null), timers=useRef(new Map());
  const [shift,setShift]=useState(false),[extra,more]=useState(false);
  const rows=[
    extra?marks:shift?symbols:numberRow,
    [...'qwertyuiop'],[...'asdfghjklñ'],
    ['Shift',...'zxcvbnm','Backspace'],
    ['Escape','Tab','Symbols',' ','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Enter']
  ];
  function flash(value,held=false){
    const name=value.length===1?value.toLowerCase():value;
    const key=Array.from(keys.current.querySelectorAll('[data-key]')).find(k=>k.dataset.key===name);
    if(!key)return;
    const map=timers.current;
    clearTimeout(map.get(key));
    key.classList.add('pressed');
    map.set(key,setTimeout(()=>{key.classList.remove('pressed');map.delete(key)},held?900:150));
  }
  useEffect(()=>{
    const node=host.current;
    const onKey=e=>{
      if(!e.target.closest('.shell')||e.ctrlKey||e.altKey||e.metaKey)return;
      const code=e.key;
      if(e.type==='keydown'&&marks.includes(code))more(true);
      if(e.type==='keydown'&&numberRow.includes(code))more(false);
      const fallback=e.code?.startsWith('Digit')?e.code.slice(5):code;
      flash(fallback,e.type==='keydown');
      if(marks.includes(code)||numberRow.includes(code))requestAnimationFrame(()=>{if(keys.current)flash(code)});
    };
    const onInput=e=>{if(e.target.id==='command'&&e.data?.length===1)flash(e.data)};
    node.addEventListener('keydown',onKey);
    node.addEventListener('keyup',onKey);
    node.addEventListener('input',onInput);
    const map=timers.current;
    return ()=>{
      node.removeEventListener('keydown',onKey);node.removeEventListener('keyup',onKey);
      node.removeEventListener('input',onInput);map.forEach(clearTimeout);map.clear();
    };
  },[host]);
  const repeat=useRef(null),repeated=useRef(false),latest=useRef(press);
  latest.current=press;
  function stopRepeat(){
    clearTimeout(repeat.current);
    repeat.current=null;
  }
  useEffect(()=>stopRepeat,[]);
  function hold(e,key){
    repeated.current=false;
    if(e.pointerType!=='touch'||!e.isPrimary)return;
    stopRepeat();
    flash(key);
    if(!['Backspace','ArrowLeft','ArrowRight'].includes(key))return;
    e.currentTarget.setPointerCapture(e.pointerId);
    function step(){
      repeated.current=true;latest.current(key);flash(key);
      repeat.current=setTimeout(step,95);
    }
    repeat.current=setTimeout(step,460);
  }
  function type(key){
    flash(key);
    if(key==='Shift'){setShift(!shift);more(false);return}
    if(key==='Symbols'){more(!extra);setShift(false);return}
    press(shift&&key.length===1?key.toUpperCase():key);
    if(shift)setShift(false);
  }
  return <div ref={keys} className="typewriter" role="group" aria-label={en?'Macintosh keyboard':'Teclado del Macintosh'}>
    {rows.map((row,i)=><div className="keyrow" key={i}>{row.map(key=>{
      const special=labels[key],mode=key==='Shift'?shift:key==='Symbols'?extra:undefined;
      const activeGame=game&&['ArrowRight','ArrowLeft','a','d','Enter','Escape'].includes(key);
      return <button type="button" key={key} data-key={key}
        aria-label={special?special[en?2:1]:key.toUpperCase()} aria-pressed={mode}
        className={(special?'mod ':'')+(activeGame?'gamekey':'')}
        onPointerDown={e=>hold(e,key)} onPointerUp={stopRepeat} onPointerCancel={stopRepeat}
        onLostPointerCapture={stopRepeat} onContextMenu={e=>e.preventDefault()}
        onMouseDown={e=>e.preventDefault()} onClick={e=>{if(!repeated.current||!e.detail)type(key);repeated.current=false}}>
        {key===' '?en?'space':'esp':key==='Symbols'&&extra?'123':special?special[0]:key.toUpperCase()}
      </button>
    })}</div>)}
  </div>
}
