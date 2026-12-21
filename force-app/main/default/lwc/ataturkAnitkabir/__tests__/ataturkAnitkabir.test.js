import { createElement } from "lwc";
import AtaturkAnitkabir from "c/ataturkAnitkabir";
import { ANITKABIR } from "c/ataturkData";

describe("c-ataturk-anitkabir", () => {
  afterEach(() => {
    while (document.body.firstChild) {
      document.body.removeChild(document.body.firstChild);
    }
  });

  it("genel bilgileri, bölümleri ve resmî bağlantıyı gösterir", () => {
    const element = createElement("c-ataturk-anitkabir", {
      is: AtaturkAnitkabir
    });
    document.body.appendChild(element);
    const root = element.shadowRoot;

    expect(root.querySelector(".intro").textContent).toBe(ANITKABIR.intro);
    expect(
      [...root.querySelectorAll("dt")].map((term) => term.textContent)
    ).toEqual(ANITKABIR.facts.map((fact) => fact.label));
    expect(
      [...root.querySelectorAll("dd")].map((value) => value.textContent)
    ).toEqual(ANITKABIR.facts.map((fact) => fact.value));
    expect(root.querySelectorAll(".part")).toHaveLength(ANITKABIR.parts.length);
    expect(root.querySelector(".note__text").textContent).toBe(ANITKABIR.note);

    const link = root.querySelector("a");
    expect(link.getAttribute("href")).toBe(ANITKABIR.link.url);
    expect(link.getAttribute("target")).toBe("_blank");
    expect(link.getAttribute("rel")).toBe("noopener noreferrer");
    expect(link.textContent.replace(/\s+/g, " ").trim()).toBe(
      `${ANITKABIR.link.label} (yeni sekmede açılır)`
    );
  });
});
