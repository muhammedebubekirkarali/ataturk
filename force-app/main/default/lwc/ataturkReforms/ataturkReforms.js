import { LightningElement } from "lwc";
import { REFORM_CATEGORIES, REFORM_PHOTOS, REFORMS } from "c/ataturkData";
import { ALL, filterReforms } from "c/ataturkHelpers";

const CATEGORY_LABELS = Object.fromEntries(
  REFORM_CATEGORIES.map((category) => [category.id, category.label])
);

/**
 * Alana göre filtrelenebilen ve Türkçe karakterlere duyarsız aranabilen inkılap listesi.
 */
export default class AtaturkReforms extends LightningElement {
  photos = REFORM_PHOTOS;
  selectedCategory = ALL;
  query = "";

  get categoryOptions() {
    const options = [
      { id: ALL, label: "Tümü" },
      ...REFORM_CATEGORIES.map(({ id, label }) => ({ id, label }))
    ];
    return options.map((option) => ({
      ...option,
      count: filterReforms(REFORMS, option.id, this.query).length,
      pressed: String(option.id === this.selectedCategory)
    }));
  }

  get visibleReforms() {
    return filterReforms(REFORMS, this.selectedCategory, this.query).map(
      (reform) => ({
        ...reform,
        categoryLabel: CATEGORY_LABELS[reform.category]
      })
    );
  }

  get hasResults() {
    return this.visibleReforms.length > 0;
  }

  get countLabel() {
    const count = this.visibleReforms.length;
    return count
      ? `${count} inkılap gösteriliyor`
      : "Aramanızla eşleşen inkılap bulunamadı";
  }

  handleSearch(event) {
    this.query = event.target.value;
  }

  handleCategoryClick(event) {
    this.selectedCategory = event.currentTarget.dataset.id;
  }

  handleReset() {
    this.query = "";
    this.selectedCategory = ALL;
    const input = this.template.querySelector(".search__input");
    input.value = "";
    input.focus();
  }
}
