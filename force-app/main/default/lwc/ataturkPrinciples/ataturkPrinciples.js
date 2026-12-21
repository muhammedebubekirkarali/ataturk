import { LightningElement } from "lwc";
import { PRINCIPLES } from "c/ataturkData";

/**
 * Atatürk ilkeleri; koyu zeminli bölüm için tasarlanmış kartlar.
 */
export default class AtaturkPrinciples extends LightningElement {
  principles = PRINCIPLES;
}
