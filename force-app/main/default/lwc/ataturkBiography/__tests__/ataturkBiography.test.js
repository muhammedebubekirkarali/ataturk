import { createElement } from "lwc";
import AtaturkBiography from "c/ataturkBiography";
import { BIOGRAPHY } from "c/ataturkData";

const flushPromises = () => Promise.resolve();

describe("c-ataturk-biography", () => {
  let root;

  beforeEach(() => {
    const element = createElement("c-ataturk-biography", {
      is: AtaturkBiography
    });
    document.body.appendChild(element);
    root = element.shadowRoot;
  });

  afterEach(() => {
    while (document.body.firstChild) {
      document.body.removeChild(document.body.firstChild);
    }
  });

  const tabs = () => [...root.querySelectorAll('[role="tab"]')];
  const selectedIndex = () =>
    tabs().findIndex((tab) => tab.getAttribute("aria-selected") === "true");
  const panelTitle = () => root.querySelector(".bio__title").textContent;

  async function pressKey(key) {
    const event = new KeyboardEvent("keydown", {
      key,
      bubbles: true,
      cancelable: true
    });
    tabs()[selectedIndex()].dispatchEvent(event);
    await flushPromises();
    return event;
  }

  it("her dönem için bir sekme çizer ve ilkini seçer", () => {
    expect(tabs()).toHaveLength(BIOGRAPHY.length);
    expect(selectedIndex()).toBe(0);
    expect(tabs().map((tab) => tab.getAttribute("tabindex"))).toEqual([
      "0",
      ...Array(BIOGRAPHY.length - 1).fill("-1")
    ]);
    expect(panelTitle()).toBe(BIOGRAPHY[0].title);
    expect(root.querySelectorAll(".bio__text")).toHaveLength(
      BIOGRAPHY[0].paragraphs.length
    );
  });

  it("sekme paneli seçili sekmeyle ilişkilidir", () => {
    const panel = root.querySelector('[role="tabpanel"]');
    expect(panel.getAttribute("aria-labelledby")).toBe(tabs()[0].id);
    tabs().forEach((tab) =>
      expect(tab.getAttribute("aria-controls")).toBe(panel.id)
    );
  });

  it("tıklanan dönemi gösterir", async () => {
    tabs()[3].click();
    await flushPromises();

    expect(selectedIndex()).toBe(3);
    expect(tabs()[3].getAttribute("tabindex")).toBe("0");
    expect(panelTitle()).toBe(BIOGRAPHY[3].title);
    expect(root.querySelector(".bio__progress").textContent).toBe(
      `Dönem 4 / ${BIOGRAPHY.length}`
    );
  });

  it("yön tuşlarıyla sekmeler arasında dolaşır ve odağı taşır", async () => {
    const event = await pressKey("ArrowRight");
    expect(event.defaultPrevented).toBe(true);
    expect(selectedIndex()).toBe(1);
    expect(root.activeElement).toBe(tabs()[1]);

    await pressKey("ArrowDown");
    expect(selectedIndex()).toBe(2);

    await pressKey("ArrowUp");
    await pressKey("ArrowLeft");
    expect(selectedIndex()).toBe(0);
  });

  it("baştan sona ve sondan başa sarar", async () => {
    await pressKey("ArrowLeft");
    expect(selectedIndex()).toBe(BIOGRAPHY.length - 1);

    await pressKey("ArrowRight");
    expect(selectedIndex()).toBe(0);
  });

  it("Home ve End ilk ve son döneme gider", async () => {
    await pressKey("End");
    expect(selectedIndex()).toBe(BIOGRAPHY.length - 1);
    expect(root.activeElement).toBe(tabs()[BIOGRAPHY.length - 1]);

    await pressKey("Home");
    expect(selectedIndex()).toBe(0);
  });

  it("diğer tuşları yok sayar", async () => {
    const event = await pressKey("a");
    expect(event.defaultPrevented).toBe(false);
    expect(selectedIndex()).toBe(0);
  });
});
