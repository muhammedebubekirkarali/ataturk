import { LightningElement, api } from "lwc";
import { getImage } from "c/ataturkAssets";

const RATIOS = ["natural", "portrait", "landscape", "square", "wide"];
const CAPTIONS = ["full", "credit", "none"];

/**
 * Künyeli arşiv fotoğrafı. Görsel IMAGES içindeki kimliğiyle seçilir.
 */
export default class AtaturkFigure extends LightningElement {
  /** IMAGES kimliği, ör. "kocatepe-1922" */
  @api imageId;
  /** "natural" (kırpılmaz, varsayılan), "portrait" 4:5, "landscape" 3:2, "square", "wide" 16:9 */
  @api ratio = "natural";
  /** "full" (açıklama + künye, varsayılan), "credit" (yalnız künye) veya "none" */
  @api caption = "full";
  /** "light" (varsayılan) veya "dark" zemin */
  @api tone = "light";
  /** Görsel süs ise true; alt metin boş bırakılır */
  @api decorative = false;
  /** Sayfanın ilk ekranındaki görseller için true */
  @api eager = false;

  get image() {
    return getImage(this.imageId);
  }

  get figureClass() {
    const ratio = RATIOS.includes(this.ratio) ? this.ratio : "natural";
    const tone = this.tone === "dark" ? "dark" : "light";
    return `figure figure_${ratio} figure_${tone}`;
  }

  get captionMode() {
    return CAPTIONS.includes(this.caption) ? this.caption : "full";
  }

  get hasCaption() {
    return this.captionMode !== "none";
  }

  get showText() {
    return this.captionMode === "full";
  }

  get altText() {
    return this.decorative ? "" : this.image.alt;
  }

  get loading() {
    return this.eager ? "eager" : "lazy";
  }
}
