import { LightningElement } from "lwc";
import { loadStyle } from "lightning/platformResourceLoader";
import { HERO, KEY_FACTS, PARTS, SECTIONS } from "c/ataturkData";
import { FONTS_CSS, SIGNATURE_URL, getImage } from "c/ataturkAssets";
import {
  observeReveal,
  padNumber,
  prefersReducedMotion
} from "c/ataturkHelpers";

const TOP = "giris";
const SECTION_IDS = SECTIONS.map((section) => section.id);
const SECTION_LABELS = Object.fromEntries(
  SECTIONS.map((section) => [section.id, section.label])
);
const ICONS = {
  down: "M12 5v14M6 13l6 6 6-6",
  right: "M5 12h14M13 6l6 6-6 6"
};

/**
 * Mustafa Kemal Atatürk tanıtım sitesinin tek sayfalık kabuğu:
 * üst çubuk ve içindekiler, giriş, rakamlar, bölümler ve alt bilgi.
 *
 * LWR sitelerinde "#bolum" bağlantıları gölge sınırını aşamaz; gezinme bu yüzden
 * kaydırmayı ve odak yönetimini kendisi yapar.
 */
export default class AtaturkSite extends LightningElement {
  hero = HERO;
  facts = KEY_FACTS;
  heroImage = getImage(HERO.imageId);
  signatureUrl = SIGNATURE_URL;

  activeSection;
  menuOpen = false;
  scrolled = false;
  revealReady = false;

  observer;
  stopReveal;
  revealInitialized = false;
  initialHashHandled = false;
  menuFocusPending = false;
  scrollHandler;

  get rootClass() {
    return this.revealReady ? "site reveal-ready" : "site";
  }

  get mastheadClass() {
    return this.scrolled || this.menuOpen
      ? "masthead masthead_solid"
      : "masthead";
  }

  get menuClass() {
    return this.menuOpen ? "menu menu_open" : "menu";
  }

  get menuExpanded() {
    return String(this.menuOpen);
  }

  get menuLabel() {
    return this.menuOpen ? "Kapat" : "İçindekiler";
  }

  get currentLabel() {
    return SECTION_LABELS[this.activeSection] ?? "";
  }

  get yearsText() {
    return `${HERO.birthYear} — ${HERO.deathYear}`;
  }

  /** Ad ve soyadı ayrı satırlarda dursa da metin "Mustafa Kemal Atatürk" okunsun */
  get titleFirst() {
    return `${HERO.firstName} `;
  }

  get heroCredit() {
    return `${this.heroImage.caption} · ${this.heroImage.credit}`;
  }

  get heroActions() {
    return HERO.actions.map((action) => ({
      ...action,
      href: `#${action.target}`,
      className: action.primary
        ? "hero__action hero__action_primary"
        : "hero__action",
      iconPath: action.primary ? ICONS.down : ICONS.right
    }));
  }

  get menuParts() {
    let number = 0;
    return PARTS.map((part) => ({
      id: part.id,
      label: `${part.id} · ${part.title}`,
      items: SECTIONS.filter((section) => section.part === part.id).map(
        (section) => {
          number += 1;
          const active = section.id === this.activeSection;
          return {
            id: section.id,
            label: section.label,
            number: padNumber(number),
            href: `#${section.id}`,
            className: active ? "menu__link menu__link_active" : "menu__link",
            ariaCurrent: active ? "true" : null
          };
        }
      )
    }));
  }

  connectedCallback() {
    loadStyle(this, FONTS_CSS).catch(() => {
      // Yazı tipleri yüklenemezse sistem yazı tipleri kullanılır.
    });
    this.scrollHandler = () => this.handleScroll();
    window.addEventListener("scroll", this.scrollHandler, { passive: true });
  }

  renderedCallback() {
    this.observeSections();
    if (!this.revealInitialized) {
      this.revealInitialized = true;
      this.stopReveal = observeReveal(this.template);
      if (this.stopReveal) {
        this.revealReady = true;
      }
      this.handleScroll();
    }
    if (!this.initialHashHandled) {
      this.initialHashHandled = true;
      const hash = window.location.hash.slice(1);
      if (SECTION_IDS.includes(hash)) {
        this.scrollToSection(hash, { smooth: false, focus: false });
      }
    }
    if (this.menuFocusPending && this.menuOpen) {
      this.menuFocusPending = false;
      const first = this.template.querySelector(".menu__link");
      if (first) {
        first.focus();
      }
    }
  }

  disconnectedCallback() {
    window.removeEventListener("scroll", this.scrollHandler);
    if (this.observer) {
      this.observer.disconnect();
      this.observer = undefined;
    }
    if (this.stopReveal) {
      this.stopReveal();
      this.stopReveal = undefined;
    }
  }

  handleScroll() {
    const page = document.documentElement;
    const max = page.scrollHeight - window.innerHeight;
    const progress = max > 0 ? Math.min(1, window.scrollY / max) : 0;
    const bar = this.template.querySelector(".progress__bar");
    if (bar) {
      bar.style.transform = `scaleX(${progress})`;
    }
    const scrolled = window.scrollY > 24;
    if (scrolled !== this.scrolled) {
      this.scrolled = scrolled;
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
    this.menuFocusPending = this.menuOpen;
  }

  handleKeyDown(event) {
    if (!this.menuOpen) {
      return;
    }
    if (event.key === "Escape") {
      this.menuOpen = false;
      this.template.querySelector(".menu-toggle").focus();
      return;
    }
    if (event.key === "Tab") {
      this.trapMenuFocus(event);
    }
  }

  /** Menü açıkken odak, menü düğmesi ile menü bağlantıları arasında döner. */
  trapMenuFocus(event) {
    const focusable = [
      this.template.querySelector(".menu-toggle"),
      ...this.template.querySelectorAll(".menu__link")
    ];
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    const active = this.template.activeElement;
    if (event.shiftKey && active === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && active === last) {
      event.preventDefault();
      first.focus();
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

  /** Görünür bölümü izleyip üst çubukta ve içindekilerde işaretler. */
  observeSections() {
    if (this.observer || typeof IntersectionObserver !== "function") {
      return;
    }
    this.observer = new IntersectionObserver(
      (entries) => this.handleIntersection(entries),
      { rootMargin: "-40% 0px -55% 0px" }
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
