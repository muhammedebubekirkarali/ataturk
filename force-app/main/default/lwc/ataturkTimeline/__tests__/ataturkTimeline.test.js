import { createElement } from "lwc";
import AtaturkTimeline from "c/ataturkTimeline";
import { TIMELINE } from "c/ataturkData";
import { formatDayMonth, todayParts } from "c/ataturkHelpers";

const flushPromises = () => Promise.resolve();

function render(referenceDate) {
  const element = createElement("c-ataturk-timeline", { is: AtaturkTimeline });
  element.referenceDate = referenceDate;
  document.body.appendChild(element);
  return element.shadowRoot;
}

describe("c-ataturk-timeline", () => {
  afterEach(() => {
    while (document.body.firstChild) {
      document.body.removeChild(document.body.firstChild);
    }
  });

  const text = (node) => node.textContent.replace(/\s+/g, " ").trim();

  describe("Tarihte bugün", () => {
    it("bugüne denk gelen yıl dönümünü gösterir", () => {
      const root = render("2026-05-19");
      expect(text(root.querySelector(".today__title"))).toBe(
        "Tarihte bugün · 19 Mayıs"
      );
      const items = root.querySelectorAll(".today__item");
      expect(items).toHaveLength(1);
      expect(text(items[0].querySelector(".today__years"))).toBe(
        "107. yıl dönümü"
      );
      expect(text(items[0].querySelector(".today__event"))).toBe(
        "19 Mayıs 1919: Samsun'a çıkış"
      );
      expect(root.querySelector(".today__next-label")).toBeNull();
    });

    it("yıl dönümü yoksa sıradakini ve kalan günü gösterir", () => {
      const root = render("2026-12-21");
      expect(text(root.querySelector(".today__text"))).toBe(
        "Bugün kronolojideki bir olayın yıl dönümü değil."
      );
      expect(text(root.querySelector(".today__next-label"))).toBe(
        "Sıradaki yıl dönümü"
      );
      const items = root.querySelectorAll(".today__item");
      expect(items).toHaveLength(1);
      expect(text(items[0].querySelector(".today__years"))).toBe("6 gün sonra");
      expect(text(items[0].querySelector(".today__event"))).toBe(
        "27 Aralık 1919: Ankara'ya geliş (107. yıl dönümü)"
      );
    });

    it("ertesi güne denk gelen yıl dönümünü yarın olarak yazar", () => {
      const root = render("2026-12-26");
      expect(text(root.querySelector(".today__years"))).toBe("Yarın");
    });

    it("referans gün verilmezse bugünün tarihini kullanır", () => {
      const root = render(undefined);
      expect(text(root.querySelector(".today__title"))).toBe(
        `Tarihte bugün · ${formatDayMonth(todayParts())}`
      );
    });
  });

  describe("dönem filtresi", () => {
    const chips = (root) => [...root.querySelectorAll(".chip")];
    const pressedIds = (root) =>
      chips(root)
        .filter((chip) => chip.getAttribute("aria-pressed") === "true")
        .map((chip) => chip.dataset.id);

    it("başlangıçta bütün olayları gösterir", () => {
      const root = render("2026-12-21");
      expect(chips(root)).toHaveLength(6);
      expect(pressedIds(root)).toEqual(["tumu"]);
      expect(root.querySelectorAll(".event")).toHaveLength(TIMELINE.length);
      expect(text(root.querySelector(".result-count"))).toBe(
        `${TIMELINE.length} olay gösteriliyor`
      );
      expect(
        root.querySelector(".result-count").getAttribute("aria-live")
      ).toBe("polite");
    });

    it("olay tarihlerini makine okunur biçimde verir", () => {
      const root = render("2026-12-21");
      const times = [...root.querySelectorAll("time")];
      expect(times.map((time) => time.getAttribute("datetime"))).toEqual(
        TIMELINE.map((event) => event.iso)
      );
    });

    it("seçilen döneme göre filtreler", async () => {
      const root = render("2026-12-21");
      const expected = TIMELINE.filter(
        (event) => event.era === "milli-mucadele"
      );

      root.querySelector('.chip[data-id="milli-mucadele"]').click();
      await flushPromises();

      expect(pressedIds(root)).toEqual(["milli-mucadele"]);
      const titles = [...root.querySelectorAll(".event__title")].map(text);
      expect(titles).toEqual(expected.map((event) => event.title));
      expect(text(root.querySelector(".result-count"))).toBe(
        `Millî Mücadele döneminden ${expected.length} olay gösteriliyor`
      );
      root
        .querySelectorAll(".event .badge")
        .forEach((badge) => expect(text(badge)).toBe("Millî Mücadele"));
    });

    it("her düğmede o dönemdeki olay sayısı yazar", () => {
      const root = render("2026-12-21");
      const [all, ...eras] = chips(root);
      expect(text(all)).toBe(`Tümü, ${TIMELINE.length} olay`);
      const total = eras.reduce(
        (sum, chip) =>
          sum +
          Number(
            chip.querySelector(".chip__count").textContent.match(/\d+/)[0]
          ),
        0
      );
      expect(total).toBe(TIMELINE.length);
    });
  });
});
