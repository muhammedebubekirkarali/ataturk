import { LightningElement, api } from "lwc";
import { ERAS, TIMELINE } from "c/ataturkData";
import {
  ALL,
  filterByEra,
  findAnniversaries,
  formatDayMonth,
  formatDaysUntil,
  parseIsoDate,
  todayParts
} from "c/ataturkHelpers";

const ERA_LABELS = Object.fromEntries(ERAS.map((era) => [era.id, era.label]));

function toAnniversaryItem({ event, years, daysUntil }) {
  return {
    id: event.id,
    date: event.date,
    title: event.title,
    yearsLabel: `${years}. yıl dönümü`,
    daysLabel: formatDaysUntil(daysUntil)
  };
}

/**
 * Dönemlere göre süzülebilen kronoloji ve "Tarihte bugün" kutusu.
 */
export default class AtaturkTimeline extends LightningElement {
  /** Testler ve önizleme için referans gün ("YYYY-AA-GG"); boşsa bugünün tarihi kullanılır. */
  @api referenceDate;

  selectedEra = ALL;

  get today() {
    return parseIsoDate(this.referenceDate) ?? todayParts();
  }

  get anniversaries() {
    return findAnniversaries(TIMELINE, this.today);
  }

  get todayLabel() {
    return formatDayMonth(this.today);
  }

  get todayEvents() {
    return this.anniversaries.today.map(toAnniversaryItem);
  }

  get hasTodayEvents() {
    return this.todayEvents.length > 0;
  }

  get upcomingEvents() {
    return this.anniversaries.upcoming.map(toAnniversaryItem);
  }

  get hasUpcoming() {
    return this.upcomingEvents.length > 0;
  }

  get eraOptions() {
    const options = [
      { id: ALL, label: "Tümü", count: TIMELINE.length },
      ...ERAS.map((era) => ({
        id: era.id,
        label: era.label,
        count: filterByEra(TIMELINE, era.id).length
      }))
    ];
    return options.map((option) => ({
      ...option,
      pressed: String(option.id === this.selectedEra)
    }));
  }

  get visibleEvents() {
    return filterByEra(TIMELINE, this.selectedEra).map((event) => ({
      ...event,
      eraLabel: ERA_LABELS[event.era]
    }));
  }

  get countLabel() {
    const count = this.visibleEvents.length;
    if (this.selectedEra === ALL) {
      return `${count} olay gösteriliyor`;
    }
    return `${ERA_LABELS[this.selectedEra]} döneminden ${count} olay gösteriliyor`;
  }

  handleEraClick(event) {
    this.selectedEra = event.currentTarget.dataset.id;
  }
}
