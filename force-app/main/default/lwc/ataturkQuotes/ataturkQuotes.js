import { LightningElement } from "lwc";
import { QUOTES } from "c/ataturkData";
import { getImage } from "c/ataturkAssets";

const PHOTO = getImage("kalpakli-1922");

/**
 * Önceki/sonraki düğmeleri ve konu seçicisiyle gezilen sözler.
 * Kendiliğinden dönmez; değişen söz ekran okuyuculara nazikçe duyurulur.
 */
export default class AtaturkQuotes extends LightningElement {
  index = 0;
  photo = PHOTO;

  get photoCredit() {
    return `Arka plan: ${PHOTO.caption} ${PHOTO.credit}`;
  }

  get current() {
    return QUOTES[this.index];
  }

  get total() {
    return QUOTES.length;
  }

  get position() {
    return this.index + 1;
  }

  get counterLabel() {
    return `Toplam ${this.total} sözden ${this.position}.`;
  }

  get topics() {
    return QUOTES.map((quote, index) => ({
      id: quote.id,
      label: quote.topic,
      current: index === this.index ? "true" : null
    }));
  }

  handlePrevious() {
    this.index = (this.index - 1 + QUOTES.length) % QUOTES.length;
  }

  handleNext() {
    this.index = (this.index + 1) % QUOTES.length;
  }

  handleTopicClick(event) {
    const index = QUOTES.findIndex(
      (quote) => quote.id === event.currentTarget.dataset.id
    );
    if (index >= 0) {
      this.index = index;
    }
  }
}
