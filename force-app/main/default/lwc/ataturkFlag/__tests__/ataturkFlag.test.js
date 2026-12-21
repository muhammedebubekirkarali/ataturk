import { createElement } from "lwc";
import AtaturkFlag from "c/ataturkFlag";

function render(props = {}) {
  const element = createElement("c-ataturk-flag", { is: AtaturkFlag });
  Object.assign(element, props);
  document.body.appendChild(element);
  return element.shadowRoot.querySelector("svg");
}

describe("c-ataturk-flag", () => {
  afterEach(() => {
    while (document.body.firstChild) {
      document.body.removeChild(document.body.firstChild);
    }
  });

  it("etiket yoksa süs olarak yardımcı teknolojilerden gizlenir", () => {
    const svg = render();
    expect(svg.getAttribute("class")).toBe("flag");
    expect(svg.getAttribute("viewBox")).toBe("0 -30000 90000 60000");
    expect(svg.getAttribute("aria-hidden")).toBe("true");
    expect(svg.hasAttribute("role")).toBe(false);
    expect(svg.querySelectorAll("path")).toHaveLength(2);
  });

  it("etiket verilirse görsel olarak duyurulur", () => {
    const svg = render({ label: "Türk bayrağı" });
    expect(svg.getAttribute("role")).toBe("img");
    expect(svg.getAttribute("aria-label")).toBe("Türk bayrağı");
    expect(svg.hasAttribute("aria-hidden")).toBe(false);
  });

  it("amblem türünde yalnızca ay yıldızı çizer", () => {
    const svg = render({ variant: "emblem" });
    expect(svg.getAttribute("class")).toBe("flag flag_emblem");
    expect(svg.querySelectorAll("path")).toHaveLength(1);
  });
});
