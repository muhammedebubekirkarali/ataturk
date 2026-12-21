import { createElement } from "lwc";
import AtaturkSite from "c/ataturkSite";

const SECTION_IDS = [
  "hayati",
  "kronoloji",
  "komutan",
  "inkilaplar",
  "ilkeler",
  "sozler",
  "eserler",
  "anitkabir",
  "kaynakca"
];

let observer;

class MockIntersectionObserver {
  constructor(callback, options) {
    this.callback = callback;
    this.options = options;
    this.elements = [];
    this.disconnect = jest.fn();
    observer = this;
  }

  observe(element) {
    this.elements.push(element);
  }
}

const flushPromises = () => Promise.resolve();

describe("c-ataturk-site", () => {
  let scrollCalls;

  beforeEach(() => {
    observer = undefined;
    scrollCalls = [];
    window.IntersectionObserver = MockIntersectionObserver;
    Element.prototype.scrollIntoView = function scrollIntoView(options) {
      scrollCalls.push({ element: this, options });
    };
  });

  afterEach(() => {
    while (document.body.firstChild) {
      document.body.removeChild(document.body.firstChild);
    }
    delete window.IntersectionObserver;
    delete window.matchMedia;
    delete Element.prototype.scrollIntoView;
    window.location.hash = "";
  });

  function render() {
    const element = createElement("c-ataturk-site", { is: AtaturkSite });
    document.body.appendChild(element);
    return element;
  }

  const sectionElement = (root, id) =>
    root.querySelector(`[data-section="${id}"]`);
  const navLink = (root, id) =>
    root.querySelector(`.nav__link[data-target="${id}"]`);

  function click(target) {
    const event = new MouseEvent("click", { bubbles: true, cancelable: true });
    target.dispatchEvent(event);
    return event;
  }

  it("Türkçe sayfa kabuğunu, başlığı ve öne çıkan bilgileri çizer", () => {
    const root = render().shadowRoot;

    expect(root.querySelector(".site").getAttribute("lang")).toBe("tr");
    expect(root.querySelector("h1").textContent.trim()).toBe(
      "Mustafa Kemal Atatürk"
    );
    expect(root.querySelector(".skip-link").textContent).toBe("İçeriğe atla");

    const facts = root.querySelectorAll(".fact");
    expect(facts).toHaveLength(4);
    expect(facts[0].querySelector("dt").textContent).toBe(
      "Cumhurbaşkanlığı süresi"
    );
    expect(facts[0].querySelector(".fact__value").textContent).toBe("15 yıl");
  });

  it("menüde ve sayfada dokuz bölümü sırayla gösterir", () => {
    const root = render().shadowRoot;
    const links = root.querySelectorAll(".nav__link");
    const sections = root.querySelectorAll("c-ataturk-section");

    expect([...links].map((link) => link.dataset.target)).toEqual(SECTION_IDS);
    // Jest yapay (synthetic) gölge DOM kullanır; orada LWC "#bolum" bağlantılarına
    // kimliklerdeki gibi bir ek koyar. LWR'nin gerçek gölge DOM'unda ek eklenmez.
    links.forEach((link) =>
      expect(link.getAttribute("href")).toMatch(
        new RegExp(`^#${link.dataset.target}(-\\d+)?$`)
      )
    );
    expect([...sections].map((section) => section.name)).toEqual(SECTION_IDS);
    expect(sectionElement(root, "hayati").tone).toBe("white");
    expect(sectionElement(root, "kronoloji").tone).toBe("paper");
    expect(sectionElement(root, "ilkeler").tone).toBe("dark");
  });

  it("menü bağlantısı bölüme yumuşakça kaydırır ve odağı başlığa taşır", async () => {
    const root = render().shadowRoot;
    const event = click(navLink(root, "kronoloji"));
    await flushPromises();

    const target = sectionElement(root, "kronoloji");
    expect(event.defaultPrevented).toBe(true);
    expect(scrollCalls).toEqual([
      { element: target, options: { behavior: "smooth", block: "start" } }
    ]);
    expect(target.shadowRoot.activeElement).toBe(
      target.shadowRoot.querySelector("h2")
    );
  });

  it("hareketin azaltılması tercih edildiğinde anında kaydırır", () => {
    window.matchMedia = jest.fn().mockReturnValue({ matches: true });
    const root = render().shadowRoot;
    click(navLink(root, "sozler"));

    expect(window.matchMedia).toHaveBeenCalledWith(
      "(prefers-reduced-motion: reduce)"
    );
    expect(scrollCalls[0].options.behavior).toBe("auto");
  });

  it("marka bağlantısı girişe döner ve ana başlığa odaklanır", () => {
    const root = render().shadowRoot;
    click(root.querySelector(".brand"));

    expect(scrollCalls[0].element).toBe(sectionElement(root, "giris"));
    expect(root.activeElement).toBe(root.querySelector("h1"));
  });

  it("menü düğmesi menüyü açar; Escape kapatır ve odağı düğmeye verir", async () => {
    const root = render().shadowRoot;
    const toggle = root.querySelector(".menu-toggle");
    const nav = () => root.querySelector("nav");

    expect(toggle.getAttribute("aria-expanded")).toBe("false");
    expect(toggle.getAttribute("aria-controls")).toBe(nav().id);

    toggle.click();
    await flushPromises();
    expect(toggle.getAttribute("aria-expanded")).toBe("true");
    expect(nav().classList).toContain("nav_open");

    navLink(root, "eserler").focus();
    navLink(root, "eserler").dispatchEvent(
      new KeyboardEvent("keydown", { key: "Escape", bubbles: true })
    );
    await flushPromises();
    expect(toggle.getAttribute("aria-expanded")).toBe("false");
    expect(nav().classList).not.toContain("nav_open");
    expect(root.activeElement).toBe(toggle);
  });

  it("menüden bölüm seçilince menü kapanır", async () => {
    const root = render().shadowRoot;
    const toggle = root.querySelector(".menu-toggle");

    toggle.click();
    await flushPromises();
    click(navLink(root, "anitkabir"));
    await flushPromises();

    expect(toggle.getAttribute("aria-expanded")).toBe("false");
  });

  it("görünen bölümü menüde işaretler", async () => {
    const element = render();
    const root = element.shadowRoot;

    expect(observer.options.rootMargin).toBe("-35% 0px -60% 0px");
    expect(observer.elements).toHaveLength(SECTION_IDS.length + 1);

    observer.callback([
      { target: sectionElement(root, "komutan"), isIntersecting: true }
    ]);
    await flushPromises();
    expect(navLink(root, "komutan").getAttribute("aria-current")).toBe("true");
    expect(navLink(root, "komutan").classList).toContain("nav__link_active");
    expect(root.querySelectorAll('[aria-current="true"]')).toHaveLength(1);

    observer.callback([
      { target: sectionElement(root, "komutan"), isIntersecting: false }
    ]);
    await flushPromises();
    expect(navLink(root, "komutan").hasAttribute("aria-current")).toBe(false);

    document.body.removeChild(element);
    expect(observer.disconnect).toHaveBeenCalled();
  });

  it("adres çubuğunda bölüm varsa açılışta oraya gider", () => {
    window.location.hash = "#eserler";
    const root = render().shadowRoot;

    expect(scrollCalls).toEqual([
      {
        element: sectionElement(root, "eserler"),
        options: { behavior: "auto", block: "start" }
      }
    ]);
  });

  it("IntersectionObserver yoksa da çalışır", () => {
    delete window.IntersectionObserver;
    const root = render().shadowRoot;
    expect(root.querySelectorAll(".nav__link")).toHaveLength(9);
  });
});
