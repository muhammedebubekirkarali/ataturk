# Mustafa Kemal Atatürk Tanıtım Sitesi

Mustafa Kemal Atatürk'ün hayatını, Millî Mücadele'yi, inkılaplarını, ilkelerini,
sözlerini ve eserlerini anlatan tek sayfalık tanıtım sitesi.

## Bölümler

| Bölüm                 | İçerik                                                                                  |
| --------------------- | --------------------------------------------------------------------------------------- |
| Giriş                 | Başlık, kısa tanıtım, "Egemenlik kayıtsız şartsız milletindir." ve rakamlarla Atatürk   |
| Hayatı                | Çocukluktan vefatına altı dönem; sekmelerle gezilir                                     |
| Kronoloji             | 1881–1981 arası 38 olay, döneme göre filtre ve **Tarihte bugün** kutusu                 |
| Komutan Mustafa Kemal | Trablusgarp'tan Büyük Taarruz'a başlıca cepheler                                        |
| İnkılaplar            | 28 inkılap; alana göre filtre ve Türkçe karakterlere duyarsız arama ("kadin" → "kadın") |
| Atatürk İlkeleri      | Altı ilke                                                                               |
| Sözleri               | 12 söz; önceki/sonraki düğmeleri ve konu seçimi (kendiliğinden dönmez)                  |
| Eserleri              | Nutuk ve diğer eserleri                                                                 |
| Anıtkabir             | Genel bilgiler, başlıca bölümler, 10 Kasım anması                                       |
| Kaynakça              | Yararlanılan eserler ve resmî kaynaklar                                                 |

## Öne çıkan özellikler

- **Erişilebilirlik:** "İçeriğe atla" bağlantısı, tek `h1` ve düzenli başlık
  sırası, klavyeyle gezilebilen sekmeler (yön tuşları, Home/End), ekran
  okuyuculara duyurulan sonuç sayıları, görünür odak halkası, WCAG AA kontrastı
  ve azaltılmış hareket tercihi desteği. Sayfa dili Türkçe.
- **Kolay gezinme:** Menü, seçilen bölüme kaydırır ve odağı bölüm başlığına
  taşır. Ekranda görünen bölüm menüde işaretlenir. `#kronoloji` gibi
  bağlantılarla doğrudan bir bölüm açılabilir.
- **Tarihte bugün:** Ziyaret edilen güne denk gelen yıl dönümünü gösterir. Yıl
  dönümü yoksa sıradakini ve kalan gün sayısını yazar.
- **Dış bağımlılık yok:** Yazı tipi, görsel ya da CDN kullanılmaz. Bayrak ve ay
  yıldız, Türk Bayrağı Kanunu'ndaki oranlarla SVG olarak çizilir.
- **Tek yerden içerik:** Tüm metinler
  [`ataturkData.js`](force-app/main/default/lwc/ataturkData/ataturkData.js)
  dosyasındadır. Testler kimliklerin benzersizliğini, tarih metinlerinin ISO
  tarihlerle uyumunu ve kronolojik sırayı denetler.

## Proje yapısı

```
force-app/main/default/
├── digitalExperiences/   Site tanımı: ana sayfa, tema ve dil
├── digitalExperienceConfigs/, networks/, sites/
│                         Site adresi ve erişim ayarları
└── lwc/
    ├── ataturkSite/         Sayfa kabuğu: üst menü, giriş, bölümler, alt bilgi
    ├── ataturkSection/      Bölüm başlığı ve zemin tonu (beyaz, kâğıt, koyu)
    ├── ataturkBiography/    Hayatı (sekmeler)
    ├── ataturkTimeline/     Kronoloji ve "Tarihte bugün"
    ├── ataturkBattles/      Komutanlık
    ├── ataturkReforms/      İnkılaplar (filtre ve arama)
    ├── ataturkPrinciples/   İlkeler
    ├── ataturkQuotes/       Sözler
    ├── ataturkWorks/        Eserler
    ├── ataturkAnitkabir/    Anıtkabir
    ├── ataturkSources/      Kaynakça
    ├── ataturkFlag/         Bayrak / ay yıldız SVG
    ├── ataturkData/         Tüm içerik
    ├── ataturkHelpers/      Tarih, arama ve yıl dönümü yardımcıları
    └── ataturkStyles/       Ortak stiller
```

## Geliştirme

```bash
npm install
npm test                 # Birim testleri
npm run lint             # ESLint
npm run prettier:verify  # Biçim denetimi
```

Kurulum adımları [KURULUM.md](KURULUM.md) dosyasındadır.

## İçerik hakkında

Tarihler ve alıntılar kaynakçadaki eserlerden ve resmî kaynaklardan
derlenmiştir. Sözler okunabilirlik için günümüz yazımıyla verilmiştir. Siteyi
yayına almadan önce metinleri bir editörün ya da tarihçinin gözden geçirmesi
önerilir. İçeriği değiştirmek için yalnızca `ataturkData.js` dosyasını
düzenlemek yeterlidir; ardından `npm test` ile veri denetimlerini çalıştırın.
