import { Link } from "react-router-dom";
import CartItem from "../components/CartItem";
import StatusMessage from "../components/StatusMessage";
import { useCart } from "../context/CartContext";
import { formatPrice } from "../utils/format";

export default function Cart() {
  const { cart, removeItem, clearCart, totalQuantity, totalPrice } = useCart();

  if (cart.length === 0) {
    return (
      <StatusMessage
        title="Tu carrito está vacío"
        text="Agregá productos desde el catálogo para empezar tu compra."
        action={{ to: "/", label: "Ver productos" }}
      />
    );
  }

  return (
    <section className="cart">
      <header className="page-header page-header--row">
        <h1>Tu carrito</h1>
        <button type="button" className="btn btn--danger-ghost btn--sm" onClick={clearCart}>
          Vaciar carrito
        </button>
      </header>

      <div className="cart__layout">
        <ul className="cart__list">
          {cart.map((item) => (
            <CartItem key={item.id} item={item} onRemove={removeItem} />
          ))}
        </ul>

        <aside className="summary">
          <h2>Resumen</h2>
          <dl>
            <div>
              <dt>Unidades</dt>
              <dd>{totalQuantity}</dd>
            </div>
            <div>
              <dt>Envío</dt>
              <dd>Gratis</dd>
            </div>
            <div className="summary__total">
              <dt>Total</dt>
              <dd>{formatPrice(totalPrice)}</dd>
            </div>
          </dl>
          <Link to="/checkout" className="btn btn--primary btn--lg btn--block">
            Finalizar compra
          </Link>
          <Link to="/" className="btn btn--ghost btn--block">
            Seguir comprando
          </Link>
        </aside>
      </div>
    </section>
  );
}
