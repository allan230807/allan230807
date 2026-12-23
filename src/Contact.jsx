import React,{useState} from 'react';

export function ResumeLink({en,compact=false}){
  const name='CV-Allan-Arcia-'+(en?'EN':'ES')+'.pdf';
  return <a className={compact?'quickCV':'resume'} href={'./'+name}
    aria-label={en?'View résumé (PDF)':'Ver CV (PDF)'} target="_blank" rel="noopener">
    {compact?'CV':en?'View résumé':'Ver CV'} <span aria-hidden="true">{compact?'↗':'PDF ↗'}</span>
  </a>
}
const linkedin='https://www.linkedin.com/in/allan-arcia-38bbb22a5/';
const email='ararciahurtado@gmail.com';

export default function Contact({en}){
  const [copy,setCopy]=useState(null);
  const subject=en?'Job opportunity for Allan Arcia':'Oportunidad laboral para Allan Arcia';
  const mail='mailto:'+email+'?subject='+encodeURIComponent(subject);
  async function copyEmail(){
    try{await navigator.clipboard.writeText(email);setCopy(true)}
    catch{setCopy(false)}
    setTimeout(()=>setCopy(null),3000)
  }
  return <section id="contacto">
    <h2>{en?'Contact':'Contacto'}</h2>
    <p>{en?'Hiring for an AI, automation or web development role? I’d love to hear about your team and the problems you’re working on.':'¿Buscas a alguien para trabajar con IA, automatización o desarrollo web? Me gustaría conocer a tu equipo y saber qué problemas están resolviendo.'}</p>
    <div className="address">
      <a href={mail}>{email}</a><button onClick={copyEmail} aria-live="polite">{copy===null?(en?'Copy email':'Copiar correo'):copy?(en?'Copied!':'¡Copiado!'):(en?'Select the address to copy it':'Selecciona el correo para copiarlo')}</button>
    </div>
    <div className="profiles">
      <a href="tel:+584241461448">+58 424 146 1448</a>
      <a href={linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
      <a href="https://github.com/allan230807" target="_blank" rel="noreferrer">GitHub ↗</a>
    </div>
    <div className="contact-buttons">
      <a className="boxlink" href={mail}>{en?'Email me':'Escríbeme'} ↗</a>
      <a className="boxlink" href={'./CV-Allan-Arcia-'+(en?'EN':'ES')+'.pdf'} download={'CV-Allan-Arcia-'+(en?'EN':'ES')+'.pdf'}>{en?'Download résumé':'Descargar CV'} ↓ PDF</a>
    </div>
  </section>
}
