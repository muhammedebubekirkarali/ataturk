import { createElement } from "lwc";
import AtaturkAddress from "c/ataturkAddress";
import { ADDRESS } from "c/ataturkData";

const text = (node) => node.textContent.replace(/\s+/g, " ").trim();

describe("c-ataturk-address", () => {
  afterEach(() => {
    while (document.body.firstChild) {
      document.body.removeChild(document.body.firstChild);
    }
  });

  it("Gençliğe Hitabe'yi tam metin, kaynak ve imzayla gösterir", () => {
    const element = createElement("c-ataturk-address", { is: AtaturkAddress });
    document.body.appendChild(element);
    const root = element.shadowRoot;
    const paragraphs = [...root.querySelectorAll("blockquote p")];

    expect(paragraphs.map(text)).toEqual(ADDRESS.paragraphs);
    expect(paragraphs[0].classList).toContain("address__paragraph_first");
    expect(paragraphs[2].classList).toContain("address__paragraph_last");
    expect(text(root.querySelector(".address__source"))).toBe(
      "Mustafa Kemal Atatürk · Nutuk, 20 Ekim 1927"
    );
    expect(root.querySelector(".address__signature").getAttribute("alt")).toBe(
      ""
    );
  });
});
