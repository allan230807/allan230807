import React,{useState} from 'react';
import game from './truco.jpg';

const skills=[
  ['IA','AI','#ffb477','M4 4h16v16H4z M8 1v3m4-3v3m4-3v3M8 20v3m4-3v3m4-3v3M1 8h3m-3 4h3m-3 4h3m16-8h3m-3 4h3m-3 4h3M8 9v2m8-2v2m-7 4h6','Inteligencia artificial','Artificial intelligence','Implementación de modelos en PyTorch. En Lynx trabajo desde la división del texto en tokens hasta la evaluación de las respuestas generadas.','I implement models in PyTorch. On Lynx I work on everything from splitting text into tokens to evaluating generated responses.','#lynx','Lynx-80M'],
  ['Python','Python','#92c8fa','M12 3H7v8h10V3H9 M5 7H2v10h4m6 4h5v-8H7v8h8m4-4h3V7h-3M10 6h1m2 12h1','Python','Python','Preparo datos, entreno modelos y automatizo tareas. En Alerts Bot programé un análisis periódico con avisos por Telegram.','I prepare data, train models and automate tasks. In Alerts Bot I scheduled recurring analyses with Telegram notifications.','#alerts','Alerts Bot'],
  ['SQL','SQL','#88e5c2','M4 5v14l4 2h8l4-2V5l-4-2H8zM4 5l4 2h8l4-2M4 12l4 2h8l4-2','SQL','SQL','Consultas y diseño de tablas relacionadas. En 333 Joyas separé las piezas, categorías y fotos en PostgreSQL para gestionar el catálogo.','I write queries and design relational tables. In 333 Joyas I organized products, categories and photos in PostgreSQL to manage the catalog.','#hobbies','333 Joyas'],
  ['Power BI','Power BI','#ffd77d','M3 21V12h4v9zm7 0V7h4v14zm7 0V2h4v19z','Power BI','Power BI','Organizo datos y construyo informes interactivos para comparar indicadores, explorar tendencias y detectar cambios relevantes.','I organize data and build interactive reports to compare metrics, explore trends and spot meaningful changes.'],
  ['MCP','MCP','#b7a1fb','M2 7h6v10H2zM16 2h6v6h-6zm0 14h6v6h-6zM8 12h4V5h4m-4 7v7h4','Model Context Protocol','Model Context Protocol','Conecto asistentes de IA con herramientas y fuentes de datos para que puedan consultar información y ejecutar tareas concretas.','I connect AI assistants to tools and data sources so they can retrieve information and carry out specific tasks.'],
  ['RAG','RAG','#ffabad','M3 2h12v5M3 2v17h5M6 6h6M6 10h3m-3 4h2m4-3h6v2h2v5h-2v2h-6v-2h-2v-5h2zm6 8 4 4','Generación aumentada por recuperación','Retrieval-augmented generation','Recupero fragmentos relevantes de una colección de documentos y los uso como contexto para que el modelo pueda responder con información de esas fuentes.','I retrieve relevant passages from documents and use them as context so a model can answer questions using those sources.'],
  ['React','React','#83dce8','M8 5 2 12l6 7m8-14 6 7-6 7M14 3l-4 18','React y TypeScript','React and TypeScript','Construyo interfaces con componentes reutilizables. El selector de idioma, las animaciones y el terminal de esta página funcionan con React.','I build interfaces with reusable components. React powers the language switcher, animations and terminal on this page.','#sobre-mi','Terminal'],
  ['GitHub','GitHub','#e1cfed','M4 3h5v5H4zm0 13h5v5H4zM15 3h5v5h-5zM6.5 8v8m11-8v4h-11','Git y GitHub','Git and GitHub','Gestiono repositorios y ramas, resuelvo conflictos y publico versiones. Este portfolio y el README de mi perfil se mantienen en un mismo repositorio.','I manage repositories and branches, resolve conflicts and publish releases. This site and my profile README share a repository.','https://github.com/allan230807/allan230807','GitHub']
];

export function Skills({en}){
  const [active,choose]=useState(0);
  const skill=skills[active];
  return <section id="habilidades">
    <h2>{en?'Skills and experience':'Habilidades y experiencia'}</h2>
    <div className="skillrack">
      <div className="programs" role="group" aria-label={en?'Choose a skill':'Elige una habilidad'}>
        {skills.map((item,i)=><button key={item[0]} style={{'--ink':item[2]}} aria-pressed={active===i} aria-controls="skill-detail" onClick={()=>choose(i)}>
          <svg aria-hidden="true" viewBox="0 0 24 24" strokeWidth="1.7" stroke="currentColor" strokeLinejoin="round" fill="none"><path d={item[3]}/></svg>{item[en?1:0]}
        </button>)}
      </div>
      <div className="readout" id="skill-detail" style={{'--ink':skill[2]}} aria-live="polite">
        <div key={skill[0]}><small>0{active+1} / 08</small>
        <h3>{skill[en?5:4]}</h3><p>{skill[en?7:6]}</p>
        {skill[8]&&<a href={skill[8]}>{skill[9]} {skill[8].startsWith('#')?'→':'↗'}</a>}</div>
      </div>
    </div>
  </section>
}

function Island(){
  return <svg viewBox="0 0 160 90" aria-hidden="true" shapeRendering="crispEdges">
    <rect width="160" height="90" fill="#eb9a94"/>
    <rect width="160" height="28" fill="#b482bd"/><rect y="28" width="160" height="13" fill="#dc86a3"/>
    <circle cx="113" cy="42" r="17" fill="#ffe2a1"/>
    <path fill="#725381" d="M0 57V48h8v-4h7v-3h5v3h9v4h4v3h9v4h43v4M124 56v-4h7v-3h7v-4h9v-5h13v16"/>
    <rect y="55" width="160" height="35" fill="#357392"/>
    <g className="surf" fill="#94d6c4">{Array.from({length:23},(_,i)=><rect key={i} x={i*29%160} y={56+i*7%33} width={i%9+3} height="1"/>)}</g>
    <path fill="#f3c185" d="M0 73h9v-4h19v-3h15v2h17v3h12v4h16v3h8v3H0"/>
    <path fill="#452d53" d="M31 71v-8h3V50h4V39h4V24h4v18h-3v12h-3v11h-2v6z"/>
    <g className="palm" fill="#253952"><path d="M44 30H31v3H20v5h-6v-7h5v-5h10v-2h10v-2H25v-4h-7v-3h13v2h9v5h5v-7h4v-4h8V8h10v4h-9v4h-5v5h-5v3h11v-3h10v2h6v5H63v-2h-9v4h8v4h5v6h-7v-4h-7v-3h-6v7h-4V30h-4v7h-6v6h-5v-8h4v-4z"/></g>
    <path stroke="#483350" fill="none" strokeWidth="1.4" d="m85 21 4 2 4-2m-13-4 3 2 3-2"/>
  </svg>
}
function Jewel(){
  return <svg viewBox="0 0 160 90" aria-hidden="true">
    <rect width="160" height="90" fill="#241e2b"/>
    <g fill="none" stroke="#cd974e" strokeWidth="2">{Array.from({length:23},(_,i)=><ellipse key={i} cx={i*7.6-4} cy={29-Math.pow(i-11,2)*.32} rx="5.3" ry="2.1" transform={'rotate('+((11-i)*4)+' '+(i*7.6-4)+' '+(29-Math.pow(i-11,2)*.32)+')'}/>)}</g>
    <rect x="77" y="28" width="6" height="8" stroke="#ebcc89" fill="none" strokeWidth="2"/>
    <path fill="#de994b" d="M62 35h36l9 12-27 28-27-28Z"/>
    <path fill="#ffdb83" d="M62 35h36L80 75z"/>
    <path fill="#ffeebb" d="M53 47h54L80 35z"/>
    <path fill="#f5bd60" d="M69 47 80 35l11 12z"/>
    <path d="M108 22v17m-8-9h16m-63 27v10m-5-5h10" stroke="#fff5ce" strokeWidth="2" className="sparkle"/>
  </svg>
}
export function Hobbies({en}){
  const items=[
    ['Truco venezolano','truco-venezolano-',en?'A 3D card game with eleven rivals, secret signals and a salsa soundtrack.':'Un juego de cartas en 3D con once rivales, señas y salsa de fondo.',<img src={game} alt={en?'The corner store at sunset':'La Bodega al atardecer'}/>],
    ['Margarita AI','agente-viajes',en?'A travel assistant for Margarita Island that suggests plans based on your location and budget.':'Un agente de viajes que sugiere planes en la isla de Margarita según tu ubicación y presupuesto.',<Island/>,'https://agente-viajes-orpin.vercel.app'],
    ['333 Joyas','333-joyas-page',en?'My first website, a catalog for a friend’s jewelry business with WhatsApp orders.':'Mi primera web, un catálogo para la joyería de un amigo con pedidos por WhatsApp.',<Jewel/>,'https://333-joyas-page.vercel.app']
  ];
  return <section id="hobbies"><h2>Hobbies</h2><div className="hobbygrid">{items.map(([name,repo,desc,art,link])=><article key={repo}>
    <a className="cover" href={link||'https://github.com/allan230807/'+repo} aria-label={name} target="_blank" rel="noreferrer">{art}</a>
    <h3>{name}</h3><p>{desc}</p>
    <div><a href={'https://github.com/allan230807/'+repo} target="_blank" rel="noreferrer">{en?'Code':'Código'} ↗</a>{link&&<a href={link} target="_blank" rel="noreferrer">{en?'Visit':'Visitar'} ↗</a>}</div>
  </article>)}</div></section>
}
