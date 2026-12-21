# Kurulum

Bu depo bir Salesforce DX projesidir. Site, Salesforce Experience Cloud
üzerinde "Build Your Own (LWR)" şablonuyla çalışır ve Lightning Web Components
ile yazılmıştır.

> **Durum:** Proje henüz hiçbir org'a dağıtılmadı ve bir org'a karşı
> doğrulanmadı. Birim testleri, ESLint ve Prettier yerel ortamda çalıştırıldı.

## Önkoşullar

- [Salesforce CLI](https://developer.salesforce.com/tools/salesforcecli) (`sf`)
- Digital Experiences özelliği açık bir org: **Setup → Digital Experiences →
  Settings → Enable Digital Experiences**, ardından bir alan adı seçin.

## Dağıtım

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

## Teknik notlar

- **Apex ya da veri gerekmez:** Bileşenler nesne ya da kayıt kullanmaz.
  Ziyaretçi (guest) kullanıcıya ek izin vermek gerekmez. Dış kaynak
  yüklenmediği için CSP veya Trusted URL ayarı da gerekmez.
- **Gölge DOM:** LWR siteleri gerçek gölge DOM kullandığı için `#bolum`
  bağlantıları gölge sınırını aşamaz. Menü bu yüzden kaydırmayı ve odağı
  kendisi yönetir, görünen bölümü `IntersectionObserver` ile işaretler.
- **Ortak stiller:** `@import "c/ataturkStyles";` ile alınır. Jest'in bu
  yalnızca CSS içeren modülü çözebilmesi için `jest.config.js` içinde bir
  `moduleNameMapper` tanımlıdır.
