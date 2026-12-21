import { createElement } from "lwc";
import AtaturkWorks from "c/ataturkWorks";
import { WORKS } from "c/ataturkData";

describe("c-ataturk-works", () => {
  afterEach(() => {
    while (document.body.firstChild) {
      document.body.removeChild(document.body.firstChild);
    }
  });

  it("Nutuk'u öne çıkarır, diğer eserleri listeler", () => {
    const element = createElement("c-ataturk-works", { is: AtaturkWorks });
    document.body.appendChild(element);
    const root = element.shadowRoot;
    const featured = root.querySelector(".featured");

    expect(featured.querySelector("h3").textContent).toBe("Nutuk");
    expect(featured.getAttribute("aria-labelledby")).toBe(
      featured.querySelector("h3").id
    );
    expect(
      [...root.querySelectorAll(".work h3")].map((title) => title.textContent)
    ).toEqual(WORKS.slice(1).map((work) => work.title));
  });
});
