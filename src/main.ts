import "./scss/styles.scss";
import { Cart } from "./components/base/Models/Cart";
import { Products } from "./components/base/Models/Products";
import { Buyer } from "./components/base/Models/Buyer";
import { apiProducts } from "./utils/data";
import { Api } from "./components/base/Api";
import { WeblarekApi } from "./components/base/WeblarekApi";
import { API_URL } from "./utils/constants";

const productsModel = new Products();
productsModel.setProducts(apiProducts.items);
console.log("Массив товаров:", productsModel.getProducts());
console.log(
  "Товар по id",
  productsModel.getProductById("c101ab44-ed99-4a54-990d-47aa2bb4e7d9"),
);
productsModel.setSelectedProduct({
  category: "софт-скил",
  description: "Если планируете решать задачи в тренажёре, берите два.",
  id: "854cef69-976d-4c2a-a18c-2aa45046c390",
  image: "/5_Dots.svg",
  price: 750,
  title: "+1 час в сутках",
});
console.log("Выдеенный товар:", productsModel.getSelectedProduct());

console.log("################################");

const cartModel = new Cart();
console.log("Корзина изначально", cartModel.getItems());
cartModel.addItem({
  category: "софт-скил",
  description: "Если планируете решать задачи в тренажёре, берите два.",
  id: "854cef69-976d-4c2a-a18c-2aa45046c390",
  image: "/5_Dots.svg",
  price: 750,
  title: "+1 час в сутках",
});

console.log("В корзину добавили один товар", cartModel.getItems());

cartModel.addItem({
  category: "другое",
  description:
    "Лизните этот леденец, чтобы мгновенно запоминать и узнавать любой цветовой код CSS.",
  id: "c101ab44-ed99-4a54-990d-47aa2bb4e7d9",
  image: "/Shell.svg",
  price: 1450,
  title: "HEX-леденец",
});

console.log(`В корзине ${cartModel.getCount()} товара`, cartModel.getItems());

console.log(`Стоимомть всех товаров`, cartModel.getTotalPrice());

cartModel.removeItem({
  category: "другое",
  description:
    "Лизните этот леденец, чтобы мгновенно запоминать и узнавать любой цветовой код CSS.",
  id: "c101ab44-ed99-4a54-990d-47aa2bb4e7d9",
  image: "/Shell.svg",
  price: 1450,
  title: "HEX-леденец",
});

console.log("Удалили один товар из корзины", cartModel.getItems());
console.log(
  "Наличие товара true",
  cartModel.hasProduct("854cef69-976d-4c2a-a18c-2aa45046c390"),
);
console.log(
  "Наличие товара false",
  cartModel.hasProduct("c101ab44-ed99-4a54-990d-47aa2bb4e7d9"),
);
cartModel.clear();
console.log("Корзина после очистки", cartModel.getItems());

console.log("################################");

const buyerModel = new Buyer();
buyerModel.setAddress("Ул. Новая д. 15/1");
buyerModel.setEmail("exemple@gmail.com");
buyerModel.setPayment("card");
console.log("Валидация частично заполненной формы", buyerModel.validate());
// console.log('Попытка получить данные', buyerModel.getData());
buyerModel.setPhone("8989898989");
console.log("Попытка получить данные", buyerModel.getData());
console.log("Валидация заполненной формы", buyerModel.validate());
buyerModel.clear();
console.log("Валидация полностью не заполненной формы", buyerModel.validate());

const api = new Api(API_URL);
const webApi = new WeblarekApi(api);
const productsAPI = new Products();
const response = await webApi.getProducts();
productsAPI.setProducts(response.items);

console.log("################################");

console.log("Продукты с сервера", productsAPI.getProducts());
