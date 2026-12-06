import { IProduct } from "../../types";
import { IEvents } from "../base/Events";

export class Cart {
  private items: IProduct[] = [];

  constructor(protected events: IEvents) { }

  getItems(): IProduct[] {
    return [...this.items];
  }

  addItem(product: IProduct): void {
    this.items.push(product);
    this.events.emit('cart:changed');
  }

  removeItem(product: IProduct): void {
    this.items = this.items.filter((item) => {
      if (item.id !== product.id) {
        return item;
      }
    });
    this.events.emit('cart:changed');
  }

  clear(): void {
    this.items = [];
    this.events.emit('cart:changed');
  }

  getTotalPrice(): number {
    return this.items.reduce((acc, item) => {
      acc += item.price ?? 0;
      return acc;
    }, 0);
  }

  getCount(): number {
    return this.items.length;
  }

  hasProduct(id: string): boolean {
    return this.items.some((item) => {
      return item.id === id;
    });
  }
}
