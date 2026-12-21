import {
  FONTS_CSS,
  SIGNATURE_URL,
  creditText,
  getImage
} from "c/ataturkAssets";

describe("ataturkAssets", () => {
  it("statik kaynaktaki dosya adreslerini verir", () => {
    expect(FONTS_CSS).toBe("AtaturkSergi/fontlar/fonts.css");
    expect(SIGNATURE_URL).toBe("AtaturkSergi/imza.svg");
  });

  it("görseli adresi ve künyesiyle döndürür", () => {
    const image = getImage("tbmm-1921");
    expect(image.src).toBe("AtaturkSergi/gorseller/tbmm-1921.jpg");
    expect(image.credit).toBe("Fotoğraf: Esad Nedim · Kamu malı · TBMM Arşivi");
    expect(creditText(image)).toBe(image.credit);
  });

  it("bilinmeyen görselde null döner", () => {
    expect(getImage("yok")).toBeNull();
  });
});
