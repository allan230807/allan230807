import {retrieve} from './retrieve.mjs';
import React,{useState} from 'react';
import {awards,verification,team,dashboard} from './TrackRecord';

const repo='https://github.com/allan230807/';
const icons=["M4 4h16v16H4z M8 1v3m4-3v3m4-3v3M8 20v3m4-3v3m4-3v3M1 8h3m-3 4h3m-3 4h3m16-8h3m-3 4h3m-3 4h3M8 9v2m8-2v2m-7 4h6", "M12 3H7v8h10V3H9 M5 7H2v10h4m6 4h5v-8H7v8h8m4-4h3V7h-3M10 6h1m2 12h1", "M4 5v14l4 2h8l4-2V5l-4-2H8zM4 5l4 2h8l4-2M4 12l4 2h8l4-2", "M3 21V12h4v9zm7 0V7h4v14zm7 0V2h4v19z", "M2 7h6v10H2zM16 2h6v6h-6zm0 14h6v6h-6zM8 12h4V5h4m-4 7v7h4", "M3 2h12v5M3 2v17h5M6 6h6M6 10h3m-3 4h2m4-3h6v2h2v5h-2v2h-6v-2h-2v-5h2zm6 8 4 4", "M8 5 2 12l6 7m8-14 6 7-6 7M14 3l-4 18", "M4 3h5v5H4zm0 13h5v5H4zM15 3h5v5h-5zM6.5 8v8m11-8v4h-11", "M14 2 5 11a9 9 0 1 0 14-1M17 5l2 2", "M2 4h20v15H2zm0 4h20M6 16v-3m5 3v-5m5 5v-2", "M2 7l10-5 10 5v10l-10 5-10-5zM2 7l10 5 10-5m-10 5v10", "M8 2h8m-6 0v8l-6 9v2h16v-2l-6-9V2M7 14h10"];
const colors=['#ffb477','#92c8fa','#88e5c2','#ffd77d','#b7a1fb','#ffabad','#83dce8','#e1cfed','#ffcb91','#a1d1ff','#ef9fbf','#8de8bc'];

// Small, animated illustrations. No proficiency scores or synthetic metrics.
function Diagram({kind}){
  if(kind==='bars')return <svg className="demoGraph" viewBox="0 0 280 82" aria-hidden="true">
    {[16,36,56,76].map(y=><path key={y} d={'M6 '+y+'h268'} stroke="currentColor" strokeDasharray="2 4" opacity=".25"/>)}
    {[15,31,21,38,49,33,46,58,42,62,54,68].map((h,i)=><rect className="growBar" style={{animationDelay:i*.055+'s'}} key={i} width="12" height={h} x={12+i*22} y={76-h} opacity={.55+.45*(i%3===0)} fill="currentColor"/>)}
  </svg>;
  if(kind==='network')return <svg className="demoGraph" viewBox="0 0 280 82" aria-hidden="true">
    {[[17,41,65],[10,30,50,70],[17,41,65],[29,53]].map((layer,i,all)=><g key={i}>
      {layer.map((y,j)=><g key={j}>
        {all[i+1]?.map((end,k)=><path key={k} className="dataWire" style={{animationDelay:-k*.42+'s'}} d={'M'+(20+i*80)+' '+y+'l80 '+(end-y)} fill="none" stroke="currentColor"/>)}
        <circle cx={20+i*80} cy={y} r="5" stroke="currentColor" strokeWidth="2" fill="#181529"/>
      </g>)}
    </g>)}
  </svg>;
  if(kind==='cube')return <svg className="demoGraph" viewBox="0 0 280 82" aria-hidden="true">
    <g fill="none" stroke="currentColor"><path d="M15 68h250M50 58h180M90 48h100M120 38h40M140 29 36 80M140 29l104 51M140 29l-54 51M140 29l54 51" opacity=".38"/>
    <g className="wireCube" strokeWidth="1.8"><path d="m140 9 28 16v31l-28 16-28-16V25z" fill="#100f1c"/><path d="m112 25 28 16 28-16m-28 16v31"/><path d="m112 56 28-16V9m0 31 28 16" strokeDasharray="2 3" opacity=".55"/></g></g>
  </svg>;
  const nodes={mcp:['AI','MCP','API'],rag:['?','DOCS','AI'],db:['SQL','JOIN','VIEW'],git:['branch','PR','main'],ui:['JSX','React','DOM'],bot:['Flask','Bot','Chat']}[kind];
  return <div className="flow" aria-hidden="true">{nodes.map((s,i)=><React.Fragment key={s}>{i>0&&<i/>}<b>{s}</b></React.Fragment>)}</div>
}

export default function Skills({en}){
  const [index,select]=useState(0);
  const t=(es,eng)=>en?eng:es;
  const cert=n=>[awards[n].name,verification+awards[n].id];
  const examples=[
    [t('IA','AI'),t('IA y modelos de lenguaje','AI and language models'),'network',
      t('Construí y entrené en CPU un Transformer para español con 86,3 millones de parámetros. Implementé su tokenizador BPE y comparé dos tamaños de vocabulario.','I built and trained an 86.3 million parameter Spanish Transformer on CPU. I implemented its BPE tokenizer and compared two vocabulary sizes.'),
      [['Lynx-80M',repo+'Lynx-80M'],[t('Probar BPE','Try BPE'),'#lynx']]],
    ['Python','Python · Pandas · NumPy','bars',
      t('Procesé el historial de partidos de la NBA y calculé el peso de resultados anteriores con una función de decaimiento exponencial.','I processed NBA game history and weighted past results using an exponential decay function.'),
      [cert(2),['predict.py',repo+'NBA-analytics-proyect/blob/main/predict.py']]],
    ['SQL',t('SQL y modelado de datos','SQL and data modeling'),'db',
      t('Diseñé tablas, catálogos y vistas para analizar las colisiones de California. También trabajé en la carga de datos en MotherDuck y Supabase.','I designed tables, reference data and views for the California collision analysis and worked on loading data into MotherDuck and Supabase.'),
      [cert(0),cert(1),[t('Mi código','My code'),team+'/commit/37f5c95fddfdace18802fbea3291b75db2f3c37b']]],
    ['Power BI','Power BI · DAX','bars',
      t('Preparé una exposición sobre medidas en DAX y el uso de R y Python en Power BI. Para el panel de California, mi aporte fue trabajar en el modelo de datos que lo alimenta.','I prepared a presentation on DAX measures and using R and Python in Power BI. My contribution to the California dashboard was working on its underlying data model.'),
      [[t('Panel del equipo','Team dashboard'),dashboard],[t('Modelo de datos','Data model'),team+'/commit/fd6286e51c1defbe67900c9448d188269cdf06aa']]],
    ['MCP','Model Context Protocol','mcp',
      t('Uso MCP para conectar un asistente con herramientas externas. Por ejemplo, una consulta sobre un proyecto puede recuperar sus archivos de GitHub para dar contexto a la respuesta.','I use MCP to connect assistants to external tools. For example, a project query can retrieve files from GitHub to give the answer context.'),
      [[t('Ver esquema','See example'),'example']]],
    ['RAG',t('Recuperación de contexto','Retrieval-augmented generation'),'rag',
      t('Trabajo con la idea de recuperar fragmentos relevantes antes de generar una respuesta. Aquí puedes explorar qué datos del portfolio servirían de contexto según la pregunta.','I explore how to retrieve relevant passages before generating an answer. Try a keyword to see which portfolio information supplies the context.'),
      [[t('Probar recuperación','Try retrieval'),'example']]],
    ['React','React · TypeScript','ui',
      t('Desarrollé este portfolio con React y el agente turístico con Next.js y TypeScript. El teclado del Macintosh comparte los controles del terminal y del juego.','I built this portfolio with React and the travel assistant with Next.js and TypeScript. The Macintosh keyboard works with both the terminal and the game.'),
      [['Macintosh','#macintosh'],['Keyboard.jsx',repo+'allan230807/blob/main/src/Keyboard.jsx']]],
    ['GitHub','Git · GitHub','git',
      t('Trabajo con ramas, revisiones, fusiones y versiones publicadas. En Colisiones California integré cambios de la base de datos y de la aplicación.','I work with branches, reviews, merges and releases. I integrated database and application changes for the California project.'),
      [[t('Mis commits','My commits'),team+'/commits/main/?author=allan230807'],['GitHub Pages',repo+'allan230807/actions']]],
    ['PyTorch','PyTorch · Transformer','network',
      t('En Lynx programé diez bloques de atención con doce cabezas por bloque. Publiqué los pesos preliminares para ejecutar el modelo de forma local.','I implemented ten Transformer blocks with twelve attention heads each in Lynx. I published preliminary weights for local use.'),
      [[t('Arquitectura','Architecture'),repo+'Lynx-80M#arquitectura-implementada'],[t('Pesos','Weights'),repo+'Lynx-80M/releases']]],
    ['Streamlit','Streamlit · Plotly','bars',
      t('Construí paneles con filtros para ventas de vehículos y resultados de la NBA. En el proyecto universitario desarrollé un cuestionario en vivo conectado a MotherDuck.','I built dashboards for vehicle sales and NBA results. In the university project I developed a live quiz connected to MotherDuck.'),
      [['Streamlit',repo+'NBA-analytics-proyect/blob/main/app.py'],['Plotly',repo+'analisis_cars_sales']]],
    ['Three.js','Three.js · Vitest','cube',
      t('En Truco venezolano separé el motor de reglas de la escena 3D y probé el comportamiento de los rivales con torneos simulados.','In Venezuelan Truco I separated the rules engine from the 3D scene and tested opponents with simulated tournaments.'),
      [['Three.js',repo+'truco-venezolano-/tree/main/src/ui'],['Tests',repo+'truco-venezolano-/blob/main/tests/torneo.ts']]],
    ['Flask','Flask · APScheduler','bot',
      t('Separé la ejecución periódica de tareas del servicio web que mantiene disponible el bot. Los avisos se envían a Telegram.','I separated scheduled jobs from the web service that keeps the bot available. The bot delivers notifications to Telegram.'),
      [['Alerts Bot',repo+'alerts-bot'],['scanner.py',repo+'alerts-bot/blob/main/core/scanner.py']]]
  ];
  const [name,title,diagram,description,refs]=examples[index];
  return <section id="habilidades">
    <h2>{t('Habilidades','Skills')}</h2>
    <p className="skillsIntro">{t('Elige una herramienta para ver cómo la uso.','Choose a tool to see how I use it.')}</p>
    <div className="skillrack">
      <div className="programs" role="group" aria-label={t('Elegir habilidad','Select skill')}>
        {examples.map(([label],i)=><button key={i} style={{'--ink':colors[i],'--order':i}} aria-pressed={index===i} aria-controls="skill-detail" onClick={()=>select(i)}>
          <svg aria-hidden="true" viewBox="0 0 24 24" strokeWidth="1.7" stroke="currentColor" strokeLinejoin="round" fill="none"><path d={icons[i]}/></svg>{label}
        </button>)}
      </div>
      <div className="readout" id="skill-detail" style={{'--ink':colors[index]}} aria-live="polite">
        <div key={name}><small>{String(index+1).padStart(2,'0')} / 12 · {refs[0][1]==='example'?t('Ejemplo conceptual','Concept example'):t('Aplicación práctica','Project work')}</small>
        <Diagram kind={diagram}/>
        <h3>{title}</h3><p>{description}</p>
        <div className="sources">{refs.map(([label,url])=>url==='example'?<Example en={en} key={label} name={name} label={label}/>:<a key={label} href={url} target={url.startsWith('#')?'_self':'_blank'} rel="noreferrer">{label} {url.startsWith('#')?'→':'↗'}</a>)}</div></div>
      </div>
    </div>
  </section>
}

function Example({en,name,label}){
  const [query,write]=useState('Telegram');
  const result=retrieve(query,en);
  return <details className="example"><summary>{label}</summary>
    {name==='MCP'?<p>{en?'User asks for the latest project changes → Assistant requests a list of commits through MCP → GitHub returns the commit history.':'El usuario pregunta por los cambios recientes → El asistente pide una lista de commits a través de MCP → GitHub devuelve el historial.'}</p>:<>
      <label>{en?'Search project notes by keyword':'Buscar por palabra en las notas de proyectos'}
        <input type="search" value={query} onChange={e=>write(e.target.value)} maxLength={90} placeholder="PyTorch, NBA, WhatsApp…"/>
      </label>
      {result?<div className="passage"><p>{result.passage}</p><a href={repo+result.repo} target="_blank" rel="noreferrer">{result.name} ↗</a></div>:<p>{en?'No match. Try PyTorch.':'Sin coincidencias. Prueba PyTorch.'}</p>}
      <small>{en?'Local keyword search · Retrieval step only':'Búsqueda local · Solo la etapa de recuperación'}</small>
    </>}
  </details>
}
