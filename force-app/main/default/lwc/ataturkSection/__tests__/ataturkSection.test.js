import { createElement } from "lwc";
import AtaturkSection from "c/ataturkSection";

function render(props = {}) {
  const element = createElement("c-ataturk-section", { is: AtaturkSection });
  Object.assign(element, props);
  document.body.appendChild(element);
  return element;
}

describe("c-ataturk-section", () => {
  afterEach(() => {
    while (document.body.firstChild) {
      document.body.removeChild(document.body.firstChild);
    }
  });

  it("bölüm adına göre üst başlığı, başlığı ve giriş metnini çizer", () => {
    const element = render({ name: "ilkeler", tone: "dark" });
    const root = element.shadowRoot;
    const heading = root.querySelector("h2");

    expect(heading.textContent).toBe("Atatürk İlkeleri");
    expect(root.querySelector(".section__eyebrow").textContent).toBeTruthy();
    expect(root.querySelector(".section__lead").textContent).toBeTruthy();
    expect(root.querySelector("section").className).toBe(
      "section section_dark"
    );
    expect(root.querySelector("section").getAttribute("aria-labelledby")).toBe(
      heading.id
    );
  });

  it("bilinmeyen tonda beyaz zemine döner", () => {
    const element = render({ name: "hayati", tone: "neon" });
    expect(element.shadowRoot.querySelector("section").className).toBe(
      "section section_white"
    );
  });

  it("bilinmeyen bölüm adında boş başlık çizer", () => {
    const element = render({ name: "yok" });
    expect(element.shadowRoot.querySelector("h2").textContent).toBe("");
  });

  it("focusHeading odağı bölüm başlığına taşır", () => {
    const element = render({ name: "sozler" });
    element.focusHeading();
    expect(element.shadowRoot.activeElement).toBe(
      element.shadowRoot.querySelector("h2")
    );
  });
});
