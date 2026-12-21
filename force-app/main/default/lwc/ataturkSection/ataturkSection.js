import { LightningElement, api } from "lwc";
import { SECTIONS } from "c/ataturkData";

const TONES = ["white", "paper", "dark"];
const EMPTY_SECTION = { eyebrow: "", title: "", lead: "" };

/**
 * Sitedeki her bölümün başlığını (üst başlık, h2, giriş metni) çizen sarmalayıcı.
 * Bölüm içeriği varsayılan slot ile verilir.
 */
export default class AtaturkSection extends LightningElement {
  /** SECTIONS içindeki bölüm kimliği, ör. "hayati" */
  @api name;
  /** "white" (varsayılan), "paper" veya "dark" */
  @api tone = "white";

  get section() {
    return (
      SECTIONS.find((section) => section.id === this.name) ?? EMPTY_SECTION
    );
  }

  get sectionClass() {
    const tone = TONES.includes(this.tone) ? this.tone : "white";
    return `section section_${tone}`;
  }

  /** Menüden gelindiğinde odağı bölüm başlığına taşır. */
  @api
  focusHeading() {
    const heading = this.template.querySelector(".section__title");
    if (heading) {
      heading.focus({ preventScroll: true });
    }
  }
}
