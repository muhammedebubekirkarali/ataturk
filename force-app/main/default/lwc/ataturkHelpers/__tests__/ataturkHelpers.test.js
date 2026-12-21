import {
  ALL,
  commemorationStatus,
  filterByEra,
  filterReforms,
  findAnniversaries,
  foldTurkish,
  formatCountdown,
  formatDayMonth,
  formatDaysUntil,
  formatIsoDate,
  observeReveal,
  padNumber,
  parseIsoDate,
  todayParts
} from "c/ataturkHelpers";

describe("foldTurkish", () => {
  it("Türkçe harf, büyük/küçük harf ve şapka farklarını yok sayar", () => {
    expect(foldTurkish("IŞIK")).toBe("isik");
    expect(foldTurkish("İstanbul")).toBe("istanbul");
    expect(foldTurkish("Çağdaş Güneş Ölçü")).toBe("cagdas gunes olcu");
    expect(foldTurkish("Millî Hâkimiyet")).toBe("milli hakimiyet");
  });

  it("boş değerleri boş metne çevirir", () => {
    expect(foldTurkish(undefined)).toBe("");
    expect(foldTurkish(null)).toBe("");
  });
});

describe("filterByEra", () => {
  const events = [
    { id: "a", era: "x" },
    { id: "b", era: "y" },
    { id: "c", era: "x" }
  ];

  it("tümü ya da boş seçimde bütün olayları döndürür", () => {
    expect(filterByEra(events, ALL)).toBe(events);
    expect(filterByEra(events, undefined)).toBe(events);
  });

  it("seçilen döneme ait olayları döndürür", () => {
    expect(filterByEra(events, "x").map((event) => event.id)).toEqual([
      "a",
      "c"
    ]);
  });
});

describe("filterReforms", () => {
  const reforms = [
    {
      id: "medeni",
      category: "hukuk",
      title: "Türk Medeni Kanunu",
      text: "Kadın ve erkek kanun önünde eşit sayıldı.",
      date: "17 Şubat 1926"
    },
    {
      id: "harf",
      category: "egitim",
      title: "Harf Devrimi",
      text: "Yeni Türk harfleri kabul edildi.",
      date: "1 Kasım 1928"
    }
  ];
  const ids = (list) => list.map((reform) => reform.id);

  it("alana göre süzer", () => {
    expect(ids(filterReforms(reforms, "egitim", ""))).toEqual(["harf"]);
    expect(ids(filterReforms(reforms, ALL, ""))).toEqual(["medeni", "harf"]);
  });

  it("Türkçe karakterlere duyarsız arar", () => {
    expect(ids(filterReforms(reforms, ALL, "kadin"))).toEqual(["medeni"]);
    expect(ids(filterReforms(reforms, ALL, "KADIN"))).toEqual(["medeni"]);
    expect(ids(filterReforms(reforms, ALL, "turk harfleri"))).toEqual(["harf"]);
  });

  it("tarih metninde de arar", () => {
    expect(ids(filterReforms(reforms, ALL, "1928"))).toEqual(["harf"]);
    expect(ids(filterReforms(reforms, ALL, "şubat"))).toEqual(["medeni"]);
  });

  it("alanı ve aramayı birlikte uygular", () => {
    expect(filterReforms(reforms, "hukuk", "harf")).toEqual([]);
  });

  it("yalnızca boşluktan oluşan aramayı yok sayar", () => {
    expect(filterReforms(reforms, ALL, "   ")).toHaveLength(2);
  });
});

describe("parseIsoDate", () => {
  it("tam tarihleri çözer", () => {
    expect(parseIsoDate("1919-05-19")).toEqual({
      year: 1919,
      month: 5,
      day: 19
    });
  });

  it("günü belli olmayan ya da geçersiz tarihlerde null döner", () => {
    expect(parseIsoDate("1916-08")).toBeNull();
    expect(parseIsoDate("1881")).toBeNull();
    expect(parseIsoDate("19 Mayıs 1919")).toBeNull();
    expect(parseIsoDate(undefined)).toBeNull();
  });
});

describe("formatIsoDate", () => {
  it("tarihi Türkçe yazar", () => {
    expect(formatIsoDate("1915-04-25")).toBe("25 Nisan 1915");
    expect(formatIsoDate("1919-05-09")).toBe("9 Mayıs 1919");
    expect(formatIsoDate("1916-08")).toBe("Ağustos 1916");
    expect(formatIsoDate("1881")).toBe("1881");
  });
});

describe("formatDayMonth ve todayParts", () => {
  it("gün ve ayı yazar", () => {
    expect(formatDayMonth({ month: 12, day: 21 })).toBe("21 Aralık");
  });

  it("yerel tarihi parçalarına ayırır", () => {
    expect(todayParts(new Date(2026, 11, 21, 23, 30))).toEqual({
      year: 2026,
      month: 12,
      day: 21
    });
  });
});

describe("findAnniversaries", () => {
  const events = [
    { id: "samsun", iso: "1919-05-19" },
    { id: "ankara", iso: "1919-12-27" },
    { id: "cumhuriyet", iso: "1923-10-29" },
    { id: "dogum", iso: "1881" },
    { id: "mus", iso: "1916-08" }
  ];
  const summary = (items) =>
    items.map(({ event, years, daysUntil }) => [event.id, years, daysUntil]);

  it("bugüne denk gelen yıl dönümünü ve sıradakini bulur", () => {
    const result = findAnniversaries(events, { year: 2026, month: 5, day: 19 });
    expect(summary(result.today)).toEqual([["samsun", 107, 0]]);
    expect(summary(result.upcoming)).toEqual([["cumhuriyet", 103, 163]]);
  });

  it("yaklaşan yıl dönümüne kalan günü hesaplar", () => {
    const result = findAnniversaries(events, {
      year: 2026,
      month: 12,
      day: 21
    });
    expect(result.today).toEqual([]);
    expect(summary(result.upcoming)).toEqual([["ankara", 107, 6]]);
  });

  it("bu yıl geçmiş tarihleri gelecek yıla taşır", () => {
    const result = findAnniversaries(events, {
      year: 2026,
      month: 12,
      day: 28
    });
    expect(summary(result.upcoming)).toEqual([["samsun", 108, 142]]);
  });

  it("aynı güne denk gelen bütün yaklaşan olayları döndürür", () => {
    const sameDay = [
      { id: "a", iso: "1920-04-23" },
      { id: "b", iso: "1921-04-23" }
    ];
    const result = findAnniversaries(sameDay, { year: 2026, month: 4, day: 1 });
    expect(summary(result.upcoming)).toEqual([
      ["a", 106, 22],
      ["b", 105, 22]
    ]);
  });

  it("olayın kendi yılını yıl dönümü saymaz", () => {
    const result = findAnniversaries([{ id: "x", iso: "2026-06-01" }], {
      year: 2026,
      month: 6,
      day: 1
    });
    expect(result).toEqual({ today: [], upcoming: [] });
  });
});

describe("formatDaysUntil", () => {
  it("yarını ve sonraki günleri yazar", () => {
    expect(formatDaysUntil(1)).toBe("Yarın");
    expect(formatDaysUntil(6)).toBe("6 gün sonra");
  });
});

describe("commemorationStatus", () => {
  it("bir sonraki 10 Kasım 09.05'e (TSİ) kalan süreyi hesaplar", () => {
    const status = commemorationStatus(new Date("2026-12-21T09:00:00Z"));
    expect(status.active).toBe(false);
    expect(status.target.toISOString()).toBe("2027-11-10T06:05:00.000Z");
    expect(status).toMatchObject({ days: 323, hours: 21, minutes: 5 });
  });

  it("saygı duruşu dakikasında etkin olur", () => {
    const status = commemorationStatus(new Date("2027-11-10T06:05:30Z"));
    expect(status.active).toBe(true);
    expect(status.target.toISOString()).toBe("2027-11-10T06:05:00.000Z");
  });

  it("dakika geçince bir sonraki yıla geçer", () => {
    const status = commemorationStatus(new Date("2027-11-10T06:06:00Z"));
    expect(status.active).toBe(false);
    expect(status.target.toISOString()).toBe("2028-11-10T06:05:00.000Z");
    expect(status).toMatchObject({ days: 365, hours: 23, minutes: 59 });
  });

  it("aynı gün saygı duruşundan önce kalan saati verir", () => {
    const status = commemorationStatus(new Date("2027-11-10T04:00:00Z"));
    expect(status).toMatchObject({
      active: false,
      days: 0,
      hours: 2,
      minutes: 5
    });
  });
});

describe("formatCountdown ve padNumber", () => {
  it("geri sayımı yazar", () => {
    expect(formatCountdown({ days: 323, hours: 21, minutes: 5 })).toBe(
      "323 gün 21 saat"
    );
    expect(formatCountdown({ days: 4, hours: 0, minutes: 30 })).toBe("4 gün");
    expect(formatCountdown({ days: 0, hours: 2, minutes: 5 })).toBe(
      "2 saat 5 dakika"
    );
    expect(formatCountdown({ days: 0, hours: 3, minutes: 0 })).toBe("3 saat");
    expect(formatCountdown({ days: 0, hours: 0, minutes: 8 })).toBe("8 dakika");
  });

  it("sayıları iki haneye tamamlar", () => {
    expect(padNumber(1)).toBe("01");
    expect(padNumber(12)).toBe("12");
  });
});

describe("observeReveal", () => {
  afterEach(() => {
    delete window.IntersectionObserver;
    delete window.matchMedia;
  });

  function makeRoot() {
    const root = document.createElement("div");
    ["a", "b", "c"].forEach((text, index) => {
      const paragraph = document.createElement("p");
      paragraph.textContent = text;
      if (index < 2) {
        paragraph.setAttribute("data-reveal", "");
      }
      root.appendChild(paragraph);
    });
    return root;
  }

  it("IntersectionObserver yoksa hiçbir şey yapmaz", () => {
    expect(observeReveal(makeRoot())).toBeNull();
  });

  it("hareket azaltılmak isteniyorsa hiçbir şey yapmaz", () => {
    window.IntersectionObserver = jest.fn();
    window.matchMedia = jest.fn().mockReturnValue({ matches: true });
    expect(observeReveal(makeRoot())).toBeNull();
    expect(window.IntersectionObserver).not.toHaveBeenCalled();
  });

  it("görünüme giren öğeleri işaretler ve bir daha izlemez", () => {
    let callback;
    const observer = {
      observe: jest.fn(),
      unobserve: jest.fn(),
      disconnect: jest.fn()
    };
    window.IntersectionObserver = jest.fn((cb) => {
      callback = cb;
      return observer;
    });
    const root = makeRoot();
    const stop = observeReveal(root);
    const [first, second] = root.querySelectorAll("[data-reveal]");

    expect(observer.observe).toHaveBeenCalledTimes(2);
    callback([
      { target: first, isIntersecting: true },
      { target: second, isIntersecting: false }
    ]);
    expect(first.hasAttribute("data-visible")).toBe(true);
    expect(second.hasAttribute("data-visible")).toBe(false);
    expect(observer.unobserve).toHaveBeenCalledWith(first);

    stop();
    expect(observer.disconnect).toHaveBeenCalled();
  });
});
