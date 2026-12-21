import fs from "fs";
import path from "path";
import {
  ADDRESS,
  ANITKABIR,
  BATTLES,
  BIOGRAPHY,
  ERAS,
  GALLERY,
  HERO,
  IMAGES,
  INTRO,
  JOURNEY,
  JOURNEY_KINDS,
  KEY_FACTS,
  PARTS,
  PRINCIPLES,
  QUOTES,
  REFORM_CATEGORIES,
  REFORM_PHOTOS,
  REFORMS,
  SECTIONS,
  SOURCES,
  TIMELINE,
  WORKS
} from "c/ataturkData";
import { formatIsoDate } from "c/ataturkHelpers";
import { MAP_HEIGHT, MAP_POINTS, MAP_WIDTH } from "c/ataturkMapData";

const RESOURCE_DIR = path.resolve(
  __dirname,
  "../../../staticresources/AtaturkSergi"
);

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
  "ANITKABIR.parts": ANITKABIR.parts,
  PARTS,
  JOURNEY,
  JOURNEY_KINDS,
  IMAGES
};

describe("ataturkData", () => {
  it.each(Object.entries(COLLECTIONS))(
    "%s kimlikleri benzersiz ve biçimi doğru",
    (name, items) => {
      expect(items.length).toBeGreaterThan(0);
      const ids = items.map((item) => item.id);
      expect(new Set(ids).size).toBe(ids.length);
      ids.forEach((id) =>
        expect(id).toMatch(/^([a-z0-9]+(-[a-z0-9]+)*|[IVX]+)$/)
      );
    }
  );

  it("bölümler sayfa sırasında ve her biri bir kısma bağlı", () => {
    expect(SECTIONS.map((section) => section.id)).toEqual([
      "hayati",
      "kronoloji",
      "milli-mucadele",
      "komutan",
      "inkilaplar",
      "ilkeler",
      "hitabe",
      "sozler",
      "eserler",
      "galeri",
      "anitkabir",
      "kaynakca"
    ]);
    const partIds = PARTS.map((part) => part.id);
    expect(partIds).toEqual(["I", "II", "III", "IV", "V"]);
    SECTIONS.forEach((section) => expect(partIds).toContain(section.part));
    partIds.forEach((id) =>
      expect(SECTIONS.some((section) => section.part === id)).toBe(true)
    );
    // Kısımlar sayfada kesintisiz sırayla gelir
    const order = SECTIONS.map((section) => partIds.indexOf(section.part));
    expect([...order].sort((a, b) => a - b)).toEqual(order);
    SECTIONS.forEach((section) => {
      expect(section.label).toBeTruthy();
      expect(section.title).toBeTruthy();
      expect(section.lead).toBeTruthy();
    });
  });

  it("giriş bilgileri dolu", () => {
    expect(HERO.name).toBe("Mustafa Kemal Atatürk");
    expect(`${HERO.firstName} ${HERO.lastName}`).toBe(HERO.name);
    expect(HERO.motto).toBe("Egemenlik kayıtsız şartsız milletindir.");
    const sectionIds = SECTIONS.map((section) => section.id);
    HERO.actions.forEach((action) =>
      expect(sectionIds).toContain(action.target)
    );
  });

  describe("görseller", () => {
    const imageIds = IMAGES.map((image) => image.id);
    const referenced = [
      HERO.imageId,
      INTRO.imageId,
      ANITKABIR.imageId,
      ...BIOGRAPHY.map((chapter) => chapter.imageId),
      ...BATTLES.map((battle) => battle.imageId),
      ...JOURNEY.map((stop) => stop.imageId),
      ...WORKS.map((work) => work.imageId),
      ...ANITKABIR.parts.map((part) => part.imageId),
      ...REFORM_PHOTOS,
      ...GALLERY
    ].filter(Boolean);

    it("kullanılan her görselin künyesi var", () => {
      referenced.forEach((id) => expect(imageIds).toContain(id));
    });

    it("her künyeli görsel sitede kullanılıyor", () => {
      imageIds.forEach((id) => expect(referenced).toContain(id));
    });

    it.each(IMAGES.map((image) => [image.id, image]))(
      "%s künyesi eksiksiz ve dosyası statik kaynakta",
      (id, image) => {
        expect(image.file).toBe(`${id}.jpg`);
        ["alt", "caption", "author", "source", "license"].forEach((key) =>
          expect(image[key]).toBeTruthy()
        );
        expect(image.width).toBeGreaterThan(0);
        expect(image.height).toBeGreaterThan(0);
        expect(image.url).toMatch(
          /^https:\/\/commons\.wikimedia\.org\/wiki\/File:/
        );
        expect(
          fs.existsSync(path.join(RESOURCE_DIR, "gorseller", image.file))
        ).toBe(true);
      }
    );

    it("atıf gerektiren lisanslı görsellerin lisans bağlantısı var", () => {
      const attributed = IMAGES.filter((image) => /^CC BY/.test(image.license));
      expect(attributed.length).toBeGreaterThan(0);
      attributed.forEach((image) =>
        expect(image.licenseUrl).toMatch(/^https:\/\/creativecommons\.org\//)
      );
    });

    it("imza ve yazı tipi dosyaları statik kaynakta", () => {
      expect(fs.existsSync(path.join(RESOURCE_DIR, "imza.svg"))).toBe(true);
      const css = fs.readFileSync(
        path.join(RESOURCE_DIR, "fontlar", "fonts.css"),
        "utf8"
      );
      const files = [...css.matchAll(/url\('([^']+)'\)/g)].map((m) => m[1]);
      expect(files.length).toBeGreaterThan(0);
      files.forEach((file) =>
        expect(fs.existsSync(path.join(RESOURCE_DIR, "fontlar", file))).toBe(
          true
        )
      );
    });
  });

  describe("Millî Mücadele haritası", () => {
    it("her durağın haritada bir noktası var ve nokta harita içinde", () => {
      JOURNEY.forEach((stop) => {
        const point = MAP_POINTS[stop.id];
        expect(point).toBeDefined();
        expect(point.x).toBeGreaterThan(0);
        expect(point.x).toBeLessThan(MAP_WIDTH);
        expect(point.y).toBeGreaterThan(0);
        expect(point.y).toBeLessThan(MAP_HEIGHT);
      });
    });

    it("duraklar tanımlı türlerde, tarihleri tutarlı ve sıralı", () => {
      const kinds = JOURNEY_KINDS.map((kind) => kind.id);
      JOURNEY.forEach((stop) => {
        expect(kinds).toContain(stop.kind);
        expect(stop.date).toBe(formatIsoDate(stop.iso));
      });
      const isoDates = JOURNEY.map((stop) => stop.iso);
      expect([...isoDates].sort()).toEqual(isoDates);
    });
  });

  it("Gençliğe Hitabe tam metin olarak duruyor", () => {
    expect(ADDRESS.paragraphs).toHaveLength(3);
    expect(ADDRESS.paragraphs[0]).toMatch(/^Ey Türk gençliği! Birinci vazifen/);
    expect(ADDRESS.paragraphs[2]).toMatch(
      /Muhtaç olduğun kudret, damarlarındaki asil kanda mevcuttur!$/
    );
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
