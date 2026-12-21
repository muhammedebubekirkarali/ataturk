import { createElement } from "lwc";
import AtaturkSources from "c/ataturkSources";
import { SOURCES } from "c/ataturkData";

describe("c-ataturk-sources", () => {
  let root;

  beforeEach(() => {
    const element = createElement("c-ataturk-sources", { is: AtaturkSources });
    document.body.appendChild(element);
    root = element.shadowRoot;
  });

  afterEach(() => {
    while (document.body.firstChild) {
      document.body.removeChild(document.body.firstChild);
    }
  });

  const items = () => [...root.querySelectorAll(".source")];

  it("her kaynağı yazar, eser ve ayrıntı sırasıyla okutur", () => {
    expect(
      items().map((item) => item.textContent.replace(/\s+/g, " ").trim())
    ).toEqual(
      SOURCES.map(
        (source) =>
          `${source.author}: ${source.title}${source.url ? " (yeni sekmede açılır)" : ""}, ${source.detail}`
      )
    );
  });

  it("kitapları künye, web kaynaklarını bağlantı olarak gösterir", () => {
    expect(
      items().map(
        (item) => item.querySelector("a")?.getAttribute("href") ?? null
      )
    ).toEqual(SOURCES.map((source) => source.url ?? null));
    expect(
      items().map((item) => item.querySelector("cite")?.textContent ?? null)
    ).toEqual(SOURCES.map((source) => (source.url ? null : source.title)));
  });

  it("dış bağlantılar yeni sekmede güvenli açılır", () => {
    const links = root.querySelectorAll("a");
    expect(links.length).toBeGreaterThan(0);
    links.forEach((link) => {
      expect(link.getAttribute("target")).toBe("_blank");
      expect(link.getAttribute("rel")).toBe("noopener noreferrer");
    });
  });
});
