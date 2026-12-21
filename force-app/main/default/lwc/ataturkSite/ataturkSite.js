import { LightningElement } from "lwc";
import { HERO, KEY_FACTS, SECTIONS } from "c/ataturkData";

const TOP = "giris";
const SECTION_IDS = SECTIONS.map((section) => section.id);

function prefersReducedMotion() {
  return (
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

/**
 * Mustafa Kemal Atatürk tanıtım sitesinin tek sayfalık kabuğu:
 * üst menü, giriş, öne çıkan bilgiler, bölümler ve alt bilgi.
 *
 * LWR siteleri gerçek gölge DOM kullandığı için "#bolum" bağlantıları gölge
 * sınırını aşamaz; menü bu yüzden kaydırmayı ve odak yönetimini kendisi yapar.
 */
export default class AtaturkSite extends LightningElement {
  hero = HERO;
  facts = KEY_FACTS;
  activeSection;
  menuOpen = false;

  observer;
  initialHashHandled = false;

  get navItems() {
    return SECTIONS.map((section) => {
      const active = section.id === this.activeSection;
      return {
        id: section.id,
        label: section.label,
        href: `#${section.id}`,
        className: active ? "nav__link nav__link_active" : "nav__link",
        ariaCurrent: active ? "true" : null
      };
    });
  }

  get navClass() {
    return this.menuOpen ? "nav nav_open" : "nav";
  }

  get menuExpanded() {
    return String(this.menuOpen);
  }

  renderedCallback() {
    this.observeSections();
    if (!this.initialHashHandled) {
      this.initialHashHandled = true;
      const hash = window.location.hash.slice(1);
      if (SECTION_IDS.includes(hash)) {
        this.scrollToSection(hash, { smooth: false, focus: false });
      }
    }
  }

  disconnectedCallback() {
    if (this.observer) {
      this.observer.disconnect();
      this.observer = undefined;
    }
  }

  handleNavClick(event) {
    const target = event.currentTarget.dataset.target;
    if (!target) {
      return;
    }
    event.preventDefault();
    this.menuOpen = false;
    this.scrollToSection(target, {
      smooth: !prefersReducedMotion(),
      focus: true
    });
  }

  handleMenuToggle() {
    this.menuOpen = !this.menuOpen;
  }

  handleKeyDown(event) {
    if (event.key === "Escape" && this.menuOpen) {
      this.menuOpen = false;
      this.template.querySelector(".menu-toggle").focus();
    }
  }

  scrollToSection(id, { smooth, focus }) {
    const target = this.template.querySelector(`[data-section="${id}"]`);
    if (!target) {
      return;
    }
    if (typeof target.scrollIntoView === "function") {
      target.scrollIntoView({
        behavior: smooth ? "smooth" : "auto",
        block: "start"
      });
    }
    if (!focus) {
      return;
    }
    if (id === TOP) {
      this.template
        .querySelector(".hero__title")
        .focus({ preventScroll: true });
    } else if (typeof target.focusHeading === "function") {
      target.focusHeading();
    }
  }

  /** Görünür bölümü izleyip menüde işaretler; tarayıcı desteklemiyorsa sessizce atlanır. */
  observeSections() {
    if (this.observer || typeof IntersectionObserver !== "function") {
      return;
    }
    this.observer = new IntersectionObserver(
      (entries) => this.handleIntersection(entries),
      { rootMargin: "-35% 0px -60% 0px" }
    );
    this.template
      .querySelectorAll("[data-section]")
      .forEach((element) => this.observer.observe(element));
  }

  handleIntersection(entries) {
    entries.forEach((entry) => {
      const id = entry.target.dataset.section;
      if (entry.isIntersecting) {
        this.activeSection = id;
      } else if (id === this.activeSection) {
        this.activeSection = undefined;
      }
    });
  }
}
