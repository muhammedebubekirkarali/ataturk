import { LightningElement } from "lwc";
import { BIOGRAPHY, INTRO } from "c/ataturkData";
import { observeReveal, padNumber } from "c/ataturkHelpers";

/**
 * Hayat hikâyesi: kısa bir özet ve fotoğraflarla anlatılan altı dönem.
 */
export default class AtaturkBiography extends LightningElement {
  intro = INTRO;
  revealReady = false;
  stopReveal;
  revealInitialized = false;

  get rootClass() {
    return this.revealReady ? "bio reveal-ready" : "bio";
  }

  get introParagraphs() {
    return INTRO.paragraphs.map((text, index) => ({
      id: `ozet-${index}`,
      text,
      className:
        index === 0
          ? "intro__paragraph intro__paragraph_lead"
          : "intro__paragraph"
    }));
  }

  get chapters() {
    return BIOGRAPHY.map((chapter, index) => ({
      ...chapter,
      number: padNumber(index + 1),
      className: index % 2 ? "chapter chapter_reverse" : "chapter"
    }));
  }

  renderedCallback() {
    if (!this.revealInitialized) {
      this.revealInitialized = true;
      this.stopReveal = observeReveal(this.template);
      this.revealReady = Boolean(this.stopReveal);
    }
  }

  disconnectedCallback() {
    if (this.stopReveal) {
      this.stopReveal();
    }
  }
}
