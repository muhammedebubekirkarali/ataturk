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
  function renderAt(referenceTime) {
    const element = createElement("c-ataturk-anitkabir", {
      is: AtaturkAnitkabir
    });
    element.referenceTime = referenceTime;
    document.body.appendChild(element);
    return element.shadowRoot;
  }

  const countdown = (root) =>
    root.querySelector(".commemoration__countdown").textContent.trim();

  it("bir sonraki 10 Kasım saygı duruşuna kalan süreyi yazar", () => {
    expect(countdown(renderAt("2026-12-21T09:00:00Z"))).toBe(
      "Bir sonraki saygı duruşuna 323 gün 21 saat var."
    );
  });

  it("saygı duruşu dakikasında anma metnini gösterir", () => {
    expect(countdown(renderAt("2027-11-10T06:05:20Z"))).toBe(
      "Şu anda saygı duruşu: Atatürk'ü saygı ve minnetle anıyoruz."
    );
  });

  it("Anıtkabir ve Şeref Holü fotoğraflarını gösterir", () => {
    const root = renderAt("2026-12-21T09:00:00Z");
    expect(root.querySelector(".banner").imageId).toBe(ANITKABIR.imageId);
    const photos = [...root.querySelectorAll(".part__figure")];
    expect(photos.map((figure) => figure.imageId)).toEqual([
      "anitkabir-seref-holu"
    ]);
  });
});
