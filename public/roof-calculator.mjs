import {calculate} from './roof-math.mjs';
const form=document.querySelector('[data-roof-tool]');
if(form){
 const output=document.getElementById('roof-result'), status=document.getElementById('roof-status'), submit=form.querySelector('button[type=submit]'), whatsapp=document.getElementById('roof-whatsapp');
 const fmt=new Intl.NumberFormat('tr-TR',{maximumFractionDigits:2});
 const clear=()=>{output.replaceChildren();whatsapp.hidden=true;status.textContent='';};
 submit.disabled=false;
 form.addEventListener('input',clear);
 form.addEventListener('reset',clear);
 form.addEventListener('submit',e=>{
  e.preventDefault();clear();if(!form.reportValidity())return;
  try{
   const values=Object.fromEntries(new FormData(form));const rows=calculate(form.dataset.roofTool,values);
   const lines=[];
   for(const [label,num,unit] of rows){const text=fmt.format(num)+' '+unit;const dt=document.createElement('dt'),dd=document.createElement('dd');dt.textContent=label;dd.textContent=text;output.append(dt,dd);lines.push(label+': '+text);}
   const url=new URL(whatsapp.dataset.base);url.searchParams.set('text',['Merhaba Doğu Çelik Yapı, '+form.dataset.title+' aracını kullandım. Projem için teklif almak istiyorum.',...lines,'Bu sonuç benim girdiğim değerlerle elde edilen yaklaşık hesaptır.'].join('\n'));whatsapp.href=url.href;whatsapp.hidden=false;
   status.textContent='Hesaplama tamamlandı. Sonuç ön değerlendirmedir, kesin teklif değildir.';
  }catch(err){status.textContent=err.message;}
 });
}
