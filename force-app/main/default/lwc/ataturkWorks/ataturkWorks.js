import { LightningElement } from "lwc";
import { WORKS } from "c/ataturkData";

/**
 * Atatürk'ün eserleri: Nutuk öne çıkarılır, diğerleri yayım yılına göre sıralanır.
 */
export default class AtaturkWorks extends LightningElement {
  featured = WORKS[0];
  others = WORKS.slice(1);
}
