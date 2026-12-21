import { createElement } from "lwc";
import AtaturkGallery from "c/ataturkGallery";
import { GALLERY, IMAGES } from "c/ataturkData";

const flushPromises = () => Promise.resolve();
const text = (node) => node.textContent.replace(/\s+/g, " ").trim();
const PHOTOS = GALLERY.map((id) => IMAGES.find((image) => image.id === id));

describe("c-ataturk-gallery", () => {
  let root;

  beforeEach(() => {
    window.HTMLDialogElement.prototype.showModal = jest.fn(
      function showModal() {
        this.setAttribute("open", "");
      }
    );
    window.HTMLDialogElement.prototype.close = jest.fn(function close() {
      this.removeAttribute("open");
      this.dispatchEvent(new CustomEvent("close"));
    });
    const element = createElement("c-ataturk-gallery", { is: AtaturkGallery });
    document.body.appendChild(element);
    root = element.shadowRoot;
  });

  afterEach(() => {
    while (document.body.firstChild) {
      document.body.removeChild(document.body.firstChild);
    }
    delete window.HTMLDialogElement.prototype.showModal;
    delete window.HTMLDialogElement.prototype.close;
  });

  const tiles = () => [...root.querySelectorAll(".tile")];
  const dialog = () => root.querySelector("dialog");

  it("her fotoğraf için açıklamasıyla adlandırılmış bir düğme çizer", () => {
    expect(tiles()).toHaveLength(GALLERY.length);
    tiles().forEach((tile, index) => {
      expect(text(tile)).toBe(PHOTOS[index].caption);
      expect(tile.querySelector("img").getAttribute("alt")).toBe("");
      expect(tile.getAttribute("aria-haspopup")).toBe("dialog");
    });
  });

  it("tıklanan fotoğrafı büyütülmüş görünümde açar", async () => {
    tiles()[3].click();
    await flushPromises();

    expect(dialog().showModal).toHaveBeenCalled();
    expect(dialog().hasAttribute("open")).toBe(true);
    const img = dialog().querySelector(".lightbox__img");
    expect(img.getAttribute("src")).toBe(
      `AtaturkSergi/gorseller/${PHOTOS[3].file}`
    );
    expect(img.getAttribute("alt")).toBe(PHOTOS[3].alt);
    expect(text(dialog().querySelector(".lightbox__text"))).toBe(
      PHOTOS[3].caption
    );
    expect(text(dialog().querySelector(".lightbox__counter"))).toBe(
      `Fotoğraf 4 / ${GALLERY.length}`
    );
    expect(dialog().getAttribute("aria-labelledby")).toBe(
      dialog().querySelector(".lightbox__counter").id
    );
  });

  it("ok tuşları ve düğmeler fotoğraflar arasında gezinir", async () => {
    tiles()[0].click();
    await flushPromises();
    const keydown = (key) => {
      const event = new KeyboardEvent("keydown", {
        key,
        bubbles: true,
        cancelable: true
      });
      dialog().dispatchEvent(event);
      return event;
    };
    const caption = () => text(dialog().querySelector(".lightbox__text"));

    expect(keydown("ArrowRight").defaultPrevented).toBe(true);
    await flushPromises();
    expect(caption()).toBe(PHOTOS[1].caption);

    keydown("ArrowLeft");
    keydown("ArrowLeft");
    await flushPromises();
    expect(caption()).toBe(PHOTOS[PHOTOS.length - 1].caption);

    dialog().querySelector(".lightbox__step_next").click();
    await flushPromises();
    expect(caption()).toBe(PHOTOS[0].caption);

    expect(keydown("a").defaultPrevented).toBe(false);
  });

  it("kapanınca odak açan fotoğrafa döner", async () => {
    tiles()[2].click();
    await flushPromises();
    dialog().querySelector(".lightbox__close").click();
    await flushPromises();

    expect(dialog().hasAttribute("open")).toBe(false);
    expect(root.activeElement).toBe(tiles()[2]);
  });
});
