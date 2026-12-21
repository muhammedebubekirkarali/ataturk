import { createElement } from "lwc";
import AtaturkFigure from "c/ataturkFigure";
import { IMAGES } from "c/ataturkData";

const KOCATEPE = IMAGES.find((image) => image.id === "kocatepe-1922");
const text = (node) => node.textContent.replace(/\s+/g, " ").trim();

function render(props) {
  const element = createElement("c-ataturk-figure", { is: AtaturkFigure });
  Object.assign(element, props);
  document.body.appendChild(element);
  return element.shadowRoot;
}

describe("c-ataturk-figure", () => {
  afterEach(() => {
    while (document.body.firstChild) {
      document.body.removeChild(document.body.firstChild);
    }
  });

  it("görseli boyutları, alt metni ve künyesiyle çizer", () => {
    const root = render({ imageId: "kocatepe-1922" });
    const img = root.querySelector("img");

    expect(img.getAttribute("src")).toBe(
      "AtaturkSergi/gorseller/kocatepe-1922.jpg"
    );
    expect(img.getAttribute("alt")).toBe(KOCATEPE.alt);
    expect(img.getAttribute("width")).toBe(String(KOCATEPE.width));
    expect(img.getAttribute("height")).toBe(String(KOCATEPE.height));
    expect(img.getAttribute("loading")).toBe("lazy");
    expect(text(root.querySelector(".figure__text"))).toBe(KOCATEPE.caption);
    expect(text(root.querySelector(".figure__credit"))).toBe(
      `Fotoğraf: ${KOCATEPE.author} · ${KOCATEPE.license} · ${KOCATEPE.source}`
    );
    expect(root.querySelector("figure").className).toBe(
      "figure figure_natural figure_light"
    );
  });

  it("yalnız künye ya da hiç açıklama göstermeden çizebilir", () => {
    let root = render({ imageId: "kocatepe-1922", caption: "credit" });
    expect(root.querySelector(".figure__text")).toBeNull();
    expect(root.querySelector(".figure__credit")).not.toBeNull();

    root = render({ imageId: "kocatepe-1922", caption: "none" });
    expect(root.querySelector("figcaption")).toBeNull();
  });

  it("oran ve ton seçeneklerini sınıf olarak uygular", () => {
    const root = render({
      imageId: "kocatepe-1922",
      ratio: "wide",
      tone: "dark",
      eager: "true"
    });
    expect(root.querySelector("figure").className).toBe(
      "figure figure_wide figure_dark"
    );
    expect(root.querySelector("img").getAttribute("loading")).toBe("eager");
  });

  it("süs görselinde alt metni boş bırakır", () => {
    const root = render({ imageId: "kocatepe-1922", decorative: "true" });
    expect(root.querySelector("img").getAttribute("alt")).toBe("");
  });

  it("bilinmeyen görselde hiçbir şey çizmez", () => {
    const root = render({ imageId: "yok" });
    expect(root.querySelector("figure")).toBeNull();
  });
});
