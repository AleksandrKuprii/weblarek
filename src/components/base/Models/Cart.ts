import { IProduct } from "../../../types";

export class Cart {
  private items: IProduct[] = [];

  getItems(): IProduct[] {
    return [...this.items];
  }

  addItem(product: IProduct): void {
    this.items.push(product);
  }

  removeItem(product: IProduct): void {
    this.items = this.items.filter((item) => {
      if (item.id !== product.id){
        return item;
      }
    });
  }

  clear(): void {
    this.items = [];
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
