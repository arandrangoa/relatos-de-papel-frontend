import { Link } from 'react-router-dom';
import { formatCurrency } from '../../utils/formatCurrency.js';

function CheckoutItems({ items }) {
  return (
    <section className="checkout-card">

      <div className="checkout-card-heading">
        <h2>Productos del pedido</h2>

        <p>
          Revisa los libros incluidos en tu compra.
        </p>
      </div>

      <div className="checkout-items">

        {items.map((item) => (
          <article
            key={item.bookId}
            className="checkout-item"
          >

            <Link
              to={`/books/${item.bookId}`}
              className="checkout-item-image-link"
            >
              <img
                src={item.book.coverImage}
                alt={`Portada de ${item.book.title}`}
                className="checkout-item-image"
                width="70"
                height="105"
              />
            </Link>

            <div className="checkout-item-content">

              <Link
                to={`/books/${item.bookId}`}
                className="checkout-item-title"
              >
                {item.book.title}
              </Link>

              <p className="checkout-item-author">
                {item.book.author}
              </p>

              <p className="checkout-item-price">
                {formatCurrency(item.book.price)}
                {' / unidad'}
              </p>

              <span className="checkout-item-quantity">
                Cantidad: {item.quantity}
              </span>

            </div>

            <div className="checkout-item-total">

              <span>Subtotal</span>

              <strong>
                {formatCurrency(item.subtotal)}
              </strong>

            </div>

          </article>
        ))}

      </div>

      <Link
        to="/books#carrito"
        className="checkout-edit-cart"
      >
        Modificar productos del carrito
      </Link>

    </section>
  );
}

export default CheckoutItems;