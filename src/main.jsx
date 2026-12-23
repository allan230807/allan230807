import React,{useState,useEffect} from 'react';
import {createRoot} from 'react-dom/client';
import '@fontsource/ibm-plex-mono/latin-400.css';
import '@fontsource/ibm-plex-mono/latin-600.css';
import '@fontsource/vt323/latin-400.css';
import '@fontsource/pixelify-sans/latin-700.css';
import './style.css';
import Skyline from './Skyline';
import Aquarium from './Aquarium';
import {tokenize} from './tokenize.mjs';

const github='https://github.com/allan230807';
function External({href,children}){
  return <a href={href} target="_blank" rel="noopener noreferrer">{children} <span aria-hidden="true">↗</span></a>
}

function Counter(){
  const [counter,show]=useState([30,'Visitas']);
  useEffect(()=>{
    const local=()=>{
      try {
        const value=Math.max(30,Number(localStorage.getItem('allan-visits'))||30);
        localStorage.setItem('allan-visits',String(value+1));
        show([value,'Visitas locales']);
      } catch {show([30,'Visitas locales'])}
    };
    if(location.hostname!=='allan230807.github.io')return local();
    fetch('https://abacus.jasoncameron.dev/hit/allan230807-portfolio-v1/pages',{
      credentials:'omit',cache:'no-store',referrerPolicy:'no-referrer',signal:AbortSignal.timeout?.(5500)
    }).then(r=>r.json()).then(({value})=>{
      if(!Number.isSafeInteger(value)||value<1)throw Error();
      show([value+29,'Visitas']);
    }).catch(local);
  },[]);
  return <div className="counter" title="Contador retro que empieza en 30. Cada carga suma una visita.">
    <small>{counter[1]}</small><span>{String(counter[0]).padStart(6,'0')}</span>
  </div>
}

function Navigation({still,toggle}){
  return <nav aria-label="Secciones">
    <div className="mast">
      <a href="#inicio" className="logo"><span aria-hidden="true">~/</span>allan230807</a>
      <div className="right">
        <button onClick={toggle} aria-pressed={still} title={still?'Activar animaciones':'Pausar animaciones'}>{still?'▶ Animar':'Ⅱ Pausa'}</button>
        <External href={github}>GitHub</External>
      </div>
    </div>
    <div className="links">
      <a href="#proyectos">Proyectos</a><a href="#habilidades">Habilidades</a>
      <a href="#sobre-mi">Sobre mí</a><a href="#hobbies">Hobbies</a>
      <a href="#pecera">Pecera</a>
    </div>
  </nav>
}

const portrait=String.raw`
        |\                       /|
        |\\                     //|
        | \\'._             _.'// |
        |  \:  '.  .---.  .'  :/  |
        |   ':.  '/ /|\ \'  .:'   |
         \   _.-'  / | \  '-._   /
         /.-'  __           __ '-.\
       .'   .-'  '-.     .-'  '-.  '.
      / _  (   >O<  )   (  >O<   )  _ \
      /'    '----.-'  |  '-.----'    '\
     /_.-  .     /   / \   \     .  -._\
    ' /-..  : .  \  (___)  /  . :  ..-\
   --/----:.   '--'._\|/_. '--'   .:----\--
    /_.-'  '..   .-'  |  '-.   ..'  '-._\
   '   / /'.  '-. '---^---' .-'  .'\ \  '
      /.'   '-._ '._     _.' _.-'   '.\
     '          '-. '---' .-'          '
                   '.___.'`;

function Lynx({still}){
  const [phrase,write]=useState('Hola, soy Allan.');
  const [blink,eyes]=useState(false);
  useEffect(()=>{
    if(still)return;
    let close;
    const id=setInterval(()=>{eyes(true);close=setTimeout(()=>eyes(false),180)},4000);
    return ()=>{clearInterval(id);clearTimeout(close);eyes(false)}
  },[still]);
  const tokens=tokenize(phrase);
  return <article id="lynx">
    <div className="lead">
      <div className="portrait" aria-hidden="true">
        <pre>{portrait.split('>O<').map((part,i)=><React.Fragment key={i}>{i>0&&<b>{blink?'---':'>O<'}</b>}{part}</React.Fragment>)}</pre>
      </div>
      <div>
        <div className="flag">★ Mi proyecto más ambicioso</div>
        <h3>Lynx-80M</h3>
        <p>Quería entender qué pasa entre escribir una pregunta y recibir una respuesta. Así empecé a entrenar desde cero un modelo de lenguaje en español en la CPU de mi portátil.</p>
        <p>Diseñé un tokenizador y un Transformer de 86,3 millones de parámetros. Ahora estoy trabajando en que Lynx responda con sentido y mantenga el hilo de una conversación.</p>
        <div className="tech">Python · PyTorch · BPE</div>
        <External href={github+'/Lynx-80M'}>Ver el proyecto</External>
      </div>
    </div>
    <div className="terminal">
      <label htmlFor="phrase">Prueba el tokenizador de Lynx</label>
      <p>Escribe una frase para ver cómo Lynx la divide en piezas antes de procesarla.</p>
      <div className="prompt"><span>&gt;</span><input id="phrase" autoComplete="off" spellCheck="false" maxLength="140" placeholder="Escribe aquí…" value={phrase} onChange={e=>write(e.target.value)}/></div>
      <div className="tokens">{tokens.map((token,i)=><span key={i}>{token.label}<small>{token.id}</small></span>)}</div>
      <div className="note"><span role="status">{tokens.length} {tokens.length===1?'token':'tokens'}</span> · El punto medio indica un espacio. Cada número identifica una pieza del vocabulario.</div>
    </div>
  </article>
}
const basketball=String.raw`
        .------.
     .-'  \  |  '-.
    /  '._ \ | _.' \
   |------\-\|------|
   |       \ |\     |
    \    .' \| '.  /
     '-./    \  .-'
        '------'`;
const bell=String.raw`
          .-.
     .   _|_|_   .
   .   .'     '.   .
  (   /         \   )
   '  |         |  '
      /         \
     /___________\
          (_)`;
const projects=[
  {name:'NBA Analytics',repo:'NBA-analytics-proyect',art:basketball,meta:'Python · Pandas · Streamlit',text:'¿Cuánto influye el descanso en un partido? Esa pregunta dio pie a mi primer proyecto de machine learning. Combiné el rendimiento reciente, el descanso y los duelos previos para estimar probabilidades de victoria. Una limitación de mi primera versión es que al calcular la fuerza del equipo una derrota por un punto cuenta igual que una por treinta.'},
  {name:'Alerts Bot',repo:'alerts-bot',art:bell,meta:'Python · Flask · APScheduler',text:'Automaticé una tarea repetitiva que normalmente implica revisar gráficos uno por uno. El bot analiza datos del mercado cada hora y envía una alerta por Telegram cuando se cumplen las condiciones programadas.'}
];
const hobbies=[
  ['Truco venezolano','truco-venezolano-','Un juego de cartas en 3D con once rivales, señas y salsa de fondo.','[ A♠ ]'],
  ['Margarita AI','agente-viajes','Un agente de viajes que sugiere planes en la isla de Margarita según tu ubicación y presupuesto.','~ /| ~','https://agente-viajes-orpin.vercel.app'],
  ['333 Joyas','333-joyas-page','Mi primera web, un catálogo para la joyería de un amigo con pedidos por WhatsApp.','<◇>','https://333-joyas-page.vercel.app']
];
function NBAWeight(){
  const [days,change]=useState(30);
  const weight=Math.exp(-0.01*days);
  return <div className="nba-demo">
    <label htmlFor="days">¿Cuánto pesa una victoria de hace {days} {days===1?'día':'días'}?</label>
    <input id="days" type="range" min="1" max="180" value={days} onChange={e=>change(Number(e.target.value))}/>
    <output htmlFor="days"><span aria-hidden="true">{'█'.repeat(Math.round(weight*16))}{'░'.repeat(16-Math.round(weight*16))}</span> {(weight*100).toFixed(1).replace('.',',')} %</output>
    <small>El modelo reduce el peso de cada victoria según el tiempo transcurrido. El porcentaje indica cuánto peso conserva respecto al día del partido.</small>
  </div>
}
function Skills(){
  return <section id="habilidades">
    <h2>Habilidades y experiencia</h2>
    <dl>
      <dt>IA aplicada</dt><dd>Implementación de modelos de inteligencia artificial, conexión de herramientas con MCP y generación aumentada por recuperación (RAG).</dd>
      <dt>Datos</dt><dd>Power BI, SQL y Python para preparar datos, analizarlos y construir visualizaciones.</dd>
      <dt>Desarrollo web</dt><dd>React, Next.js y TypeScript para la interfaz. Python, Flask y Supabase para servicios y datos.</dd>
      <dt>Git y GitHub</dt><dd>Dominio de GitHub para gestionar repositorios, trabajar con ramas, resolver conflictos y publicar versiones.</dd>
    </dl>
  </section>
}
function App(){
  const [still,pause]=useState(()=>matchMedia('(prefers-reduced-motion: reduce)').matches);
  useEffect(()=>{
    const scroll=()=>{const distance=document.documentElement.scrollHeight-innerHeight;
      document.documentElement.style.setProperty('--scroll',Math.max(0,Math.min(1,scrollY/Math.max(1,distance))))};
    scroll();window.addEventListener('scroll',scroll,{passive:true});
    const watch=new IntersectionObserver(entries=>{
      for(const e of entries)if(e.isIntersecting){e.target.classList.add('seen');watch.unobserve(e.target)}
    },{threshold:.02});
    document.querySelectorAll('section, .project').forEach(el=>watch.observe(el));
    const id=location.hash.slice(1);
    if(id)requestAnimationFrame(()=>document.getElementById(id)?.scrollIntoView({behavior:'instant'}));
    return ()=>{watch.disconnect();window.removeEventListener('scroll',scroll)};
  },[]);
  return <div className={still?'site still':'site'}>
    <div className="progress"/>
    <Navigation still={still} toggle={()=>pause(!still)}/>
    <Skyline still={still}/>
    <div className="status">
      <span><i/> Disponible para trabajar</span>
      <Counter/>
    </div>
    <main>
      <section id="proyectos">
        <h2>Proyectos técnicos</h2>
        <Lynx still={still}/>
        {projects.map(p=><article key={p.name} className="project" id={p.repo==='alerts-bot'?'alerts':'nba'}>
          <pre aria-hidden="true">{p.art}</pre>
          <div><h3>{p.name}</h3><p>{p.text}</p><div className="tech">{p.meta}</div>
          <External href={github+'/'+p.repo}>Ver código</External>
          {p.repo==='NBA-analytics-proyect'&&<NBAWeight/>}</div>
        </article>)}
      </section>
      <Skills/>
      <section id="sobre-mi">
        <h2>Sobre mí</h2>
        <div className="about">
          <div><p>Soy Allan Arcia, de Venezuela. Estudio Ciencias Actuariales en la Universidad Central de Venezuela y aspiro a ser desarrollador full stack.</p>
          <p>Empecé intentando predecir partidos de la NBA y terminé entrenando un modelo de lenguaje en mi portátil. En el camino descubrí que disfruto tanto entender cómo funciona un modelo como encontrarle un uso concreto.</p>
          <p>Busco una oportunidad para trabajar en equipo, desarrollar aplicaciones e implementar IA para simplificar y optimizar procesos.</p>
          <External href={github}>Mi perfil de GitHub</External></div>
          <pre aria-hidden="true">{String.raw`
   .--------------------.
   | .----------------. |
   | |                | |
   | |  $ hola mundo  | |
   | |  > _           | |
   | |                | |
   | '----------------' |
   |  o          [===]  |
   '--------------------'
         _|______|_
      .-'----------'-.
   .--------------------.
  /_/_/_/_/_/_/_/_/_/_/ /
 /____/___________/___/_/`}</pre>
        </div>
      </section>
      <section id="hobbies">
        <h2>Hobbies</h2>
        {hobbies.map(([name,path,desc,art,demo])=><article key={path} className="hobby">
          <pre aria-hidden="true">{art}</pre>
          <div><h3>{name}</h3><p>{desc}</p></div>
          <div><External href={github+'/'+path}>Código</External>{demo&&<External href={demo}>Visitar</External>}</div>
        </article>)}
      </section>
      <Aquarium still={still}/>
    </main>
    <footer><span>Hecho en Venezuela · Allan Arcia</span><a href="#inicio">↑ Volver arriba</a></footer>
  </div>
}
createRoot(document.getElementById('root')).render(<App/>);
