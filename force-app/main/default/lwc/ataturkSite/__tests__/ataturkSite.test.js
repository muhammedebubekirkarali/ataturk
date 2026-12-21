import { createElement } from "lwc";
import { loadStyle } from "lightning/platformResourceLoader";
import AtaturkSite from "c/ataturkSite";

jest.mock(
  "lightning/platformResourceLoader",
  () => ({ loadStyle: jest.fn(() => Promise.resolve()) }),
  { virtual: true }
);

const SECTIONS = [
  ["hayati", "paper"],
  ["kronoloji", "surface"],
  ["milli-mucadele", "night"],
  ["komutan", "paper"],
  ["inkilaplar", "surface"],
  ["ilkeler", "night"],
  ["hitabe", "black"],
  ["sozler", "black"],
  ["eserler", "paper"],
  ["galeri", "night"],
  ["anitkabir", "paper"],
  ["kaynakca", "surface"]
];
const SECTION_IDS = SECTIONS.map(([id]) => id);

let observer;

class MockIntersectionObserver {
  constructor(callback, options) {
    this.callback = callback;
    this.options = options;
    this.elements = [];
    this.disconnect = jest.fn();
    this.unobserve = jest.fn();
    if (options && options.rootMargin === "-40% 0px -55% 0px") {
      observer = this;
    }
  }

  observe(element) {
    this.elements.push(element);
  }
}

const flushPromises = () => Promise.resolve();
const text = (node) => node.textContent.replace(/\s+/g, " ").trim();

describe("c-ataturk-site", () => {
  let scrollCalls;

  beforeEach(() => {
    observer = undefined;
    scrollCalls = [];
    loadStyle.mockClear();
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
  const menuLink = (root, id) =>
    root.querySelector(`.menu__link[data-target="${id}"]`);

  function click(target) {
    const event = new MouseEvent("click", { bubbles: true, cancelable: true });
    target.dispatchEvent(event);
    return event;
  }

  function key(target, name, options = {}) {
    const event = new KeyboardEvent("keydown", {
      key: name,
      bubbles: true,
      cancelable: true,
      ...options
    });
    target.dispatchEvent(event);
    return event;
  }

  it("yazı tiplerini statik kaynaktan yükler", () => {
    render();
    expect(loadStyle).toHaveBeenCalledWith(
      expect.anything(),
      expect.stringContaining("AtaturkSergi/fontlar/fonts.css")
    );
  });

  it("Türkçe giriş bölümünü portre, imza ve eylemlerle çizer", () => {
    const root = render().shadowRoot;

    expect(root.querySelector(".site").getAttribute("lang")).toBe("tr");
    expect(text(root.querySelector("h1"))).toBe("Mustafa Kemal Atatürk");
    expect(text(root.querySelector(".hero__years"))).toBe("1881 — 1938");

    const portrait = root.querySelector(".hero__portrait");
    expect(portrait.getAttribute("src")).toContain(
      "AtaturkSergi/gorseller/portre-1930lar.jpg"
    );
    expect(portrait.getAttribute("alt")).toMatch(/portresi/);
    expect(root.querySelector(".hero__signature").getAttribute("alt")).toBe("");
    expect(text(root.querySelector(".hero__credit"))).toMatch(
      /Nationaal Archief/
    );

    const actions = [...root.querySelectorAll(".hero__action")];
    expect(actions.map((action) => action.dataset.target)).toEqual([
      "hayati",
      "hitabe"
    ]);
    expect(actions[0].classList).toContain("hero__action_primary");
  });

  it("dört öne çıkan bilgiyi gösterir", () => {
    const root = render().shadowRoot;
    const facts = root.querySelectorAll(".fact");
    expect(facts).toHaveLength(4);
    expect(text(facts[0].querySelector("dt"))).toBe("Cumhurbaşkanlığı süresi");
    expect(text(facts[0].querySelector(".fact__value"))).toBe("15 yıl");
  });

  it("on iki bölümü sırasıyla ve tonlarıyla gösterir", () => {
    const root = render().shadowRoot;
    const sections = [...root.querySelectorAll("c-ataturk-section")];
    expect(sections.map((section) => [section.name, section.tone])).toEqual(
      SECTIONS
    );
  });

  it("içindekiler kısımlara göre numaralı bağlantılar içerir", () => {
    const root = render().shadowRoot;
    const parts = [...root.querySelectorAll(".menu__part-title")].map(text);
    expect(parts).toEqual([
      "I · Bir Ömür",
      "II · Millî Mücadele",
      "III · Cumhuriyet",
      "IV · Söz ve Kalem",
      "V · Miras"
    ]);

    const links = [...root.querySelectorAll(".menu__link")];
    expect(links.map((link) => link.dataset.target)).toEqual(SECTION_IDS);
    expect(
      links.map((link) => text(link.querySelector(".menu__index")))
    ).toEqual(
      SECTION_IDS.map((id, index) => String(index + 1).padStart(2, "0"))
    );
    // Jest yapay gölge DOM kullanır; orada LWC "#bolum" bağlantılarına ek koyar
    links.forEach((link) =>
      expect(link.getAttribute("href")).toMatch(
        new RegExp(`^#${link.dataset.target}(-\\d+)?$`)
      )
    );
  });

  it("menü düğmesi içindekileri açar ve odağı ilk bağlantıya taşır", async () => {
    const root = render().shadowRoot;
    const toggle = root.querySelector(".menu-toggle");
    const nav = () => root.querySelector("nav");

    expect(toggle.getAttribute("aria-expanded")).toBe("false");
    expect(toggle.getAttribute("aria-controls")).toBe(nav().id);
    expect(text(toggle)).toBe("İçindekiler");

    toggle.click();
    await flushPromises();

    expect(toggle.getAttribute("aria-expanded")).toBe("true");
    expect(nav().classList).toContain("menu_open");
    expect(text(toggle)).toBe("Kapat");
    expect(root.querySelector(".masthead").classList).toContain(
      "masthead_solid"
    );
    expect(root.activeElement).toBe(root.querySelector(".menu__link"));
  });

  it("menü açıkken odak menü içinde döner, Escape menüyü kapatır", async () => {
    const root = render().shadowRoot;
    const toggle = root.querySelector(".menu-toggle");
    toggle.click();
    await flushPromises();

    const links = [...root.querySelectorAll(".menu__link")];
    const last = links[links.length - 1];

    last.focus();
    const forward = key(last, "Tab");
    expect(forward.defaultPrevented).toBe(true);
    expect(root.activeElement).toBe(toggle);

    const backward = key(toggle, "Tab", { shiftKey: true });
    expect(backward.defaultPrevented).toBe(true);
    expect(root.activeElement).toBe(last);

    key(last, "Escape");
    await flushPromises();
    expect(toggle.getAttribute("aria-expanded")).toBe("false");
    expect(root.querySelector("nav").classList).not.toContain("menu_open");
    expect(root.activeElement).toBe(toggle);
  });

  it("menü kapalıyken Tab ve Escape'e karışmaz", () => {
    const root = render().shadowRoot;
    const toggle = root.querySelector(".menu-toggle");
    expect(key(toggle, "Tab").defaultPrevented).toBe(false);
    expect(key(toggle, "Escape").defaultPrevented).toBe(false);
  });

  it("menü bağlantısı bölüme kaydırır, odağı başlığa taşır ve menüyü kapatır", async () => {
    const root = render().shadowRoot;
    const toggle = root.querySelector(".menu-toggle");
    toggle.click();
    await flushPromises();

    const event = click(menuLink(root, "milli-mucadele"));
    await flushPromises();

    const target = sectionElement(root, "milli-mucadele");
    expect(event.defaultPrevented).toBe(true);
    expect(scrollCalls).toEqual([
      { element: target, options: { behavior: "smooth", block: "start" } }
    ]);
    expect(target.shadowRoot.activeElement).toBe(
      target.shadowRoot.querySelector("h2")
    );
    expect(toggle.getAttribute("aria-expanded")).toBe("false");
  });

  it("hareketin azaltılması tercih edildiğinde anında kaydırır", () => {
    window.matchMedia = jest.fn().mockReturnValue({ matches: true });
    const root = render().shadowRoot;
    click(root.querySelector('.hero__action[data-target="hitabe"]'));

    expect(scrollCalls[0].element).toBe(sectionElement(root, "hitabe"));
    expect(scrollCalls[0].options.behavior).toBe("auto");
  });

  it("marka ve başa dön bağlantıları girişe döner ve ana başlığa odaklanır", () => {
    const root = render().shadowRoot;
    click(root.querySelector(".footer__top"));

    expect(scrollCalls[0].element).toBe(sectionElement(root, "giris"));
    expect(root.activeElement).toBe(root.querySelector("h1"));

    click(root.querySelector(".brand"));
    expect(scrollCalls[1].element).toBe(sectionElement(root, "giris"));
  });

  it("kaydırınca üst çubuk koyulaşır ve ilerleme çubuğu dolar", async () => {
    const root = render().shadowRoot;
    expect(root.querySelector(".masthead").classList).not.toContain(
      "masthead_solid"
    );

    Object.defineProperty(document.documentElement, "scrollHeight", {
      configurable: true,
      value: window.innerHeight + 1000
    });
    Object.defineProperty(window, "scrollY", {
      configurable: true,
      value: 250
    });
    window.dispatchEvent(new CustomEvent("scroll"));
    await flushPromises();

    expect(root.querySelector(".masthead").classList).toContain(
      "masthead_solid"
    );
    expect(root.querySelector(".progress__bar").style.transform).toBe(
      "scaleX(0.25)"
    );

    Object.defineProperty(window, "scrollY", { configurable: true, value: 0 });
    delete document.documentElement.scrollHeight;
  });

  it("görünen bölümü üst çubukta ve içindekilerde işaretler", async () => {
    const element = render();
    const root = element.shadowRoot;

    expect(observer.elements).toHaveLength(SECTION_IDS.length + 1);

    observer.callback([
      { target: sectionElement(root, "komutan"), isIntersecting: true }
    ]);
    await flushPromises();
    expect(menuLink(root, "komutan").getAttribute("aria-current")).toBe("true");
    expect(menuLink(root, "komutan").classList).toContain("menu__link_active");
    expect(root.querySelectorAll('[aria-current="true"]')).toHaveLength(1);
    expect(text(root.querySelector(".masthead__current"))).toBe("Komutan");

    observer.callback([
      { target: sectionElement(root, "komutan"), isIntersecting: false }
    ]);
    await flushPromises();
    expect(menuLink(root, "komutan").hasAttribute("aria-current")).toBe(false);
    expect(text(root.querySelector(".masthead__current"))).toBe("");

    document.body.removeChild(element);
    expect(observer.disconnect).toHaveBeenCalled();
  });

  it("adres çubuğunda bölüm varsa açılışta oraya gider", () => {
    window.location.hash = "#galeri";
    const root = render().shadowRoot;

    expect(scrollCalls).toEqual([
      {
        element: sectionElement(root, "galeri"),
        options: { behavior: "auto", block: "start" }
      }
    ]);
  });

  it("IntersectionObserver yoksa da çalışır ve içerik görünür kalır", () => {
    delete window.IntersectionObserver;
    const root = render().shadowRoot;
    expect(root.querySelectorAll(".menu__link")).toHaveLength(12);
    expect(root.querySelector(".site").classList).not.toContain("reveal-ready");
  });
});
