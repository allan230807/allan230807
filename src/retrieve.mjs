// A small lexical retrieval demo. No network calls or generated answers.
const docs=[
  ['Lynx-80M','Lynx-80M','El modelo de lenguaje en español se entrena en CPU con PyTorch. Su tokenizador usa BPE.','The Spanish language model trains on CPU with PyTorch. Its tokenizer uses BPE.'],
  ['Alerts Bot','alerts-bot','El bot automatiza el análisis y manda alertas por Telegram con Flask y APScheduler.','The bot automates market analysis and sends alerts via Telegram with Flask and APScheduler.'],
  ['NBA Analytics','NBA-analytics-proyect','El modelo de baloncesto usa Python y Pandas para estimar probabilidades de victoria en la NBA.','The basketball model uses Python and Pandas to estimate NBA win probabilities.'],
  ['333 Joyas','333-joyas-page','El catálogo de joyas usa PostgreSQL y Supabase para las fotos y los pedidos por WhatsApp.','The jewelry catalog uses PostgreSQL and Supabase for photos and WhatsApp orders.']
];
const words=s=>s.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().match(/[a-z0-9]{3,}/g)||[];
const ignore=new Set('para como que usa usan con del por las los una the does and for from what which uses use proyecto project'.split(' '));
export function retrieve(query,en){
  const terms=[...new Set(words(query).filter(t=>!ignore.has(t)))];
  return docs.map(([name,repo,es,eng])=>{
    const content=new Set(words([name,es,eng].join(' ')));
    return {name,repo,passage:en?eng:es,score:terms.filter(term=>content.has(term)).length};
  }).filter(o=>o.score>0).sort((a,b)=>b.score-a.score)[0];
}
