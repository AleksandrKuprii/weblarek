import { IBuyer } from "../../types";
import { TPayment } from "../../types";
import { TErrors } from "../../types";
import { IEvents } from "../base/Events";

export class Buyer {
  private payment: TPayment | null = null;
  private address: string = "";
  private phone: string = "";
  private email: string = "";

  constructor(protected events: IEvents) { }

  setPayment(payment: TPayment): void {
    this.payment = payment;
    this.events.emit('buyer:changed');
  }

  setAddress(address: string): void {
    this.address = address;
    this.events.emit('buyer:changed');
  }

  setPhone(phone: string): void {
    this.phone = phone;
    this.events.emit('buyer:changed');
  }

  setEmail(email: string): void {
    this.email = email;
    this.events.emit('buyer:changed');
  }

  getData(): IBuyer {
    return {
      payment: this.payment,
      address: this.address,
      phone: this.phone,
      email: this.email,
    };
  }

  clear(): void {
    this.payment = null;
    this.address = "";
    this.phone = "";
    this.email = "";
    this.events.emit('buyer:changed');
  }

  validate(): TErrors {
    const errors: TErrors = {};
    if (this.address === "") {
      errors.address = "Укажите адресс";
    }
    if (this.payment === null) {
      errors.payment = "Не выбран вид оплаты!";
    }
    if (this.email === "") {
      errors.email = "Укажите email!";
    }
    if (this.phone === "") {
      errors.phone = "Укажите номер тефона!";
    }
    return errors;
  }
}
