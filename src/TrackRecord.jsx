import React,{useEffect,useRef,useState} from 'react';
import py from './certificates/python.jpg';
import basic from './certificates/sql.jpg';
import intermediate from './certificates/sql-intermediate.jpg';

export const verification='https://www.hackerrank.com/certificates/';
export const awards=[
  {name:'SQL (Intermediate)',id:'9213ca73f0fa',image:intermediate,date:'2026-09-28'},
  {name:'SQL (Basic)',id:'84a4c588f2df',image:basic,date:'2026-09-28'},
  {name:'Python (Basic)',id:'92ca836bbc3e',image:py,date:'2026-08-03'}
];
const repo='https://github.com/allan230807/';
export const team='https://github.com/nahomiherrera1515-beep/Colisiones-California';
export const dashboard='https://app.powerbi.com/view?r=eyJrIjoiOWZkYmRhZGUtMzBhZC00YTczLWI5MzAtN2EwMDhlZTJiNTVjIiwidCI6IjRjODE4Zjc5LWFiODQtNDU1Mi05YjdjLTJmZTcxNWIwZDBkNSIsImMiOjR9&pageName=5b65695d2ea4c36459cb';
const dateText=(date,en)=>new Date(date+'T12:00:00Z').toLocaleDateString(en?'en-US':'es-VE',{year:'numeric',month:'short',day:'numeric',timeZone:'UTC'});

function Verify({award,en}){
  return <a className="verify" href={verification+award.id} target="_blank" rel="noopener noreferrer">{en?'Verify on HackerRank':'Verificar en HackerRank'} ↗</a>
}
export function Education({en}){
  const [index,select]=useState(null);
  const dialog=useRef(null);
  const selected=awards[index];
  const step=d=>select(i=>(i+d+awards.length)%awards.length);
  useEffect(()=>{
    const node=dialog.current;
    if(index!==null&&!node.open)node.showModal();
  },[index]);
  return <section id="formacion">
    <h2>{en?'Education':'Formación'}</h2>
    <div className="education">
      <article><small>{en?'2025 — Present':'2025 — Actualidad'}</small>
        <h3>Universidad Central de Venezuela</h3>
        <p>{en?'Actuarial Science, undergraduate degree in progress. I use statistics and quantitative methods to build and evaluate models.':'Licenciatura en Ciencias Actuariales, en curso. Aplico estadística y métodos cuantitativos para construir y evaluar modelos.'}</p>
      </article>
      <article><small>Harvard University · CS50x</small>
        <h3>Introduction to Computer Science</h3>
        <p>{en?'I completed CS50x. Regional restrictions prevented me from receiving a certificate.':'Completé CS50x. Por restricciones regionales no recibí el certificado.'}</p>
      </article>
    </div>
    <h3 className="diplomas">{en?'HackerRank certificates':'Certificaciones de HackerRank'}</h3>
    <div className="awards">
      {awards.map((a,i)=><article key={a.id}>
        <button type="button" className="awardPhoto" aria-label={(en?'Enlarge ':'Ampliar ')+a.name} onClick={()=>select(i)}>
          <img src={a.image} alt={a.name} width="1489" height="1134" loading="lazy" />
          <span aria-hidden="true">＋</span>
        </button>
        <h4>{a.name}</h4><time dateTime={a.date}>{dateText(a.date,en)}</time>
        <Verify award={a} en={en}/>
      </article>)}
    </div>
    <dialog ref={dialog} className="viewer" aria-labelledby="awardTitle" onClose={()=>select(null)}
      onClick={e=>{if(e.target===e.currentTarget)dialog.current.close()}}
      onKeyDown={e=>{if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1)}}>
      {selected&&<div>
        <div className="viewerTop"><span id="awardTitle">{selected.name} · {index+1}/3</span>
          <button autoFocus aria-label={en?'Close':'Cerrar'} onClick={()=>dialog.current.close()}>×</button></div>
        <img src={selected.image} alt={selected.name+' · HackerRank · '+selected.id.toUpperCase()}/>
        <div className="viewerTools"><button onClick={()=>step(-1)} aria-label={en?'Previous':'Anterior'}>←</button>
          <Verify award={selected} en={en}/>
          <button onClick={()=>step(1)} aria-label={en?'Next':'Siguiente'}>→</button>
        </div>
      </div>}
    </dialog>
  </section>
}

export function Experience({en}){
  const t=(es,eng)=>en?eng:es;
  const code=t('Código','Code');
  const entries=[
    [t('Datos en equipo','Team data project'),'Colisiones California · UCV',
      t('Trabajé en el modelo de datos y en la aplicación de Streamlit para un análisis de 4.368.293 colisiones de tránsito registradas en California entre 2010 y 2019.','I worked on the data model and Streamlit app for an analysis of 4,368,293 California traffic collisions recorded from 2010 to 2019.'),
      t('Preparé la exportación a Parquet, las cargas en Supabase y MotherDuck y un cuestionario en vivo para la presentación.','I worked on Parquet exports, Supabase and MotherDuck loading, and a live quiz for the presentation.'),
      [[t('Mis aportes','My commits'),team+'/commits/main/?author=allan230807'],['Streamlit',team+'/commit/4753e046604e8fb8273881ef447d9df980df3dc0'],[t('Panel del equipo','Team dashboard'),dashboard]]],
    [t('Análisis de datos','Data analysis'),t('Mercado de vehículos usados','Used car market'),
      t('Limpié registros de ventas con Pandas y construí un tablero de Streamlit y Plotly para explorar precios y volúmenes por marca y año.','I cleaned sales records with Pandas and built a Streamlit and Plotly dashboard to explore prices and sales volumes by make and year.'),
      '',[[code,repo+'analisis_cars_sales']]],
    [t('Interfaces interactivas','Interactive UI'),t('Este portfolio','This portfolio'),
      t('Construí componentes en React para la mascota, el tokenizador local, el teclado táctil y el minijuego. Publiqué la web en GitHub Pages en dos idiomas.','I built React components for the mascot, local tokenizer, touch keyboard and mini-game, then deployed the bilingual site on GitHub Pages.'),
      '',[[code,repo+'allan230807/tree/main/src'],['Macintosh','#macintosh']]]
  ];
  return <section id="experiencia">
    <h2>{t('Experiencia en proyectos','Project experience')}</h2>
    <p className="introExp">{t('Mi experiencia viene de proyectos personales y de la universidad. Busco mi primera oportunidad laboral en tecnología.','My experience comes from personal and university projects. I’m looking for my first job in tech.')}</p>
    <div className="timeline" id="experience-list">
      {entries.map(([type,title,summary,detail,links])=><article key={title}>
        <small>{type}</small><h3>{title}</h3>
        <p>{summary} {detail}</p>
        <div className="sources">{links.map(([label,url])=><a key={url} href={url} target={url.startsWith('#')?'_self':'_blank'} rel="noreferrer">{label} {url.startsWith('#')?'→':'↗'}</a>)}</div>
      </article>)}
    </div>
  </section>
}
