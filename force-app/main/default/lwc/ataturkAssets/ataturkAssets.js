import SERGI from "@salesforce/resourceUrl/AtaturkSergi";
import { IMAGES, SIGNATURE } from "c/ataturkData";

/**
 * AtaturkSergi statik kaynağındaki dosyaların adresleri.
 */
const BY_ID = Object.fromEntries(IMAGES.map((image) => [image.id, image]));

export const FONTS_CSS = `${SERGI}/fontlar/fonts.css`;
export const SIGNATURE_URL = `${SERGI}/${SIGNATURE.file}`;

/** "Fotoğraf: Agence Meurisse · Kamu malı · Bibliothèque nationale de France" */
export function creditText(image) {
  const prefix = image.creditPrefix ?? "Fotoğraf";
  return `${prefix}: ${image.author} · ${image.license} · ${image.source}`;
}

/** Künyesi ve adresiyle birlikte fotoğraf; bilinmeyen kimlikte null. */
export function getImage(id) {
  const image = BY_ID[id];
  if (!image) {
    return null;
  }
  return {
    ...image,
    src: `${SERGI}/gorseller/${image.file}`,
    credit: creditText(image)
  };
}
