import { createElement } from "lwc";
import AtaturkReforms from "c/ataturkReforms";
import { REFORM_CATEGORIES, REFORMS } from "c/ataturkData";
import { foldTurkish } from "c/ataturkHelpers";

const flushPromises = () => Promise.resolve();

describe("c-ataturk-reforms", () => {
  let root;

  beforeEach(() => {
    const element = createElement("c-ataturk-reforms", { is: AtaturkReforms });
    document.body.appendChild(element);
    root = element.shadowRoot;
  });

  afterEach(() => {
    while (document.body.firstChild) {
      document.body.removeChild(document.body.firstChild);
    }
  });

  const text = (node) => node.textContent.replace(/\s+/g, " ").trim();
  const cards = () => [...root.querySelectorAll(".reform")];
  const titles = () =>
    cards().map((card) => text(card.querySelector(".reform__title")));
  const countText = () => text(root.querySelector(".result-count"));
  const chip = (id) => root.querySelector(`.chip[data-id="${id}"]`);
  const input = () => root.querySelector("input");
  const chipCount = (id) =>
    Number(chip(id).querySelector(".chip__count").textContent.match(/\d+/)[0]);

  async function search(value) {
    input().value = value;
    input().dispatchEvent(new CustomEvent("input"));
    await flushPromises();
  }

  it("bütün inkılapları ve alan düğmelerini gösterir", () => {
    expect(cards()).toHaveLength(REFORMS.length);
    expect(countText()).toBe(`${REFORMS.length} inkılap gösteriliyor`);
    expect(root.querySelectorAll(".chip")).toHaveLength(
      REFORM_CATEGORIES.length + 1
    );
    expect(chip("tumu").getAttribute("aria-pressed")).toBe("true");
    expect(root.querySelector("label").getAttribute("for")).toBe(input().id);
  });

  it("alana göre filtreler", async () => {
    chip("egitim").click();
    await flushPromises();

    const expected = REFORMS.filter((reform) => reform.category === "egitim");
    expect(titles()).toEqual(expected.map((reform) => reform.title));
    expect(chip("egitim").getAttribute("aria-pressed")).toBe("true");
    expect(chip("tumu").getAttribute("aria-pressed")).toBe("false");
    cards().forEach((card) =>
      expect(text(card.querySelector(".badge"))).toBe("Eğitim ve kültür")
    );
  });

  it("Türkçe karakterlere duyarsız arar", async () => {
    await search("KADIN");

    expect(titles()).toEqual(
      expect.arrayContaining([
        "Kadınlara belediye seçimlerinde seçme ve seçilme hakkı",
        "Kadınlara milletvekili seçme ve seçilme hakkı"
      ])
    );
    cards().forEach((card) =>
      expect(foldTurkish(card.textContent)).toContain("kadin")
    );
    expect(countText()).toBe(`${cards().length} inkılap gösteriliyor`);
  });

  it("alan düğmelerindeki sayılar aramaya göre güncellenir", async () => {
    await search("kanun");

    expect(chipCount("tumu")).toBe(cards().length);
    expect(text(chip("tumu"))).toBe(`Tümü, ${cards().length} inkılap`);
    const sum = REFORM_CATEGORIES.reduce(
      (acc, category) => acc + chipCount(category.id),
      0
    );
    expect(sum).toBe(cards().length);
  });

  it("sonuç yoksa boş durumu gösterir ve filtreler temizlenebilir", async () => {
    chip("ekonomi").click();
    await search("harf");

    expect(cards()).toHaveLength(0);
    expect(countText()).toBe("Aramanızla eşleşen inkılap bulunamadı");
    const reset = root.querySelector(".empty .button");
    expect(text(reset)).toBe("Filtreleri temizle");

    reset.click();
    await flushPromises();

    expect(cards()).toHaveLength(REFORMS.length);
    expect(input().value).toBe("");
    expect(chip("tumu").getAttribute("aria-pressed")).toBe("true");
    expect(root.activeElement).toBe(input());
  });
});
