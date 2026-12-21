# Mustafa Kemal Atatürk Tanıtım Sitesi

Mustafa Kemal Atatürk'ün hayatını, Millî Mücadele'yi, inkılaplarını, ilkelerini,
sözlerini ve eserlerini anlatan tek sayfalık tanıtım sitesi. Salesforce
**Experience Cloud (LWR, "Build Your Own")** üzerinde çalışır ve tamamen
**Lightning Web Components** ile yazılmıştır.

> **Durum:** Bu depo henüz hiçbir Salesforce org'una dağıtılmadı ve bir org'a
> karşı doğrulanmadı. Birim testleri, ESLint ve Prettier yerel ortamda
> çalıştırıldı.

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
  sırası, WAI-ARIA sekme deseni (yön tuşları, Home/End), `aria-pressed`
  filtreler, `aria-live` ile duyurulan sonuç sayıları, görünür odak halkası,
  WCAG AA kontrastı ve `prefers-reduced-motion` desteği. Sayfa dili `tr`.
- **LWR uyumlu gezinme:** LWR siteleri gerçek gölge DOM kullandığı için
  `#bolum` bağlantıları gölge sınırını aşamaz. Menü kaydırmayı ve odağı kendisi
  yönetir, görünen bölümü `IntersectionObserver` ile işaretler. Adres
  çubuğundaki `#kronoloji` gibi bağlantılar açılışta çalışır.
- **Dış bağımlılık yok:** Yazı tipi, görsel ya da CDN kullanılmaz. Bayrak ve ay
  yıldız, Türk Bayrağı Kanunu'ndaki oranlarla SVG olarak çizilir. CSP veya
  Trusted URL ayarı gerekmez.
- **Veri gerektirmez:** Apex, nesne ya da kayıt kullanılmaz. Ziyaretçi (guest)
  kullanıcıya ek izin vermek gerekmez.
- **Tek yerden içerik:** Tüm metinler
  [`ataturkData.js`](force-app/main/default/lwc/ataturkData/ataturkData.js)
  dosyasındadır. Testler kimliklerin benzersizliğini, tarih metinlerinin ISO
  tarihlerle uyumunu ve kronolojik sırayı denetler.

## Proje yapısı

```
force-app/main/default/
├── digitalExperiences/site/Ataturk1/   Experience Cloud LWR sitesi (ana sayfada c:ataturkSite)
├── digitalExperienceConfigs/           Site adresi: /ataturk
├── networks/, sites/                   Site ve ağ ayarları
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
    └── ataturkStyles/       Ortak CSS belirteçleri (yalnızca CSS modülü)
```

## Salesforce org'a dağıtım

Önkoşullar:

- [Salesforce CLI](https://developer.salesforce.com/tools/salesforcecli) (`sf`)
- Digital Experiences özelliği açık bir org: **Setup → Digital Experiences →
  Settings → Enable Digital Experiences**, ardından bir alan adı seçin.

```bash
# 1. Org'a bağlanın
sf org login web --alias ataturk-org

# 2. Site yöneticisinin e-posta adresini verin (zorunlu; network
#    meta verisindeki yer tutucunun yerine geçer)
export SITE_ADMIN_EMAIL="ad.soyad@example.com"

# 3. Dağıtın ve yayımlayın
sf project deploy start --source-dir force-app --target-org ataturk-org
sf community publish --name Ataturk --target-org ataturk-org
```

Site, meta veride **UnderConstruction** durumundadır. Yayına almak için
**Setup → Digital Experiences → All Sites** sayfasında Ataturk satırındaki
**Workspaces** bağlantısını açın, **Administration → Settings** altında
**Activate** düğmesine basın. Site adresi
`https://<alan-adınız>.my.site.com/ataturk` olur. Herkese açık erişim
(`AUTHENTICATED_WITH_PUBLIC_ACCESS_ENABLED`) meta veride zaten açıktır.

Bir scratch org ile denemek isterseniz (Dev Hub gerekir):

```bash
sf org create scratch --definition-file config/project-scratch-def.json --alias ataturk-scratch
```

`ataturkSite` bileşeni Experience Builder'da **Atatürk Tanıtım Sitesi** adıyla
görünür. Başka bir LWR sayfasına da sürüklenebilir. Tam genişlikte görünmesi
için tema düzeninde üst ve alt bilgi alanları boş bırakılmıştır.

## Yerel geliştirme

```bash
npm install
npm test                 # Jest birim testleri
npm run lint             # ESLint (LWC önerilen kuralları)
npm run prettier:verify  # Biçim denetimi
```

Ortak stiller `@import "c/ataturkStyles";` ile alınır. Jest'in bu yalnızca
CSS içeren modülü çözebilmesi için `jest.config.js` içinde bir
`moduleNameMapper` tanımlıdır.

## İçerik hakkında

Tarihler ve alıntılar kaynakçadaki eserlerden ve resmî kaynaklardan
derlenmiştir. Sözler okunabilirlik için günümüz yazımıyla verilmiştir. Siteyi
yayına almadan önce metinleri bir editörün ya da tarihçinin gözden geçirmesi
önerilir. İçeriği değiştirmek için yalnızca `ataturkData.js` dosyasını
düzenlemek yeterlidir; ardından `npm test` ile veri denetimlerini çalıştırın.
