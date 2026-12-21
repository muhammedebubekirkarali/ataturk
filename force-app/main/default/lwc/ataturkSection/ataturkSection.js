import { LightningElement, api } from "lwc";
import { PARTS, SECTIONS } from "c/ataturkData";

const TONES = ["paper", "surface", "night", "black"];
const EMPTY_SECTION = { eyebrow: "", title: "", lead: "", part: "" };
const PART_TITLES = Object.fromEntries(
  PARTS.map((part) => [part.id, part.title])
);

/**
 * Sitedeki her bölümün başlığını (kısım, üst başlık, h2, giriş metni) çizen sarmalayıcı.
 * Bölüm içeriği varsayılan slot ile verilir.
 */
export default class AtaturkSection extends LightningElement {
  /** SECTIONS içindeki bölüm kimliği, ör. "hayati" */
  @api name;
  /** "paper" (varsayılan), "surface", "night" veya "black" */
  @api tone = "paper";

  get section() {
    return (
      SECTIONS.find((section) => section.id === this.name) ?? EMPTY_SECTION
    );
  }

  get partLabel() {
    const { part } = this.section;
    return part ? `${part} · ${PART_TITLES[part]}` : "";
  }

  get sectionClass() {
    const tone = TONES.includes(this.tone) ? this.tone : "paper";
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
