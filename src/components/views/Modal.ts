import { Component } from "../base/Component";
import { ensureElement } from "../../utils/utils";
import { IEvents } from "../base/Events";

type ModalData = {
  content: HTMLElement | null;
}

export class Modal extends Component<ModalData> {
  protected closeButtonElement: HTMLButtonElement;
  protected contentElement: HTMLElement;

  constructor(container: HTMLElement, protected events: IEvents) {
    super(container);

    this.closeButtonElement = ensureElement<HTMLButtonElement>('.modal__close', this.container);
    this.contentElement = ensureElement<HTMLElement>('.modal__content', this.container);

    this.closeButtonElement.addEventListener('click', this.close.bind(this));
    this.container.addEventListener('click', this.close.bind(this));
    this.contentElement.addEventListener('click', (event) => event.stopPropagation());
  }

  set content(value: HTMLElement | null) {
    if (value) {
      this.contentElement.replaceChildren(value);
    } else {
      this.contentElement.replaceChildren();
    }
  }

  open() {
    this.events.emit('modal:open');
    this.container.classList.add('modal_active');
    
  }

  close() {
    this.container.classList.remove('modal_active');
    this.events.emit('modal:close');
  }
}
