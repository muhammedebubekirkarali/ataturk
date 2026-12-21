import { LightningElement } from "lwc";
import { SOURCES } from "c/ataturkData";

/**
 * Sitede yararlanılan başlıca eserler ve resmî kaynaklar.
 */
export default class AtaturkSources extends LightningElement {
  sources = SOURCES;
}
