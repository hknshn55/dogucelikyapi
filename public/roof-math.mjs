// Geometrik metraj ve kullanicinin girdigi birim fiyatlarla on butce.
const value=(v,k,zero=false)=>{
  if(v[k]===undefined||v[k]===null||String(v[k]).trim()==='') throw new Error('Tüm alanları doldurun.');
  const n=Number(v[k]);if(!Number.isFinite(n)||n<0||(!zero&&n===0)) throw new Error('Geçerli, pozitif değerler girin.');return n;
};
export function calculate(kind,v){
 const n=k=>value(v,k), z=k=>value(v,k,true);
 let result;
 switch(kind){
 case 'cati-alani': {const a=n('length')*n('width'),deg=z('angle');if(deg>=90)throw new Error('Eğim açısı 90 dereceden küçük olmalıdır.');result=[['Yatay izdüşüm',a,'m²'],['Eğimli çatı alanı',a/Math.cos(deg*Math.PI/180),'m²']];break;}
 case 'cati-egimi': {const run=n('run'),rise=z('rise');result=[['Eğim',rise/run*100,'%'],['Eğim açısı',Math.atan(rise/run)*180/Math.PI,'°'],['Eğimli uzunluk',Math.hypot(run,rise),'m']];break;}
 case 'cati-maliyeti': {const a=n('area'),m=a*z('material'),l=a*z('labor'),o=z('other');result=[['Malzeme',m,'₺'],['İşçilik',l,'₺'],['Diğer giderler',o,'₺'],['Toplam (KDV hariç)',m+l+o,'₺']];break;}
 case 'celik-cati': {const t=n('tons'),a=n('area'),s=t*z('steel'),m=t*z('mount'),c=a*z('cover'),o=z('other');result=[['Çelik malzeme ve imalat',s,'₺'],['Çelik montajı',m,'₺'],['Kaplama',c,'₺'],['Diğer giderler',o,'₺'],['Toplam (KDV hariç)',s+m+c+o,'₺']];break;}
 case 'cati-kaplama': {const area=n('area'),w=z('waste');if(w>100)throw new Error('Fire oranı 0–100 arasında olmalıdır.');const effective=n('effective'),needed=area*(1+w/100);result=[['Fire dahil alan',needed,'m²'],['Yaklaşık parça adedi',Math.ceil(needed/effective),'adet']];break;}
 case 'cati-isciligi': {const l=n('area')*z('labor'),o=z('other');result=[['İşçilik',l,'₺'],['Ek giderler',o,'₺'],['Toplam (KDV hariç)',l+o,'₺']];break;}
 case 'cati-yenileme': {const a=n('area'),d=a*z('remove'),m=a*z('material'),l=a*z('labor'),o=z('other');result=[['Söküm ve atık taşıma',d,'₺'],['Yeni malzeme',m,'₺'],['Yeni uygulama işçiliği',l,'₺'],['Diğer giderler',o,'₺'],['Toplam (KDV hariç)',d+m+l+o,'₺']];break;}
 default:throw new Error('Bilinmeyen hesaplama.');
 }
 if(result.some(([,x])=>!Number.isFinite(x)))throw new Error('Hesaplama sınırını aştınız.');return result;
}
