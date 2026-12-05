import "./scss/styles.scss";
// import { Cart } from "./components/Models/Cart";
// import { Products } from "./components/Models/Products";
// import { Buyer } from "./components/Models/Buyer";
// import { apiProducts } from "./utils/data";
// import { Api } from "./components/base/Api";
// import { WeblarekApi } from "./components/WeblarekApi";
// import { API_URL } from "./utils/constants";
// import { IProductsResponse } from "./types";
// import { Header } from "./components/views/Header";
// import { cloneTemplate } from "./utils/utils";
// import { ensureElement } from "./utils/utils";
// import { EventEmitter } from "./components/base/Events";
// import { Modal } from "./components/views/Modal";
// import { CardBasket } from "./components/views/Card";
// import { CardCatalog } from "./components/views/Card";
// import { CardPreview } from "./components/views/Card";
// import { OrderForm, ContactsForm } from './components/views/Form'; // проверь свой путь к файлу

import './scss/styles.scss';
import { EventEmitter } from './components/base/Events';
import { Modal } from './components/views/Modal'; // проверь путь к файлу Modal.ts
import { Success } from './components/views/Success'; // проверь путь к файлу Success.ts
import { cloneTemplate, ensureElement } from './utils/utils';

// 1. Инициализируем брокер событий и модальное окно
const events = new EventEmitter();
const modal = new Modal(ensureElement<HTMLElement>('#modal-container'), events);

// 2. Создаем компонент успешного заказа из темплейта
const successTemplate = ensureElement<HTMLTemplateElement>('#success');
const success = new Success(cloneTemplate<HTMLElement>(successTemplate), events);

// 3. Подписываемся на клик по кнопке "За новыми покупками!"
events.on('success:close', () => {
  console.log('Клик по кнопке "За новыми покупками!" — закрываю модалку');
  modal.close();
});

// 4. Открываем модалку с тестовой суммой списания
modal.open();
modal.render({
  content: success.render({
    total: 4250,
  }),
});




// const productsModel = new Products();
// productsModel.setProducts(apiProducts.items);
// console.log("Массив товаров:", productsModel.getProducts());
// console.log(
//   "Товар по id",
//   productsModel.getProductById("c101ab44-ed99-4a54-990d-47aa2bb4e7d9"),
// );
// productsModel.setSelectedProduct({
//   category: "софт-скил",
//   description: "Если планируете решать задачи в тренажёре, берите два.",
//   id: "854cef69-976d-4c2a-a18c-2aa45046c390",
//   image: "/5_Dots.svg",
//   price: 750,
//   title: "+1 час в сутках",
// });
// console.log("Выдеенный товар:", productsModel.getSelectedProduct());

// console.log("################################");

// const cartModel = new Cart();
// console.log("Корзина изначально", cartModel.getItems());
// cartModel.addItem({
//   category: "софт-скил",
//   description: "Если планируете решать задачи в тренажёре, берите два.",
//   id: "854cef69-976d-4c2a-a18c-2aa45046c390",
//   image: "/5_Dots.svg",
//   price: 750,
//   title: "+1 час в сутках",
// });

// console.log("В корзину добавили один товар", cartModel.getItems());

// cartModel.addItem({
//   category: "другое",
//   description:
//     "Лизните этот леденец, чтобы мгновенно запоминать и узнавать любой цветовой код CSS.",
//   id: "c101ab44-ed99-4a54-990d-47aa2bb4e7d9",
//   image: "/Shell.svg",
//   price: 1450,
//   title: "HEX-леденец",
// });

// console.log(`В корзине ${cartModel.getCount()} товара`, cartModel.getItems());

// console.log(`Стоимомть всех товаров`, cartModel.getTotalPrice());

// cartModel.removeItem({
//   category: "другое",
//   description:
//     "Лизните этот леденец, чтобы мгновенно запоминать и узнавать любой цветовой код CSS.",
//   id: "c101ab44-ed99-4a54-990d-47aa2bb4e7d9",
//   image: "/Shell.svg",
//   price: 1450,
//   title: "HEX-леденец",
// });

// console.log("Удалили один товар из корзины", cartModel.getItems());
// console.log(
//   "Наличие товара true",
//   cartModel.hasProduct("854cef69-976d-4c2a-a18c-2aa45046c390"),
// );
// console.log(
//   "Наличие товара false",
//   cartModel.hasProduct("c101ab44-ed99-4a54-990d-47aa2bb4e7d9"),
// );
// cartModel.clear();
// console.log("Корзина после очистки", cartModel.getItems());

// console.log("################################");

// const buyerModel = new Buyer();
// buyerModel.setAddress("Ул. Новая д. 15/1");
// buyerModel.setEmail("exemple@gmail.com");
// buyerModel.setPayment("card");
// console.log("Валидация частично заполненной формы", buyerModel.validate());
// console.log("Попытка получить данные", buyerModel.getData());
// buyerModel.setPhone("8989898989");
// console.log("Попытка получить данные", buyerModel.getData());
// console.log("Валидация заполненной формы", buyerModel.validate());
// buyerModel.clear();
// console.log("Валидация полностью не заполненной формы", buyerModel.validate());

// const api = new Api(API_URL);
// const webApi = new WeblarekApi(api);
// const serverProducts = new Products();
// webApi
//   .getProducts()
//   .then((res: IProductsResponse) => {
//     serverProducts.setProducts(res.items);
//     console.log("Продукты с сервера", serverProducts.getProducts());
//   })
//   .catch((e) => {
//     console.error("Не удалось загрузить товары:", e);
//   });
