import { createElement } from "lwc";
import AtaturkSection from "c/ataturkSection";

function render(props = {}) {
  const element = createElement("c-ataturk-section", { is: AtaturkSection });
  Object.assign(element, props);
  document.body.appendChild(element);
  return element;
}

const text = (node) => node.textContent.replace(/\s+/g, " ").trim();

describe("c-ataturk-section", () => {
  afterEach(() => {
    while (document.body.firstChild) {
      document.body.removeChild(document.body.firstChild);
    }
  });

  it("kısmı, üst başlığı, başlığı ve giriş metnini çizer", () => {
    const element = render({ name: "ilkeler", tone: "night" });
    const root = element.shadowRoot;
    const heading = root.querySelector("h2");

    expect(text(heading)).toBe("Atatürk İlkeleri");
    expect(text(root.querySelector(".section__part"))).toBe("III · Cumhuriyet");
    expect(text(root.querySelector(".section__eyebrow"))).toBe("Altı ilke");
    expect(root.querySelector(".section__lead").textContent).toBeTruthy();
    expect(root.querySelector("section").className).toBe(
      "section section_night"
    );
    expect(root.querySelector("section").getAttribute("aria-labelledby")).toBe(
      heading.id
    );
  });

  it("bilinmeyen tonda kâğıt zemine döner", () => {
    const element = render({ name: "hayati", tone: "neon" });
    expect(element.shadowRoot.querySelector("section").className).toBe(
      "section section_paper"
    );
  });

  it("bilinmeyen bölüm adında boş başlık çizer", () => {
    const element = render({ name: "yok" });
    expect(text(element.shadowRoot.querySelector("h2"))).toBe("");
    expect(text(element.shadowRoot.querySelector(".section__part"))).toBe("");
  });

  it("focusHeading odağı bölüm başlığına taşır", () => {
    const element = render({ name: "sozler" });
    element.focusHeading();
    expect(element.shadowRoot.activeElement).toBe(
      element.shadowRoot.querySelector("h2")
    );
  });
});
