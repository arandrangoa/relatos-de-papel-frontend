import { books } from './books.js';
import { users } from './users.js';

// Historial de pedidos ficticios para Relatos de Papel.
const ordersPerUser = 5;
const statuses = ['COMPLETED', 'COMPLETED', 'SHIPPED', 'PROCESSING', 'CANCELLED'];

function createOrderItems(orderId) {
  const itemCount = 1 + (orderId % 3);

  return Array.from({ length: itemCount }, (_, index) => {
    const bookIndex = ((orderId - 1) * 37 + index * 71) % books.length;
    const book = books[bookIndex];

    return {
      bookId: book.id,
      quantity: 1 + ((orderId + index) % 3),
      unitPrice: book.price,
    };
  });
}

function calculateTotal(items) {
  const totalInCents = items.reduce(
    (total, item) => total + Math.round(item.unitPrice * 100) * item.quantity,
    0,
  );

  return totalInCents / 100;
}

export const orders = users.flatMap((user, userIndex) =>
  Array.from({ length: ordersPerUser }, (_, index) => {
    const id = userIndex * ordersPerUser + index + 1;
    const items = createOrderItems(id);
    // Fechas fijas anteriores a la entrega; los datos no cambian al recargar.
    const date = new Date(Date.UTC(2026, 10, 2 + index * 5, 10, userIndex * 5));

    return {
      id,
      orderNumber: `RDP-2026-${String(id).padStart(4, '0')}`,
      userId: user.id,
      date: date.toISOString(),
      status: statuses[(index + userIndex) % statuses.length],
      items,
      total: calculateTotal(items),
    };
  }),
);
