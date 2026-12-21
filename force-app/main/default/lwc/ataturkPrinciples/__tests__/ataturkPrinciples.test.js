import { createElement } from "lwc";
import AtaturkPrinciples from "c/ataturkPrinciples";
import { PRINCIPLES } from "c/ataturkData";

describe("c-ataturk-principles", () => {
  afterEach(() => {
    while (document.body.firstChild) {
      document.body.removeChild(document.body.firstChild);
    }
  });

  it("altı ilkeyi sıralı liste olarak gösterir", () => {
    const element = createElement("c-ataturk-principles", {
      is: AtaturkPrinciples
    });
    document.body.appendChild(element);
    const root = element.shadowRoot;
    const items = root.querySelectorAll("ol > li");

    expect(items).toHaveLength(6);
    expect(
      [...items].map((item) => item.querySelector("h3").textContent)
    ).toEqual(PRINCIPLES.map((principle) => principle.title));
    root
      .querySelectorAll(".principle__number")
      .forEach((number) =>
        expect(number.getAttribute("aria-hidden")).toBe("true")
      );
  });
});
