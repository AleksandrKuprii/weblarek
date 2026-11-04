import { IBuyer } from "../../../types";
import { TPayment } from "../../../types";
import { TErrors } from "../../../types";


export class Buyer {
  private payment: TPayment | null = null;
  private address: string | null = null;
  private phone: string | null = null;
  private email: string | null = null;

  setPayment(payment: TPayment): void {
    this.payment = payment;
  }

  setAddress(address: string): void {
    this.address = address;
  }

  setPhone(phone: string): void {
    this.phone = phone;
  }

  setEmail(email: string): void {
    this.email = email;
  }

  getData(): IBuyer {
    if (this.payment && this.address && this.phone && this.email) {
      return {
        payment: this.payment,
        address: this.address,
        phone: this.phone,
        email: this.email,
      };
    } else {
      throw new Error("Отсутствуют некоторые данные!");
    }
  }

  clear(): void {
    this.payment = null;
    this.address = null;
    this.phone = null;
    this.email = null;
  }

  validate(): TErrors {
    let errors: TErrors = {};
    if (this.address === null) {
      errors.address = "Укажите адресс";
    }
    if (this.payment === null) {
      errors.payment = "Не выбран вид оплаты!";
    }
    if (this.email === null) {
      errors.email = "Укажите email!";
    }
    if (this.phone === null) {
      errors.phone = "Укажите номер тефона!";
    }
    return errors;
  }
}
