import { createElement } from "lwc";
import AtaturkQuotes from "c/ataturkQuotes";
import { QUOTES } from "c/ataturkData";

const flushPromises = () => Promise.resolve();

describe("c-ataturk-quotes", () => {
  let root;

  beforeEach(() => {
    const element = createElement("c-ataturk-quotes", { is: AtaturkQuotes });
    document.body.appendChild(element);
    root = element.shadowRoot;
  });

  afterEach(() => {
    while (document.body.firstChild) {
      document.body.removeChild(document.body.firstChild);
    }
  });

  const text = (node) => node.textContent.replace(/\s+/g, " ").trim();
  const quoteText = () => text(root.querySelector("blockquote"));
  const currentChips = () =>
    [...root.querySelectorAll('.chip[aria-current="true"]')].map(
      (chip) => chip.dataset.id
    );

  it("ilk sözü kaynağı ve sırasıyla gösterir", () => {
    const [first] = QUOTES;
    expect(quoteText()).toBe(first.text);
    expect(text(root.querySelector("figcaption"))).toBe(
      `${first.source}, ${first.date}`
    );
    expect(text(root.querySelector('.counter [aria-hidden="true"]'))).toBe(
      `1 / ${QUOTES.length}`
    );
    expect(text(root.querySelector(".counter .visually-hidden"))).toBe(
      `Toplam ${QUOTES.length} sözden 1.`
    );
    expect(currentChips()).toEqual([first.id]);
  });

  it("değişen söz ekran okuyuculara duyurulur", () => {
    const figure = root.querySelector("figure");
    expect(figure.getAttribute("aria-live")).toBe("polite");
    expect(figure.getAttribute("aria-atomic")).toBe("true");
  });

  it("sonraki ve önceki düğmeleri sözler arasında dolaşır ve başa sarar", async () => {
    root.querySelector(".control_next").click();
    await flushPromises();
    expect(quoteText()).toBe(QUOTES[1].text);

    root.querySelector(".control_previous").click();
    root.querySelector(".control_previous").click();
    await flushPromises();
    expect(quoteText()).toBe(QUOTES[QUOTES.length - 1].text);
    expect(currentChips()).toEqual([QUOTES[QUOTES.length - 1].id]);

    root.querySelector(".control_next").click();
    await flushPromises();
    expect(quoteText()).toBe(QUOTES[0].text);
  });

  it("düğmelerin erişilebilir adları var", () => {
    expect(text(root.querySelector(".control_previous"))).toBe("Önceki söz");
    expect(text(root.querySelector(".control_next"))).toBe("Sonraki söz");
  });

  it("konu düğmesi ilgili sözü gösterir", async () => {
    root.querySelector('.chip[data-id="yurtta-sulh"]').click();
    await flushPromises();

    expect(quoteText()).toBe("Yurtta sulh, cihanda sulh.");
    expect(currentChips()).toEqual(["yurtta-sulh"]);
    const position =
      QUOTES.findIndex((quote) => quote.id === "yurtta-sulh") + 1;
    expect(text(root.querySelector('.counter [aria-hidden="true"]'))).toBe(
      `${position} / ${QUOTES.length}`
    );
  });
});
