import { LightningElement } from "lwc";
import { GALLERY } from "c/ataturkData";
import { getImage } from "c/ataturkAssets";
import { observeReveal } from "c/ataturkHelpers";

const PHOTOS = GALLERY.map((id) => getImage(id)).filter(Boolean);

/**
 * Arşiv fotoğrafları ızgarası ve büyütülmüş görünüm (yerel dialog öğesi).
 * Dialog açıkken sağ/sol ok tuşları fotoğraflar arasında gezinir, Esc kapatır.
 */
export default class AtaturkGallery extends LightningElement {
  index = 0;
  openerIndex;
  revealReady = false;
  revealInitialized = false;
  stopReveal;

  get rootClass() {
    return this.revealReady ? "gallery reveal-ready" : "gallery";
  }

  get items() {
    return PHOTOS.map((photo, index) => ({
      ...photo,
      index
    }));
  }

  get current() {
    return PHOTOS[this.index];
  }

  get counterLabel() {
    return `Fotoğraf ${this.index + 1} / ${PHOTOS.length}`;
  }

  get dialog() {
    return this.template.querySelector(".lightbox");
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

  handleOpen(event) {
    this.index = Number(event.currentTarget.dataset.index);
    this.openerIndex = this.index;
    const dialog = this.dialog;
    if (typeof dialog.showModal === "function") {
      dialog.showModal();
    } else {
      dialog.setAttribute("open", "");
    }
  }

  handleClose() {
    const dialog = this.dialog;
    if (typeof dialog.close === "function") {
      dialog.close();
    } else {
      dialog.removeAttribute("open");
      this.handleDialogClose();
    }
  }

  /** Dialog nasıl kapanırsa kapansın odak, açan fotoğrafa döner. */
  handleDialogClose() {
    const opener = this.template.querySelector(
      `.tile[data-index="${this.openerIndex}"]`
    );
    if (opener) {
      opener.focus();
    }
  }

  handleDialogKeyDown(event) {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      this.handleNext();
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      this.handlePrevious();
    }
  }

  handlePrevious() {
    this.index = (this.index - 1 + PHOTOS.length) % PHOTOS.length;
  }

  handleNext() {
    this.index = (this.index + 1) % PHOTOS.length;
  }
}
