import { IProduct } from "../../types";
import { IEvents } from "../base/Events";

export class Products {
  private products: IProduct[] = [];
  private selectedProduct: IProduct | null = null;

  constructor(protected events: IEvents) {}

  setProducts(products: IProduct[]): void {
    this.products = [...products];
    this.events.emit('products:changed');
  }

  getProducts(): IProduct[] {
    return [...this.products];
  }

  getProductById(id: string): IProduct | undefined {
    return this.products.find((product) => {
      return product.id === id;
    });
  }

  setSelectedProduct(product: IProduct | null): void {
    this.selectedProduct = product;
    this.events.emit('product:selected');
  }

  getSelectedProduct(): IProduct | null {
    return this.selectedProduct;
  }
}
