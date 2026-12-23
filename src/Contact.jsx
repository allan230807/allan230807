import React,{useState} from 'react';
import esCV from './CV-Allan-Arcia-ES.pdf?inline';
import enCV from './CV-Allan-Arcia-EN.pdf?inline';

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
    <div className="contact-buttons">
      <a className="boxlink" href={mail}>{en?'Email me':'Escríbeme'} ↗</a>
      <a className="boxlink" href={en?enCV:esCV} download={'CV-Allan-Arcia-'+(en?'EN':'ES')+'.pdf'}>{en?'Download résumé':'Descargar CV'} ↓ PDF</a>
    </div>
  </section>
}
