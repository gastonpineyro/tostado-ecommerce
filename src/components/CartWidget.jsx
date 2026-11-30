import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function CartWidget({ onClick }) {
  const { totalQuantity } = useCart();

  return (
    <Link
      to="/cart"
      className="cart-widget"
      onClick={onClick}
      aria-label={`Carrito: ${totalQuantity} ${totalQuantity === 1 ? "unidad" : "unidades"}`}
    >
      <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
        <path
          d="M3 4h2l2.4 11.2a1.5 1.5 0 0 0 1.5 1.2h8.6a1.5 1.5 0 0 0 1.5-1.1L21 8H6.2"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="9.5" cy="20" r="1.4" fill="currentColor" />
        <circle cx="17" cy="20" r="1.4" fill="currentColor" />
      </svg>
      {totalQuantity > 0 && <span className="cart-widget__badge">{totalQuantity}</span>}
    </Link>
  );
}
