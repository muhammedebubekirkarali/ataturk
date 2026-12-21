import { createElement } from "lwc";
import AtaturkJourney from "c/ataturkJourney";
import { JOURNEY } from "c/ataturkData";

const flushPromises = () => Promise.resolve();
const text = (node) => node.textContent.replace(/\s+/g, " ").trim();

describe("c-ataturk-journey", () => {
  let root;

  beforeEach(() => {
    const element = createElement("c-ataturk-journey", { is: AtaturkJourney });
    document.body.appendChild(element);
    root = element.shadowRoot;
  });

  afterEach(() => {
    while (document.body.firstChild) {
      document.body.removeChild(document.body.firstChild);
    }
  });

  const title = () => text(root.querySelector(".stop__title"));
  const currentStops = () =>
    [...root.querySelectorAll('.stops__button[aria-current="true"]')].map(
      (button) => button.dataset.id
    );
  const selectedMarkers = () =>
    [...root.querySelectorAll(".marker_selected")].map(
      (marker) => marker.dataset.id
    );

  it("haritayı erişilebilir ad ve açıklamayla çizer", () => {
    const svg = root.querySelector("svg");
    expect(svg.getAttribute("role")).toBe("img");
    expect(text(svg.querySelector("title"))).toBe("Millî Mücadele haritası");
    JOURNEY.forEach((stop) =>
      expect(text(svg.querySelector("desc"))).toContain(stop.place)
    );
    expect(root.querySelectorAll(".marker")).toHaveLength(JOURNEY.length);
    expect(root.querySelector(".map__route_land").getAttribute("d")).toMatch(
      /^M/
    );
  });

  it("Samsun'dan başlar", () => {
    expect(title()).toBe("Samsun'a çıkış");
    expect(text(root.querySelector(".stop__counter [aria-hidden]"))).toBe(
      `2 / ${JOURNEY.length}`
    );
    expect(currentStops()).toEqual(["samsun"]);
    expect(selectedMarkers()).toEqual(["samsun"]);
    expect(root.querySelector(".stop").getAttribute("aria-live")).toBe(
      "polite"
    );
  });

  it("listeden seçilen durağı gösterir", async () => {
    root.querySelector('.stops__button[data-id="sivas"]').click();
    await flushPromises();

    const sivas = JOURNEY.find((stop) => stop.id === "sivas");
    expect(title()).toBe(sivas.title);
    expect(text(root.querySelector(".stop__date"))).toBe(sivas.date);
    expect(root.querySelector(".stop__date").getAttribute("datetime")).toBe(
      sivas.iso
    );
    expect(text(root.querySelector(".stop__kind"))).toBe("Kongre");
    expect(root.querySelector(".stop__figure").imageId).toBe("sivas-1919");
    expect(currentStops()).toEqual(["sivas"]);
    expect(selectedMarkers()).toEqual(["sivas"]);
  });

  it("haritadaki işarete tıklanınca durağı seçer", async () => {
    root
      .querySelector('.marker[data-id="izmir"]')
      .dispatchEvent(new MouseEvent("click", { bubbles: true }));
    await flushPromises();

    expect(title()).toBe("İzmir'in kurtuluşu");
    expect(text(root.querySelector(".stop__kind"))).toBe("Muharebe");
    expect(root.querySelector(".stop__figure")).toBeNull();
  });

  it("önceki ve sonraki düğmeleri baştan sona sarar", async () => {
    root.querySelector(".stop__nav_previous").click();
    root.querySelector(".stop__nav_previous").click();
    await flushPromises();
    expect(title()).toBe(JOURNEY[JOURNEY.length - 1].title);

    root.querySelector(".stop__nav_next").click();
    await flushPromises();
    expect(title()).toBe(JOURNEY[0].title);
  });

  it("durak düğmeleri tarih ve yer adıyla okunur", () => {
    const first = root.querySelector(".stops__button");
    expect(text(first)).toBe(`${JOURNEY[0].date}, ${JOURNEY[0].place}`);
  });
});
