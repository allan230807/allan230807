import React,{useState,useEffect} from 'react';
import {createRoot} from 'react-dom/client';
import '@fontsource/ibm-plex-mono/latin-400.css';
import '@fontsource/ibm-plex-mono/latin-600.css';
import '@fontsource/vt323/latin-400.css';
import '@fontsource/pixelify-sans/latin-700.css';
import './style.css';
import Skyline from './Skyline';
import Laptop from './Laptop';
import Mascot from './Mascot';
import {Skills,Hobbies} from './Showcase';
import Contact from './Contact';
import {tokenize} from './tokenize.mjs';

const github='https://github.com/allan230807';
function External({href,children}){
  return <a href={href} target="_blank" rel="noopener noreferrer">{children} <span aria-hidden="true">↗</span></a>
}

function Counter({en}){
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
  return <div className="counter" title={en?'Retro counter starting at 30. Each page load counts as a visit.':'Contador retro que empieza en 30. Cada carga suma una visita.'}>
    <small>{en?(counter[1]==='Visitas'?'Visits':'Local visits'):counter[1]}</small><span>{String(counter[0]).padStart(6,'0')}</span>
  </div>
}

function Navigation({en,select}){
  const links=[['proyectos','Proyectos','Projects'],['habilidades','Habilidades','Skills'],['sobre-mi','Sobre mí','About'],['hobbies','Hobbies','Hobbies'],['contacto','Contacto','Contact']];
  return <nav aria-label={en?'Sections':'Secciones'}>
    <div className="mast">
      <a href="#inicio" className="logo"><span aria-hidden="true">~/</span>allan230807</a>
      <div className="right">
        <div className="languages" role="group" aria-label={en?'Language':'Idioma'}>
          <button lang="es" aria-label="Español" aria-pressed={!en} onClick={()=>select(false)}>ES</button>
          <button lang="en" aria-label="English" aria-pressed={en} onClick={()=>select(true)}>EN</button>
        </div>
        <External href={github}>GitHub</External>
      </div>
    </div>
    <div className="links">{links.map(([id,es,eng])=><a key={id} href={'#'+id}>{en?eng:es}</a>)}</div>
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
        <div className="tech">Python · PyTorch · BPE</div>
        <External href={github+'/Lynx-80M'}>{en?'View project':'Ver el proyecto'}</External>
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
    {name:'NBA Analytics',repo:'NBA-analytics-proyect',art:basketball,meta:'Python · Pandas · Streamlit',text:en?'How much does rest matter in basketball? For my first machine learning project I combined recent performance, rest days and head-to-head results to estimate win probabilities. One limitation I found is that my team strength calculation treats a one-point loss and a thirty-point loss the same.':'¿Cuánto influye el descanso en un partido? Esa pregunta dio pie a mi primer proyecto de machine learning. Combiné el rendimiento reciente, el descanso y los duelos previos para estimar probabilidades de victoria. En mi primera versión, al calcular la fuerza del equipo, una derrota por un punto cuenta igual que una por treinta.'},
    {name:'Alerts Bot',repo:'alerts-bot',art:bell,meta:'Python · Flask · APScheduler',text:en?'I automated a task that usually involves reviewing charts one at a time. The bot checks market data every hour and sends a Telegram alert when the conditions I set are met.':'Automaticé una tarea repetitiva que normalmente implica revisar gráficos uno por uno. El bot analiza datos del mercado cada hora y envía una alerta por Telegram cuando se cumplen las condiciones programadas.'}
  ];
  return <section id="proyectos">
    <h2>{en?'Technical projects':'Proyectos técnicos'}</h2>
    <Lynx en={en} still={still}/>
    {projects.map(p=><article key={p.name} className="project" id={p.repo==='alerts-bot'?'alerts':'nba'}>
      <pre aria-hidden="true">{p.art}</pre>
      <div><h3>{p.name}</h3><p>{p.text}</p><div className="tech">{p.meta}</div>
      <External href={github+'/'+p.repo}>{en?'View code':'Ver código'}</External>
      {p.art===basketball&&<NBAWeight en={en}/>}</div>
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
      <Laptop en={en} still={still} setNight={setNight}/>
    </div>
  </section>
}

function Footer({en}){
  const [count,update]=useState(0);
  useEffect(()=>{
    const root=document.querySelector('main');
    const compute=()=>update(tokenize(root.innerText).length);
    let timer;
    const observer=new MutationObserver(()=>{clearTimeout(timer);timer=setTimeout(compute,220)});
    observer.observe(root,{characterData:true,childList:true,subtree:true});compute();
    return ()=>{clearTimeout(timer);observer.disconnect()};
  },[en]);
  return <footer><span title={en?'Visible text in the main sections, counted by the Lynx tokenizer.':'Texto visible de las secciones principales, contado con el tokenizador de Lynx.'}>
    {en?'Tokens spent on this page':'Tokens invertidos en esta página'} <b>{count.toLocaleString(en?'en-US':'es-VE')}</b><br/>
    {en?'Plus the ones I spent asking “why?”':'Y eso sin contar los «¿por qué no funciona?»'}</span>
    <a href="#inicio">↑ {en?'Back to top':'Volver arriba'}</a>
  </footer>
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
    const scroll=()=>{const distance=document.documentElement.scrollHeight-innerHeight;
      document.documentElement.style.setProperty('--scroll',Math.max(0,Math.min(1,scrollY/Math.max(1,distance))))};
    scroll();window.addEventListener('scroll',scroll,{passive:true});
    const watch=new IntersectionObserver(entries=>{
      for(const e of entries)if(e.isIntersecting){e.target.classList.add('seen');watch.unobserve(e.target)}
    },{threshold:.02});
    document.querySelectorAll('section, .project').forEach(el=>watch.observe(el));
    const id=location.hash.slice(1);
    if(id)document.fonts.ready.then(()=>requestAnimationFrame(()=>document.getElementById(id)?.scrollIntoView({behavior:'instant'})));
    return ()=>{watch.disconnect();window.removeEventListener('scroll',scroll);pref.removeEventListener('change',change)};
  },[]);
  return <div className={still?'site still':'site'}>
    <div className="progress"/>
    <Navigation en={en} select={select}/>
    <Skyline en={en} still={still} night={night} setNight={setNight}/>
    <div className="status">
      <span><i/> {en?'Open to work':'Disponible para trabajar'}</span>
      <Counter en={en}/>
    </div>
    <main>
      <Projects en={en} still={still}/>
      <Skills en={en}/>
      <About en={en} setNight={setNight} still={still}/>
      <Hobbies en={en}/>
      <Contact en={en}/>
    </main>
    <Footer en={en}/>
  </div>
}
createRoot(document.getElementById('root')).render(<App/>);
