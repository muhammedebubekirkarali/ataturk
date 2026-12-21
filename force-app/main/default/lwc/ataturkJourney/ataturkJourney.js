import { LightningElement } from "lwc";
import { JOURNEY, JOURNEY_KINDS } from "c/ataturkData";
import {
  MAP_LAKES,
  MAP_LAND_ROUTE,
  MAP_NEIGHBORS,
  MAP_POINTS,
  MAP_SEA_ROUTE,
  MAP_TURKEY,
  MAP_VIEWBOX
} from "c/ataturkMapData";
import { observeReveal } from "c/ataturkHelpers";

const KIND_LABELS = Object.fromEntries(
  JOURNEY_KINDS.map((kind) => [kind.id, kind.label])
);
const START = JOURNEY.findIndex((stop) => stop.id === "samsun");

/**
 * Millî Mücadele haritası: İstanbul'dan Samsun'a, oradan Ankara'ya uzanan yol,
 * cepheler ve antlaşmalar. Duraklar liste ya da harita üzerinden seçilir.
 */
export default class AtaturkJourney extends LightningElement {
  viewBox = MAP_VIEWBOX;
  turkey = MAP_TURKEY;
  neighbors = MAP_NEIGHBORS;
  lakes = MAP_LAKES;
  seaRoute = MAP_SEA_ROUTE;
  landRoute = MAP_LAND_ROUTE;

  index = START;
  revealReady = false;
  revealInitialized = false;
  stopReveal;

  get rootClass() {
    return this.revealReady ? "journey reveal-ready" : "journey";
  }

  get mapDescription() {
    return `Haritada şu duraklar işaretlidir: ${JOURNEY.map(
      (stop) => `${stop.place} (${stop.date})`
    ).join(", ")}.`;
  }

  get selected() {
    const stop = JOURNEY[this.index];
    return { ...stop, kindLabel: KIND_LABELS[stop.kind] };
  }

  get total() {
    return JOURNEY.length;
  }

  get position() {
    return this.index + 1;
  }

  get counterLabel() {
    return `Toplam ${this.total} duraktan ${this.position}.`;
  }

  get markers() {
    return JOURNEY.map((stop, index) => {
      const point = MAP_POINTS[stop.id];
      const selected = index === this.index;
      return {
        id: stop.id,
        place: stop.place,
        transform: `translate(${point.x} ${point.y})`,
        dx: point.dx,
        dy: point.dy,
        anchor: point.anchor,
        className: `marker marker_${stop.kind}${selected ? " marker_selected" : ""}`
      };
    });
  }

  get legend() {
    return JOURNEY_KINDS.filter((kind) =>
      JOURNEY.some((stop) => stop.kind === kind.id)
    ).map((kind) => ({
      ...kind,
      className: `legend__item legend__item_${kind.id}`
    }));
  }

  get stops() {
    return JOURNEY.map((stop, index) => ({
      id: stop.id,
      date: stop.date,
      place: stop.place,
      current: index === this.index ? "true" : null,
      className: `stops__button stops__button_${stop.kind}`
    }));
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

  select(id) {
    const index = JOURNEY.findIndex((stop) => stop.id === id);
    if (index >= 0) {
      this.index = index;
    }
  }

  handleStopClick(event) {
    this.select(event.currentTarget.dataset.id);
  }

  handleMarkerClick(event) {
    this.select(event.currentTarget.dataset.id);
  }

  handlePrevious() {
    this.index = (this.index - 1 + JOURNEY.length) % JOURNEY.length;
  }

  handleNext() {
    this.index = (this.index + 1) % JOURNEY.length;
  }
}
