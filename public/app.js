(() => {
  const form = document.getElementById('quote-form');
  if (!form) return;
  form.querySelector('button[type=submit]').disabled = false;
  const params = new URLSearchParams(location.search);
  for (const [field, param] of [['city','il'],['service','hizmet']]) {
    const select = form.elements[field];
    const val = params.get(param);
    if ([...select.options].some(o => o.value === val)) select.value = val;
  }
  const result = document.getElementById('quote-result');
  const text = document.getElementById('quote-text');
  const status = document.getElementById('form-status');
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const f = form.elements;
    text.value = ['Merhaba Doğu Çelik Yapı, proje talebim:',`İl: ${f.city.value}`,`Hizmet: ${f.service.selectedOptions[0].text}`,`Yapı: ${f.building.value}`,`Yaklaşık alan: ${f.area.value ? f.area.value+' m²' : 'Belirtilmedi'}`,`Açıklama: ${f.note.value.trim() || 'Belirtilmedi'}`].join('\n');
    result.hidden = false;
    status.textContent = 'Talep metni hazır. Henüz gönderilmedi.';
    const wa = document.getElementById('send-whatsapp');
    if (wa) {const url=new URL(wa.href);url.searchParams.set('text',text.value);wa.href=url.href;}
    const email = document.getElementById('send-email');
    if (email) email.href=email.href.split('?')[0]+'?subject='+encodeURIComponent('Çatı proje talebi')+'&body='+encodeURIComponent(text.value);
    result.scrollIntoView({block:'nearest'});
  });
  document.getElementById('copy-quote').addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(text.value); status.textContent='Metin kopyalandı.'; }
    catch {text.focus();text.select();status.textContent='Metni seçtik. Ctrl+C ile kopyalayabilirsiniz.';}
  });
})();

(() => {
 const img=document.querySelector('.heroimg'),prev=document.getElementById('slide-prev'),next=document.getElementById('slide-next');
 if(img&&prev&&next){
  const slides=[['celik-cati','Çelik çatı imalatı','celik-cati-imalati','Metal çatılı çelik taşıyıcılı endüstriyel yapı'],['konstruksiyon','Çelik konstrüksiyon ve fabrika çatısı','celik-konstruksiyon','Çelik makaslı fabrika iç mekânı'],['konut-cati','Konut ve bina çatısı','cati-yapimi','Modern metal kaplamalı konut çatısı']];
  let i=0;const caption=document.querySelector('.slide-link'),count=document.getElementById('slide-count');
  function change(step){i=(i+step+slides.length)%slides.length;const [name,title,slug,alt]=slides[i];img.srcset=`/images/${name}-480.webp 480w, /images/${name}-900.webp 900w, /images/${name}.webp 1448w`;img.src=`/images/${name}.webp`;img.alt=alt+' — temsilî görsel';caption.href=`/hizmetler/${slug}/`;caption.textContent=title+' ↗';count.textContent=`0${i+1} / 03`;}
  prev.disabled=next.disabled=false;prev.addEventListener('click',()=>change(-1));next.addEventListener('click',()=>change(1));
 }
 const load=document.getElementById('load-map');if(load){load.addEventListener('click',()=>{const card=load.closest('.mapcard'),frame=document.createElement('iframe');frame.className='mapembed';frame.title='Doğu Çelik Yapı adres haritası';frame.referrerPolicy='no-referrer-when-downgrade';frame.src=load.dataset.src;load.closest('.map-placeholder').replaceWith(frame);card.classList.add('loaded');});}
})();
