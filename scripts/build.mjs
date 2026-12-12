import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {mkdir,rm,cp,writeFile} from 'node:fs/promises';
import {join,dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
import {config as C} from '../src/config.mjs';
import {entries,App,NotFound} from '../src/site.mjs';
const root=fileURLToPath(new URL('../',import.meta.url));
const out=join(root,'dist');
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const absolute=path=>C.url+path;
const org={ '@type':'RoofingContractor','@id':absolute('/#organization'),name:C.name,url:absolute('/'),logo:absolute('/images/logo.svg'),...(C.phone?{telephone:C.phone}:{}),...(C.email?{email:C.email}:{}),...(C.address?{address:{'@type':'PostalAddress',streetAddress:C.streetAddress,addressLocality:C.district,addressRegion:C.city,addressCountry:'TR'}}:{}),...(C.contactName?{contactPoint:{'@type':'ContactPoint',name:C.contactName,telephone:C.phone,contactType:'customer service',availableLanguage:'tr'}}:{}),hasMap:'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(C.address),areaServed:{'@type':'Country',name:'Türkiye'}};
const site={'@type':'WebSite','@id':absolute('/#website'),name:C.name,url:absolute('/'),inLanguage:'tr-TR',publisher:{'@id':org['@id']}};
function graph(page){
 const url=absolute(page.path), nodes=[org,site,{'@type':page.path==='/iletisim/'?'ContactPage':page.path==='/hakkimizda/'?'AboutPage':'WebPage','@id':url+'#webpage',url,name:page.title,description:page.desc,inLanguage:'tr-TR',isPartOf:{'@id':site['@id']}}];
 if(page.path!=='/'){
 const parent=page.kind==='tool'?['/hesaplama-araclari/','Hesaplama araçları']:page.kind==='service'?['/hizmetler/','Hizmetler']:page.kind==='article'?['/rehber/','Çatı rehberi']:(page.kind==='region'||page.kind==='local')?['/bolgeler/','Hizmet bölgeleri']:null;
 const crumbs=[['/','Ana sayfa'],...(parent?[parent]:[]),[page.path,page.data?.title||page.title.split(' | ')[0]]];
 nodes.push({'@type':'BreadcrumbList',itemListElement:crumbs.map(([path,name],i)=>({'@type':'ListItem',position:i+1,name,item:absolute(path)}))});
 }
 if(page.kind==='service') {
  nodes.push({'@type':'Service','@id':url+'#service',name:page.data.title,description:page.desc,provider:{'@id':org['@id']},areaServed:{'@type':'Country',name:'Türkiye'},url});

 }
 if(page.kind==='article') {
  nodes.push({'@type':'Article',headline:page.data.title,description:page.desc,author:{'@id':org['@id']},publisher:{'@id':org['@id']},image:absolute('/images/'+page.img+'.webp'),mainEntityOfPage:{'@id':url+'#webpage'},inLanguage:'tr-TR'});

 }
 return JSON.stringify({'@context':'https://schema.org','@graph':nodes}).replace(/</g,'\\u003c');
}
function document(page,markup,notFound=false){
 const canonical=absolute(page.path),ogImage=absolute('/images/'+(page.img||'celik-cati')+'.webp');
 return `<!doctype html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${esc(page.title)}</title><meta name="description" content="${esc(page.desc)}"><meta name="robots" content="${notFound?'noindex,follow':'index,follow,max-image-preview:large'}"><meta name="theme-color" content="#101a25">${notFound?'':`<link rel="canonical" href="${esc(canonical)}">`}<link rel="icon" type="image/svg+xml" href="/images/favicon.svg"><link rel="icon" type="image/png" sizes="96x96" href="/images/favicon-96.png"><link rel="apple-touch-icon" sizes="180x180" href="/images/apple-touch-icon.png"><link rel="stylesheet" href="/style.css">${page.path==='/'?'<link rel="preload" as="image" imagesrcset="/images/celik-cati-480.webp 480w, /images/celik-cati-900.webp 900w, /images/celik-cati.webp 1448w" imagesizes="(max-width: 820px) 100vw, 72vw" fetchpriority="high">':''}${C.searchConsole?`<meta name="google-site-verification" content="${esc(C.searchConsole)}">`:''}<meta property="og:type" content="${page.kind==='article'?'article':'website'}"><meta property="og:locale" content="tr_TR"><meta property="og:site_name" content="${esc(C.name)}"><meta property="og:title" content="${esc(page.title)}"><meta property="og:description" content="${esc(page.desc)}"><meta property="og:url" content="${esc(canonical)}"><meta property="og:image" content="${esc(ogImage)}"><meta property="og:image:width" content="1448"><meta property="og:image:height" content="1086"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(page.title)}"><meta name="twitter:description" content="${esc(page.desc)}"><meta name="twitter:image" content="${esc(ogImage)}">${notFound?'':`<script type="application/ld+json">${graph(page)}</script>`}${['/','/iletisim/'].includes(page.path)?'<script src="/app.js" defer></script>':''}${page.kind==='tool'?'<script type="module" src="/roof-calculator.mjs"></script>':''}</head><body>${markup}</body></html>`;
}
await rm(out,{recursive:true,force:true});await mkdir(out,{recursive:true});await cp(join(root,'public'),out,{recursive:true});
for(const page of entries){const dest=join(out,page.path.slice(1),'index.html');await mkdir(dirname(dest),{recursive:true});await writeFile(dest,document(page,renderToStaticMarkup(React.createElement(App,{page}))));}
await writeFile(join(out,'404.html'),document({path:'/404.html',title:'Sayfa bulunamadı | '+C.name,desc:'Aradığınız sayfa bulunamadı.'},renderToStaticMarkup(React.createElement(NotFound)),true));
await writeFile(join(out,'robots.txt'),`User-agent: *\nAllow: /\nSitemap: ${absolute('/sitemap.xml')}\n`);
await writeFile(join(out,'sitemap.xml'),'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+entries.map(p=>`  <url><loc>${esc(absolute(p.path))}</loc></url>`).join('\n')+'\n</urlset>\n');
await writeFile(join(out,'.nojekyll'),'');
await writeFile(join(out,'CNAME'),new URL(C.url).hostname+'\n');
console.log(`${entries.length} statik sayfa + 404 üretildi: dist/`);
