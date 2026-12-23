// ByteLevel BPE, based on the 16,124 ordered merges from Lynx-80M.
import merges from './merges.json' with { type: 'json' };

const bytes=Array.from({length:256},(_,i)=>i);
const visible=b=>b>=33&&b<=126 || b>=161&&b<=172 || b>=174;
const sorted=bytes.filter(visible).concat(bytes.filter(b=>!visible(b)));
const alphabet=[],ids=new Map(),reverse=new Map();
sorted.forEach((b,i)=>{
  const ch=String.fromCodePoint(visible(b)?b:256+i-188);
  alphabet[b]=ch;
  reverse.set(ch,b);
  ids.set(ch,i+4);
});
const ranks=new Map();
merges.forEach(([left,right],index)=>{
  ranks.set(left+' '+right,index);
  ids.set(left+right,260+index);
});
const encoder=new TextEncoder();
function split(piece) {
  let parts=Array.from(encoder.encode(piece),b=>alphabet[b]);
  while(parts.length>1){
    let best=Infinity;
    for(let i=0;i<parts.length-1;i++){
      const rank=ranks.get(parts[i]+' '+parts[i+1]);
      if(rank<best)best=rank;
    }
    if(best===Infinity)break;
    const [a,b]=merges[best], next=[];
    for(let i=0;i<parts.length;i++){
      if(parts[i]===a&&parts[i+1]===b){next.push(a+b);i++}
      else next.push(parts[i]);
    }
    parts=next;
  }
  return parts;
}
const decoder=new TextDecoder('utf-8',{fatal:true});
const special=['<|bos|>','<|eot|>','<|user|>','<|assistant|>'];
export function tokenize(text){
  const result=[];
  for(const chunk of text.split(/(<\|(?:bos|eot|user|assistant)\|>)/g)){
    if(special.includes(chunk)){result.push({id:special.indexOf(chunk),label:chunk});continue}
    const pieces=chunk.match(/'s|'t|'re|'ve|'m|'ll|'d| ?\p{L}+| ?\p{N}+| ?[^\s\p{L}\p{N}]+|\s+(?!\S)|\s+/gu)||[];
    for(const piece of pieces)for(const str of split(piece)){
      const raw=Uint8Array.from(str,ch=>reverse.get(ch));
      let label;
      try{label=decoder.decode(raw).replaceAll(' ','·')}
      catch{label=Array.from(raw,b=>'0x'+b.toString(16).toUpperCase()).join(' ')}
      result.push({id:ids.get(str),label});
    }
  }
  return result;
}
