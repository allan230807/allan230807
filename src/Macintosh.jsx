import React,{useEffect,useLayoutEffect,useRef,useState} from 'react';

import Keyboard from './Keyboard';
import TokenDrop from './TokenDrop';
import {commands,shortcuts,commandKey,simulatedReply} from './commands.mjs';

const mascots=[' /\\_/\\','( o.o )',' > ^ <'].join('\n');
function response(command,en){
  const key=command;
  const messages={
    help:en?'game · whoami · skills · ls · contact · clear\nTry pressing ↑ for history or Tab to complete.\nHint: try matrix, lynx or sudo.':'jugar · whoami · skills · ls · contacto · limpiar\n↑ para el historial y Tab para completar.\nPista: prueba matrix, lynx o sudo.',
    whoami:en?'Allan Arcia · Caracas, Venezuela\nActuarial Science at UCV · Creator of Lynx-80M':'Allan Arcia · Caracas, Venezuela\nCiencias Actuariales en la UCV · Creador de Lynx-80M',
    pwd:'/home/allan',
    skills:'Python · SQL · Power BI · React\nPyTorch · MCP · RAG · GitHub',
    ls:'lynx/   nba/   alerts-bot/   .secret',
    'ls -a':'./  ../  lynx/  nba/  alerts-bot/  .secret',
    'cat .secret':en?'Achievement unlocked! +1 token.\nTry typing coffee.':'¡Logro desbloqueado! +1 token.\nPrueba escribir café.',
    lynx:mascots+'\n'+(en?'86,327,040 parameters. Still learning.':'86.327.040 parámetros. Sigo aprendiendo.'),
    sudo:en?'Nice try. Only Lynx has admin rights.':'Buen intento. Solo Lynx tiene permisos de administrador.',
    coffee:'  ( (\n  |~~|)\n  \\__/  +10 '+(en?'energy':'de energía'),
    matrix:en?'Follow the white rabbit…':'Sigue al conejo blanco…',
    night:en?'Look up at the sky.':'Mira el cielo de arriba.',
    contact:en?'Opening the contact section…':'Abriendo la sección de contacto…',
    nba:en?'A three-pointer at the buzzer! +3':'¡Triple sobre la bocina! +3',
    'hello world':en?'Hello, recruiter!':'¡Hola, reclutador!',
    exit:en?'There is no escape. Try clear.':'No hay escapatoria. Prueba limpiar.'
  };
  if(key==='café'||key==='cafe')return messages.coffee;
  if(key.startsWith('sudo '))return messages.sudo;
  if(Object.hasOwn(messages,key))return messages[key];
  return simulatedReply(key,en);
}

export default function Macintosh({en,setNight}){
  const [game,setGame]=useState(false);
  const [lines,show]=useState([]),[cmd,write]=useState(''),[rain,matrix]=useState(false);
  const [native,setNative]=useState(false);
  const caret=useRef(null);
  const host=useRef(null),gameKey=useRef(null);
  const history=useRef([]),cursor=useRef(0),display=useRef(null),input=useRef(null);
  useLayoutEffect(()=>{
    const log=display.current;
    if(!log)return;
    const follow=()=>{log.scrollTop=log.scrollHeight};
    follow();
    const resize=new ResizeObserver(follow);
    resize.observe(log);
    return ()=>resize.disconnect();
  },[lines,en,game]);
  useEffect(()=>{
    if(!rain)return;
    const timer=setTimeout(()=>matrix(false),3200);
    return ()=>clearTimeout(timer);
  },[rain]);
  useLayoutEffect(()=>{
    const field=input.current;
    if(field&&caret.current!==null){
      const pos=caret.current;
      field.setSelectionRange(pos,pos);
      if(pos===field.value.length)field.scrollLeft=field.scrollWidth;
      caret.current=null;
    }
  },[cmd]);
  function toggleNative(){
    const field=input.current;
    field.blur();
    field.inputMode=native?'none':'text';
    if(!native)field.focus({preventScroll:true});
    setNative(!native);
  }
  function run(raw){
    const typed=raw.trim();
    if(!typed)return;
    history.current.push(typed);history.current=history.current.slice(-60);cursor.current=history.current.length;
    const key=commandKey(typed);
    write('');matrix(key==='matrix');
    if(key==='game'){setNative(false);setGame(true);return}
    if(key==='clear'){show([]);return}
    if(key==='contact')document.getElementById('contacto')?.scrollIntoView();
    if(key==='night'){setNight(n=>!n);document.getElementById('inicio')?.scrollIntoView()}
    const output=key==='history'?history.current.slice(-8).join('\n'):key==='date'?new Date().toLocaleString(en?'en-US':'es-VE',{timeZone:'America/Caracas'}):null;
    show(prev=>[...prev.slice(-28),{typed,key,output}]);
  }
  function keyboard(e){
    const h=history.current;
    if(e.key==='ArrowUp'||e.key==='ArrowDown'){
      e.preventDefault();cursor.current=Math.max(0,Math.min(h.length,cursor.current+(e.key==='ArrowUp'?-1:1)));
      write(h[cursor.current]||'');
    }else if(e.key==='Tab'&&cmd&&!e.shiftKey){
      const match=[...commands,...Object.keys(shortcuts)].find(c=>c.startsWith(cmd)&&c!==cmd);
      if(match){e.preventDefault();write(match)}
    }else if(e.key==='Escape'){write('');matrix(false)}
  }
  function press(key){
    if(game){
      if(key==='Escape')exitGame();
      else gameKey.current?.(key);
      return;
    }
    const field=input.current;
    if(!field)return;
    if(native){field.blur();setNative(false)}
    if(!matchMedia('(pointer:coarse)').matches)field.focus({preventScroll:true});
    if(key==='Enter'){run(cmd);return}
    if(['Tab','Escape','ArrowUp','ArrowDown'].includes(key)){
      keyboard({key,preventDefault(){}});return;
    }
    let start=field.selectionStart??cmd.length,end=field.selectionEnd??cmd.length;
    if(key==='ArrowLeft'||key==='ArrowRight'){
      const pos=key==='ArrowLeft'?Math.max(0,start-(start===end?1:0)):Math.min(cmd.length,end+(start===end?1:0));
      field.setSelectionRange(pos,pos);
      return;
    }
    if(key==='Backspace'){
      if(start===end)start=Math.max(0,start-1);
      key='';
    }
    const next=cmd.slice(0,start)+key+cmd.slice(end);
    if(next.length>field.maxLength)return;
    const pos=start+key.length;
    if(next===cmd)field.setSelectionRange(pos,pos);
    else {caret.current=pos;write(next)}
    if(display.current)display.current.scrollTop=display.current.scrollHeight;
  }
  function exitGame(){
    setGame(false);if(!matchMedia('(pointer:coarse)').matches)requestAnimationFrame(()=>input.current?.focus({preventScroll:true}));
  }
  return <div ref={host} className="mac" id="macintosh">
    <div className="cabinet"><div className="bezel">
      <div className="shell" onClick={e=>{if(!game&&!e.target.closest('button')&&!getSelection()?.toString())input.current?.focus({preventScroll:true})}}>
        <div className="macbar">
          <span>{game?'Token Drop':'Terminal'}</span>
          {!game&&<button type="button" className="systemKeys" aria-pressed={native} onClick={toggleNative}
            aria-label={en?'Use device keyboard':'Usar teclado del dispositivo'}>{native?'Mac':en?'Phone':'Móvil'}</button>}
          <button onClick={()=>game?exitGame():run('game')}>{game?'← Terminal':en?'Play ▶':'Jugar ▶'}</button>
        </div>
        {game?<TokenDrop en={en} onExit={exitGame} gameKey={gameKey}/>:
        <div ref={display} className="console">
          <div className="startup"><span className="smile" aria-hidden="true">:)</span><span>Allan OS 1.0<br/>{en?'Welcome!':'¡Bienvenido!'}</span></div>
          <span className="motd">{en?'Type help or game.':'Escribe ayuda o jugar.'}</span>
          <div role="log" aria-live="polite">{lines.map(({typed,key,output},i)=>
            <div key={i}><b>~ $ </b>{typed}<div className="answer">{output??response(key,en)}</div></div>)}</div>
          <form onSubmit={e=>{e.preventDefault();run(cmd)}} autoComplete="off">
            <label htmlFor="command">~ $</label>
            <input ref={input} id="command" inputMode={native?'text':'none'} enterKeyHint="go" aria-label={en?'Terminal command':'Comando de terminal'} maxLength={60} autoCapitalize="off" autoCorrect="off" spellCheck="false" value={cmd} onChange={e=>write(e.target.value)} onKeyDown={keyboard} placeholder={en?'help':'ayuda'}/>
            <button type="submit" aria-label={en?'Run command':'Ejecutar comando'}>↵</button>
          </form>
        </div>
        }
        {rain&&<div className="matrix" aria-hidden="true">{Array.from({length:22},(_,i)=><span key={i} style={{animationDelay:-i*.19+'s',animationDuration:(1+i%6*.22)+'s'}}>{i%2?'01L0Y0N10X1':'10ア01ン0イ001'}</span>)}</div>}
      </div>
      </div>
      <div className="diskrow">
        <span className="badge" aria-hidden="true"/><strong>Macintosh</strong><div className="slot"/>
      </div>
    </div>
    <div className="foot"><i/></div>
    <div className="desk">
      <div className="keybed">
        <Keyboard en={en} host={host} game={game} press={press}/>
        <div className="shortcuts">{['whoami','lynx','matrix',en?'game':'jugar'].map(c=><button key={c} onClick={()=>{
          if(game)setGame(false);
          if(native){input.current?.blur();setNative(false)}
          run(c);
          if(commandKey(c)!=='game'&&!matchMedia('(pointer:coarse)').matches)requestAnimationFrame(()=>input.current?.focus({preventScroll:true}));
        }}>{c}</button>)}</div>
      </div>
      <div className="mouse" aria-hidden="true"/>
    </div>
  </div>
}
