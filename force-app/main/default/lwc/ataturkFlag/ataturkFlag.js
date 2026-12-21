import { LightningElement, api } from "lwc";

/**
 * Türk bayrağı (Türk Bayrağı Kanunu'ndaki oranlarla) veya yalnızca ay yıldız.
 * label verilmezse görsel süs kabul edilir ve yardımcı teknolojilerden gizlenir.
 */
export default class AtaturkFlag extends LightningElement {
  /** "flag" (varsayılan) veya "emblem" */
  @api variant = "flag";
  @api label;

  get isEmblem() {
    return this.variant === "emblem";
  }

  get svgRole() {
    return this.label ? "img" : null;
  }

  get labelText() {
    return this.label || null;
  }

  get hiddenValue() {
    return this.label ? null : "true";
  }
}
