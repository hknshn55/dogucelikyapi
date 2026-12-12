import React from 'react';
import {config as C} from './config.mjs';
import {services as S,regions as R,guides as G,localAreas as L} from './content.mjs';
import {tools,toolRoot,toolPath} from './roof-tools.mjs';
const h=React.createElement;
const E=(tag,props,...children)=>h(tag,props,...children.flat(Infinity).filter(x=>x!==null&&x!==false&&x!==undefined));
const a=(href,text,cls='')=>E('a',{href,className:cls},text);
const div=(cls,...children)=>E('div',{className:cls},...children);
const p=(s)=>E('p',null,s);
const kicker=(s)=>E('span',{className:'eyebrow'},s);
const linkService=s=>'/hizmetler/'+s.slug+'/';
const linkRegion=r=>'/bolgeler/'+r.slug+'/';
const linkGuide=g=>'/rehber/'+g.slug+'/';
const imgs={'celik-cati':'Metal çatılı çelik taşıyıcılı endüstriyel yapı','konstruksiyon':'Çelik makaslı fabrika iç mekânı','konut-cati':'Modern metal kaplamalı konut çatısı','sandvic-panel':'Yalıtım katmanlı metal çatı paneli','cephe':'Modern endüstriyel metal cephe','ahsap-cati':'Ahşap çatı taşıyıcıları'};
const image=(name,cls='',hero=false)=>E('img',{src:'/images/'+name+'.webp',srcSet:'/images/'+name+'-480.webp 480w, /images/'+name+'-900.webp 900w, /images/'+name+'.webp 1448w',sizes:cls==='heroimg'?'(max-width: 820px) 100vw, 72vw':cls==='pageimage'?'(max-width: 820px) 100vw, 40vw':'(max-width: 460px) 100vw, (max-width: 820px) 50vw, 40vw',alt:imgs[name]+' — temsilî görsel',width:1448,height:1086,className:cls,loading:hero?'eager':'lazy',decoding:'async',...(hero?{fetchPriority:'high'}:{})});
const btn=(href,text='Projenizi anlatın',secondary=false)=>a(href,[text,E('span',{'aria-hidden':'true'},' ↗')],secondary?'btn outline':'btn primary');
const mapUrl='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(C.address);
const mapEmbedUrl='https://www.google.com/maps?q='+encodeURIComponent(C.address)+'&z=17&output=embed';
const mapDirectionsUrl='https://www.google.com/maps/dir/?api=1&destination='+encodeURIComponent(C.address);
const nav=[['/hizmetler/','Hizmetler'],['/bolgeler/','Hizmet bölgeleri'],['/galeri/','Galeri'],['/rehber/','Çatı rehberi'],['/hakkimizda/','Kurumsal'],['/iletisim/','İletişim']];
const header=()=>E('header',{className:'header'},div('topbar',div('wrap topinner',E('span',null,'PENDİK / İSTANBUL • TÜRKİYE GENELİ'),C.phone?a('tel:'+C.phone,C.phoneDisplay||C.phone):E('span',null,'ÇATI • ÇELİK • CEPHE'))),div('wrap navrow',a('/',E('img',{src:'/images/logo.svg',alt:C.name,width:240,height:53}),'brand'),E('nav',{'aria-label':'Ana menü',className:'desktopnav'},nav.map(([url,label])=>a(url,label))),btn('/iletisim/','Teklif isteyin'),E('details',{className:'mobilemenu'},E('summary',{'aria-label':'Menü'},'☰'),E('nav',{'aria-label':'Mobil menü'},nav.map(([url,label])=>a(url,label))))));
const footer=()=>E('footer',{className:'footer'},div('wrap footgrid',div('footbrand',a('/',E('img',{src:'/images/logo.svg',alt:C.name,width:250,height:55})),p('Çatı, çelik konstrüksiyon ve cephe projeleri için ihtiyaçlarınıza uygun çözüm seçeneklerini birlikte değerlendirelim.'),C.phone?a('tel:'+C.phone,C.phoneDisplay||C.phone):null,C.email?a('mailto:'+C.email,C.email):null,C.contactName?p('Firma yetkilisi: '+C.contactName):null,C.address?E('address',null,C.address):null,C.address?a(mapUrl,'Haritada görüntüle ↗'):null),div('',E('h3',null,'Hizmetler'),S.slice(0,6).map(s=>a(linkService(s),s.title))),div('',E('h3',null,'Keşfedin'),nav.map(([url,label])=>a(url,label)),a(toolRoot,'Çatı hesaplama araçları')),div('',E('h3',null,'Türkiye genelinde'),R.map(r=>a(linkRegion(r),r.title)))),div('wrap footbottom',E('span',null,'© '+new Date().getFullYear()+' Doğu Çelik Yapı'),a('/gizlilik/','Gizlilik ve veri kullanımı'),a('/site-haritasi/','Site haritası')));
const section=(label,title,sub,content,cls='')=>E('section',{className:'section '+cls},div('wrap',div('sectionhead',div('',kicker(label),E('h2',null,title)),sub?p(sub):null),content));
const card=s=>a(linkService(s),[div('cardimage',image(s.img),E('span',{className:'imageindex'},'HİZMET')),div('cardbody',E('h3',null,s.title),p(s.desc),E('span',{className:'cardlink'},'Detayları inceleyin ↗'))],'servicecard');
const guideCard=g=>a(linkGuide(g),[image(g.img),div('cardbody',kicker('ÇATI REHBERİ'),E('h3',null,g.title),p(g.desc),E('span',{className:'cardlink'},'Rehberi okuyun ↗'))],'servicecard');
const regionCard=r=>a(linkRegion(r),[E('span',{className:'regionnumber'},String(r.cities.length).padStart(2,'0')+' İL'),E('h3',null,r.title),p(r.cities.slice(0,4).join(' · ')+' ve diğer iller'),E('span',{className:'cardlink'},'Bölgeyi inceleyin ↗')],'regioncard');
const steps=()=>div('steps', [['01','İhtiyacı tanımlayın','Yapı türü, konum, ölçüler ve mevcut durum.'],['02','Çözümü değerlendirin','Malzeme, proje gereksinimi ve uygulama kapsamı.'],['03','Teklif ve plan','İş kalemleri, erişim, iş programı ve bütçe.'],['04','Uygulama ve kontrol','Onaylı proje, saha güvenliği ve teslim kontrolü.']].map(([n,t,d])=>div('step',E('span',null,n),E('h3',null,t),p(d))));
const cta=()=>E('section',{className:'section callout'},div('wrap callinner',div('',kicker('BİR SONRAKİ ADIM'),E('h2',null,'Çatınız için doğru çözümü birlikte planlayalım.'),p('Konumunuzu, yapı türünü ve yaklaşık ölçüleri paylaşarak başlayın.')),btn('/iletisim/','Proje talebi oluşturun')));
const faq=(items)=>div('faqs',items.map(([q,ans])=>E('details',null,E('summary',null,q,E('span',{'aria-hidden':'true'},'+')),p(ans))));
const generalFaq=[['Türkiye genelinde proje talebi oluşturabilir miyim?','Evet, 81 il için talep hazırlayabilirsiniz. Hizmet uygunluğu ve saha erişimi proje bazında firma ile teyit edilmelidir.'],['Çatı yapımında metrekare fiyatı nedir?','Taşıyıcı sistem, kaplama, yalıtım, eğim, erişim ve metraj netleşmeden kesin fiyat verilemez.'],['Mevcut çatımı onarmak mı yenilemek mi gerekir?','Hasarın kaynağı ve taşıyıcının durumu değerlendirildikten sonra uygun seçenek belirlenir.']];
const selected=(...slugs)=>slugs.map(slug=>S.find(s=>s.slug===slug));
const steelServices=selected('celik-cati-imalati','celik-konstruksiyon','celik-yapi-imalati','fabrika-depo-catisi','sandvic-panel-cati','fabrika-cati-tamiri');
const roofServices=selected('cati-yapimi','cati-tamiri','cati-yenileme','cati-kaplama','ahsap-cati','kenet-cati','kiremit-cati','cati-yalitimi','apartman-catisi');
const slides=[['celik-cati','Çelik çatı imalatı','celik-cati-imalati'],['konstruksiyon','Çelik konstrüksiyon ve fabrika çatısı','celik-konstruksiyon'],['konut-cati','Konut ve bina çatısı','cati-yapimi']];
const hero=()=>E('section',{className:'hero','aria-label':'Doğu Çelik Yapı hizmetleri'},
  div('hero-media',image(slides[0][0],'heroimg',true)),
  div('wrap herowrap',div('herocopy',kicker('PENDİK / İSTANBUL · TÜRKİYE GENELİ'),E('h1',null,'Çelik çatı ve',E('br'),E('em',null,'çatı yapımı.')),p('Doğu Çelik Yapı; çelik çatı imalatı, çelik konstrüksiyon, fabrika ve depo çatıları ile konut çatı yapımı, kaplama, tamir ve yenileme ihtiyaçlarına proje odaklı çözümler sunar.'),div('actions',btn('/iletisim/','Teklif alın'),btn('tel:'+C.phone,C.phoneDisplay,true)),div('hero-tags',E('span',null,'Çelik yapılar'),E('span',null,'Endüstriyel çatılar'),E('span',null,'Konut çatıları')))),
  div('wrap hero-controls',div('hero-caption',E('span',{id:'slide-count'},'01 / 03'),a(linkService(S.find(s=>s.slug===slides[0][2])),slides[0][1]+' ↗','slide-link'),E('small',null,'Temsilî görsel')),div('slidebuttons',E('button',{type:'button',id:'slide-prev','aria-label':'Önceki görsel',disabled:true},'←'),E('button',{type:'button',id:'slide-next','aria-label':'Sonraki görsel',disabled:true},'→'))));
const trustbar=()=>div('strip',div('wrap stripgrid', [['01','Çelik ve metal çatı sistemleri'],['02','Konut ve sanayi yapıları'],['03','Türkiye geneli proje talepleri'],['04','Doğrudan firma iletişimi']].map(([n,t])=>div('metric',E('strong',null,n),E('span',null,t)))));
const contactBand=()=>section('DOĞRUDAN İLETİŞİM','Projenizi birlikte değerlendirelim.','Ölçü, konum ve yapı türünü paylaşın; malzeme, kapsam ve uygulama seçeneklerini netleştirelim.',div('homecontact',div('',E('h3',null,C.contactName),p('Firma yetkilisi'),a('tel:'+C.phone,C.phoneDisplay,'bigphone')),div('',E('h3',null,'Pendik / İstanbul'),E('address',null,C.address),a(mapDirectionsUrl,'Yol tarifi al ↗','cardlink')),div('homecontact-actions',btn('/iletisim/','Proje teklif formu'),btn('https://wa.me/'+C.whatsapp,'WhatsApp ile yazın',true))),'muted');
const home=()=>E(React.Fragment,null,hero(),trustbar(),
  section('01 / ÇELİK YAPILAR','Çelikte güçlü, yapıda bütüncül çözümler.','Fabrika, depo, atölye ve ticari yapılar için çelik taşıyıcıdan çatı kaplamasına uzanan hizmetler.',div('cards steelcards',steelServices.map(card))),
  E('section',{className:'feature'},div('wrap featuregrid',div('featureimg',image('konstruksiyon'),E('span',null,'TEMSİLÎ / ÇELİK YAPI')),div('featurecopy',kicker('02 / ENDÜSTRİYEL ÇATI SİSTEMLERİ'),E('h2',null,'Her detay,',E('br'),E('em',null,'bir bütünün parçası.')),p('Çelik makas, kolon, aşık, panel kaplama, izolasyon ve yağmur suyu sistemi birbirinden bağımsız düşünülemez. İhtiyacınıza uygun proje, malzeme ve uygulama kapsamıyla uzun ömürlü bir çatı hedefliyoruz.'),div('checks',['Çelik konstrüksiyon ve geniş açıklıklı yapılar','Sandviç panel, trapez sac ve metal çatı seçenekleri','Fabrika çatısı yenileme, tamir ve izolasyon'].map(x=>div('',E('span',null,'✓'),x))),btn('/hizmetler/celik-konstruksiyon/','Çelik yapı çözümlerini keşfedin',true)))),
  section('03 / ÇATI HİZMETLERİ','Konut ve ticari yapılarda çatı çözümleri.','Yeni çatı yapımı, çatı tamiri, tadilat, kaplama ve yalıtım ihtiyaçlarınıza uygun seçenekler.',E(React.Fragment,null,div('cards',roofServices.map(card)),div('aftergrid',btn('/hizmetler/','Tüm hizmetleri inceleyin',true)))),
  section('04 / PROJE SÜRECİ','Doğru plan. Uyumlu malzeme.','Her projenin kapsamı ve saha koşulları farklıdır. Uygulama öncesinde ihtiyaçları netleştiren dört adım.',steps(),'muted'),
  section('05 / TÜRKİYE GENELİ','Türkiye’nin 81 ilinden proje talebi.','İstanbul merkezli iletişim noktamız ve bölge bazlı çatı rehberlerimizle projenizi planlayın.',E(React.Fragment,null,div('local-links',L.map(l=>a('/bolgeler/'+l.slug+'/',l.title+' çatı yapımı ↗','btn outline'))),div('regions',R.map(regionCard)))),
  section('06 / GÖRSEL KATALOĞU','Çelik, çatı ve cephe sistemleri.','Fotoğraf gerçekliğinde hazırlanmış temsilî uygulama görselleri; tamamlanmış firma işleri değildir.',E(React.Fragment,null,div('gallery homegallery',['celik-cati','konut-cati','cephe'].map(n=>E('figure',null,image(n),E('figcaption',null,imgs[n])))),div('aftergrid',btn('/galeri/','Görsel kataloğu',true))),'muted'),
  section('07 / ÇATI BİLGİ MERKEZİ','Çatı yaptırmadan önce.','Fiyat, malzeme, taşıyıcı sistem, onarım ve bakım konusunda karar vermenize yardımcı rehberler.',E(React.Fragment,null,div('cards',['cati-yapim-fiyatlari','cati-yapimi-rehberi','celik-cati-yapimi'].map(slug=>guideCard(G.find(g=>g.slug===slug)))),div('aftergrid',btn('/rehber/','Tüm çatı rehberleri',true)))),
  toolsSection(),
  section('08 / MERAK EDİLENLER','Sık sorulan sorular',null,faq(generalFaq),'muted'),
  C.reviews.length?section('MÜŞTERİ DENEYİMİ','Müşteri yorumları','Yayın izni alınmış gerçek geri bildirimler.',div('cards',C.reviews.map(r=>div('review',E('h3',null,r.name),p(r.text),E('small',null,r.service))))):null,contactBand());
const bread=(trail)=>E('nav',{'aria-label':'Sayfa yolu',className:'breadcrumbs'},a('/','Ana sayfa'),trail.map(([href,label])=>E(React.Fragment,null,E('span',{'aria-hidden':'true'},' / '),href?a(href,label):E('span',{'aria-current':'page'},label))));
const pagehero=(label,title,desc,trail,img)=>E('section',{className:'pagehero'},div('wrap pagetitle',bread(trail),div(img?'pagegrid':'',div('',kicker(label),E('h1',null,title),p(desc)),img?image(img,'pageimage',true):null)));
const prose=(...items)=>div('prose',...items);
const heading=(t)=>E('h2',null,t);
const toolLinks=(slugs=tools.map(t=>t.slug))=>div('roof-links',slugs.map(slug=>{const t=tools.find(x=>x.slug===slug);return a(toolPath(slug),[E('strong',null,t.title),p(t.desc),E('span',{className:'cardlink'},'Hesapla ↗')],'roof-link');}));
const toolsSection=()=>section('ÇATI HESAPLAMA ARAÇLARI','Ölçüden ön bütçeye.','Alan, eğim, malzeme ve kendi birim fiyatlarınızla teklif öncesi hesaplama yapın.',E(React.Fragment,null,toolLinks(['cati-alani','cati-maliyeti','celik-cati']),div('aftergrid',btn(toolRoot,'Tüm hesaplama araçları',true))));
const relatedServices=(slugs)=>div('roof-related',slugs.map(slug=>{const item=S.find(x=>x.slug===slug);return a(linkService(item),item.title+' ↗','btn outline small');}));
const sections={
'cati-yapimi':[
 ['Çatı yapımı aşamaları','İhtiyaç ve güvenli keşif: plan boyutları, mevcut yapı ve kullanım amacı belirlenir. Proje: taşıyıcı, eğim, kaplama, yalıtım ve drenaj birlikte değerlendirilir. Uygulama: onaylı tasarıma göre iskelet, örtü ve bitiş detayları yapılır. Teslim: su tahliyesi, birleşimler ve sözleşmedeki iş kalemleri kontrol edilir.'],
 ['Çelik mi, ahşap mı?','Çelik iskelet geniş açıklıklar ve endüstriyel kullanımlar için değerlendirilebilir; ahşap konut çatılarında da tercih edilebilir. Yangın, nem, korozyon, bakım, mevcut yapı kapasitesi ve bağlantılar proje özelinde karşılaştırılmalıdır.'],
 ['Kaplama ve yalıtım seçimi','Sandviç panel, trapez sac, kenet ve kiremit farklı kaplama seçenekleridir. Isıl performans, ses, yoğuşma, ürünün uygun eğim aralığı ve su tahliye detayları birlikte incelenir.'],
 ['Teklif alırken neler sorulmalı?','Söküm, taşıyıcı, kaplama, yalıtım, oluk, iskele veya vinç, nakliye, KDV ve teslim kapsamını ayrı ayrı isteyin. Aynı kapsam üzerinden karşılaştırma yapın. Mevcut yapıya ilave yük getiren işler için uzman değerlendirmesi gerekir.']],
'celik-cati-imalati':[
 ['Çelik çatı modelleri ve kullanım alanları','Beşik çatı, tek eğimli çatı ve kırma çatı farklı geometrik ihtiyaçlara yanıt verir. Fabrika, depo, atölye ve konutlarda çatı şekli, açıklık, drenaj ve bina kullanımı birlikte ele alınır. Geniş açıklıklarda makaslı veya farklı mühendislik sistemleri proje ile belirlenir.'],
 ['Çelik çatı iskeletinin bileşenleri','Kolonlar ve kirişler, makas veya diğer ana taşıyıcılar, aşıklar ve çaprazlar yük aktarımında birlikte çalışır. Kaplamanın üretici şartları, bağlantı ve mesnetler statik proje ile uyumlu olmalıdır. Profil seçimi yalnızca metrekareye göre yapılamaz.'],
 ['İmalat ve montaj kapsamı','Teklifte çeliğin malzeme ve imalat bedeli, yüzey koruması, bağlantı elemanları, nakliye, kaldırma ve montaj ayrı belirtilmelidir. Kaplama, yalıtım ve yağmur suyu sisteminin dahil olup olmadığı netleştirilir.'],
 ['Çelik çatı fiyatı nasıl değerlendirilir?','Onaylı metrajdan alınan tonaj ve gerçek eğimli yüzey alanı ile maliyet kalemleri ayrı hesaplanabilir. Hesaplama aracımız kendi birim fiyatlarınızla ön bütçe oluşturur; statik hesap ve kesin teklif değildir.']],
'celik-yapi-imalati':[
 ['Çelik yapı nedir ve nerelerde kullanılır?','Çelik taşıyıcı sistem, kolon, kiriş, çapraz ve birleşimlerle yapıya etki eden yükleri temele iletir. Fabrika, depo, atölye ve ticari yapılar için açıklık, kat yüksekliği, ekipman ve kullanım ihtiyaçları belirleyicidir.'],
 ['Çelik yapı imalatı ve montajı arasındaki fark','İmalat onaylı çizim ve metraj üzerinden parçaların hazırlanmasıdır. Montaj, sahaya sevk edilen elemanların proje, kaldırma planı ve iş güvenliği şartları doğrultusunda birleştirilmesidir. Temel ve ankraj kapsamı ayrıca netleştirilir.'],
 ['Firma ve teklif karşılaştırması','Benzer proje örnekleri, malzeme belgeleri, kaynak yeterlilikleri, denetim ve teslim kapsamı işin gerektirdiği ölçüde sorgulanmalıdır. Firma tarafından sunulmayan hizmetler veya belgeler varsayılmamalıdır.']],
'celik-konstruksiyon':[
 ['Çelik konstrüksiyon ve çelik çatı ilişkisi','Çelik konstrüksiyon ana taşıyıcı sistemi ifade eder; çelik çatı ise bu sistemin çatıya ait bölümünü ve ilgili kaplama kapsamını içerebilir. Teklif alırken ana taşıyıcı, çatı ve cephe işlerinin ayrı kapsamlar olduğunu belirtin.'],
 ['Fabrika ve depo projelerinde planlama','Bina yüksekliği, serbest açıklık, kapı ve ekipman geçişleri, mevcut tesis kullanımı ve saha erişimi görüşülmelidir. Proje yükleri, yangın ve diğer güvenlik gerekleri yetkin uzmanlar tarafından ele alınır.']]
};
const serviceExtras=slug=>sections[slug]?E(React.Fragment,null,sections[slug].map(([title,body])=>E('section',{className:'roof-explain'},heading(title),p(body))),heading('İlgili hizmet ve hesaplama araçları'),relatedServices(({'cati-yapimi':['celik-cati-imalati','ahsap-cati','cati-kaplama'],'celik-cati-imalati':['fabrika-depo-catisi','sandvic-panel-cati','celik-yapi-imalati'],'celik-yapi-imalati':['celik-konstruksiyon','celik-cati-imalati'],'celik-konstruksiyon':['celik-yapi-imalati','celik-cati-imalati']})[slug]),toolLinks(slug==='cati-yapimi'?['cati-alani','cati-egimi','cati-maliyeti']:['celik-cati','cati-alani'])):null;
const guideExtras=slug=>({'cati-yapim-fiyatlari':['cati-maliyeti','celik-cati','cati-yenileme','cati-isciligi'],'cati-metrekare-hesabi':['cati-alani','cati-egimi','cati-kaplama'],'cati-yapimi-rehberi':['cati-alani','cati-maliyeti'],'celik-cati-yapimi':['celik-cati','cati-alani'],'cati-iskeleti-ve-makas':['cati-egimi','cati-alani']})[slug]?E(React.Fragment,null,heading('İlgili hesaplama araçları'),toolLinks(({'cati-yapim-fiyatlari':['cati-maliyeti','celik-cati','cati-yenileme','cati-isciligi'],'cati-metrekare-hesabi':['cati-alani','cati-egimi','cati-kaplama'],'cati-yapimi-rehberi':['cati-alani','cati-maliyeti'],'celik-cati-yapimi':['celik-cati','cati-alani'],'cati-iskeleti-ve-makas':['cati-egimi','cati-alani']})[slug])):null;
const toolPage=t=>E(React.Fragment,null,pagehero('ÇATI HESAPLAMA ARAÇLARI',t.title,t.desc,[[toolRoot,'Hesaplama araçları'],[null,t.title]]),E('section',{className:'section'},div('wrap detailgrid',div('formpanel roof-panel',E('h2',null,'Hesaplama bilgileri'),p('Alanları kendi proje verilerinizle doldurun.'),E('form',{'data-roof-tool':t.slug,'data-title':t.title},div('formgrid',t.fields.map(f=>E('label',null,f.label,E('input',{name:f.name,type:'number',min:f.min,max:f.max,step:'any',required:true,placeholder:f.placeholder,inputMode:'decimal'})))),div('actions',E('button',{type:'submit',className:'btn primary',disabled:true},'Hesapla'),E('button',{type:'reset',className:'btn outline'},'Temizle')),E('noscript',null,p('Hesaplama için JavaScript gerekir. Formül aşağıda yer alır.'))),E('dl',{id:'roof-result',className:'roof-result','aria-label':'Hesaplama sonucu','aria-live':'polite'}),E('p',{id:'roof-status',role:'status'}),E('a',{id:'roof-whatsapp',className:'btn primary','data-base':'https://wa.me/'+C.whatsapp,href:'https://wa.me/'+C.whatsapp,hidden:true},'Sonuçla birlikte teklif isteyin ↗')),div('sidebar',E('h2',null,'Nasıl hesaplanır?'),p(t.formula),E('h3',null,'Örnek'),p(t.example),E('h3',null,'Hesabın sınırları'),p(t.note),a('/rehber/cati-yapim-fiyatlari/','Çatı fiyat rehberi ↗'),a('/hizmetler/cati-yapimi/','Çatı yapımı hizmeti ↗')))),section('İLGİLİ ARAÇLAR','Diğer hesaplamalar',null,toolLinks(t.related)),cta());
const servicePage=s=>E(React.Fragment,null,pagehero('HİZMET / ÇATI VE YAPI',s.title,s.desc,[['/hizmetler/','Hizmetler'],[null,s.title]],s.img),E('section',{className:'section'},div('wrap detailgrid',prose(heading(s.title+' nedir?'),p(s.intro),heading('Uygulama nasıl planlanır?'),p(s.process),heading('Fiyatı etkileyen unsurlar'),p(s.cost),serviceExtras(s.slug),heading('Sık sorulan soru'),faq([[s.q,s.a],generalFaq[0]]),p('Bu içerik genel bilgilendirme amaçlıdır; uygulama ve güvenlik kararları yetkin uzmanların projeye özel değerlendirmesiyle alınmalıdır.')),div('sidebar',kicker('PROJE PLANLAMA'),E('h2',null,'Teklif talebine başlayın'),p('İlinizi, yapı türünü, ölçüleri ve mevcut çatı durumunu belirtin.'),btn('/iletisim/?hizmet='+s.slug,'Bu hizmet için talep'),E('h3',null,'Diğer hizmetler'),S.filter(x=>x.slug!==s.slug).slice(0,6).map(x=>a(linkService(x),x.title+' ↗'))))),cta());
const regionPage=r=>E(React.Fragment,null,pagehero('HİZMET BÖLGELERİ',r.title+' çatı ve çelik yapı rehberi','Bölgenizde çatı yapımı, onarım ve çelik konstrüksiyon için proje planlama rehberi.',[['/bolgeler/','Bölgeler'],[null,r.title]]),section('BÖLGESEL KOŞULLAR',r.title+' bölgesinde çatı planlaması',null,prose(p(r.body),p('Bu rehber genel bölgesel bilgidir; kesin yük, iklim ve yapı verileri proje konumuna göre uzman tarafından hesaplanmalıdır. Yerel şube veya tamamlanmış proje iddiası içermez.'),heading('Proje talebi alınabilen iller'),div('citylist',r.cities.map(city=>a('/iletisim/?il='+encodeURIComponent(city),city))),p('Saha erişimi, hizmet kapsamı ve iş programı talep sonrasında firma ile doğrulanmalıdır.'))),section('İLGİLİ HİZMETLER','Bu bölgede değerlendirebileceğiniz çözümler',null,div('cards',r.related.map(slug=>card(S.find(s=>s.slug===slug))))),cta());
const localPage=l=>E(React.Fragment,null,pagehero('HİZMET BÖLGESİ',l.title+' çatı yapımı ve çelik çatı',l.desc,[['/bolgeler/','Hizmet bölgeleri'],[null,l.title]],'celik-cati'),section('YEREL PROJE PLANLAMASI',l.title+' için çatı çözümleri',null,prose(p(l.body),heading('Keşif ve saha koşulları'),p(l.extra),btn('/iletisim/?il='+encodeURIComponent(l.city),'Proje talebi oluşturun'))),section('HİZMETLER','İlgili çatı ve çelik yapı hizmetleri',null,div('cards',selected('celik-cati-imalati','cati-yapimi','fabrika-depo-catisi','cati-tamiri','cati-yalitimi','celik-konstruksiyon').map(card))),contactBand());
const guidePage=g=>E(React.Fragment,null,pagehero('ÇATI REHBERİ',g.title,g.desc,[['/rehber/','Rehber'],[null,g.title]],g.img),E('section',{className:'section'},div('wrap detailgrid',prose(heading('İlk değerlendirme'),p(g.body[0]),heading('Karar verirken'),p(g.body[1]),heading('Sonraki adım'),p(g.body[2]),guideExtras(g.slug),p('Bu rehber teknik proje veya yerinde uzman değerlendirmesi yerine geçmez.')),div('sidebar',kicker('İLGİLİ HİZMETLER'),S.slice(0,5).map(s=>a(linkService(s),s.title+' ↗')),btn('/iletisim/','Proje talebi oluşturun')))),cta());
const contact=()=>E(React.Fragment,null,
  pagehero('İLETİŞİM','Projenizi anlatın.','Çatı, çelik yapı ve cephe ihtiyaçlarınızı proje talebi olarak hazırlayın.',[[null,'İletişim']]),
  E('section',{className:'section'},
    div('wrap detailgrid',
      div('formpanel',
        E('h2',null,'Proje talebi'),
        p('Talep formu bilgilerinizi tarayıcınızda bir metne dönüştürür. Firma iletişim kanalı tanımlıysa bu metni gönderebilirsiniz; form otomatik olarak bir sunucuya veri göndermez.'),
        E('form',{id:'quote-form'},
          div('formgrid',
            E('label',null,'İl',E('select',{name:'city',required:true},E('option',{value:''},'İl seçin'),R.flatMap(r=>r.cities).sort((a,b)=>a.localeCompare(b,'tr')).map(city=>E('option',{value:city},city)))),
            E('label',null,'Hizmet',E('select',{name:'service',required:true},E('option',{value:''},'Hizmet seçin'),S.map(s=>E('option',{value:s.slug},s.title)))),
            E('label',null,'Yapı türü',E('select',{name:'building',required:true},['','Konut','Apartman','Fabrika / depo','İş yeri','Diğer'].map(x=>E('option',{value:x},x||'Seçin')))),
            E('label',null,'Yaklaşık alan (m²)',E('input',{type:'number',name:'area',min:1,max:1000000,placeholder:'Örn. 150'}))
          ),
          E('label',null,'Proje açıklaması',E('textarea',{name:'note',rows:5,maxLength:1500,placeholder:'İlçe, mevcut çatı durumu, beklentiniz…'})),
          E('noscript',null,p('Talep metni oluşturmak için JavaScript etkin olmalıdır.')),
          E('button',{type:'submit',className:'btn primary',disabled:true},'Talep metnini oluştur ↗'),
          E('div',{id:'quote-result',hidden:true},
            E('label',null,'Hazırlanan talep',E('textarea',{id:'quote-text',rows:7,readOnly:true})),
            div('actions',
              E('button',{type:'button',className:'btn outline',id:'copy-quote'},'Metni kopyala'),
              C.whatsapp?E('a',{id:'send-whatsapp',className:'btn primary',href:'https://wa.me/'+C.whatsapp},'WhatsApp ile gönder'):null,
              C.email?E('a',{id:'send-email',className:'btn primary',href:'mailto:'+C.email},'E-posta ile gönder'):null
            ),
            E('p',{id:'form-status',role:'status'})
          )
        )
      ),
      div('sidebar',
        kicker('İLETİŞİM'),
        E('h2',null,C.name),
        C.contactName?E('div',{className:'contactperson'},E('small',null,'FİRMA YETKİLİSİ'),E('strong',null,C.contactName)):null,
        C.phone?a('tel:'+C.phone,C.phoneDisplay||C.phone):null,
        C.whatsapp?a('https://wa.me/'+C.whatsapp,'WhatsApp'):null,
        C.email?a('mailto:'+C.email,C.email):null,
        C.address?E('address',null,C.address):null,
        div('contactcards',
          div('infocard',E('span',{className:'infotitle'},'HIZLI ULAŞIM'),C.phone?a('tel:'+C.phone,'Telefon ile ara'):null,C.whatsapp?a('https://wa.me/'+C.whatsapp,'WhatsApp ile yaz'):null),
          div('infocard',E('span',{className:'infotitle'},'KONUM'),C.address?E('span',null,'Pendik / İstanbul merkezli hizmet noktası'):null,C.address?a(mapDirectionsUrl,'Yol tarifi al ↗'):null)
        ),
        !C.phone&&!C.whatsapp&&!C.email?p('İletişim kanalları henüz tanımlanmadı. Bu aşamada talep metni hazırlanabilir ve kopyalanabilir.'):null,
        E('h3',null,'Proje için hazırlayın'),
        p('Konum ve ölçüler • Yapı tipi • Mevcut durum • Varsa proje çizimleri'),
        a('/gizlilik/','Gizlilik ve veri kullanımı')
      )
    ),
    div('wrap contact-map-wrap',
      div('contact-map',
        div('mapcard',
          div('map-placeholder',E('img',{src:'/images/map-pin.svg',alt:'',width:78,height:96}),E('h3',null,'Doğu Çelik Yapı · Pendik'),p('Google Haritalar üzerinde adresi görüntüleyin.'),E('button',{type:'button',id:'load-map','data-src':mapEmbedUrl,className:'btn primary'},'Haritayı yükle'),a(mapUrl,'Google Haritalar’da aç ↗','cardlink')),
          div('mapbadge',
            E('span',{className:'mapbadgepin','aria-hidden':'true'},E('img',{src:'/images/favicon.svg',alt:'',width:64,height:64})),
            div('mapbadgetext',
              E('strong',null,C.name),
              E('span',null,C.address),
              div('actions',a(mapUrl,'Haritada aç ↗','btn outline small'),a(mapDirectionsUrl,'Yol tarifi al ↗','btn primary small'))
            )
          )
        )
      )
    )
  )
);
const basic=(title,desc,children)=>E(React.Fragment,null,pagehero('DOĞU ÇELİK YAPI',title,desc,[[null,title]]),E('section',{className:'section'},div('wrap',children)));
const entries=[
{path:'/',title:'Çelik Çatı ve Çatı Yapımı | Doğu Çelik Yapı',desc:'Türkiye geneli çelik çatı imalatı, çelik konstrüksiyon, çatı yapımı, tamir, yenileme ve kaplama. İstanbul merkezli Doğu Çelik Yapı: 0532 688 20 72.',img:'celik-cati',render:home},
{path:'/hizmetler/',title:'Çatı Yapımı Hizmetleri, Çelik Çatı ve Çatı Tamiri | Doğu Çelik Yapı',desc:'Çatı yapımı, çelik çatı, çatı ustası, çatı tamiri, çatı yenileme, çatı kaplama, izolasyon ve çelik konstrüksiyon hizmet seçenekleri.',render:()=>basic('Çatı ve çelik yapı hizmetleri','Yapınızın ihtiyacına göre doğru hizmeti keşfedin.',div('cards',S.map(card)))},
{path:'/bolgeler/',title:'Türkiye Geneli Çatı Hizmet Bölgeleri | Doğu Çelik Yapı',desc:'81 il ve 7 bölgede çatı yapımı ve çelik yapı proje talepleri için bölgesel rehberler.',render:()=>basic('Türkiye geneli hizmet bölgeleri','Proje talebi için ilinizi veya bölgenizi seçin.',E(React.Fragment,null,div('local-links',L.map(l=>a('/bolgeler/'+l.slug+'/',l.title+' çatı yapımı ↗','btn outline'))),div('regions',R.map(regionCard)),R.map(r=>div('citygroup',E('h2',null,r.title),div('citylist',r.cities.map(c=>a('/iletisim/?il='+encodeURIComponent(c),c)))))))},
{path:'/rehber/',title:'Çatı Yapımı Rehberi, Fiyatları ve Malzeme Bilgileri | Doğu Çelik Yapı',desc:'Çatı yapımı, çatı yapım fiyatları, çelik çatı yapımı, malzeme karşılaştırmaları, su sızıntısı ve çatı yenileme hakkında rehberler.',render:()=>basic('Çatı bilgi merkezi','Çatı yaptırmadan önce bilinçli kararlar verin.',E(React.Fragment,null,toolLinks(),div('cards',G.map(guideCard))))},
{path:'/galeri/',title:'Çatı ve Çelik Yapı Görsel Kataloğu | Doğu Çelik Yapı',desc:'Çelik çatı, metal panel, konut çatısı ve cephe için örnek konsept görselleri.',render:()=>basic('Çatı ve yapı görsel kataloğu','Temsilî proje görselleri üzerinden uygulama türleri ve mimari yaklaşımlar incelenebilir; yayınlanan görseller örnek sunum amaçlıdır.',div('gallery',Object.keys(imgs).map(n=>E('figure',null,image(n),E('figcaption',null,imgs[n])))))},
{path:'/hakkimizda/',title:'Doğu Çelik Yapı | Çatı Yapımı ve Çelik Çatı Uzmanlığı',desc:'Doğu Çelik Yapı çatı yapımı, çelik çatı, çatı yenileme ve cephe proje yaklaşımını keşfedin.',render:()=>basic('Yapıya doğru yaklaşım','Çatı ve çelik yapı işlerinde ihtiyaçtan uygulama kapsamına uzanan planlama.',E(React.Fragment,null,prose(p('Doğu Çelik Yapı, Pendik / İstanbul merkezli; çatı yapımı, çelik çatı yapımı, çatı tamiri, çatı yenileme, çatı kaplama ve çelik konstrüksiyon başlıklarında proje odaklı çalışan bir yapı markasıdır. Müslüm Doğu ile doğrudan iletişime geçerek çatı yaptırma sürecinizi, teknik ihtiyaçlarınızı ve teklif kapsamını netleştirebilirsiniz. Konut, ticari yapı ve endüstriyel tesislerde taşıyıcı sistemden çatı kaplamasına kadar bütüncül bir yaklaşım benimsiyoruz.'),heading('Önceliklerimiz'),p('Her projede malzeme seçimi, teknik gereksinimler, saha güvenliği ve iş programı birlikte değerlendirilmelidir. Önceliğimiz, uygulama öncesinde iş kalemlerinin açıkça belirlenmesi ve yapı ihtiyaçlarına uygun bir çözüm planının oluşturulmasıdır.')),steps()))},
{path:'/iletisim/',title:'İletişim – Çatı Yapımı Teklif Al | Doğu Çelik Yapı',desc:'Doğu Çelik Yapı, Müslüm Doğu: 0532 688 20 72. Fevzi Çakmak Mahallesi, Zonguldak Sokak No: 24, Pendik / İstanbul. Çatı yapımı, çelik çatı ve çatı tamiri için teklif alın.',render:contact},
{path:'/gizlilik/',title:'Gizlilik ve Veri Kullanımı | Doğu Çelik Yapı',desc:'Site ve proje talebi formunun veri işleme açıklaması.',render:()=>basic('Gizlilik ve veri kullanımı','Bu sürümde form verileri tarayıcıda işlenir.',prose(p('Bu web sitesi sürümü analitik, reklam çerezi veya sunucuya bağlı talep formu içermez. Form alanları talep metnini cihazınızda oluşturur ve site tarafından otomatik iletilmez.'),p('Haritayı yükle seçeneği ile Google Haritalar’a bağlantı kurulur. Kendi isteğinizle WhatsApp üzerinden talep paylaşabilirsiniz. WhatsApp üzerinden gönderilen bilgiler bu hizmetin veri işleme koşullarına tabidir. İletişim için Müslüm Doğu: 0532 688 20 72.'),p('Yayın ortamının sunucu kayıtları ve firma veri sorumlusu bilgileri ayrıca doğrulanmalı; gerekli aydınlatma metni yayından önce tamamlanmalıdır.')))},
{path:'/site-haritasi/',title:'Site Haritası | Doğu Çelik Yapı',desc:'Hizmet, bölge ve çatı rehberi sayfalarının listesi.',render:()=>basic('Site haritası','Tüm içerik sayfalarına ulaşın.',div('sitemaplist',entries.filter(x=>x.path!=='/site-haritasi/').map(x=>a(x.path,x.title.split(' | ')[0]))))}
];
entries.push({path:toolRoot,title:'Çatı Hesaplama Araçları | Doğu Çelik Yapı',desc:'Çatı alanı, eğimi, malzeme miktarı, maliyet, çelik çatı, yenileme ve işçilik için ön hesaplama araçları.',kind:'toolhub',render:()=>basic('Çatı hesaplama araçları','Kendi ölçü ve birim fiyatlarınızla ön değerlendirme yapın. Kesin metraj ve mühendislik projesi yerine geçmez.',toolLinks())});
tools.forEach(t=>entries.push({path:toolPath(t.slug),title:t.title+' | Doğu Çelik Yapı',desc:t.desc,kind:'tool',data:t,render:()=>toolPage(t)}));
S.forEach(s=>entries.push({path:linkService(s),title:s.title+' | Doğu Çelik Yapı',desc:s.desc+' Proje talebi ve teklif için Doğu Çelik Yapı ile iletişime geçin.',img:s.img,kind:'service',data:s,render:()=>servicePage(s)}));
R.forEach(r=>entries.push({path:linkRegion(r),title:r.title+' Çatı Yapımı ve Çelik Çatı Rehberi | Doğu Çelik Yapı',desc:r.title+' bölgesi için çatı yapımı, çelik çatı, iklim koşulları ve il bazında proje talebi rehberi.',kind:'region',data:r,render:()=>regionPage(r)}));
G.forEach(g=>entries.push({path:linkGuide(g),title:g.title+' | Doğu Çelik Yapı',desc:g.desc,img:g.img,kind:'article',data:g,render:()=>guidePage(g)}));
L.forEach(l=>entries.push({path:'/bolgeler/'+l.slug+'/',title:l.title+' Çatı Yapımı ve Çelik Çatı | Doğu Çelik Yapı',desc:l.desc,img:'celik-cati',kind:'local',data:l,render:()=>localPage(l)}));
export {entries};
export function App({page}) {return E(React.Fragment,null,a('#main','İçeriğe geç','skip'),header(),E('main',{id:'main'},page.render()),footer(),div('mobiledock',btn('/iletisim/','Teklif isteyin'),C.phone?btn('tel:'+C.phone,'Hemen ara',true):btn('/hizmetler/','Hizmetler',true),C.whatsapp?btn('https://wa.me/'+C.whatsapp,'WhatsApp',true):null),C.whatsapp?a('https://wa.me/'+C.whatsapp+'?text='+encodeURIComponent('Merhaba Doğu Çelik Yapı, projem hakkında bilgi almak istiyorum.'),'WhatsApp','whatsapp'):null);}
export function NotFound(){return E(React.Fragment,null,header(),E('main',{id:'main'},basic('Sayfa bulunamadı','Aradığınız sayfa taşınmış veya kaldırılmış olabilir.',btn('/','Ana sayfaya dön'))),footer());}
