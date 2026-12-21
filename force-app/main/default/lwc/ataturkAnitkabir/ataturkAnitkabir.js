import { LightningElement } from "lwc";
import { ANITKABIR } from "c/ataturkData";

/**
 * Anıtkabir: genel bilgiler, başlıca bölümler ve 10 Kasım anma notu.
 */
export default class AtaturkAnitkabir extends LightningElement {
  intro = ANITKABIR.intro;
  facts = ANITKABIR.facts;
  parts = ANITKABIR.parts;
  note = ANITKABIR.note;
  link = ANITKABIR.link;
}
