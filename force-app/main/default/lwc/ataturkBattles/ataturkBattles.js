import { LightningElement } from "lwc";
import { BATTLES } from "c/ataturkData";

/**
 * Mustafa Kemal'in komuta ettiği başlıca cepheler ve muharebeler.
 */
export default class AtaturkBattles extends LightningElement {
  battles = BATTLES;
}
