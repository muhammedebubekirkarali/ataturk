import { createElement } from "lwc";
import AtaturkBiography from "c/ataturkBiography";
import { BIOGRAPHY, INTRO } from "c/ataturkData";

const flushPromises = () => Promise.resolve();
const text = (node) => node.textContent.replace(/\s+/g, " ").trim();

function render() {
  const element = createElement("c-ataturk-biography", {
    is: AtaturkBiography
  });
  document.body.appendChild(element);
  return element.shadowRoot;
}

describe("c-ataturk-biography", () => {
  afterEach(() => {
    while (document.body.firstChild) {
      document.body.removeChild(document.body.firstChild);
    }
    delete window.IntersectionObserver;
  });

  it("kısa özeti portresiyle gösterir", () => {
    const root = render();
    const paragraphs = root.querySelectorAll(".intro__paragraph");

    expect(text(root.querySelector(".intro__title"))).toBe(INTRO.title);
    expect([...paragraphs].map(text)).toEqual(INTRO.paragraphs);
    expect(paragraphs[0].classList).toContain("intro__paragraph_lead");
    expect(root.querySelector(".intro__figure").imageId).toBe(INTRO.imageId);
  });

  it("her dönemi sırasıyla, numarası ve fotoğrafıyla gösterir", () => {
    const root = render();
    const chapters = [...root.querySelectorAll(".chapter")];

    expect(chapters).toHaveLength(BIOGRAPHY.length);
    chapters.forEach((chapter, index) => {
      const data = BIOGRAPHY[index];
      expect(text(chapter.querySelector(".chapter__number"))).toBe(
        String(index + 1).padStart(2, "0")
      );
      expect(text(chapter.querySelector(".chapter__period"))).toBe(data.period);
      expect(text(chapter.querySelector("h3"))).toBe(data.title);
      expect(chapter.querySelectorAll(".chapter__paragraph")).toHaveLength(
        data.paragraphs.length
      );
      expect(chapter.querySelector("c-ataturk-figure").imageId).toBe(
        data.imageId
      );
    });
  });

  it("fotoğraflar dönemler arasında sağa ve sola dönüşümlü yerleşir", () => {
    const root = render();
    const reversed = [...root.querySelectorAll(".chapter")].map((chapter) =>
      chapter.classList.contains("chapter_reverse")
    );
    expect(reversed).toEqual(
      BIOGRAPHY.map((chapter, index) => index % 2 === 1)
    );
  });

  it("dönem numaraları ekran okuyuculardan gizlenir", () => {
    const root = render();
    root
      .querySelectorAll(".chapter__number")
      .forEach((number) =>
        expect(number.getAttribute("aria-hidden")).toBe("true")
      );
  });

  it("IntersectionObserver varsa görünüme giren öğeleri belirginleştirir", async () => {
    let callback;
    window.IntersectionObserver = jest.fn((cb) => {
      callback = cb;
      return {
        observe: jest.fn(),
        unobserve: jest.fn(),
        disconnect: jest.fn()
      };
    });
    const root = render();
    await flushPromises();

    expect(root.querySelector(".bio").classList).toContain("reveal-ready");
    const first = root.querySelector(".chapter");
    callback([{ target: first, isIntersecting: true }]);
    expect(first.hasAttribute("data-visible")).toBe(true);
  });
});
