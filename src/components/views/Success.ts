import { Component } from "../base/Component";
import { ensureElement } from "../../utils/utils";
import { IEvents } from "../base/Events";

type SuccessData = {
  total: number;
}

export class Success extends Component<SuccessData> {
  protected descriptionElement: HTMLElement;
  protected closeButtonElement: HTMLButtonElement;

  constructor(container: HTMLElement, protected events: IEvents) {
    super(container);

    this.descriptionElement = ensureElement<HTMLElement>('.order-success__description', this.container);
    this.closeButtonElement = ensureElement<HTMLButtonElement>('.order-success__close', this.container);

    this.closeButtonElement.addEventListener('click', () => {
      this.events.emit('success:close');
    });
  }

  set total(value: number) {
    this.descriptionElement.textContent = `Списано ${value} синапсов`;
  }
}