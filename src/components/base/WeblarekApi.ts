import { IOrder } from "../../types";
import { IProductsResponse } from "../../types";
import { IApi } from "../../types";
import { IOrderResponse } from "../../types";

export class WeblarekApi {
    private api: IApi;

    constructor(api: IApi) {
        this.api = api;
    }

    getProducts(): Promise<IProductsResponse> {
        return this.api.get<IProductsResponse>('/product/');
    }

    orderProducts(order: IOrder): Promise<IOrderResponse> {
        return this.api.post<IOrderResponse>('/order/', order);
    }
}
