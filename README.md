# Doğu Çelik Yapı — Final React web sitesi

Alan adı: https://dogucelikyapi.com.tr

Çelik çatı ve çelik konstrüksiyon ağırlıklı kurumsal web sitesi. 54 içerik sayfası ve 404, 20 hizmet, 16 bilgi rehberi, 7 coğrafi bölge, 2 yerel sayfa (Pendik ve İstanbul), 81 il için teklif seçeneği.

## Çalıştırma (Node.js 20+)

Paket kurmadan mevcut statik çıktıyı çalıştırabilirsiniz:

```sh
npm run preview
```

Tarayıcı: http://localhost:4173/

React kaynaklarından yeniden üretmek için:

```sh
npm install
npm run build
npm run check
npm run preview
```

`npm run dev` derlemeyi yapar ve yerel sunucuyu açar. Değişikliklerden sonra yeniden başlatın. `npm run check` bağımlılık kurmadan mevcut statik dosyaları kontrol eder.

## Dosyalar

- `src/config.mjs`: işletme adı, telefon, WhatsApp, adres, gerçek yorumlar ve Search Console doğrulama alanı.
- `src/content.mjs`: hizmetler, rehberler, bölgesel içerik.
- `src/site.mjs`: React bileşenleri ve sayfa rotaları.
- `public/style.css`: responsive, özel CSS; `public/app.js`: mobil teklif formu, manuel hero görsel geçişi, harita yükleme.
- `public/images`: SVG logo, favicon, logo pin ve altı temsilî görselin 480/900/1448 piksel WebP varyantları.
- `scripts/build.mjs`: React DOM Server ile statik HTML üretimi, SEO, sitemap, robots, CNAME, 404.
- `dist/`: hazır statik yayın klasörü. Yalnızca bu klasörün içeriğini hosting web köküne koyun.
- `SEO-PLAN.md`: hedef arama niyetleri ve yayın sonrası kontrol listesi.

## Yayın öncesi

1. Firma yetkilisi ile unvan, 0532 688 20 72, WhatsApp kaydı, adres ve listelenen hizmetlerin kapsamını doğrulayın. Özellikle PVC membran ve endüstriyel çatı uygulamaları için gerçek hizmet kapsamını teyit edin; sunulmayan hizmetleri içerikten çıkarın.
2. Harita adres bazlı Google Maps gömmesidir; koordinat veya doğrulanmış işletme Place ID'si verilmediği için gerçek pinin tam noktasını teyit edin. Marka pini bir görsel/rozet olarak kullanılır, Google'ın yer işaretini değiştirmez. Harita ancak kullanıcı tıklarsa yüklenir.
3. Teklif formu tarayıcıda metin oluşturur; WhatsApp'a aktarır. Sunucuya otomatik veri kaydetmez ve e-posta göndermez. E-posta sağlanmadığı için sitede yoktur.
4. Gizlilik metnini gerçek işletme ve hosting veri işleme süreçleriyle uyumlu hale getirin. Gerçek firma fotoğraflarını ve izinli yorumları daha sonra ekleyin. AI görseller temsilîdir, gerçek referans olarak sunulmaz.
5. HTTPS, www/non-www tek canonical yönlendirmesi, doğru 404 durum kodu ve temiz URL'ler hosting üzerinde doğrulansın. Kök adres https://dogucelikyapi.com.tr/.
6. Search Console domain property (DNS TXT), sitemap ve URL Denetleme ile indekslenebilirlik kontrolü. PageSpeed Insights'ta mobil ve masaüstü testleri. Google Business Profile için gerçek işletme konumunu/hizmet bölgesini uygun biçimde doğrulayın.

## Bu teslimde yapılan testler ve sınırlar

- 54 statik sayfa, 3063 iç bağlantı/varlık yolu, 246 img etiketi, 81 benzersiz il, benzersiz başlık/açıklama, tek H1, JSON-LD parse, canonical, sitemap ve 404 noindex: `npm run check` başarılı.
- JavaScript kaynakları `node --check` ile kontrol edildi. Chromium'da yerel dosyaların HTML/CSS/JS ve görselleri belleğe alınarak 320/390/768/1024/1440 px ana sayfa, hizmet ve iletişim taşma testleri; mobil menü, hero ileri/geri, teklif oluşturma ve harita iframe oluşturma kontrolleri başarılı.
- Ortam npm registry DNS erişimine izin vermedi. Teslimdeki statik HTML, mevcut yerel React 16 tarayıcı sürümüyle aynı bileşenlerden üretildi ve standart build betiğinin metadata/sitemap mantığı kullanıldı. Paket React 19.2.0 ve ReactDOM Server standart build yapılandırmasını içerir, ancak bu sürümün npm install/build komutu burada doğrulanamadı. Gerçek yayın öncesi kendi bilgisayarınızda çalıştırın.
- Canlı alan adı, Google Haritalar'daki tam pin, WhatsApp hesabı, gerçek ağ performansı ve Google indeksi ölçülmedi. Yerel yapısal testler Lighthouse/Google sıralaması garantisi değildir.

## SEO V2 güncellemesi

62 içerik sayfası (önceki 54 adres + 8 hesaplama merkezi/araç adresi). `src/roof-tools.mjs` araç açıklamalarını, `public/roof-math.mjs` hesaplama mantığını, `public/roof-calculator.mjs` etkileşimi içerir. `npm run check` hesaplama testlerini de çalıştırır. Araçlar fiyat verisi depolamaz; fiyat girdileri kullanıcıya aittir. Mevcut tasarım, firma iletişim bilgileri ve yayın iş akışı korunur.
