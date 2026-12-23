import React,{useEffect,useRef,useState} from 'react';

const commands=['help','whoami','skills','ls','lynx','clear','history','date','pwd','contact'];
const mascots=[' /\\_/\\','( o.o )',' > ^ <'].join('\n');
const shortcuts={ayuda:'help',habilidades:'skills',limpiar:'clear',contacto:'contact',fecha:'date',historial:'history','quien soy':'whoami','quién soy':'whoami'};
function response(command,en){
  const key=shortcuts[command]||command;
  const messages={
    help:en?'whoami · skills · ls · contact · clear\nTry pressing ↑ for history or Tab to complete.\nHint: try matrix, lynx or sudo.':'whoami · skills · ls · contacto · limpiar\n↑ para el historial y Tab para completar.\nPista: prueba matrix, lynx o sudo.',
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
  return en?'Unknown command. Type help.':'Comando desconocido. Escribe ayuda.';
}

export default function Laptop({en,setNight,still}){
  const [lines,show]=useState([]),[cmd,write]=useState(''),[rain,matrix]=useState(false);
  const history=useRef([]),cursor=useRef(0),display=useRef(null),input=useRef(null);
  useEffect(()=>{display.current.scrollTop=display.current.scrollHeight},[lines,en]);
  useEffect(()=>{
    if(!rain)return;
    const timer=setTimeout(()=>matrix(false),3200);
    return ()=>clearTimeout(timer);
  },[rain]);
  function run(raw){
    const typed=raw.trim();
    if(!typed)return;
    history.current.push(typed);history.current=history.current.slice(-60);cursor.current=history.current.length;
    const lower=typed.toLowerCase(),key=shortcuts[lower]||lower;
    write('');matrix(key==='matrix');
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
  return <div className="laptop">
    <div className="lid">
      <div className="shell" onClick={()=>{if(!getSelection()?.toString())input.current.focus({preventScroll:true})}}>
        <div className="bar"><i/><i/><i/>allan@ucv ~ zsh</div>
        <div ref={display} className="console">
          <span className="motd">{en?'Type help to explore.':'Escribe ayuda para explorar.'}</span>
          <div role="log" aria-live="polite">{lines.map(({typed,key,output},i)=>
            <div key={i}><b>~ $ </b>{typed}<div className="answer">{output??response(key,en)}</div></div>)}</div>
          <form onSubmit={e=>{e.preventDefault();run(cmd)}} autoComplete="off">
            <label htmlFor="command">~ $</label>
            <input ref={input} id="command" aria-label={en?'Terminal command':'Comando de terminal'} maxLength={60} autoCapitalize="off" autoCorrect="off" spellCheck="false" value={cmd} onChange={e=>write(e.target.value)} onKeyDown={keyboard} placeholder={en?'help':'ayuda'}/>
            <button type="submit" aria-label={en?'Run command':'Ejecutar comando'}>↵</button>
          </form>
        </div>
        {rain&&<div className="matrix" aria-hidden="true">{Array.from({length:22},(_,i)=><span key={i} style={{animationDelay:-i*.19+'s',animationDuration:(1+i%6*.22)+'s'}}>{i%2?'01L0Y0N10X1':'10ア01ン0イ001'}</span>)}</div>}
      </div>
      <div className="hinge"/>
    </div>
    <div className="base"/>
    <div className="shortcuts">{['whoami','lynx','matrix'].map(c=><button key={c} onClick={()=>{run(c);input.current?.focus({preventScroll:true})}}>{c}</button>)}</div>
  </div>
}
