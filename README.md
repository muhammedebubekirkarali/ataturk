# Mustafa Kemal Atatürk Tanıtım Sitesi

Mustafa Kemal Atatürk'ün hayatını, Millî Mücadele'yi, inkılaplarını, ilkelerini,
sözlerini ve eserlerini arşiv fotoğraflarıyla anlatan tek sayfalık bir dijital
sergi.

## Bölümler

| Kısım               | Bölüm                 | İçerik                                                                       |
| ------------------- | --------------------- | ---------------------------------------------------------------------------- |
|                     | Giriş                 | Siyah-beyaz portre, imza ve rakamlarla Atatürk                               |
| I · Bir Ömür        | Hayatı                | Kısa özet ve her biri bir arşiv fotoğrafıyla anlatılan altı dönem            |
|                     | Kronoloji             | 1881–1981 arası 38 olay, döneme göre filtre ve **Tarihte bugün** kutusu      |
| II · Millî Mücadele | Samsun'dan İzmir'e    | İstanbul'dan Mudanya'ya 13 duraklı, etkileşimli Millî Mücadele haritası      |
|                     | Komutan Mustafa Kemal | Trablusgarp'tan Büyük Taarruz'a başlıca cepheler                             |
| III · Cumhuriyet    | İnkılaplar            | 28 inkılap; alana göre filtre ve Türkçe karakterlere duyarsız arama          |
|                     | Atatürk İlkeleri      | Altı ilke                                                                    |
|                     | Gençliğe Hitabe       | Nutuk'taki özgün söyleyişiyle tam metin                                      |
| IV · Söz ve Kalem   | Sözleri               | 12 söz; önceki/sonraki düğmeleri ve konu seçimi (kendiliğinden dönmez)       |
|                     | Eserleri              | Nutuk (1927 baskısının iç kapağıyla) ve diğer eserleri                       |
|                     | Fotoğraflarla Atatürk | Arşiv fotoğrafları ve büyütülmüş görünüm                                     |
| V · Miras           | Anıtkabir             | Genel bilgiler, başlıca bölümler ve 10 Kasım 09.05 saygı duruşuna kalan süre |
|                     | Kaynakça              | Kaynaklar ile bütün fotoğrafların, haritanın ve yazı tiplerinin künyeleri    |

## Öne çıkan özellikler

- **Arşiv fotoğrafları:** Kamu arşivlerinden (Nationaal Archief, Library of
  Congress, Bibliothèque nationale de France, TBMM Arşivi, T.C. Cumhurbaşkanlığı,
  SALT Araştırma…) 24 fotoğraf. Lisansları Wikimedia Commons'tan tek tek
  doğrulandı; yazar, kaynak, lisans ve Commons sayfası her fotoğrafın altında ve
  kaynakçada gösterilir.
- **Millî Mücadele haritası:** Natural Earth verisinden üretilmiş SVG harita;
  deniz ve kara yolu, kongreler, cepheler ve antlaşmalar. Duraklar listeden ya
  da haritadan seçilir.
- **Gezinme:** İçindekiler menüsü kısımlara göre numaralıdır; görünen bölüm
  üst çubukta ve menüde işaretlenir, okuma ilerlemesi en üstte gösterilir.
  `#kronoloji` gibi bağlantılarla doğrudan bir bölüm açılabilir.
- **Tarihte bugün ve 10 Kasım:** Ziyaret edilen güne denk gelen yıl dönümü ve
  bir sonraki 10 Kasım 09.05 saygı duruşuna kalan süre.
- **Erişilebilirlik:** "İçeriğe atla" bağlantısı, tek `h1` ve düzenli başlık
  sırası, her fotoğrafta açıklayıcı alt metin, klavyeyle kullanılabilen menü,
  harita ve galeri (ok tuşları, Esc), ekran okuyuculara duyurulan değişiklikler,
  görünür odak halkası, WCAG AA kontrastı ve azaltılmış hareket tercihi desteği.
- **Yazı tipleri:** Cormorant Garamond, Source Sans 3 ve Jost (SIL Open Font
  License 1.1); sitenin içinde gelir, CDN kullanılmaz.
- **Tek yerden içerik:** Tüm metinler ve fotoğraf künyeleri
  [`ataturkData.js`](force-app/main/default/lwc/ataturkData/ataturkData.js)
  dosyasındadır. Testler kimliklerin benzersizliğini, tarihlerin tutarlılığını,
  her fotoğrafın künyesini ve dosyasını, harita noktalarını denetler.

## Proje yapısı

```
force-app/main/default/
├── staticresources/AtaturkSergi/   Fotoğraflar, imza ve yazı tipleri
├── digitalExperiences/             Site tanımı: ana sayfa, tema ve dil
├── digitalExperienceConfigs/, networks/, sites/
│                                   Site adresi ve erişim ayarları
└── lwc/
    ├── ataturkSite/         Sayfa kabuğu: üst çubuk, içindekiler, giriş, alt bilgi
    ├── ataturkSection/      Bölüm başlığı ve zemin tonu
    ├── ataturkBiography/    Hayatı
    ├── ataturkTimeline/     Kronoloji ve "Tarihte bugün"
    ├── ataturkJourney/      Millî Mücadele haritası
    ├── ataturkBattles/      Komutanlık
    ├── ataturkReforms/      İnkılaplar (filtre ve arama)
    ├── ataturkPrinciples/   İlkeler
    ├── ataturkAddress/      Gençliğe Hitabe
    ├── ataturkQuotes/       Sözler
    ├── ataturkWorks/        Eserler
    ├── ataturkGallery/      Galeri ve büyütülmüş görünüm
    ├── ataturkAnitkabir/    Anıtkabir ve 10 Kasım
    ├── ataturkSources/      Kaynakça ve künyeler
    ├── ataturkFigure/       Künyeli fotoğraf
    ├── ataturkFlag/         Bayrak / ay yıldız SVG
    ├── ataturkData/         Tüm içerik ve fotoğraf künyeleri
    ├── ataturkMapData/      Harita geometrisi (Natural Earth'ten üretildi)
    ├── ataturkAssets/       Fotoğraf ve yazı tipi adresleri
    ├── ataturkHelpers/      Tarih, arama, yıl dönümü ve geri sayım yardımcıları
    └── ataturkStyles/       Ortak tasarım belirteçleri ve stiller
```

## Geliştirme

```bash
npm install
npm test                 # Birim testleri
npm run lint             # ESLint
npm run prettier:verify  # Biçim denetimi
```

## İçerik hakkında

Tarihler ve alıntılar kaynakçadaki eserlerden ve resmî kaynaklardan
derlenmiştir. Kısa sözler okunabilirlik için günümüz yazımıyla, Gençliğe Hitabe
ise Nutuk'taki özgün söyleyişiyle verilmiştir. Siteyi yayına almadan önce
metinleri bir editörün ya da tarihçinin gözden geçirmesi önerilir. İçeriği
değiştirmek için `ataturkData.js` dosyasını düzenleyip `npm test` ile veri
denetimlerini çalıştırmak yeterlidir.

Fotoğrafların çoğu kamu malıdır. CC BY ve CC BY-SA lisanslı olanlar
yazarlarına atıfla ve aynı lisans koşullarıyla kullanılır; ayrıntılar
kaynakçadaki görsel künyelerindedir.
