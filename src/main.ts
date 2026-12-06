import "./scss/styles.scss";
import { Cart } from "./components/Models/Cart";
import { Products } from "./components/Models/Products";
import { Buyer } from "./components/Models/Buyer";
import { Api } from "./components/base/Api";
import { WeblarekApi } from "./components/WeblarekApi";
import { API_URL } from "./utils/constants";
import { Gallery } from "./components/views/Gallery";
import { CDN_URL } from "./utils/constants";
import { IProductsResponse, TPayment } from "./types";
import { Header } from "./components/views/Header";
import { cloneTemplate } from "./utils/utils";
import { ensureElement } from "./utils/utils";
import { EventEmitter } from "./components/base/Events";
import { Modal } from "./components/views/Modal";
import { CardBasket } from "./components/views/Card";
import { CardCatalog } from "./components/views/Card";
import { CardPreview } from "./components/views/Card";
import { Success } from "./components/views/Success";
import { OrderForm, ContactsForm } from './components/views/Form';
import { Basket } from "./components/views/Basket";

const events = new EventEmitter();
const api = new Api(API_URL);
const webApi = new WeblarekApi(api);
const serverProducts = new Products(events);
const cartModel = new Cart(events);
const buyerModel = new Buyer(events);
const cardCatalogTemplate = ensureElement<HTMLTemplateElement>('#card-catalog');
const cardPreviewTemplate = ensureElement<HTMLTemplateElement>('#card-preview');
const cardBasketTemplate = ensureElement<HTMLTemplateElement>('#card-basket');
const basketTemplate = ensureElement<HTMLTemplateElement>('#basket');
const orderTemplate = ensureElement<HTMLTemplateElement>('#order');
const contactsTemplate = ensureElement<HTMLTemplateElement>('#contacts');
const successTemplate = ensureElement<HTMLTemplateElement>('#success');
const header = new Header(ensureElement<HTMLElement>('.header'), events);
const gallery = new Gallery(ensureElement<HTMLElement>('.gallery'));
const modal = new Modal(ensureElement<HTMLElement>('#modal-container'), events);
const basket = new Basket(cloneTemplate<HTMLElement>(basketTemplate), events);
const orderForm = new OrderForm(cloneTemplate<HTMLFormElement>(orderTemplate), events);
const contactsForm = new ContactsForm(cloneTemplate<HTMLFormElement>(contactsTemplate), events);
const success = new Success(cloneTemplate<HTMLElement>(successTemplate), events);

//ЗАПОЛНЕНИЕ КАТАЛОГА
events.on('products:changed', () => {
  const items = serverProducts.getProducts().map((item) => {
    const card = new CardCatalog(cloneTemplate<HTMLElement>(cardCatalogTemplate), events);
    return card.render({
      id: item.id,
      title: item.title,
      price: item.price,
      category: item.category,
      image: `${CDN_URL}${item.image}`,
    });
  });

  gallery.render({ catalog: items });
});

// СОХРАНЯЕМ ВЫБРАННЫЙ ТОВАР
events.on('card:select', (data: { id: string }) => {
  const product = serverProducts.getProductById(data.id);
  if (product) {
    serverProducts.setSelectedProduct(product);
  }
});

// ОТКРЫТИЕ МОДАЛКИ С ПОДРОБНОЙ КАРТОЧКОЙ ТОВАРА 
events.on('product:selected', () => {
  const product = serverProducts.getSelectedProduct();
  if (!product) return;
  const inCart = cartModel.hasProduct(product.id);
  const isPriceless = product.price === null;
  const cardPreview = new CardPreview(cloneTemplate<HTMLElement>(cardPreviewTemplate), events);
  modal.open();
  modal.render({
    content: cardPreview.render({
      id: product.id,
      title: product.title,
      price: product.price,
      category: product.category,
      image: `${CDN_URL}${product.image}`,
      description: product.description,
      buttonText: isPriceless ? 'Недоступно' : inCart ? 'Удалить из корзины' : 'В корзину',
      buttonDisabled: isPriceless,
    }),
  });
});

// ДОБАВЛЕНИЕ ИЛИ УДАЛЕНИЕ ТОВАРА ИЗ ПРЕВЬЮ
events.on('card:action', () => {
  const product = serverProducts.getSelectedProduct();
  if (!product) return;

  if (cartModel.hasProduct(product.id)) {
    cartModel.removeItem(product);
  } else {
    cartModel.addItem(product);
  }

  modal.close();
});

// ОБНОВЛЕНИЕ КОРЗИНЫ И СЧЁТЧИКА В ШАПКЕ
events.on('cart:changed', () => {
  header.render({ counter: cartModel.getCount() });

  const basketItems = cartModel.getItems().map((item, index) => {
    const card = new CardBasket(cloneTemplate<HTMLElement>(cardBasketTemplate), events);
    return card.render({
      id: item.id,
      title: item.title,
      price: item.price,
      index: index + 1,
    });
  });

  basket.render({
    items: basketItems,
    total: cartModel.getTotalPrice(),
  });
});

// ОТКРЫТИЕ КОРЗИНЫ ПО КЛИКУ В ШАПКЕ
events.on('basket:open', () => {
  modal.render({
    content: basket.render(),
  });
  modal.open();
});

// УДАЛЕНИЕ ТОВАРА ИЗ КОРЗИНЫ
events.on('basket:delete', (data: { id: string }) => {
  const product = serverProducts.getProductById(data.id);
  if (product) {
    cartModel.removeItem(product);
  }
});

// ФОРМА ПЕРВАЯ
events.on('order:open', () => {
  const { payment, address } = buyerModel.getData();
  const { payment: paymentErr, address: addressErr } = buyerModel.validate();

  modal.render({
    content: orderForm.render({
      payment,
      address,
      valid: !paymentErr && !addressErr,
      errors: { payment: paymentErr, address: addressErr },
    }),
  });
  modal.open();
});

// ИЗМЕНЕНИЕ ДАННЫХ В ФОРМАХ
events.on('payment:change', (data: { payment: TPayment }) => {
  buyerModel.setPayment(data.payment);
});

events.on('address:change', (data: { address: string }) => {
  buyerModel.setAddress(data.address);
});

events.on('email:change', (data: { email: string }) => {
  buyerModel.setEmail(data.email);
});

events.on('phone:change', (data: { phone: string }) => {
  buyerModel.setPhone(data.phone);
});

// ОБНОВЛЕНИЕ СОСТОЯНИЯ ФОРМ
events.on('buyer:changed', () => {
  const { payment, address, email, phone } = buyerModel.getData();
  const errors = buyerModel.validate();

  orderForm.render({
    payment,
    address,
    valid: !errors.payment && !errors.address,
    errors: { payment: errors.payment, address: errors.address },
  });

  contactsForm.render({
    email,
    phone,
    valid: !errors.email && !errors.phone,
    errors: { email: errors.email, phone: errors.phone },
  });
});

// ПЕРЕХОД КО ВТОРОЙ ФОРМЕ КОНТАКТОВ 
events.on('order:submit', () => {
  const { email, phone } = buyerModel.getData();
  const errors = buyerModel.validate();

  modal.render({
    content: contactsForm.render({
      email,
      phone,
      valid: !errors.email && !errors.phone,
      errors: { email: errors.email, phone: errors.phone },
    })
  });
  modal.open();
});


// ОТПРАВКА ЗАКАЗА НА СЕРВЕР («ОПЛАТИТЬ»)
events.on('contacts:submit', () => {
  const orderData = {
    ...buyerModel.getData(),
    total: cartModel.getTotalPrice(),
    items: cartModel.getItems().map((item) => item.id),
  };

  webApi
    .orderProducts(orderData)
    .then((res) => {
      cartModel.clear();
      buyerModel.clear();
      modal.render({
        content: success.render({ total: res.total }),
      });
      modal.open();
    })
    .catch((e) => {
      console.error("Не удалось оформить заказ:", e);
    });
});

// ЗАКРЫТИЕ ОКНА ЗАКАЗА
events.on('success:close', () => {
  modal.close();
});

//ЗАПУСК
webApi
  .getProducts()
  .then((res: IProductsResponse) => {
    serverProducts.setProducts(res.items);
  })
  .catch((e) => {
    console.error("Не удалось загрузить товары:", e);
  });
