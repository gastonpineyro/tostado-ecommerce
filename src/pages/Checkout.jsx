import { useState } from "react";
import { Link } from "react-router-dom";
import AuthForm from "../components/AuthForm";
import CheckoutForm from "../components/CheckoutForm";
import Loader from "../components/Loader";
import StatusMessage from "../components/StatusMessage";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import { createOrder } from "../services/orders";
import { formatPrice } from "../utils/format";

export default function Checkout() {
  const { user, authLoading } = useAuth();
  const { cart, totalQuantity, totalPrice, clearCart } = useCart();
  const [orderId, setOrderId] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (buyer) => {
    if (cart.length === 0 || !user) return;
    setSubmitting(true);
    setError("");
    try {
      const id = await createOrder({ user, buyer, items: cart, total: totalPrice });
      setOrderId(id);
      clearCart(); // recién después de que Firestore confirmó la orden
    } catch {
      setError(
        "No pudimos generar tu orden. Tus productos siguen en el carrito; intentá de nuevo en unos segundos."
      );
    } finally {
      setSubmitting(false);
    }
  };

  // 1. Orden generada → confirmación
  if (orderId) {
    return (
      <StatusMessage
        type="success"
        title="¡Gracias por tu compra!"
        text="Tu orden se registró correctamente. Guardá este código para cualquier consulta:"
        action={{ to: "/", label: "Volver a la tienda" }}
      >
        <p className="order-id">{orderId}</p>
      </StatusMessage>
    );
  }

  // 2. Firebase todavía está validando la sesión
  if (authLoading) return <Loader text="Verificando tu sesión…" />;

  // 3. Carrito vacío → no se puede generar una orden
  if (cart.length === 0) {
    return (
      <StatusMessage
        title="No hay productos para comprar"
        text="Tu carrito está vacío. Agregá productos antes de finalizar la compra."
        action={{ to: "/", label: "Ir al catálogo" }}
      />
    );
  }

  return (
    <section className="checkout">
      <header className="page-header">
        <h1>Finalizar compra</h1>
      </header>

      <div className="checkout__layout">
        <div className="panel">
          {user ? (
            <>
              <h2>Datos de entrega</h2>
              <CheckoutForm
                email={user.email}
                total={formatPrice(totalPrice)}
                submitting={submitting}
                error={error}
                onSubmit={handleSubmit}
              />
            </>
          ) : (
            <>
              <h2>Iniciá sesión para continuar</h2>
              <p className="muted">
                Necesitás una cuenta para confirmar la compra. Tu carrito se mantiene intacto.
              </p>
              <AuthForm mode="login" redirectState={{ from: "/checkout" }} />
            </>
          )}
        </div>

        <aside className="summary">
          <h2>Tu pedido</h2>
          <ul className="summary__items">
            {cart.map((item) => (
              <li key={item.id}>
                <span>
                  {item.quantity} × {item.title}
                </span>
                <span>{formatPrice(item.price * item.quantity)}</span>
              </li>
            ))}
          </ul>
          <dl>
            <div>
              <dt>Unidades</dt>
              <dd>{totalQuantity}</dd>
            </div>
            <div className="summary__total">
              <dt>Total</dt>
              <dd>{formatPrice(totalPrice)}</dd>
            </div>
          </dl>
          <Link to="/cart" className="btn btn--ghost btn--block">
            Modificar carrito
          </Link>
        </aside>
      </div>
    </section>
  );
}
