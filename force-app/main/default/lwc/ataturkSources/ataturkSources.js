import { LightningElement } from "lwc";
import { FONTS, IMAGES, SIGNATURE, SOURCES } from "c/ataturkData";

const OTHER_CREDITS = [
  {
    id: "harita",
    title: "Millî Mücadele haritası",
    line: "Harita verisi: Natural Earth · Kamu malı",
    url: "https://www.naturalearthdata.com"
  },
  {
    id: "imza",
    title: "Atatürk'ün imzası",
    line: SIGNATURE.credit,
    url: SIGNATURE.url
  },
  {
    id: "yazi-tipleri",
    title: "Yazı tipleri",
    line: `${FONTS.map((font) => `${font.name} (${font.author})`).join(", ")} · ${FONTS[0].license}`,
    url: "https://openfontlicense.org"
  }
];

/**
 * Sitede yararlanılan kaynaklar ile fotoğraf, harita ve yazı tipi künyeleri.
 */
export default class AtaturkSources extends LightningElement {
  sources = SOURCES;
  otherCredits = OTHER_CREDITS;

  get imageCredits() {
    return IMAGES.map((image) => ({
      id: image.id,
      caption: image.caption,
      url: image.url,
      line: `${image.creditPrefix ?? "Fotoğraf"}: ${image.author} · ${image.source}${
        image.licenseUrl ? "" : ` · ${image.license}`
      }`,
      licenseUrl: image.licenseUrl,
      licenseLabel: `Lisans: ${image.license}`
    }));
  }
}
