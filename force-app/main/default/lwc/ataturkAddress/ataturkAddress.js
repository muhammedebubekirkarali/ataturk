import { LightningElement } from "lwc";
import { ADDRESS } from "c/ataturkData";
import { SIGNATURE_URL } from "c/ataturkAssets";
import { observeReveal } from "c/ataturkHelpers";

/**
 * Gençliğe Hitabe'nin tam metni.
 */
export default class AtaturkAddress extends LightningElement {
  address = ADDRESS;
  signatureUrl = SIGNATURE_URL;
  revealReady = false;
  revealInitialized = false;
  stopReveal;

  get rootClass() {
    return this.revealReady ? "address reveal-ready" : "address";
  }

  get paragraphs() {
    const last = ADDRESS.paragraphs.length - 1;
    return ADDRESS.paragraphs.map((text, index) => {
      let className = "address__paragraph";
      if (index === 0) {
        className += " address__paragraph_first";
      } else if (index === last) {
        className += " address__paragraph_last";
      }
      return { id: `hitabe-${index}`, text, className };
    });
  }

  get sourceLine() {
    return `Mustafa Kemal Atatürk · ${ADDRESS.source}, ${ADDRESS.date}`;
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
