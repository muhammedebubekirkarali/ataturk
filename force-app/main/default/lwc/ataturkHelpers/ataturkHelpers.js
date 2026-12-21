/**
 * Atatürk tanıtım sitesi bileşenlerinin ortak yardımcı fonksiyonları.
 */

export const ALL = "tumu";

export const MONTHS = [
  "Ocak",
  "Şubat",
  "Mart",
  "Nisan",
  "Mayıs",
  "Haziran",
  "Temmuz",
  "Ağustos",
  "Eylül",
  "Ekim",
  "Kasım",
  "Aralık"
];

const DAY_MS = 24 * 60 * 60 * 1000;
const FOLD_MAP = {
  ç: "c",
  ğ: "g",
  ı: "i",
  ö: "o",
  ş: "s",
  ü: "u",
  â: "a",
  î: "i",
  û: "u"
};

/**
 * Türkçe büyük/küçük harf, nokta ve şapka farklarını yok sayan bir arama anahtarı üretir.
 * Örneğin "Işık", "IŞIK" ve "isik" aynı anahtara dönüşür.
 */
export function foldTurkish(value) {
  return String(value ?? "")
    .toLocaleLowerCase("tr-TR")
    .replace(/[çğıöşüâîû]/g, (char) => FOLD_MAP[char]);
}

export function filterByEra(events, eraId) {
  if (!eraId || eraId === ALL) {
    return events;
  }
  return events.filter((event) => event.era === eraId);
}

export function filterReforms(reforms, categoryId, query) {
  const needle = foldTurkish(query).trim();
  return reforms.filter((reform) => {
    if (categoryId && categoryId !== ALL && reform.category !== categoryId) {
      return false;
    }
    return (
      !needle ||
      foldTurkish(`${reform.title} ${reform.text} ${reform.date}`).includes(
        needle
      )
    );
  });
}

/** "YYYY-AA-GG" biçimindeki tarihi { year, month, day } nesnesine çevirir; geçersizse null döner. */
export function parseIsoDate(iso) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso ?? "");
  if (!match) {
    return null;
  }
  return {
    year: Number(match[1]),
    month: Number(match[2]),
    day: Number(match[3])
  };
}

/** "1915-04-25" → "25 Nisan 1915", "1916-08" → "Ağustos 1916", "1881" → "1881" */
export function formatIsoDate(iso) {
  const [year, month, day] = String(iso ?? "").split("-");
  const parts = [];
  if (day) {
    parts.push(String(Number(day)));
  }
  if (month) {
    parts.push(MONTHS[Number(month) - 1]);
  }
  parts.push(year);
  return parts.join(" ");
}

export function formatDayMonth({ month, day }) {
  return `${day} ${MONTHS[month - 1]}`;
}

export function todayParts(now = new Date()) {
  return {
    year: now.getFullYear(),
    month: now.getMonth() + 1,
    day: now.getDate()
  };
}

function dayNumber({ year, month, day }) {
  return Date.UTC(year, month - 1, day) / DAY_MS;
}

/**
 * Bugüne denk gelen ve sıradaki en yakın yıl dönümlerini bulur.
 * Yalnızca günü ve ayı belli olan olaylar hesaba katılır.
 *
 * @param {Array} events iso alanı olan olaylar
 * @param {{year: number, month: number, day: number}} today referans gün
 * @returns {{today: Array, upcoming: Array}} her öğe { event, years, daysUntil } içerir
 */
export function findAnniversaries(events, today) {
  const todayNumber = dayNumber(today);
  const anniversaries = [];
  events.forEach((event) => {
    const date = parseIsoDate(event.iso);
    if (!date) {
      return;
    }
    let year = today.year;
    let daysUntil =
      dayNumber({ year, month: date.month, day: date.day }) - todayNumber;
    if (daysUntil < 0) {
      year += 1;
      daysUntil =
        dayNumber({ year, month: date.month, day: date.day }) - todayNumber;
    }
    const years = year - date.year;
    if (years > 0) {
      anniversaries.push({ event, years, daysUntil });
    }
  });

  const future = anniversaries.filter((item) => item.daysUntil > 0);
  const nearest = Math.min(...future.map((item) => item.daysUntil));
  return {
    today: anniversaries.filter((item) => item.daysUntil === 0),
    upcoming: future.filter((item) => item.daysUntil === nearest)
  };
}

export function formatDaysUntil(days) {
  return days === 1 ? "Yarın" : `${days} gün sonra`;
}

export function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

/**
 * Kök içindeki [data-reveal] öğelerine görünüme girdiklerinde data-visible ekler.
 * Tarayıcı desteklemiyorsa ya da hareket azaltılmak isteniyorsa hiçbir şey yapmaz.
 *
 * @returns {Function|null} gözlemciyi kapatan fonksiyon; gözlemci kurulmadıysa null
 */
export function observeReveal(root, selector = "[data-reveal]") {
  if (typeof IntersectionObserver !== "function" || prefersReducedMotion()) {
    return null;
  }
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.setAttribute("data-visible", "");
          observer.unobserve(entry.target);
        }
      });
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.12 }
  );
  root
    .querySelectorAll(selector)
    .forEach((element) => observer.observe(element));
  return () => observer.disconnect();
}

// Türkiye saati yıl boyu UTC+3'tür; 10 Kasım 09.05 TSİ = 06.05 UTC
const COMMEMORATION = { month: 10, day: 10, hour: 6, minute: 5 };
const MINUTE_MS = 60 * 1000;

function commemorationAt(year) {
  const { month, day, hour, minute } = COMMEMORATION;
  return Date.UTC(year, month, day, hour, minute);
}

/**
 * Bir sonraki 10 Kasım 09.05 saygı duruşuna kalan süre.
 * Saygı duruşu dakikası içindeyken active true olur.
 */
export function commemorationStatus(now = new Date()) {
  const time = now.getTime();
  let target = commemorationAt(now.getUTCFullYear());
  if (time >= target + MINUTE_MS) {
    target = commemorationAt(now.getUTCFullYear() + 1);
  }
  const remaining = Math.max(0, target - time);
  const minutes = Math.ceil(remaining / MINUTE_MS);
  return {
    active: time >= target,
    target: new Date(target),
    days: Math.floor(minutes / (24 * 60)),
    hours: Math.floor((minutes % (24 * 60)) / 60),
    minutes: minutes % 60
  };
}

/** "323 gün 21 saat", "5 saat 12 dakika", "8 dakika" */
export function formatCountdown({ days, hours, minutes }) {
  if (days > 0) {
    return hours > 0 ? `${days} gün ${hours} saat` : `${days} gün`;
  }
  if (hours > 0) {
    return minutes > 0 ? `${hours} saat ${minutes} dakika` : `${hours} saat`;
  }
  return `${minutes} dakika`;
}

/** 1 → "01" */
export function padNumber(value) {
  return String(value).padStart(2, "0");
}
