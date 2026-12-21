import { createElement } from "lwc";
import AtaturkBattles from "c/ataturkBattles";
import { BATTLES } from "c/ataturkData";

describe("c-ataturk-battles", () => {
  afterEach(() => {
    while (document.body.firstChild) {
      document.body.removeChild(document.body.firstChild);
    }
  });

  it("her muharebe için bir kart ve varsa sözünü gösterir", () => {
    const element = createElement("c-ataturk-battles", { is: AtaturkBattles });
    document.body.appendChild(element);
    const cards = [...element.shadowRoot.querySelectorAll(".battle")];

    expect(cards.map((card) => card.querySelector("h3").textContent)).toEqual(
      BATTLES.map((battle) => battle.name)
    );
    expect(
      cards.map((card) => card.querySelector(".battle__years").textContent)
    ).toEqual(BATTLES.map((battle) => battle.years));
    expect(
      cards.map((card) => card.querySelector("blockquote")?.textContent ?? null)
    ).toEqual(
      BATTLES.map((battle) => (battle.quote ? `“${battle.quote}”` : null))
    );
  });
});
