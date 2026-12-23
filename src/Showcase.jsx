import React from 'react';
import game from './truco.jpg';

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
    ['Margarita AI','agente-viajes',en?'A travel assistant for Margarita Island. It matches suggestions to your location and budget and switches models on rate limits.':'Recomienda planes en Margarita según tu ubicación y presupuesto. Si alcanza el límite de solicitudes, cambia de modelo.',<Island/>,'https://agente-viajes-orpin.vercel.app',en?'65 local listings · 2 Gemini models':'65 opciones locales · 2 modelos Gemini'],
    ['333 Joyas','333-joyas-page',en?'My first website. A jeweler can manage the catalog from a phone and receive orders on WhatsApp.':'Mi primera web. El joyero gestiona su catálogo desde el teléfono y recibe pedidos por WhatsApp.',<Jewel/>,'https://333-joyas-page.vercel.app',en?'10 animated chain patterns':'10 tejidos de cadena animados']
  ];
  return <section id="hobbies"><h2>Hobbies</h2><div className="hobbygrid">{items.map(([name,repo,desc,art,link,metric])=><article key={repo}>
    <a className="cover" href={link||'https://github.com/allan230807/'+repo} aria-label={name} target="_blank" rel="noreferrer">{art}</a>
    <h3>{name}</h3>{metric&&<small className="metric">{metric}</small>}<p>{desc}</p>
    <div><a href={'https://github.com/allan230807/'+repo} target="_blank" rel="noreferrer">{en?'Code':'Código'} ↗</a>{link&&<a href={link} target="_blank" rel="noreferrer">{en?'Visit':'Visitar'} ↗</a>}</div>
  </article>)}</div></section>
}
