import {
  ANITKABIR,
  BATTLES,
  BIOGRAPHY,
  ERAS,
  HERO,
  KEY_FACTS,
  PRINCIPLES,
  QUOTES,
  REFORM_CATEGORIES,
  REFORMS,
  SECTIONS,
  SOURCES,
  TIMELINE,
  WORKS
} from "c/ataturkData";
import { formatIsoDate } from "c/ataturkHelpers";

const COLLECTIONS = {
  SECTIONS,
  KEY_FACTS,
  BIOGRAPHY,
  ERAS,
  TIMELINE,
  BATTLES,
  REFORM_CATEGORIES,
  REFORMS,
  PRINCIPLES,
  QUOTES,
  WORKS,
  SOURCES,
  "ANITKABIR.facts": ANITKABIR.facts,
  "ANITKABIR.parts": ANITKABIR.parts
};

describe("ataturkData", () => {
  it.each(Object.entries(COLLECTIONS))(
    "%s kimlikleri benzersiz ve biçimi doğru",
    (name, items) => {
      expect(items.length).toBeGreaterThan(0);
      const ids = items.map((item) => item.id);
      expect(new Set(ids).size).toBe(ids.length);
      ids.forEach((id) => expect(id).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/));
    }
  );

  it("bölümler sayfa sırasında", () => {
    expect(SECTIONS.map((section) => section.id)).toEqual([
      "hayati",
      "kronoloji",
      "komutan",
      "inkilaplar",
      "ilkeler",
      "sozler",
      "eserler",
      "anitkabir",
      "kaynakca"
    ]);
    SECTIONS.forEach((section) => {
      expect(section.label).toBeTruthy();
      expect(section.title).toBeTruthy();
      expect(section.lead).toBeTruthy();
    });
  });

  it("giriş bilgileri dolu", () => {
    expect(HERO.name).toBe("Mustafa Kemal Atatürk");
    expect(HERO.motto).toBe("Egemenlik kayıtsız şartsız milletindir.");
  });

  it("her olay tanımlı bir döneme, her inkılap tanımlı bir alana ait", () => {
    const eraIds = ERAS.map((era) => era.id);
    const categoryIds = REFORM_CATEGORIES.map((category) => category.id);
    TIMELINE.forEach((event) => expect(eraIds).toContain(event.era));
    REFORMS.forEach((reform) => expect(categoryIds).toContain(reform.category));
    eraIds.forEach((id) =>
      expect(TIMELINE.some((event) => event.era === id)).toBe(true)
    );
    categoryIds.forEach((id) =>
      expect(REFORMS.some((reform) => reform.category === id)).toBe(true)
    );
  });

  it.each([
    ["TIMELINE", TIMELINE],
    ["REFORMS", REFORMS]
  ])("%s tarih metinleri ISO tarihlerle uyumlu", (name, items) => {
    items.forEach((item) => {
      expect(item.iso).toMatch(/^\d{4}(-\d{2}(-\d{2})?)?$/);
      expect(item.date).toBe(formatIsoDate(item.iso));
    });
  });

  it("kronoloji tarih sırasında", () => {
    const isoDates = TIMELINE.map((event) => event.iso);
    expect([...isoDates].sort()).toEqual(isoDates);
  });

  it("Nutuk'tan sonraki eserler yayım yılına göre sıralı", () => {
    expect(WORKS[0].id).toBe("nutuk");
    const years = WORKS.slice(1).map((work) => Number(work.year));
    expect([...years].sort((a, b) => a - b)).toEqual(years);
  });

  it("ilkeler 01'den 06'ya numaralı", () => {
    expect(PRINCIPLES.map((principle) => principle.number)).toEqual([
      "01",
      "02",
      "03",
      "04",
      "05",
      "06"
    ]);
  });

  it("her söz konu, kaynak ve tarih içerir", () => {
    QUOTES.forEach((quote) => {
      expect(quote.topic).toBeTruthy();
      expect(quote.text).toBeTruthy();
      expect(quote.source).toBeTruthy();
      expect(quote.date).toBeTruthy();
    });
  });

  it("dış bağlantılar https kullanır", () => {
    const urls = [
      ANITKABIR.link.url,
      ...SOURCES.filter((source) => source.url).map((source) => source.url)
    ];
    expect(urls.length).toBeGreaterThan(1);
    urls.forEach((url) => expect(url).toMatch(/^https:\/\/[a-z0-9.-]+/));
  });
});
