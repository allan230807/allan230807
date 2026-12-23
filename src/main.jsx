import React,{useState,useEffect,useRef} from 'react';
import {createRoot} from 'react-dom/client';
import '@fontsource/ibm-plex-mono/latin-400.css';
import '@fontsource/ibm-plex-mono/latin-600.css';
import '@fontsource/vt323/latin-400.css';
import '@fontsource/pixelify-sans/latin-700.css';
import './style.css';
import Skyline from './Skyline';
import Macintosh from './Macintosh';
import Aquarium from './Aquarium';
import TokenMeter from './TokenMeter';
import {Court,AlertArt} from './ProjectArt';
import Mascot from './Mascot';
import {Hobbies} from './Showcase';
import Skills from './Skills';
import {Experience,Education} from './TrackRecord';
import Contact,{ResumeLink} from './Contact';
import {tokenize} from './tokenize.mjs';

const github='https://github.com/allan230807';
function External({href,children}){
  return <a href={href} target="_blank" rel="noopener noreferrer">{children} <span aria-hidden="true">↗</span></a>
}

function Navigation({en,select}){
  const [open,setOpen]=useState(false);
  const menu=useRef(null),toggle=useRef(null);
  useEffect(()=>{
    if(!open)return;
    const close=e=>{if(!menu.current.contains(e.target))setOpen(false)};
    document.addEventListener('pointerdown',close);
    document.addEventListener('focusin',close);
    return ()=>{document.removeEventListener('pointerdown',close);document.removeEventListener('focusin',close)};
  },[open]);
  const links=[['proyectos','Proyectos','Projects'],['habilidades','Habilidades','Skills'],['experiencia','Experiencia','Experience'],['formacion','Formación','Education'],['sobre-mi','Sobre mí','About'],['macintosh','Macintosh','Macintosh'],['hobbies','Hobbies','Hobbies'],['pecera','Pecera','Aquarium'],['contacto','Contacto','Contact']];
  return <nav ref={menu} onClick={e=>{if(e.target.closest('a'))setOpen(false)}}
    onKeyDown={e=>{if(open&&e.key==='Escape'){setOpen(false);toggle.current.focus()}}} aria-label={en?'Sections':'Secciones'}>
    <div className="mast">
      <a href="#inicio" className="logo"><span aria-hidden="true">~/</span>allan230807</a>
      <div className="right">
        <div className="languages" role="group" aria-label={en?'Language':'Idioma'}>
          <button lang="es" aria-label="Español" aria-pressed={!en} onClick={()=>select(false)}>ES</button>
          <button lang="en" aria-label="English" aria-pressed={en} onClick={()=>select(true)}>EN</button>
        </div>
        <External href={github}>GitHub</External>
        <ResumeLink en={en} compact/>
        <button ref={toggle} className="menuToggle" aria-label={en?'Menu':'Menú'} aria-controls="sections" aria-expanded={open} onClick={()=>setOpen(!open)}>
          <span aria-hidden="true">{open?'×':'☰'}</span>
        </button>
      </div>
    </div>
    <div id="sections" className={open?"links open":"links"}>{links.map(([id,es,eng])=><a key={id} className={id==='macintosh'?'macLink':undefined} href={'#'+id}>{en?eng:es}</a>)}</div>
  </nav>
}

function Lynx({en,still}){
  const [phrase,write]=useState(null);
  const value=phrase??(en?'Try the tokenizer':'Prueba el tokenizador');
  const tokens=tokenize(value);
  return <article id="lynx">
    <div className="lead">
      <Mascot en={en} still={still}/>
      <div>
        <div className="flag">★ {en?'My most ambitious project':'Mi proyecto más ambicioso'}</div>
        <h3>Lynx-80M</h3>
        <p>{en?'I wanted to understand what happens between typing a question and getting an answer. So I started training a Spanish language model from scratch on my laptop’s CPU.':'Quería entender qué pasa entre escribir una pregunta y recibir una respuesta. Así empecé a entrenar desde cero un modelo de lenguaje en español en la CPU de mi portátil.'}</p>
        <p>{en?'I built a tokenizer and an 86.3 million parameter Transformer. I’m now working on getting Lynx to give relevant answers and follow a conversation across multiple turns.':'Diseñé un tokenizador y un Transformer de 86,3 millones de parámetros. Ahora estoy trabajando en que Lynx responda con sentido y mantenga el hilo de una conversación.'}</p>
        <p className="metric">{en?'8.3% fewer tokens on 4,385 messages after doubling the BPE vocabulary to 16,384 entries.':'Un 8,3 % menos de tokens en 4.385 mensajes al duplicar el vocabulario BPE a 16.384 entradas.'}</p>
        <div className="tech">Python · PyTorch · BPE</div>
        <div className="sources"><External href={github+'/Lynx-80M'}>{en?'View project':'Ver el proyecto'}</External>
          <External href={github+'/Lynx-80M/releases/tag/v0.2.0-preview.t1.5256'}>{en?'Preview weights':'Pesos del modelo'}</External></div>
      </div>
    </div>
    <div className="terminal">
      <label htmlFor="phrase">{en?'How Lynx reads a sentence':'Cómo lee Lynx una frase'}</label>
      <p>{en?'Type a sentence to see how the tokenizer splits it before the model processes it.':'Escribe una frase para ver cómo la divide el tokenizador antes de procesarla.'}</p>
      <div className="prompt"><span>&gt;</span><input id="phrase" autoComplete="off" spellCheck="false" maxLength="140" placeholder={en?'Type here…':'Escribe aquí…'} value={value} onFocus={e=>{if(phrase===null)e.target.select()}} onChange={e=>write(e.target.value)}/></div>
      <div className="tokens">{tokens.map((token,i)=><span key={i}>{token.label}<small>{token.id}</small></span>)}</div>
      <div className="note"><span role="status">{tokens.length} {tokens.length===1?'token':'tokens'}</span> · {en?'A middle dot marks a space. Each number is a vocabulary ID.':'El punto medio indica un espacio. Cada número identifica una pieza del vocabulario.'}</div>
    </div>
  </article>
}
function NBAWeight({en}){
  const [days,change]=useState(30);
  const weight=Math.exp(-0.01*days);
  return <div className="nba-demo">
    <label htmlFor="days">{en?'How much weight does a win from '+days+(days===1?' day':' days')+' ago carry?':'¿Cuánto pesa una victoria de hace '+days+(days===1?' día':' días')+'?'}</label>
    <input id="days" type="range" min="1" max="180" value={days} onChange={e=>change(Number(e.target.value))}/>
    <output htmlFor="days"><span aria-hidden="true">{'█'.repeat(Math.round(weight*16))}{'░'.repeat(16-Math.round(weight*16))}</span> {(weight*100).toFixed(1).replace('.',en?'.':',')} %</output>
    <small>{en?'The model gives older wins less weight. This percentage shows how much of the original weight remains.':'El modelo reduce el peso de cada victoria según el tiempo transcurrido. El porcentaje indica cuánto peso conserva respecto al día del partido.'}</small>
  </div>
}
function Projects({en,still}){
  const projects=[
    {name:'NBA Analytics',repo:'NBA-analytics-proyect',art:Court,meta:'Python · Pandas · Streamlit',metric:en?'5,228 games · 4 seasons':'5.228 partidos · 4 temporadas',text:en?'How much does rest matter in basketball? For my first machine learning project, I combined rest days, recent form and head-to-head results to estimate win probabilities. I built a dashboard to check estimates against actual scores.':'¿Cuánto influye el descanso en un partido? En mi primer proyecto de machine learning combiné días de descanso, rendimiento reciente y duelos previos para estimar la probabilidad de victoria. En Streamlit comparé mis estimaciones con los resultados reales.'},
    {name:'Alerts Bot',repo:'alerts-bot',art:AlertArt,meta:'Python · Flask · APScheduler',metric:en?'Hourly scans · Up to 25 assets per analysis':'Cada hora · Hasta 25 activos por análisis',text:en?'Instead of checking charts one at a time, I scheduled a Python task to look for unusual price movements. The bot ranks the results and sends a summary to Telegram.':'Para dejar de revisar gráficos uno por uno, programé una tarea en Python que busca movimientos de precio inusuales. El bot ordena los resultados y envía un resumen a Telegram.'}
  ];
  return <section id="proyectos">
    <h2>{en?'Technical projects':'Proyectos técnicos'}</h2>
    <Lynx en={en} still={still}/>
    {projects.map(p=><article key={p.name} className="project" id={p.repo==='alerts-bot'?'alerts':'nba'}>
      <p.art en={en} still={still}/>
      <div><h3>{p.name}</h3><div className="metric">{p.metric}</div><p>{p.text}</p><div className="tech">{p.meta}</div>
      <External href={github+'/'+p.repo}>{en?'View code':'Ver código'}</External>
      {p.art===Court&&<NBAWeight en={en}/>}</div>
    </article>)}
  </section>
}
function About({en,setNight,still}){
  return <section id="sobre-mi">
    <h2>{en?'About me':'Sobre mí'}</h2>
    <div className="about">
      <div>
        <p>{en?'I’m Allan Arcia, an Actuarial Science student at Universidad Central de Venezuela. My first machine learning project started with NBA games. Today I train a Spanish language model on my laptop.':'Soy Allan Arcia. Estudio Ciencias Actuariales en la Universidad Central de Venezuela. Empecé intentando predecir partidos de la NBA y terminé entrenando un modelo de lenguaje en mi portátil.'}</p>
        <p>{en?'I enjoy figuring out why a model behaves the way it does and turning that knowledge into software people can use. I’m looking for a team where I can build web applications and automate repetitive work with AI.':'Me gusta entender por qué un modelo se comporta de cierta manera y convertir lo que aprendo en herramientas útiles. Busco un equipo donde pueda desarrollar aplicaciones web y automatizar tareas repetitivas con IA.'}</p>
        <a href="#contacto">{en?'Get in touch':'Hablemos'} ↓</a>
      </div>
      <Macintosh en={en} setNight={setNight}/>
    </div>
  </section>
}

function App(){
  const [en,setEn]=useState(()=>{
    const param=new URLSearchParams(location.search).get('lang');
    if(['es','en'].includes(param))return param==='en';
    try{return localStorage.getItem('lang')==='en'}catch{return false}
  });
  const [night,setNight]=useState(false);
  const [still,reduced]=useState(()=>matchMedia('(prefers-reduced-motion: reduce)').matches);
  const select=value=>{
    setEn(value);
    const lang=value?'en':'es';
    try{localStorage.setItem('lang',lang)}catch{}
    try{const url=new URL(location.href);url.searchParams.set('lang',lang);history.replaceState(null,'',url)}catch{}
  };
  useEffect(()=>{
    document.documentElement.lang=en?'en':'es';
    document.title='Allan Arcia ~ '+(en?'Creator of Lynx-80M':'Creador de Lynx-80M');
  },[en]);
  useEffect(()=>{
    const pref=matchMedia('(prefers-reduced-motion: reduce)');
    const change=()=>reduced(pref.matches);pref.addEventListener('change',change);
    const progress=document.querySelector('.progress');
    let frame;
    const update=()=>{
      frame=null;
      const distance=document.documentElement.scrollHeight-innerHeight;
      progress.style.transform='scaleX('+Math.max(0,Math.min(1,scrollY/Math.max(1,distance)))+')';
    };
    const scroll=()=>{if(frame==null)frame=requestAnimationFrame(update)};
    const size=new ResizeObserver(scroll);
    size.observe(document.body);
    window.addEventListener('resize',scroll);
    scroll();window.addEventListener('scroll',scroll,{passive:true});
    const watch=new IntersectionObserver(entries=>{
      for(const e of entries){
        e.target.classList.toggle('offscreen',!e.isIntersecting);
        if(e.isIntersecting)e.target.classList.add('seen');
      }
    },{rootMargin:'36px 0px'});
    document.querySelectorAll('header,section>h2,.lead,.terminal,.project,.skillrack,.timeline article,.awards,.education article,.mac,.hobbygrid article,.meter').forEach(el=>watch.observe(el));
    const id=location.hash.slice(1);
    if(id)document.fonts.ready.then(()=>requestAnimationFrame(()=>document.getElementById(id)?.scrollIntoView({behavior:'instant'})));
    return ()=>{watch.disconnect();size.disconnect();cancelAnimationFrame(frame);window.removeEventListener('resize',scroll);window.removeEventListener('scroll',scroll);pref.removeEventListener('change',change)};
  },[]);
  return <div className={still?'site still':'site'}>
    <div className="progress"/>
    <Navigation en={en} select={select}/>
    <Skyline en={en} still={still} night={night} setNight={setNight}/>
    <div className="status">
      <span><i/> {en?'Open to work':'Disponible para trabajar'}</span>
      <ResumeLink en={en}/>
      <a className="contactJump" href="#contacto">{en?'Contact':'Contacto'} ↓</a>
    </div>
    <main>
      <Projects en={en} still={still}/>
      <Skills en={en}/>
      <Experience en={en}/>
      <Education en={en}/>
      <About en={en} setNight={setNight} still={still}/>
      <Hobbies en={en}/>
      <Aquarium en={en} still={still}/>
      <Contact en={en}/>
    </main>
    <TokenMeter en={en} still={still}/>
  </div>
}
createRoot(document.getElementById('root')).render(<App/>);
