import { orders } from '../mocks/orders.js';
import { books } from '../mocks/books.js';
import { users } from '../mocks/users.js';

const ORDERS_STORAGE_KEY = 'relatos-de-papel-orders';

function getStoredOrders() {
  const storedOrders = localStorage.getItem(
    ORDERS_STORAGE_KEY
  );

  if (!storedOrders) {
    return [];
  }

  const parsedOrders = JSON.parse(storedOrders);

  if (!Array.isArray(parsedOrders)) {
    throw new Error('El historial local de pedidos no es válido.');
  }

  return parsedOrders;
}

export function getOrders() {
  return [
    ...orders,
    ...getStoredOrders(),
  ];
}

export function getUserOrders(userId, limit = 5) {
  return getOrders()
    .filter((order) => order.userId === userId)
    .sort((firstOrder, secondOrder) => {
      const dateDifference =
        new Date(secondOrder.date).getTime() -
        new Date(firstOrder.date).getTime();

      return dateDifference ||
        secondOrder.id - firstOrder.id;
    })
    .slice(0, limit);
}

export function createOrder(userId, cartItems) {
  const userExists = users.some(
    (user) => user.id === userId
  );

  if (!userExists) {
    throw new Error('El usuario no existe.');
  }

  if (!Array.isArray(cartItems) || cartItems.length === 0) {
    throw new Error('El carrito está vacío.');
  }

  const selectedBookIds = new Set();

  const items = cartItems.map((item) => {
    const book = books.find(
      (book) => book.id === item.bookId
    );

    if (!book) {
      throw new Error('Uno de los libros no existe.');
    }

    if (selectedBookIds.has(book.id)) {
      throw new Error('Existen libros duplicados en el pedido.');
    }

    selectedBookIds.add(book.id);

    if (
      !Number.isInteger(item.quantity) ||
      item.quantity <= 0 ||
      item.quantity > book.stock
    ) {
      throw new Error(
        `La cantidad seleccionada de "${book.title}" no es válida.`
      );
    }

    return {
      bookId: book.id,
      quantity: item.quantity,
      unitPrice: book.price,
    };
  });

  const total =
    items.reduce(
      (sum, item) =>
        sum +
        Math.round(item.unitPrice * 100) *
          item.quantity,
      0
    ) / 100;

  const storedOrders = getStoredOrders();

  const allOrders = [
    ...orders,
    ...storedOrders,
  ];

  const nextId =
    allOrders.reduce(
      (maxId, order) =>
        Math.max(maxId, order.id),
      0
    ) + 1;

  const currentDate = new Date();

  const orderNumber =
    `RDP-${currentDate.getFullYear()}-` +
    String(nextId).padStart(4, '0');

  const newOrder = {
    id: nextId,
    orderNumber,
    userId,
    date: currentDate.toISOString(),
    status: 'COMPLETED',
    items,
    total,
  };

  localStorage.setItem(
    ORDERS_STORAGE_KEY,
    JSON.stringify([
      ...storedOrders,
      newOrder,
    ])
  );

  return newOrder;
}