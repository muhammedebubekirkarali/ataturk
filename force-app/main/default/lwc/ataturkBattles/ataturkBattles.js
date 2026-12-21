import { LightningElement } from "lwc";
import { BATTLES } from "c/ataturkData";
import { observeReveal } from "c/ataturkHelpers";

/**
 * Mustafa Kemal'in komuta ettiği başlıca cepheler ve muharebeler.
 */
export default class AtaturkBattles extends LightningElement {
  revealReady = false;
  revealInitialized = false;
  stopReveal;

  get rootClass() {
    return this.revealReady ? "battles reveal-ready" : "battles";
  }

  get battles() {
    return BATTLES.map((battle) => ({
      ...battle,
      className: battle.imageId ? "battle" : "battle battle_text"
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
