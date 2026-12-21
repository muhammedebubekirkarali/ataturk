import { LightningElement } from "lwc";
import { BIOGRAPHY } from "c/ataturkData";

const KEY_STEPS = {
  ArrowRight: 1,
  ArrowDown: 1,
  ArrowLeft: -1,
  ArrowUp: -1
};

/**
 * Hayat hikâyesini dönemlere ayıran sekmeler (WAI-ARIA sekme deseni):
 * yön tuşları sekmeler arasında dolaşır, Home ve End ilk ve son döneme gider.
 */
export default class AtaturkBiography extends LightningElement {
  activeIndex = 0;
  focusPending = false;

  get tabs() {
    return BIOGRAPHY.map((chapter, index) => {
      const selected = index === this.activeIndex;
      return {
        id: chapter.id,
        title: chapter.title,
        period: chapter.period,
        ariaSelected: String(selected),
        tabIndex: selected ? "0" : "-1"
      };
    });
  }

  get activeChapter() {
    return BIOGRAPHY[this.activeIndex];
  }

  get progressLabel() {
    return `Dönem ${this.activeIndex + 1} / ${BIOGRAPHY.length}`;
  }

  handleTabClick(event) {
    this.select(
      BIOGRAPHY.findIndex(
        (chapter) => chapter.id === event.currentTarget.dataset.id
      )
    );
  }

  handleKeyDown(event) {
    const last = BIOGRAPHY.length - 1;
    let next;
    if (event.key in KEY_STEPS) {
      next =
        (this.activeIndex + KEY_STEPS[event.key] + BIOGRAPHY.length) %
        BIOGRAPHY.length;
    } else if (event.key === "Home") {
      next = 0;
    } else if (event.key === "End") {
      next = last;
    } else {
      return;
    }
    event.preventDefault();
    this.select(next);
    this.focusPending = true;
  }

  select(index) {
    if (index >= 0) {
      this.activeIndex = index;
    }
  }

  renderedCallback() {
    if (this.focusPending) {
      this.focusPending = false;
      this.template
        .querySelector(`[data-id="${this.activeChapter.id}"]`)
        .focus();
    }
  }
}
