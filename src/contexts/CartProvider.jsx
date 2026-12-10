import { useEffect, useState } from 'react';
import { CartContext } from './CartContext.js';
import { books } from '../mocks/books.js';

const CART_STORAGE_KEY = 'relatos-de-papel-cart';

const booksById = new Map(
  books.map((book) => [book.id, book])
);

function getStoredCart() {
  try {
    const storedCart = JSON.parse(
      localStorage.getItem(CART_STORAGE_KEY)
    );

    if (!Array.isArray(storedCart)) {
      return [];
    }

    const quantities = new Map();

    for (const item of storedCart) {
      if (!item || typeof item !== 'object') {
        continue;
      }

      const book = booksById.get(item.bookId);

      if (
        !book ||
        book.stock <= 0 ||
        !Number.isInteger(item.quantity) ||
        item.quantity <= 0
      ) {
        continue;
      }

      const previousQuantity = quantities.get(book.id) ?? 0;

      quantities.set(
        book.id,
        Math.min(book.stock, previousQuantity + item.quantity)
      );
    }

    return Array.from(quantities, ([bookId, quantity]) => ({
      bookId,
      quantity,
    }));
  } catch {
    return [];
  }
}

function CartProvider({ children }) {
  const [cart, setCart] = useState(getStoredCart);

  useEffect(() => {
    try {
      localStorage.setItem(
        CART_STORAGE_KEY,
        JSON.stringify(cart)
      );
    } catch {
      // El carrito permanece en memoria si el almacenamiento falla.
    }
  }, [cart]);

  function addToCart(bookId, quantity = 1) {
    const book = booksById.get(bookId);

    if (
      !book ||
      !Number.isInteger(quantity) ||
      quantity <= 0
    ) {
      return;
    }

    setCart((currentCart) => {
      const existingItem = currentCart.find(
        (item) => item.bookId === bookId
      );

      const newQuantity =
        (existingItem?.quantity ?? 0) + quantity;

      if (newQuantity > book.stock) {
        return currentCart;
      }

      if (existingItem) {
        return currentCart.map((item) =>
          item.bookId === bookId
            ? { ...item, quantity: newQuantity }
            : item
        );
      }

      return [...currentCart, { bookId, quantity }];
    });
  }

  function updateQuantity(bookId, quantity) {
    const book = booksById.get(bookId);

    if (
      !book ||
      !Number.isInteger(quantity) ||
      quantity <= 0 ||
      quantity > book.stock
    ) {
      return;
    }

    setCart((currentCart) =>
      currentCart.map((item) =>
        item.bookId === bookId
          ? { ...item, quantity }
          : item
      )
    );
  }

  function removeFromCart(bookId) {
    setCart((currentCart) =>
      currentCart.filter(
        (item) => item.bookId !== bookId
      )
    );
  }

  function clearCart() {
    setCart([]);
  }

  const cartItems = cart.map((item) => {
    const book = booksById.get(item.bookId);

    const subtotal =
      (Math.round(book.price * 100) * item.quantity) / 100;

    return {
      ...item,
      book,
      subtotal,
    };
  });

  const totalItems = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const totalPrice =
    cartItems.reduce(
      (sum, item) =>
        sum + Math.round(item.subtotal * 100),
      0
    ) / 100;

  return (
    <CartContext.Provider
      value={{
        cartItems,
        totalItems,
        totalPrice,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export default CartProvider;