import { Component } from "../base/Component";
import { ensureElement } from "../../utils/utils";
import { IEvents } from "../base/Events";
import { TPayment, TErrors } from "../../types";

export type FormData = {
  valid: boolean;
  errors: TErrors;
}

export class Form<T> extends Component<FormData & T> {
  protected submitButtonElement: HTMLButtonElement;
  protected errorsElement: HTMLElement;

  constructor(protected container: HTMLFormElement, protected events: IEvents) {
    super(container);

    this.submitButtonElement = ensureElement<HTMLButtonElement>('button[type=submit]', this.container);
    this.errorsElement = ensureElement<HTMLElement>('.form__errors', this.container);
  }

  set valid(value: boolean) {
    this.submitButtonElement.disabled = !value;
  }

  set errors(value: TErrors) {
    this.errorsElement.textContent = Object.values(value).join(' ');
  }
}

export type OrderFormData = {
  payment: TPayment | null;
  address: string;
}

export class OrderForm extends Form<OrderFormData> {
  protected cardButtonElement: HTMLButtonElement;
  protected cashButtonElement: HTMLButtonElement;
  protected addressInputElement: HTMLInputElement;

  constructor(container: HTMLFormElement, events: IEvents) {
    super(container, events);

    this.cardButtonElement = ensureElement<HTMLButtonElement>('button[name="card"]', this.container);
    this.cashButtonElement = ensureElement<HTMLButtonElement>('button[name="cash"]', this.container);
    this.addressInputElement = ensureElement<HTMLInputElement>('input[name="address"]', this.container);

    this.cardButtonElement.addEventListener('click', () => {
      this.events.emit('payment:change', { payment: 'card' });
    });

    this.cashButtonElement.addEventListener('click', () => {
      this.events.emit('payment:change', { payment: 'cash' });
    });

    this.addressInputElement.addEventListener('input', () => {
      this.events.emit('address:change', { address: this.addressInputElement.value });
    });

    this.container.addEventListener('submit', (event: Event) => {
      event.preventDefault();
      this.events.emit('order:submit');
    });
  }

  set payment(value: TPayment | null) {
    this.cardButtonElement.classList.toggle('button_alt-active', value === 'card');
    this.cashButtonElement.classList.toggle('button_alt-active', value === 'cash');
  }

  set address(value: string) {
    this.addressInputElement.value = value;
  }
}

export type ContactsFormData = {
  email: string;
  phone: string;
}

export class ContactsForm extends Form<ContactsFormData> {
  protected emailInputElement: HTMLInputElement;
  protected phoneInputElement: HTMLInputElement;

  constructor(container: HTMLFormElement, events: IEvents) {
    super(container, events);

    this.emailInputElement = ensureElement<HTMLInputElement>('input[name="email"]', this.container);
    this.phoneInputElement = ensureElement<HTMLInputElement>('input[name="phone"]', this.container);

    this.emailInputElement.addEventListener('input', () => {
      this.events.emit('email:change', { email: this.emailInputElement.value });
    });

    this.phoneInputElement.addEventListener('input', () => {
      this.events.emit('phone:change', { phone: this.phoneInputElement.value });
    });

    this.container.addEventListener('submit', (event: Event) => {
      event.preventDefault();
      this.events.emit('contacts:submit');
    });
  }

  set email(value: string) {
    this.emailInputElement.value = value;
  }

  set phone(value: string) {
    this.phoneInputElement.value = value;
  }
}
