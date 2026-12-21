/**
 * Atatürk tanıtım sitesinin içerik verisi.
 *
 * Tarihler iki alanda tutulur: "date" ekranda gösterilen Türkçe metindir,
 * "iso" ise bilinen kesinlikte makine biçimidir (YYYY, YYYY-AA veya YYYY-AA-GG).
 * Yıl dönümü hesabı yalnızca günü ve ayı belli olan (YYYY-AA-GG) kayıtları kullanır.
 */

/** Sitenin beş kısmı; her bölüm bir kısma bağlıdır. */
export const PARTS = [
  {
    id: "I",
    title: "Bir Ömür"
  },
  {
    id: "II",
    title: "Millî Mücadele"
  },
  {
    id: "III",
    title: "Cumhuriyet"
  },
  {
    id: "IV",
    title: "Söz ve Kalem"
  },
  {
    id: "V",
    title: "Miras"
  }
];

export const SECTIONS = [
  {
    id: "hayati",
    part: "I",
    label: "Hayatı",
    eyebrow: "1881 – 1938",
    title: "Hayatı",
    lead: "Selanik'te başlayan; Çanakkale'den Sakarya'ya, oradan Cumhuriyetin kuruluşuna uzanan bir ömür."
  },
  {
    id: "kronoloji",
    part: "I",
    label: "Kronoloji",
    eyebrow: "Tarih şeridi",
    title: "Kronoloji",
    lead: "Doğumundan bugüne, Atatürk'ün hayatındaki ve Türkiye tarihindeki dönüm noktaları."
  },
  {
    id: "milli-mucadele",
    part: "II",
    label: "Samsun'dan İzmir'e",
    eyebrow: "1919 – 1922",
    title: "Samsun'dan İzmir'e",
    lead: "Bandırma Vapuru'yla başlayan yolculuk; kongreler, cepheler ve zafer. Haritada durakları tek tek gezin."
  },
  {
    id: "komutan",
    part: "II",
    label: "Komutan",
    eyebrow: "Cepheler",
    title: "Komutan Mustafa Kemal",
    lead: "Trablusgarp'tan Büyük Taarruz'a, kazandığı zaferlerle tarihin akışını değiştiren bir asker."
  },
  {
    id: "inkilaplar",
    part: "III",
    label: "İnkılaplar",
    eyebrow: "1922 – 1938",
    title: "İnkılaplar",
    lead: "Siyasetten hukuka, eğitimden gündelik hayata Türkiye'yi çağdaş medeniyete taşıyan dönüşüm."
  },
  {
    id: "ilkeler",
    part: "III",
    label: "İlkeler",
    eyebrow: "Altı ilke",
    title: "Atatürk İlkeleri",
    lead: "Cumhuriyetin temelini oluşturan ve 5 Şubat 1937'de anayasaya giren altı ilke."
  },
  {
    id: "hitabe",
    part: "III",
    label: "Gençliğe Hitabe",
    eyebrow: "20 Ekim 1927",
    title: "Gençliğe Hitabe",
    lead: "Nutuk'un sonunda Türk gençliğine emanet ettiği vazife."
  },
  {
    id: "sozler",
    part: "IV",
    label: "Sözleri",
    eyebrow: "Söylev ve demeçlerinden",
    title: "Sözleri",
    lead: "Cephede, kürsüde ve Mecliste söylediği, kuşaklara yol gösteren sözler."
  },
  {
    id: "eserler",
    part: "IV",
    label: "Eserleri",
    eyebrow: "Kalemi",
    title: "Eserleri",
    lead: "Askerlik sanatından geometriye, yurttaşlık bilgisinden Nutuk'a uzanan eserler."
  },
  {
    id: "galeri",
    part: "IV",
    label: "Galeri",
    eyebrow: "Arşivden",
    title: "Fotoğraflarla Atatürk",
    lead: "Kamu arşivlerinden ve Wikimedia Commons'tan seçilmiş fotoğraflar; her biri künyesiyle."
  },
  {
    id: "anitkabir",
    part: "V",
    label: "Anıtkabir",
    eyebrow: "Ebedî istirahatgâh",
    title: "Anıtkabir",
    lead: "Ankara'da Anıttepe'de yükselen, Atatürk'ün ebedî istirahatgâhı."
  },
  {
    id: "kaynakca",
    part: "V",
    label: "Kaynakça",
    eyebrow: "Daha fazlası için",
    title: "Kaynakça",
    lead: "Bu sitedeki bilgiler aşağıdaki temel eserlere ve resmî kaynaklara dayanır; fotoğrafların künyeleri de burada."
  }
];

export const HERO = {
  eyebrow: "Türkiye Cumhuriyeti'nin Kurucusu",
  firstName: "Mustafa Kemal",
  lastName: "Atatürk",
  name: "Mustafa Kemal Atatürk",
  birthYear: "1881",
  deathYear: "1938",
  lifespan: "1881, Selanik — 10 Kasım 1938, İstanbul",
  lead: "Millî Mücadele'nin Başkomutanı, Türkiye Cumhuriyeti'nin kurucusu ve ilk Cumhurbaşkanı. Bir imparatorluğun yıkıntıları arasından bağımsız ve çağdaş bir devletin doğuşuna önderlik etti.",
  motto: "Egemenlik kayıtsız şartsız milletindir.",
  imageId: "portre-1930lar",
  actions: [
    {
      id: "hayatini-kesfet",
      label: "Hayatını keşfet",
      target: "hayati",
      primary: true
    },
    {
      id: "genclige-hitabe",
      label: "Gençliğe Hitabe",
      target: "hitabe",
      primary: false
    }
  ]
};

export const KEY_FACTS = [
  {
    id: "cumhurbaskanligi",
    label: "Cumhurbaşkanlığı süresi",
    value: "15 yıl",
    detail: "29 Ekim 1923 – 10 Kasım 1938"
  },
  {
    id: "secimler",
    label: "Cumhurbaşkanı seçildi",
    value: "4 kez",
    detail: "1923, 1927, 1931 ve 1935"
  },
  {
    id: "nutuk",
    label: "Nutuk'un okunma süresi",
    value: "36,5 saat",
    detail: "15–20 Ekim 1927, altı gün"
  },
  {
    id: "kadin-milletvekilleri",
    label: "Kadın milletvekili",
    value: "18",
    detail: "V. Dönem Meclisi'nde (1935–1939)"
  }
];

/** Hayatı bölümünün başındaki kısa özet. */
export const INTRO = {
  title: "Kısaca Atatürk",
  paragraphs: [
    "Mustafa Kemal, 1881'de Selanik'te doğdu. Harp Akademisi'ni kurmay yüzbaşı olarak bitirdi; Trablusgarp'ta, Çanakkale'de ve Doğu Cephesi'nde yetişmiş, zaferleriyle tanınan bir komutan oldu.",
    "Birinci Dünya Savaşı'nın ardından vatanın işgaline karşı Millî Mücadele'yi başlattı ve zafere taşıdı. 29 Ekim 1923'te Türkiye Cumhuriyeti'ni kurdu; on beş yıllık cumhurbaşkanlığı boyunca yaptığı inkılaplarla çağdaş Türkiye'nin temellerini attı. 10 Kasım 1938'de İstanbul'da hayata gözlerini yumdu."
  ],
  imageId: "portre-uniforma-1930"
};

export const BIOGRAPHY = [
  {
    id: "cocukluk",
    title: "Çocukluk ve eğitim",
    period: "1881 – 1905",
    imageId: "selanik-dogum-evi",
    paragraphs: [
      "Mustafa, 1881 yılında Selanik'te dünyaya geldi. Babası gümrük memurluğu ve kereste ticareti yapan Ali Rıza Efendi, annesi Zübeyde Hanım'dır. Babasını küçük yaşta kaybetti; kardeşlerinden yalnızca Makbule yetişkinliğe ulaştı.",
      "Mahalle mektebinin ardından modern yöntemlerle eğitim veren Şemsi Efendi Okulu'na geçti. Selanik Askerî Rüştiyesi'nde matematik öğretmeni Mustafa Sabri Bey, ona “Kemal” adını verdi.",
      "Manastır Askerî İdadisi'nin ardından 1899'da İstanbul'da Harbiye'ye girdi. 1902'de teğmen olarak mezun oldu ve 11 Ocak 1905'te Harp Akademisi'ni kurmay yüzbaşı olarak bitirdi."
    ]
  },
  {
    id: "genc-subay",
    title: "Genç subay",
    period: "1905 – 1914",
    imageId: "harbiye-1905",
    paragraphs: [
      "Şam'daki 5. Ordu'ya atanan Mustafa Kemal, 1906'da arkadaşlarıyla birlikte Vatan ve Hürriyet Cemiyeti'ni kurdu. 1907'de Selanik'e tayin edildi; 1909'da 31 Mart Ayaklanması'nı bastıran Hareket Ordusu'nda kurmay başkanı olarak görev aldı.",
      "1911'de İtalya'nın Trablusgarp'ı işgali üzerine gönüllü olarak bölgeye gitti; Tobruk ve Derne'de yerel güçleri örgütleyerek direnişi yönetti. Balkan Savaşları sırasında Gelibolu'da görev yaptı ve 1913'te Sofya'ya askerî ataşe olarak atandı."
    ]
  },
  {
    id: "birinci-dunya-savasi",
    title: "Birinci Dünya Savaşı",
    period: "1914 – 1918",
    imageId: "servet-i-funun-1916",
    paragraphs: [
      "Çanakkale Cephesi'nde 19. Tümen Komutanı olarak 25 Nisan 1915'te Arıburnu'na çıkan İtilaf kuvvetlerini durdurdu. Ağustos 1915'te Anafartalar Grubu Komutanı olarak Anafartalar, Conkbayırı ve Kireçtepe'de kazanılan zaferlerle ülke çapında tanınan bir komutan oldu.",
      "1916'da mirlivalığa (tuğgeneral) yükselerek “Paşa” unvanını aldı ve Doğu Cephesi'nde Muş ile Bitlis'i geri aldı. Savaşın son yılında Suriye-Filistin Cephesi'nde 7. Ordu'yu komuta etti. Mondros Ateşkesi'nin ardından, İtilaf donanmasının İstanbul önlerine demirlediği 13 Kasım 1918'de İstanbul'a döndü."
    ]
  },
  {
    id: "milli-mucadele",
    title: "Millî Mücadele",
    period: "1919 – 1923",
    imageId: "tbmm-1921",
    paragraphs: [
      "19 Mayıs 1919'da 9. Ordu Müfettişi olarak Samsun'a çıktı. Havza ve Amasya genelgeleriyle millî direnişi örgütlemeye başladı; Erzurum ve Sivas kongreleriyle Anadolu ve Rumeli'deki direniş cemiyetlerini tek çatı altında topladı.",
      "23 Nisan 1920'de Ankara'da Türkiye Büyük Millet Meclisi'ni açtı ve Meclis Başkanı seçildi. 5 Ağustos 1921'de Başkomutan oldu; Sakarya Meydan Muharebesi'nin ardından Meclis ona mareşal rütbesini ve “Gazi” unvanını verdi.",
      "26 Ağustos 1922'de başlayan Büyük Taarruz, 30 Ağustos'taki Başkomutan Meydan Muharebesi ile zafere ulaştı ve 9 Eylül'de İzmir kurtarıldı. 24 Temmuz 1923'te imzalanan Lozan Antlaşması, yeni Türk devletinin bağımsızlığını uluslararası alanda tescil etti."
    ]
  },
  {
    id: "cumhuriyet",
    title: "Cumhuriyetin kurucusu",
    period: "1923 – 1938",
    imageId: "onuncu-yil-1933",
    paragraphs: [
      "29 Ekim 1923'te Cumhuriyet ilan edildi ve Mustafa Kemal oybirliğiyle ilk Cumhurbaşkanı seçildi. 1927, 1931 ve 1935'te yeniden seçilerek ölümüne dek bu görevi sürdürdü.",
      "Halifeliğin kaldırılmasından Medeni Kanun'a, Harf Devrimi'nden kadınlara seçme ve seçilme hakkının tanınmasına uzanan inkılaplarla devleti ve toplumu çağdaş bir yapıya kavuşturdu. 1934'te çıkarılan Soyadı Kanunu'nun ardından Meclis ona “Atatürk” soyadını verdi.",
      "1937'de çiftliklerini hazineye, bazı taşınmazlarını da Ankara ve Bursa belediyelerine bağışladı."
    ]
  },
  {
    id: "vefati",
    title: "Vefatı",
    period: "10 Kasım 1938",
    imageId: "cenaze-1938",
    paragraphs: [
      "Bir süredir hasta olan Atatürk, 10 Kasım 1938 sabahı saat 09.05'te İstanbul'daki Dolmabahçe Sarayı'nda hayata gözlerini yumdu. Naaşı 21 Kasım 1938'de Ankara'da Etnografya Müzesi'ndeki geçici kabrine konuldu, 10 Kasım 1953'te Anıtkabir'e nakledildi.",
      "Her yıl 10 Kasım'da saat 09.05'te Türkiye'nin dört bir yanında hayat durur; Atatürk saygı ve minnetle anılır."
    ]
  }
];

export const ERAS = [
  { id: "genclik", label: "Gençlik ve askerlik", range: "1881 – 1914" },
  {
    id: "birinci-dunya-savasi",
    label: "Birinci Dünya Savaşı",
    range: "1914 – 1918"
  },
  { id: "milli-mucadele", label: "Millî Mücadele", range: "1919 – 1923" },
  { id: "cumhuriyet", label: "Cumhuriyet", range: "1923 – 1938" },
  { id: "miras", label: "Miras", range: "1938 sonrası" }
];

export const TIMELINE = [
  {
    id: "dogum",
    era: "genclik",
    date: "1881",
    iso: "1881",
    title: "Selanik'te doğdu",
    text: "Ali Rıza Efendi ile Zübeyde Hanım'ın oğlu olarak Selanik'te dünyaya geldi."
  },
  {
    id: "askeri-rustiye",
    era: "genclik",
    date: "1893",
    iso: "1893",
    title: "Askerî Rüştiye ve “Kemal” adı",
    text: "Selanik Askerî Rüştiyesi'ne girdi. Matematik öğretmeni Mustafa Sabri Bey ona “Kemal” adını verdi."
  },
  {
    id: "manastir",
    era: "genclik",
    date: "1896",
    iso: "1896",
    title: "Manastır Askerî İdadisi",
    text: "Manastır Askerî İdadisi'ne girdi; edebiyata ve tarihe ilgisi bu yıllarda arttı."
  },
  {
    id: "harbiye",
    era: "genclik",
    date: "13 Mart 1899",
    iso: "1899-03-13",
    title: "Harbiye",
    text: "İstanbul'da Harp Okulu'na (Mekteb-i Harbiye) girdi."
  },
  {
    id: "kurmay-yuzbasi",
    era: "genclik",
    date: "11 Ocak 1905",
    iso: "1905-01-11",
    title: "Kurmay yüzbaşı",
    text: "Harp Akademisi'ni kurmay yüzbaşı olarak bitirdi ve Şam'daki 5. Ordu'ya atandı."
  },
  {
    id: "vatan-ve-hurriyet",
    era: "genclik",
    date: "1906",
    iso: "1906",
    title: "Vatan ve Hürriyet Cemiyeti",
    text: "Şam'da arkadaşlarıyla birlikte gizli Vatan ve Hürriyet Cemiyeti'ni kurdu."
  },
  {
    id: "trablusgarp",
    era: "genclik",
    date: "1911",
    iso: "1911",
    title: "Trablusgarp",
    text: "İtalyan işgaline karşı Trablusgarp'a gitti; Tobruk ve Derne'de direnişi örgütledi."
  },
  {
    id: "sofya",
    era: "genclik",
    date: "1913",
    iso: "1913",
    title: "Sofya Askerî Ataşesi",
    text: "Balkan Savaşları'nın ardından Sofya'ya askerî ataşe olarak atandı."
  },
  {
    id: "ariburnu",
    era: "birinci-dunya-savasi",
    date: "25 Nisan 1915",
    iso: "1915-04-25",
    title: "Arıburnu",
    text: "19. Tümen Komutanı olarak Arıburnu'na çıkan İtilaf kuvvetlerini durdurdu: “Ben size taarruzu emretmiyorum, ölmeyi emrediyorum.”"
  },
  {
    id: "conkbayiri",
    era: "birinci-dunya-savasi",
    date: "10 Ağustos 1915",
    iso: "1915-08-10",
    title: "Conkbayırı",
    text: "Anafartalar Grubu Komutanı olarak Conkbayırı taarruzunu bizzat yönetti; göğsüne isabet eden şarapnel parçasını cebindeki saat durdurdu."
  },
  {
    id: "mirliva",
    era: "birinci-dunya-savasi",
    date: "1 Nisan 1916",
    iso: "1916-04-01",
    title: "Mirliva (tuğgeneral)",
    text: "Tuğgeneralliğe yükseldi ve “Paşa” unvanını aldı."
  },
  {
    id: "mus-bitlis",
    era: "birinci-dunya-savasi",
    date: "Ağustos 1916",
    iso: "1916-08",
    title: "Muş ve Bitlis",
    text: "16. Kolordu Komutanı olarak Doğu Cephesi'nde Muş ve Bitlis'i Rus işgalinden kurtardı."
  },
  {
    id: "istanbula-donus",
    era: "birinci-dunya-savasi",
    date: "13 Kasım 1918",
    iso: "1918-11-13",
    title: "İstanbul'a dönüş",
    text: "Mondros Ateşkesi'nin ardından İstanbul'a döndü. Boğaz'daki İtilaf donanmasını görünce “Geldikleri gibi giderler.” dediği aktarılır."
  },
  {
    id: "samsun",
    era: "milli-mucadele",
    date: "19 Mayıs 1919",
    iso: "1919-05-19",
    title: "Samsun'a çıkış",
    text: "9. Ordu Müfettişi olarak Samsun'a çıktı; Millî Mücadele başladı."
  },
  {
    id: "amasya",
    era: "milli-mucadele",
    date: "22 Haziran 1919",
    iso: "1919-06-22",
    title: "Amasya Genelgesi",
    text: "“Milletin istiklalini yine milletin azim ve kararı kurtaracaktır.” ilkesini ilan etti."
  },
  {
    id: "erzurum",
    era: "milli-mucadele",
    date: "23 Temmuz 1919",
    iso: "1919-07-23",
    title: "Erzurum Kongresi",
    text: "23 Temmuz – 7 Ağustos 1919 tarihleri arasında toplanan kongreye başkanlık etti."
  },
  {
    id: "sivas",
    era: "milli-mucadele",
    date: "4 Eylül 1919",
    iso: "1919-09-04",
    title: "Sivas Kongresi",
    text: "4–11 Eylül 1919'da toplanan kongre, yurttaki direniş cemiyetlerini tek çatı altında birleştirdi."
  },
  {
    id: "ankara",
    era: "milli-mucadele",
    date: "27 Aralık 1919",
    iso: "1919-12-27",
    title: "Ankara'ya geliş",
    text: "Heyet-i Temsiliye ile birlikte Ankara'ya geldi; şehir Millî Mücadele'nin merkezi oldu."
  },
  {
    id: "tbmm",
    era: "milli-mucadele",
    date: "23 Nisan 1920",
    iso: "1920-04-23",
    title: "TBMM'nin açılışı",
    text: "Türkiye Büyük Millet Meclisi Ankara'da açıldı; ertesi gün Meclis Başkanı seçildi."
  },
  {
    id: "ikinci-inonu",
    era: "milli-mucadele",
    date: "1 Nisan 1921",
    iso: "1921-04-01",
    title: "II. İnönü Zaferi",
    text: "İsmet Paşa'ya çektiği telgrafta “Siz orada yalnız düşmanı değil, milletin makûs talihini de yendiniz.” dedi."
  },
  {
    id: "baskomutan",
    era: "milli-mucadele",
    date: "5 Ağustos 1921",
    iso: "1921-08-05",
    title: "Başkomutan",
    text: "TBMM, Başkomutanlık Kanunu ile Mustafa Kemal'i Başkomutan olarak görevlendirdi."
  },
  {
    id: "sakarya",
    era: "milli-mucadele",
    date: "13 Eylül 1921",
    iso: "1921-09-13",
    title: "Sakarya Zaferi",
    text: "22 gün 22 gece süren Sakarya Meydan Muharebesi kazanıldı; 19 Eylül'de TBMM ona mareşal rütbesini ve “Gazi” unvanını verdi."
  },
  {
    id: "baskomutan-meydan-muharebesi",
    era: "milli-mucadele",
    date: "30 Ağustos 1922",
    iso: "1922-08-30",
    title: "Başkomutan Meydan Muharebesi",
    text: "26 Ağustos'ta Kocatepe'den yönettiği Büyük Taarruz, 30 Ağustos'ta kesin zaferle sonuçlandı."
  },
  {
    id: "izmir",
    era: "milli-mucadele",
    date: "9 Eylül 1922",
    iso: "1922-09-09",
    title: "İzmir'in kurtuluşu",
    text: "Türk ordusu İzmir'e girdi."
  },
  {
    id: "saltanat",
    era: "milli-mucadele",
    date: "1 Kasım 1922",
    iso: "1922-11-01",
    title: "Saltanatın kaldırılması",
    text: "TBMM, saltanatı halifelikten ayırarak kaldırdı."
  },
  {
    id: "lozan",
    era: "milli-mucadele",
    date: "24 Temmuz 1923",
    iso: "1923-07-24",
    title: "Lozan Antlaşması",
    text: "Yeni Türk devletinin bağımsızlığı uluslararası alanda tanındı."
  },
  {
    id: "cumhuriyet",
    era: "cumhuriyet",
    date: "29 Ekim 1923",
    iso: "1923-10-29",
    title: "Cumhuriyetin ilanı",
    text: "Cumhuriyet ilan edildi; Mustafa Kemal ilk Cumhurbaşkanı seçildi."
  },
  {
    id: "halifelik",
    era: "cumhuriyet",
    date: "3 Mart 1924",
    iso: "1924-03-03",
    title: "Halifeliğin kaldırılması",
    text: "Aynı gün kabul edilen Tevhid-i Tedrisat Kanunu ile eğitimde birlik sağlandı."
  },
  {
    id: "medeni-kanun",
    era: "cumhuriyet",
    date: "17 Şubat 1926",
    iso: "1926-02-17",
    title: "Türk Medeni Kanunu",
    text: "Tek eşliliği esas alan ve kadınlara pek çok alanda eşit haklar tanıyan Medeni Kanun kabul edildi; 4 Ekim 1926'da yürürlüğe girdi."
  },
  {
    id: "nutuk",
    era: "cumhuriyet",
    date: "15 Ekim 1927",
    iso: "1927-10-15",
    title: "Nutuk",
    text: "15–20 Ekim tarihleri arasında okuduğu Nutuk'ta Millî Mücadele'yi ve Cumhuriyetin kuruluşunu anlattı."
  },
  {
    id: "harf-devrimi",
    era: "cumhuriyet",
    date: "1 Kasım 1928",
    iso: "1928-11-01",
    title: "Harf Devrimi",
    text: "Yeni Türk harflerinin kabulüne dair kanun çıkarıldı. Yeni harfleri bizzat tanıtan Atatürk'e “Başöğretmen” unvanı verildi."
  },
  {
    id: "soyadi",
    era: "cumhuriyet",
    date: "24 Kasım 1934",
    iso: "1934-11-24",
    title: "“Atatürk” soyadı",
    text: "TBMM, 2587 sayılı kanunla Mustafa Kemal'e “Atatürk” soyadını verdi."
  },
  {
    id: "kadin-haklari",
    era: "cumhuriyet",
    date: "5 Aralık 1934",
    iso: "1934-12-05",
    title: "Kadınlara milletvekili seçme ve seçilme hakkı",
    text: "Türk kadını, milletvekili seçme ve seçilme hakkını birçok Avrupa ülkesinden önce elde etti."
  },
  {
    id: "montro",
    era: "cumhuriyet",
    date: "20 Temmuz 1936",
    iso: "1936-07-20",
    title: "Montrö Boğazlar Sözleşmesi",
    text: "Boğazlar üzerinde Türk egemenliği güçlendirildi."
  },
  {
    id: "alti-ilke",
    era: "cumhuriyet",
    date: "5 Şubat 1937",
    iso: "1937-02-05",
    title: "Altı ilke anayasada",
    text: "Cumhuriyetçilik, milliyetçilik, halkçılık, devletçilik, laiklik ve inkılapçılık anayasaya girdi."
  },
  {
    id: "vefat",
    era: "cumhuriyet",
    date: "10 Kasım 1938",
    iso: "1938-11-10",
    title: "Ebediyete intikal",
    text: "Saat 09.05'te İstanbul'daki Dolmabahçe Sarayı'nda hayata gözlerini yumdu."
  },
  {
    id: "anitkabir",
    era: "miras",
    date: "10 Kasım 1953",
    iso: "1953-11-10",
    title: "Anıtkabir'e nakil",
    text: "Naaşı, Etnografya Müzesi'ndeki geçici kabrinden Anıtkabir'e nakledildi."
  },
  {
    id: "unesco",
    era: "miras",
    date: "1981",
    iso: "1981",
    title: "UNESCO “Atatürk Yılı”",
    text: "UNESCO, doğumunun 100. yılı olan 1981'i “Atatürk Yılı” olarak ilan etti."
  }
];

export const BATTLES = [
  {
    id: "trablusgarp",
    name: "Trablusgarp",
    years: "1911 – 1912",
    imageId: "derne-1912",
    role: "Gönüllü subay",
    text: "İtalyan işgaline karşı gönüllü olarak gittiği Trablusgarp'ta Tobruk ve Derne'de yerel halkı örgütleyerek direnişi yönetti."
  },
  {
    id: "canakkale",
    name: "Çanakkale",
    years: "1915",
    imageId: "canakkale-1915",
    role: "19. Tümen ve Anafartalar Grubu Komutanı",
    text: "Arıburnu'nda düşmanı durdurdu; Anafartalar, Conkbayırı ve Kireçtepe'de kazanılan zaferlerle Çanakkale Cephesi'nin kaderini belirledi.",
    quote: "Ben size taarruzu emretmiyorum, ölmeyi emrediyorum."
  },
  {
    id: "mus-bitlis",
    name: "Muş ve Bitlis",
    years: "1916",
    role: "16. Kolordu Komutanı",
    text: "Doğu Cephesi'nde Rus ilerleyişini durdurdu; Muş ve Bitlis'i Rus işgalinden kurtardı."
  },
  {
    id: "sakarya",
    name: "Sakarya",
    years: "1921",
    imageId: "sakarya-1921",
    role: "Başkomutan",
    text: "22 gün 22 gece süren meydan muharebesiyle Yunan ordusunun ilerleyişi durduruldu; Türk ordusu savunmadan taarruz evresine geçti.",
    quote: "Hattı müdafaa yoktur, sathı müdafaa vardır. O satıh bütün vatandır."
  },
  {
    id: "buyuk-taarruz",
    name: "Büyük Taarruz",
    years: "1922",
    imageId: "kocatepe-1922",
    role: "Başkomutan",
    text: "26 Ağustos'ta Kocatepe'den yönettiği taarruz, 30 Ağustos'ta Başkomutan Meydan Muharebesi ile kesin zafere ulaştı; 9 Eylül'de İzmir kurtarıldı.",
    quote: "Ordular! İlk hedefiniz Akdeniz'dir. İleri!"
  }
];

/**
 * Millî Mücadele haritasının durakları. Kimlikler c/ataturkMapData içindeki
 * MAP_POINTS anahtarlarıyla aynıdır.
 */
export const JOURNEY_KINDS = [
  {
    id: "yolculuk",
    label: "Yolculuk"
  },
  {
    id: "kongre",
    label: "Kongre"
  },
  {
    id: "muharebe",
    label: "Muharebe"
  },
  {
    id: "antlasma",
    label: "Antlaşma"
  }
];

export const JOURNEY = [
  {
    id: "istanbul",
    kind: "yolculuk",
    place: "İstanbul",
    date: "16 Mayıs 1919",
    iso: "1919-05-16",
    title: "Bandırma Vapuru ile yola çıkış",
    text: "9. Ordu Müfettişi olarak, yanındaki küçük kurmay heyetiyle Bandırma Vapuru'na binerek İstanbul'dan ayrıldı."
  },
  {
    id: "samsun",
    kind: "yolculuk",
    place: "Samsun",
    date: "19 Mayıs 1919",
    iso: "1919-05-19",
    title: "Samsun'a çıkış",
    text: "Samsun'a ayak bastığı gün Millî Mücadele'nin başlangıcı kabul edilir; bugün Atatürk'ü Anma, Gençlik ve Spor Bayramı olarak kutlanır.",
    imageId: "bandirma-vapuru"
  },
  {
    id: "havza",
    kind: "yolculuk",
    place: "Havza",
    date: "28 Mayıs 1919",
    iso: "1919-05-28",
    title: "Havza Genelgesi",
    text: "25 Mayıs'ta geldiği Havza'dan yayımladığı genelgeyle işgallere karşı her yerde mitingler düzenlenmesini istedi."
  },
  {
    id: "amasya",
    kind: "yolculuk",
    place: "Amasya",
    date: "22 Haziran 1919",
    iso: "1919-06-22",
    title: "Amasya Genelgesi",
    text: "“Milletin istiklalini yine milletin azim ve kararı kurtaracaktır.” Genelge, Millî Mücadele'nin amacını, gerekçesini ve yöntemini ortaya koydu."
  },
  {
    id: "erzurum",
    kind: "kongre",
    place: "Erzurum",
    date: "23 Temmuz 1919",
    iso: "1919-07-23",
    title: "Erzurum Kongresi",
    text: "8 Temmuz'da askerlikten istifa ederek mücadeleyi sivil olarak sürdürdü. 23 Temmuz – 7 Ağustos'ta toplanan kongreye başkanlık etti; vatanın millî sınırlar içinde bölünmez bir bütün olduğu ilan edildi.",
    imageId: "erzurum-1919"
  },
  {
    id: "sivas",
    kind: "kongre",
    place: "Sivas",
    date: "4 Eylül 1919",
    iso: "1919-09-04",
    title: "Sivas Kongresi",
    text: "4–11 Eylül'de toplanan kongre, yurttaki bütün direniş cemiyetlerini Anadolu ve Rumeli Müdafaa-i Hukuk Cemiyeti çatısında birleştirdi.",
    imageId: "sivas-1919"
  },
  {
    id: "ankara",
    kind: "yolculuk",
    place: "Ankara",
    date: "27 Aralık 1919",
    iso: "1919-12-27",
    title: "Ankara'ya geliş",
    text: "Heyet-i Temsiliye ile Ankara'ya geldi. 23 Nisan 1920'de Türkiye Büyük Millet Meclisi burada açıldı; Ankara, Millî Mücadele'nin merkezi oldu."
  },
  {
    id: "inonu",
    kind: "muharebe",
    place: "İnönü",
    date: "1 Nisan 1921",
    iso: "1921-04-01",
    title: "İnönü Muharebeleri",
    text: "İsmet Paşa komutasındaki Batı Cephesi, Ocak 1921'de ve Mart–Nisan 1921'de iki kez Yunan ilerleyişini durdurdu."
  },
  {
    id: "sakarya",
    kind: "muharebe",
    place: "Sakarya",
    date: "13 Eylül 1921",
    iso: "1921-09-13",
    title: "Sakarya Meydan Muharebesi",
    text: "Başkomutan Mustafa Kemal'in yönettiği, 22 gün 22 gece süren muharebe zaferle sonuçlandı; Türk ordusu savunmadan taarruza geçti."
  },
  {
    id: "kocatepe",
    kind: "muharebe",
    place: "Kocatepe",
    date: "26 Ağustos 1922",
    iso: "1922-08-26",
    title: "Büyük Taarruz",
    text: "Taarruz, şafakla birlikte Afyonkarahisar yakınlarındaki Kocatepe'den, Başkomutan'ın gözetiminde başladı."
  },
  {
    id: "dumlupinar",
    kind: "muharebe",
    place: "Dumlupınar",
    date: "30 Ağustos 1922",
    iso: "1922-08-30",
    title: "Başkomutan Meydan Muharebesi",
    text: "Dumlupınar'da kazanılan zaferle Yunan ordusunun ana kuvvetleri büyük ölçüde imha edildi; 30 Ağustos bugün Zafer Bayramı olarak kutlanır."
  },
  {
    id: "izmir",
    kind: "muharebe",
    place: "İzmir",
    date: "9 Eylül 1922",
    iso: "1922-09-09",
    title: "İzmir'in kurtuluşu",
    text: "“Ordular! İlk hedefiniz Akdeniz'dir. İleri!” emriyle ilerleyen Türk ordusu İzmir'e girdi."
  },
  {
    id: "mudanya",
    kind: "antlasma",
    place: "Mudanya",
    date: "11 Ekim 1922",
    iso: "1922-10-11",
    title: "Mudanya Ateşkesi",
    text: "Silahlar sustu; Doğu Trakya savaş yapılmadan kurtarıldı. Barış, 24 Temmuz 1923'te Lozan'da imzalandı."
  }
];

export const REFORM_CATEGORIES = [
  { id: "siyasi", label: "Siyasi" },
  { id: "hukuk", label: "Hukuk" },
  { id: "egitim", label: "Eğitim ve kültür" },
  { id: "toplum", label: "Toplumsal yaşam" },
  { id: "ekonomi", label: "Ekonomi" }
];

export const REFORMS = [
  {
    id: "saltanat",
    category: "siyasi",
    date: "1 Kasım 1922",
    iso: "1922-11-01",
    title: "Saltanatın kaldırılması",
    text: "Osmanlı saltanatına son verildi; egemenliğin millete ait olduğu ilkesi güçlendi."
  },
  {
    id: "baskent",
    category: "siyasi",
    date: "13 Ekim 1923",
    iso: "1923-10-13",
    title: "Ankara'nın başkent olması",
    text: "Millî Mücadele'nin merkezi Ankara, yeni devletin başkenti oldu."
  },
  {
    id: "cumhuriyet",
    category: "siyasi",
    date: "29 Ekim 1923",
    iso: "1923-10-29",
    title: "Cumhuriyetin ilanı",
    text: "Devletin yönetim biçimi cumhuriyet olarak belirlendi."
  },
  {
    id: "halifelik",
    category: "siyasi",
    date: "3 Mart 1924",
    iso: "1924-03-03",
    title: "Halifeliğin kaldırılması",
    text: "Halifelik kaldırıldı; aynı gün Şeriye ve Evkaf Vekâleti de kaldırıldı."
  },
  {
    id: "laiklik",
    category: "siyasi",
    date: "5 Şubat 1937",
    iso: "1937-02-05",
    title: "Laikliğin anayasaya girmesi",
    text: "“Devletin dini İslam'dır.” ibaresinin 1928'de anayasadan çıkarılmasının ardından laiklik ilkesi anayasaya girdi."
  },
  {
    id: "medeni-kanun",
    category: "hukuk",
    date: "17 Şubat 1926",
    iso: "1926-02-17",
    title: "Türk Medeni Kanunu",
    text: "Tek eşliliği esas aldı; kadınlara miras, boşanma ve tanıklıkta erkeklerle eşit haklar tanıdı."
  },
  {
    id: "ceza-ticaret",
    category: "hukuk",
    date: "1926",
    iso: "1926",
    title: "Ceza ve ticaret kanunları",
    text: "Ceza ve ticaret hukukunda çağdaş kanunlar kabul edildi."
  },
  {
    id: "belediye-secimleri",
    category: "hukuk",
    date: "3 Nisan 1930",
    iso: "1930-04-03",
    title: "Kadınlara belediye seçimlerinde seçme ve seçilme hakkı",
    text: "Belediye Kanunu ile kadınlar yerel seçimlerde oy kullanma ve aday olma hakkı kazandı."
  },
  {
    id: "milletvekili-secimleri",
    category: "hukuk",
    date: "5 Aralık 1934",
    iso: "1934-12-05",
    title: "Kadınlara milletvekili seçme ve seçilme hakkı",
    text: "1935'te toplanan V. Dönem Meclisi'nde 18 kadın milletvekili görev yaptı."
  },
  {
    id: "tevhid-i-tedrisat",
    category: "egitim",
    date: "3 Mart 1924",
    iso: "1924-03-03",
    title: "Tevhid-i Tedrisat Kanunu",
    text: "Bütün eğitim kurumları Maarif Vekâleti'ne bağlanarak eğitimde birlik sağlandı."
  },
  {
    id: "harf-devrimi",
    category: "egitim",
    date: "1 Kasım 1928",
    iso: "1928-11-01",
    title: "Harf Devrimi",
    text: "Latin alfabesine dayanan yeni Türk harfleri kabul edildi; okuma yazma seferberliği başladı."
  },
  {
    id: "millet-mektepleri",
    category: "egitim",
    date: "1 Ocak 1929",
    iso: "1929-01-01",
    title: "Millet Mektepleri",
    text: "Yetişkinlere yeni harflerle okuma yazma öğreten Millet Mektepleri açıldı."
  },
  {
    id: "turk-tarih-kurumu",
    category: "egitim",
    date: "12 Nisan 1931",
    iso: "1931-04-12",
    title: "Türk Tarih Kurumu",
    text: "Türk tarihini bilimsel yöntemlerle araştırmak amacıyla kuruldu."
  },
  {
    id: "turk-dil-kurumu",
    category: "egitim",
    date: "12 Temmuz 1932",
    iso: "1932-07-12",
    title: "Türk Dil Kurumu",
    text: "Türkçenin sadeleşmesi ve bilimsel olarak incelenmesi için kuruldu."
  },
  {
    id: "universite-reformu",
    category: "egitim",
    date: "1933",
    iso: "1933",
    title: "Üniversite Reformu",
    text: "Darülfünun kapatılarak yerine çağdaş bir yapıyla İstanbul Üniversitesi kuruldu."
  },
  {
    id: "sapka",
    category: "toplum",
    date: "25 Kasım 1925",
    iso: "1925-11-25",
    title: "Şapka Kanunu",
    text: "Kılık kıyafette çağdaşlaşmanın simgesi oldu."
  },
  {
    id: "tekke-zaviye",
    category: "toplum",
    date: "30 Kasım 1925",
    iso: "1925-11-30",
    title: "Tekke ve zaviyelerin kapatılması",
    text: "Tekke, zaviye ve türbeler kapatıldı."
  },
  {
    id: "takvim-saat",
    category: "toplum",
    date: "26 Aralık 1925",
    iso: "1925-12-26",
    title: "Uluslararası takvim ve saat",
    text: "Miladi takvim ve uluslararası saat sistemi kabul edildi; 1 Ocak 1926'dan itibaren uygulandı."
  },
  {
    id: "olculer",
    category: "toplum",
    date: "26 Mart 1931",
    iso: "1931-03-26",
    title: "Ölçüler Kanunu",
    text: "Metre, kilogram ve litre esasına dayanan uluslararası ölçü sistemine geçildi."
  },
  {
    id: "soyadi",
    category: "toplum",
    date: "21 Haziran 1934",
    iso: "1934-06-21",
    title: "Soyadı Kanunu",
    text: "Her Türk vatandaşının bir soyadı taşıması zorunlu hâle geldi."
  },
  {
    id: "lakap-unvan",
    category: "toplum",
    date: "26 Kasım 1934",
    iso: "1934-11-26",
    title: "Lakap ve unvanların kaldırılması",
    text: "Ağa, hacı, hafız, efendi, bey, paşa gibi lakap ve unvanlar kaldırıldı."
  },
  {
    id: "hafta-tatili",
    category: "toplum",
    date: "27 Mayıs 1935",
    iso: "1935-05-27",
    title: "Hafta tatilinin pazar günü olması",
    text: "Hafta tatili cumadan pazara alındı."
  },
  {
    id: "iktisat-kongresi",
    category: "ekonomi",
    date: "17 Şubat 1923",
    iso: "1923-02-17",
    title: "İzmir İktisat Kongresi",
    text: "Millî ekonominin ilkeleri belirlendi."
  },
  {
    id: "asar",
    category: "ekonomi",
    date: "17 Şubat 1925",
    iso: "1925-02-17",
    title: "Aşar vergisinin kaldırılması",
    text: "Köylü üzerinde ağır bir yük olan aşar vergisi kaldırıldı."
  },
  {
    id: "kabotaj",
    category: "ekonomi",
    date: "1 Temmuz 1926",
    iso: "1926-07-01",
    title: "Kabotaj Kanunu",
    text: "19 Nisan 1926'da kabul edilen kanun 1 Temmuz'da yürürlüğe girdi; Türk karasularında taşımacılık hakkı Türk gemilerine verildi. 1 Temmuz, Denizcilik ve Kabotaj Bayramı olarak kutlanır."
  },
  {
    id: "tesvik-i-sanayi",
    category: "ekonomi",
    date: "28 Mayıs 1927",
    iso: "1927-05-28",
    title: "Teşvik-i Sanayi Kanunu",
    text: "Sanayi yatırımlarını özendiren düzenlemeler getirildi."
  },
  {
    id: "merkez-bankasi",
    category: "ekonomi",
    date: "1930",
    iso: "1930",
    title: "Merkez Bankası",
    text: "Türkiye Cumhuriyet Merkez Bankası kuruldu; 1931'de faaliyete geçti."
  },
  {
    id: "sanayi-plani",
    category: "ekonomi",
    date: "1934",
    iso: "1934",
    title: "Birinci Beş Yıllık Sanayi Planı",
    text: "Sümerbank (1933) ve Etibank (1935) gibi kurumlarla devlet öncülüğünde sanayileşme hamlesi başladı."
  }
];

/** İnkılaplar bölümünün başındaki üç fotoğraf. */
export const REFORM_PHOTOS = [
  "harf-devrimi-1928",
  "kadinlar-1930",
  "kiz-lisesi-1933"
];

export const PRINCIPLES = [
  {
    id: "cumhuriyetcilik",
    number: "01",
    title: "Cumhuriyetçilik",
    text: "Egemenliğin kayıtsız şartsız millete ait olduğu, yöneticilerin seçimle belirlendiği yönetim anlayışı."
  },
  {
    id: "milliyetcilik",
    number: "02",
    title: "Milliyetçilik",
    text: "Ortak tarih, dil ve kültür bilinciyle millî birlik ve beraberliği, tam bağımsızlığı esas alan anlayış."
  },
  {
    id: "halkcilik",
    number: "03",
    title: "Halkçılık",
    text: "Hiçbir kişiye, aileye veya sınıfa ayrıcalık tanımayan; kanun önünde eşitliği ve halkın refahını esas alan anlayış."
  },
  {
    id: "devletcilik",
    number: "04",
    title: "Devletçilik",
    text: "Özel girişimin yetersiz kaldığı alanlarda devletin ekonomik kalkınmaya öncülük etmesi."
  },
  {
    id: "laiklik",
    number: "05",
    title: "Laiklik",
    text: "Din ve devlet işlerinin birbirinden ayrılması; din ve vicdan özgürlüğünün güvence altına alınması."
  },
  {
    id: "inkilapcilik",
    number: "06",
    title: "İnkılapçılık",
    text: "Çağdaşlaşma yolunda yapılan inkılapları koruma ve geliştirme kararlılığı."
  }
];

export const ADDRESS = {
  title: "Gençliğe Hitabe",
  source: "Nutuk",
  date: "20 Ekim 1927",
  paragraphs: [
    "Ey Türk gençliği! Birinci vazifen, Türk istiklâlini, Türk Cumhuriyetini, ilelebet muhafaza ve müdafaa etmektir.",
    "Mevcudiyetinin ve istikbalinin yegâne temeli budur. Bu temel, senin en kıymetli hazinendir. İstikbalde dahi, seni bu hazineden mahrum etmek isteyecek dahilî ve haricî bedhahların olacaktır. Bir gün, istiklâl ve cumhuriyeti müdafaa mecburiyetine düşersen, vazifeye atılmak için, içinde bulunacağın vaziyetin imkân ve şeraitini düşünmeyeceksin! Bu imkân ve şerait, çok namüsait bir mahiyette tezahür edebilir. İstiklâl ve cumhuriyetine kastedecek düşmanlar, bütün dünyada emsali görülmemiş bir galibiyetin mümessili olabilirler. Cebren ve hile ile aziz vatanın bütün kaleleri zapt edilmiş, bütün tersanelerine girilmiş, bütün orduları dağıtılmış ve memleketin her köşesi bilfiil işgal edilmiş olabilir. Bütün bu şeraitten daha elîm ve daha vahim olmak üzere, memleketin dahilinde iktidara sahip olanlar gaflet ve dalâlet ve hattâ hıyanet içinde bulunabilirler. Hattâ bu iktidar sahipleri şahsî menfaatlerini, müstevlilerin siyasî emelleriyle tevhit edebilirler. Millet, fakr u zaruret içinde harap ve bîtap düşmüş olabilir.",
    "Ey Türk istikbalinin evlâdı! İşte, bu ahval ve şerait içinde dahi vazifen; Türk istiklâl ve cumhuriyetini kurtarmaktır! Muhtaç olduğun kudret, damarlarındaki asil kanda mevcuttur!"
  ],
  note: "Metin, Nutuk'taki özgün söyleyişiyle verilmiştir."
};

export const QUOTES = [
  {
    id: "egemenlik",
    topic: "Egemenlik",
    text: "Egemenlik kayıtsız şartsız milletindir.",
    source: "1921 Teşkilât-ı Esasiye Kanunu, 1. madde (günümüz Türkçesiyle)",
    date: "20 Ocak 1921"
  },
  {
    id: "ariburnu",
    topic: "Arıburnu",
    text: "Ben size taarruzu emretmiyorum, ölmeyi emrediyorum.",
    source: "57. Alay'a emri, Arıburnu",
    date: "25 Nisan 1915"
  },
  {
    id: "amasya",
    topic: "Amasya Genelgesi",
    text: "Milletin istiklalini yine milletin azim ve kararı kurtaracaktır.",
    source: "Amasya Genelgesi",
    date: "22 Haziran 1919"
  },
  {
    id: "inonu",
    topic: "II. İnönü",
    text: "Siz orada yalnız düşmanı değil, milletin makûs talihini de yendiniz.",
    source: "II. İnönü Zaferi üzerine İsmet Paşa'ya telgrafı",
    date: "1 Nisan 1921"
  },
  {
    id: "sathi-mudafaa",
    topic: "Sakarya",
    text: "Hattı müdafaa yoktur, sathı müdafaa vardır. O satıh bütün vatandır.",
    source: "Sakarya Meydan Muharebesi (Nutuk)",
    date: "1921"
  },
  {
    id: "akdeniz",
    topic: "Büyük Taarruz",
    text: "Ordular! İlk hedefiniz Akdeniz'dir. İleri!",
    source: "Büyük Taarruz'un ardından orduya emri",
    date: "1 Eylül 1922"
  },
  {
    id: "ilim",
    topic: "İlim",
    text: "Dünyada her şey için, medeniyet için, hayat için, muvaffakiyet için en hakiki mürşit ilimdir, fendir.",
    source: "Samsun'da öğretmenlerle konuşması",
    date: "22 Eylül 1924"
  },
  {
    id: "payidar",
    topic: "Cumhuriyet",
    text: "Benim naçiz vücudum elbet bir gün toprak olacaktır, fakat Türkiye Cumhuriyeti ilelebet payidar kalacaktır.",
    source: "İzmir suikast girişiminin ardından yaptığı açıklama",
    date: "1926"
  },
  {
    id: "genclige-hitabe",
    topic: "Gençliğe Hitabe",
    text: "Ey Türk gençliği! Birinci vazifen, Türk istiklalini, Türk Cumhuriyetini, ilelebet muhafaza ve müdafaa etmektir.",
    source: "Gençliğe Hitabe (Nutuk)",
    date: "20 Ekim 1927"
  },
  {
    id: "yurtta-sulh",
    topic: "Barış",
    text: "Yurtta sulh, cihanda sulh.",
    source: "Cumhuriyet Halk Fırkası seçim beyannamesi",
    date: "20 Nisan 1931"
  },
  {
    id: "muasir-medeniyet",
    topic: "Muasır medeniyet",
    text: "Millî kültürümüzü muasır medeniyet seviyesinin üstüne çıkaracağız.",
    source: "Onuncu Yıl Nutku",
    date: "29 Ekim 1933"
  },
  {
    id: "ne-mutlu",
    topic: "Onuncu Yıl Nutku",
    text: "Ne mutlu Türküm diyene!",
    source: "Onuncu Yıl Nutku",
    date: "29 Ekim 1933"
  }
];

export const WORKS = [
  {
    id: "nutuk",
    title: "Nutuk",
    year: "1927",
    imageId: "nutuk-kapak-1927",
    text: "15–20 Ekim 1927'de Cumhuriyet Halk Fırkası İkinci Büyük Kongresi'nde altı gün boyunca okuduğu, 1919–1927 dönemini belgelerle anlattığı büyük söylev. Sonunda Gençliğe Hitabe yer alır."
  },
  {
    id: "takimin-muharebe-talimi",
    title: "Takımın Muharebe Talimi",
    year: "1908",
    text: "Almancadan çevirdiği askerî eğitim kitabı."
  },
  {
    id: "cumali-ordugahi",
    title: "Cumalı Ordugâhı",
    year: "1909",
    text: "Süvari bölük, alay ve tugay talim ve manevralarını anlattığı askerî eser."
  },
  {
    id: "taktik-tatbikat-gezisi",
    title: "Taktik Tatbikat Gezisi",
    year: "1911",
    text: "Subayların taktik eğitimi için hazırladığı tatbikat gezisi notları."
  },
  {
    id: "zabit-ve-kumandan",
    title: "Zabit ve Kumandan ile Hasbıhal",
    year: "1918",
    text: "Sofya'da askerî ataşeyken yazdığı ve 1918'de yayımlanan; subaylık ve komutanlık üzerine düşüncelerini paylaştığı eser."
  },
  {
    id: "medeni-bilgiler",
    title: "Medenî Bilgiler",
    year: "1930",
    text: "Devlet, millet, vatandaşlık ve demokrasi kavramlarını ele alan yurttaşlık kitabı. Atatürk'ün kaleme aldığı bölümler Afet İnan'ın adıyla yayımlandı."
  },
  {
    id: "geometri",
    title: "Geometri",
    year: "1937",
    text: "Açı, üçgen, çap, yarıçap, kenar, köşegen gibi bugün kullandığımız pek çok geometri terimini Türkçeye kazandıran ders kitabı. İlk baskısı yazar adı belirtilmeden yayımlandı."
  }
];

export const ANITKABIR = {
  imageId: "anitkabir",
  intro:
    "Anıtkabir, Atatürk'ün ebedî istirahatgâhıdır. Ankara'da, eski adı Rasattepe olan Anıttepe'de yükselir; Türk milletinin Atatürk'e duyduğu saygının ve minnetin simgesidir.",
  facts: [
    { id: "mimarlar", label: "Mimarlar", value: "Emin Onat ve Orhan Arda" },
    { id: "yarisma", label: "Proje yarışması", value: "1941 – 1942" },
    { id: "insaat", label: "İnşaat", value: "9 Ekim 1944 – 1 Eylül 1953" },
    { id: "nakil", label: "Naaşın nakli", value: "10 Kasım 1953" },
    { id: "konum", label: "Konum", value: "Anıttepe, Çankaya / Ankara" }
  ],
  parts: [
    {
      id: "aslanli-yol",
      name: "Aslanlı Yol",
      text: "Anıtkabir'e giriş yolu; iki yanında 24 aslan heykeli yer alır."
    },
    {
      id: "toren-meydani",
      name: "Tören Meydanı",
      text: "Resmî törenlerin yapıldığı, 15.000 kişi alabilen geniş meydan."
    },
    {
      id: "seref-holu",
      name: "Şeref Holü",
      imageId: "anitkabir-seref-holu",
      text: "40 tonluk tek parça mermerden sembolik lahdin bulunduğu bölüm; asıl mezar odası bunun hemen altındadır."
    },
    {
      id: "muze",
      name: "Atatürk ve Kurtuluş Savaşı Müzesi",
      text: "Atatürk'ün kişisel eşyaları ve Kurtuluş Savaşı'nı anlatan panoramalar sergilenir."
    }
  ],
  note: "Her yıl 10 Kasım'da saat 09.05'te Türkiye genelinde saygı duruşunda bulunulur; Anıtkabir'de resmî anma töreni düzenlenir.",
  link: {
    label: "Anıtkabir Komutanlığı resmî sitesi",
    url: "https://www.anitkabir.tsk.tr"
  }
};

export const SOURCES = [
  {
    id: "nutuk",
    author: "Mustafa Kemal Atatürk",
    title: "Nutuk",
    detail: "1927"
  },
  {
    id: "soylev-ve-demecler",
    author: "Mustafa Kemal Atatürk",
    title: "Atatürk'ün Söylev ve Demeçleri",
    detail: "Türk İnkılap Tarihi Enstitüsü yayını"
  },
  {
    id: "tek-adam",
    author: "Şevket Süreyya Aydemir",
    title: "Tek Adam: Mustafa Kemal",
    detail: "3 cilt, 1963 – 1965"
  },
  {
    id: "mango",
    author: "Andrew Mango",
    title: "Atatürk",
    detail: "1999"
  },
  {
    id: "kinross",
    author: "Lord Kinross",
    title: "Atatürk: Bir Milletin Yeniden Doğuşu",
    detail: "Özgün baskı 1964"
  },
  {
    id: "atam",
    author: "Atatürk Araştırma Merkezi",
    title: "atam.gov.tr",
    detail: "Atatürk Kültür, Dil ve Tarih Yüksek Kurumu",
    url: "https://atam.gov.tr"
  },
  {
    id: "anitkabir",
    author: "Anıtkabir Komutanlığı",
    title: "anitkabir.tsk.tr",
    detail: "Resmî site",
    url: "https://www.anitkabir.tsk.tr"
  },
  {
    id: "tbmm",
    author: "Türkiye Büyük Millet Meclisi",
    title: "tbmm.gov.tr",
    detail: "Meclis tarihi ve belgeler",
    url: "https://www.tbmm.gov.tr"
  }
];

/** Galeri bölümünde gösterilen fotoğraflar (IMAGES kimlikleri). */
export const GALLERY = [
  "ghazi-1920ler",
  "kalpakli-1922",
  "portre-uniforma-1930",
  "harbiye-1905",
  "derne-1912",
  "canakkale-1915",
  "erzurum-1919",
  "sakarya-1921",
  "kocatepe-1922",
  "tbmm-1921",
  "onuncu-yil-1933",
  "ulku-1937"
];

/**
 * Sitedeki bütün fotoğrafların künyesi. Dosyalar AtaturkSergi statik kaynağının
 * gorseller/ klasöründedir; width/height gerçek piksel boyutlarıdır.
 */
export const IMAGES = [
  {
    id: "portre-1930lar",
    file: "portre-1930lar.jpg",
    width: 1200,
    height: 1802,
    alt: "Mustafa Kemal Atatürk'ün siyah-beyaz portresi: koyu takım elbise, beyaz gömlek ve puantiyeli papyon; bakışları hafifçe yana dönük.",
    caption: "Mustafa Kemal Atatürk, 1925–1938 arası",
    author: "Bilinmeyen fotoğrafçı",
    source: "Nationaal Archief",
    license: "Kamu malı",
    url: "https://commons.wikimedia.org/wiki/File:Portret_van_de_Turkse_leider_Mustafa_Kemal_Ataturk_(Atat%C3%BCrk_Kemal_Pascha)_(1881-1938)_in_westers_(2x3_cropped).jpg"
  },
  {
    id: "portre-uniforma-1930",
    file: "portre-uniforma-1930.jpg",
    width: 1000,
    height: 1309,
    alt: "Askerî üniformalı, madalyalı Mustafa Kemal'in yarım boy portresi.",
    caption:
      "Askerî üniformalı portre; The New York Times Magazine'in 9 Mart 1930 sayısında yayımlandı.",
    author: "SKS News",
    source: "The New York Times Magazine",
    license: "Kamu malı",
    url: "https://commons.wikimedia.org/wiki/File:Portrait_photograph_of_Mustafa_Kemal_in_military_uniform_1930.jpg"
  },
  {
    id: "selanik-dogum-evi",
    file: "selanik-dogum-evi.jpg",
    width: 1000,
    height: 1520,
    alt: "Selanik'te, Atatürk'ün doğduğu pembe cepheli üç katlı ev.",
    caption:
      "Atatürk'ün Selanik'te doğduğu ev; bugün müze olarak ziyaret ediliyor (2021).",
    author: "Ymblanter",
    source: "Wikimedia Commons",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    url: "https://commons.wikimedia.org/wiki/File:Thessaloniki_Atat%C3%BCrk%27s_House_Museum_from_the_south.jpg"
  },
  {
    id: "harbiye-1905",
    file: "harbiye-1905.jpg",
    width: 800,
    height: 1632,
    alt: "Fesli, kılıçlı üniformasıyla ayakta duran genç subay Mustafa Kemal.",
    caption: "Harp Akademisi'ni kurmay yüzbaşı olarak bitirdiği 1905 yılında.",
    author: "Bilinmeyen fotoğrafçı",
    source: "Millî Kütüphane",
    license: "Kamu malı",
    url: "https://commons.wikimedia.org/wiki/File:Atat%C3%BCrk_as_a_alumni_of_Ottoman_Military_Academy,_1905.jpg"
  },
  {
    id: "derne-1912",
    file: "derne-1912.jpg",
    width: 1025,
    height: 789,
    alt: "Derne'de açık havada, bir kısmı oturan bir kısmı ayakta duran subaylar ve Kızılay heyeti üyeleri.",
    caption: "Derne Komutanı Mustafa Kemal, Kızılay heyetiyle birlikte (1912).",
    author: "Bilinmeyen fotoğrafçı",
    source: "Türk Silahlı Kuvvetleri Tarihi (Genelkurmay, 1981)",
    license: "Kamu malı",
    url: "https://commons.wikimedia.org/wiki/File:Derne%27de_K%C4%B1z%C4%B1lay_Heyeti.png"
  },
  {
    id: "canakkale-1915",
    file: "canakkale-1915.jpg",
    width: 785,
    height: 1011,
    alt: "Üniformalı Mustafa Kemal Bey, ağaçlık bir yamaçta ayakta duruyor.",
    caption: "Mustafa Kemal Bey, Çanakkale Cephesi'nde (1915).",
    author: "Bilinmeyen fotoğrafçı",
    source: "Genelkurmay Başkanlığı",
    license: "Kamu malı",
    url: "https://commons.wikimedia.org/wiki/File:Mustafa_Kemal_in_Gallipoli.jpg"
  },
  {
    id: "servet-i-funun-1916",
    file: "servet-i-funun-1916.jpg",
    width: 1400,
    height: 1083,
    alt: "Dürbünlü ve üniformalı altı subay yan yana ayakta; aralarında Mustafa Kemal.",
    caption:
      "Servet-i Fünun dergisinin 6 Ocak 1916 tarihli sayısında Anafartalar'daki Mustafa Kemal ve silah arkadaşları.",
    author: "Servet-i Fünun",
    source: "GasteArsivi.com",
    license: "Kamu malı",
    url: "https://commons.wikimedia.org/wiki/File:Serveti_funun-1916-01-06-1_Anafartalar_Mustafa_Kemal.jpg"
  },
  {
    id: "bandirma-vapuru",
    file: "bandirma-vapuru.jpg",
    width: 1400,
    height: 1050,
    alt: "Samsun'da Türk bayraklarıyla çevrili bir parkta sergilenen Bandırma Vapuru'nun birebir kopyası.",
    caption:
      "Samsun'daki Bandırma Vapuru Gemi Müzesi'nde vapurun birebir kopyası (2014).",
    author: "Sinan Şahin",
    source: "Panoramio / Wikimedia Commons",
    license: "CC BY 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by/3.0/",
    url: "https://commons.wikimedia.org/wiki/File:Band%C4%B1rma_Vapuru..._-_panoramio.jpg"
  },
  {
    id: "sivas-1919",
    file: "sivas-1919.jpg",
    width: 1400,
    height: 1087,
    alt: "Mustafa Kemal Paşa ve Heyet-i Temsiliye üyeleri, Sivas'ta toplu fotoğrafta.",
    caption:
      "Mustafa Kemal Paşa ve Heyet-i Temsiliye üyeleri, Sivas, Eylül 1919.",
    author: "Bilinmeyen fotoğrafçı",
    source: "Library of Congress",
    license: "Kamu malı",
    url: "https://commons.wikimedia.org/wiki/File:Mustapha_Kemal_Pasha_%26_members_of_his_Nationalist_Committee,_Sivas,_1919.jpg"
  },
  {
    id: "erzurum-1919",
    file: "erzurum-1919.jpg",
    width: 844,
    height: 724,
    alt: "Kalpaklı Mustafa Kemal Paşa, Erzurum'da bir masa başında arkadaşlarıyla birlikte.",
    caption: "Mustafa Kemal Paşa, Erzurum, 5 Temmuz 1919.",
    author: "Bilinmeyen fotoğrafçı",
    source: "Wikimedia Commons",
    license: "Kamu malı",
    url: "https://commons.wikimedia.org/wiki/File:Mustafa_Kemal_Pa%C5%9Fa,_Erzurum,_5_Temmuz_1919.png"
  },
  {
    id: "tbmm-1921",
    file: "tbmm-1921.jpg",
    width: 1400,
    height: 1056,
    alt: "Türkiye Büyük Millet Meclisi'nin kalabalık salonunda kürsüde konuşan Mustafa Kemal Paşa.",
    caption:
      "Mustafa Kemal Paşa, Türkiye Büyük Millet Meclisi'nde, 1 Mart 1921.",
    author: "Esad Nedim",
    source: "TBMM Arşivi",
    license: "Kamu malı",
    url: "https://commons.wikimedia.org/wiki/File:Mustafa_Kemal_Pasha_in_the_Turkish_Grand_National_Assembly,_1_March_1921.jpg"
  },
  {
    id: "sakarya-1921",
    file: "sakarya-1921.jpg",
    width: 957,
    height: 654,
    alt: "Mustafa Kemal Paşa, Ankara'da cepheye hareket etmeden önce askerler arasında yürürken.",
    caption:
      "Sakarya Meydan Muharebesi öncesinde cepheye hareket ederken, Ankara, 12 Ağustos 1921.",
    author: "Bilinmeyen fotoğrafçı",
    source: "Wikimedia Commons",
    license: "Kamu malı",
    url: "https://commons.wikimedia.org/wiki/File:Atat%C3%BCrk_Sakarya_Muharebesi_%C3%B6ncesinde_cepheye_hareket_ederken,_Ankara,_12_A%C4%9Fustos_1921.png"
  },
  {
    id: "kocatepe-1922",
    file: "kocatepe-1922.jpg",
    width: 1200,
    height: 799,
    alt: "Kalpaklı ve üniformalı Mustafa Kemal Paşa, kayalık bir tepede başı öne eğik, düşünceli yürüyor.",
    caption: "Kocatepe'de, Büyük Taarruz günlerinde (Ağustos 1922).",
    author: "Bilinmeyen fotoğrafçı",
    source: "Basın-Yayın ve Enformasyon Genel Müdürlüğü",
    license: "Kamu malı",
    url: "https://commons.wikimedia.org/wiki/File:Kocatepe1922.jpg"
  },
  {
    id: "kalpakli-1922",
    file: "kalpakli-1922.jpg",
    width: 1100,
    height: 1527,
    alt: "Kalpaklı ve üniformalı Mustafa Kemal Paşa'nın yakın plan portresi.",
    caption: "Kalpaklı Mustafa Kemal Paşa, 1922.",
    author: "Agence Meurisse",
    source: "Bibliothèque nationale de France",
    license: "Kamu malı",
    url: "https://commons.wikimedia.org/wiki/File:Mustapha_Kemal_g%C3%A9n%C3%A9ralissime_des_arm%C3%A9es_K%C3%A9malistes_(gros_plan)_-_btv1b9053984d.jpg"
  },
  {
    id: "harf-devrimi-1928",
    file: "harf-devrimi-1928.jpg",
    width: 1000,
    height: 1369,
    alt: "Mustafa Kemal, kara tahta önünde yeni Türk harflerini gösterirken.",
    caption: "Yeni Türk harflerini halka tanıtırken, 20 Eylül 1928.",
    author: "Bilinmeyen fotoğrafçı",
    source: "T.C. Cumhurbaşkanlığı",
    license: "Kamu malı",
    url: "https://commons.wikimedia.org/wiki/File:Mustafa_Kemal_harf_devriminde.jpg"
  },
  {
    id: "kadinlar-1930",
    file: "kadinlar-1930.jpg",
    width: 1000,
    height: 1365,
    alt: "İstanbul'da Yeni Cami önündeki meydanda pankartlarla toplanan kalabalık bir kadın topluluğu.",
    caption:
      "İstanbul'da Yeni Cami önünde kadınların mitingi; kadınlara belediye seçimlerinde oy hakkı tanınmasının ardından (1930).",
    author: "Agence Meurisse",
    source: "Bibliothèque nationale de France",
    license: "Kamu malı",
    url: "https://commons.wikimedia.org/wiki/File:Place_Yeni_Jami_%C3%A0_Constantinople_-_meeting_de_femmes,_apr%C3%A8s_le_droit_de_vote_-_btv1b9047400z.jpg"
  },
  {
    id: "kiz-lisesi-1933",
    file: "kiz-lisesi-1933.jpg",
    width: 1400,
    height: 969,
    alt: "Atatürk ve Afet İnan, Ankara Kız Lisesi öğrencileri ve öğretmenleriyle toplu fotoğrafta.",
    caption: "Ankara Kız Lisesi'nde, Afet İnan ile, 24 Haziran 1933.",
    author: "Bilinmeyen fotoğrafçı",
    source: "T.C. Cumhurbaşkanlığı",
    license: "Kamu malı",
    url: "https://commons.wikimedia.org/wiki/File:Ataturk_Ankara_High_School_for_Girls.jpg"
  },
  {
    id: "onuncu-yil-1933",
    file: "onuncu-yil-1933.jpg",
    width: 1400,
    height: 990,
    alt: "Bayraklarla süslü tören kürsüsünde yan yana duran Fevzi Çakmak, Gazi Mustafa Kemal, Kâzım Özalp ve İsmet İnönü.",
    caption:
      "Cumhuriyetin 10. yıl dönümü kutlamaları, 29 Ekim 1933. Soldan: Fevzi Çakmak, Gazi Mustafa Kemal, Kâzım Özalp, İsmet İnönü.",
    author: "Bilinmeyen fotoğrafçı",
    source: "Yargıtay",
    license: "Kamu malı",
    url: "https://commons.wikimedia.org/wiki/File:10th_Anniversary_Speech.jpg"
  },
  {
    id: "nutuk-kapak-1927",
    file: "nutuk-kapak-1927.jpg",
    width: 900,
    height: 1163,
    alt: "Osmanlı harfleriyle basılmış Nutuk'un iç kapağı.",
    caption: "Nutuk'un 1927 baskısının iç kapağı.",
    creditPrefix: "Tarama",
    author: "Nutuk'un 1927 baskısı",
    source: "Internet Archive",
    license: "Kamu malı",
    url: "https://commons.wikimedia.org/wiki/File:Nutuk_i%C3%A7_kapak.jpg"
  },
  {
    id: "ghazi-1920ler",
    file: "ghazi-1920ler.jpg",
    width: 1000,
    height: 1355,
    alt: "Kalpaklı ve sivil giyimli Gazi Mustafa Kemal Paşa'nın portresi.",
    caption: "Gazi Mustafa Kemal Paşa, 1920'ler.",
    author: "Bain News Service",
    source: "Library of Congress",
    license: "Kamu malı",
    url: "https://commons.wikimedia.org/wiki/File:Ghazi_Moustapha_Kemal_Pasha_LCCN2014716853.jpg"
  },
  {
    id: "ulku-1937",
    file: "ulku-1937.jpg",
    width: 559,
    height: 720,
    alt: "Atatürk, şapkalı küçük Ülkü'nün yanında ayakta duruyor; arkada otomobiller ve görevliler.",
    caption: "Manevi kızı Ülkü ile Atatürk Orman Çiftliği'nde (1937).",
    author: "Bilinmeyen fotoğrafçı",
    source: "Wikimedia Commons",
    license: "Kamu malı",
    url: "https://commons.wikimedia.org/wiki/File:Atat%C3%BCrk_%C3%9Clk%C3%BC_ile_orman_%C3%A7iftli%C4%9Finde.jpg"
  },
  {
    id: "cenaze-1938",
    file: "cenaze-1938.jpg",
    width: 1400,
    height: 967,
    alt: "Bayrağa sarılı tabutu taşıyan atlı top arabası ve çevresindeki askerler, İstanbul.",
    caption:
      "Naaşının 19 Kasım 1938'de Dolmabahçe'den Sarayburnu'na uğurlanışı.",
    author: "Bilinmeyen fotoğrafçı",
    source: "SALT Araştırma, Ali Saim Ülgen Arşivi",
    license: "Bilinen telif kısıtlaması yok",
    url: "https://commons.wikimedia.org/wiki/File:Atat%C3%BCrk%27s_Funeral,_November_19,_1938._(16221077935).jpg"
  },
  {
    id: "anitkabir",
    file: "anitkabir.jpg",
    width: 1600,
    height: 1200,
    alt: "10 Kasım'da dev Türk bayraklarıyla donatılmış Anıtkabir Şeref Holü ve önünde bayraklarla toplanan kalabalık.",
    caption: "Anıtkabir, 10 Kasım 2018.",
    author: "Vikipolimer",
    source: "Wikimedia Commons",
    license: "CC0 1.0",
    licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
    url: "https://commons.wikimedia.org/wiki/File:Ataturk%27s_Mausoleum.jpg"
  },
  {
    id: "anitkabir-seref-holu",
    file: "anitkabir-seref-holu.jpg",
    width: 960,
    height: 1280,
    alt: "Tören Meydanı'ndan görülen kare sütunlu Şeref Holü ve merdivenlerdeki ziyaretçiler.",
    caption: "Tören Meydanı'ndan Şeref Holü (2022).",
    author: "Alena Belova (Exhibo)",
    source: "Wikimedia Commons",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    url: "https://commons.wikimedia.org/wiki/File:An%C4%B1tkabir_-_Hall_of_Honour_from_the_Ceremonial_Plaza.jpg"
  }
];

export const SIGNATURE = {
  file: "imza.svg",
  width: 572,
  height: 205,
  credit:
    "İmza: Mustafa Kemal Atatürk · Vektör: Ichwan Palongengi · Kamu malı · Wikimedia Commons",
  url: "https://commons.wikimedia.org/wiki/File:Signature_of_Mustafa_Kemal_Atat%C3%BCrk.svg"
};

/** AtaturkSergi statik kaynağındaki yazı tipleri. */
export const FONTS = [
  {
    id: "cormorant-garamond",
    name: "Cormorant Garamond",
    author: "Christian Thalmann / Cormorant Project Authors",
    license: "SIL Open Font License 1.1"
  },
  {
    id: "source-sans-3",
    name: "Source Sans 3",
    author: "Paul D. Hunt / Adobe",
    license: "SIL Open Font License 1.1"
  },
  {
    id: "jost",
    name: "Jost",
    author: "Owen Earl / The Jost Project Authors",
    license: "SIL Open Font License 1.1"
  }
];
