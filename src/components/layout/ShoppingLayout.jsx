import CartPanel from '../cart/CartPanel.jsx';

function ShoppingLayout({ children }) {
  return (
    <div className="shopping-layout">

      <div className="shopping-main">

        {children}

      </div>

      <CartPanel />

    </div>
  );
}

export default ShoppingLayout;