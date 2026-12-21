import { LightningElement, api } from "lwc";
import { ANITKABIR } from "c/ataturkData";
import {
  commemorationStatus,
  formatCountdown,
  observeReveal
} from "c/ataturkHelpers";

/**
 * Anıtkabir: genel bilgiler, başlıca bölümler ve 10 Kasım anması.
 */
export default class AtaturkAnitkabir extends LightningElement {
  /** Testler için referans an (ISO 8601); boşsa şimdiki zaman kullanılır. */
  @api referenceTime;

  imageId = ANITKABIR.imageId;
  intro = ANITKABIR.intro;
  facts = ANITKABIR.facts;
  note = ANITKABIR.note;
  link = ANITKABIR.link;
  revealReady = false;
  revealInitialized = false;
  stopReveal;

  get rootClass() {
    return this.revealReady ? "anitkabir reveal-ready" : "anitkabir";
  }

  get parts() {
    return ANITKABIR.parts.map((part) => ({
      ...part,
      className: part.imageId ? "part part_photo" : "part"
    }));
  }

  get countdownText() {
    const now = this.referenceTime ? new Date(this.referenceTime) : new Date();
    const status = commemorationStatus(now);
    if (status.active) {
      return "Şu anda saygı duruşu: Atatürk'ü saygı ve minnetle anıyoruz.";
    }
    return `Bir sonraki saygı duruşuna ${formatCountdown(status)} var.`;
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
