import { Link } from "react-router-dom";
import { formatPrice } from "../utils/format";

export default function CartItem({ item, onRemove }) {
  const { id, title, price, image, quantity } = item;

  return (
    <li className="cart-item">
      <Link to={`/item/${id}`} className="cart-item__img">
        <img src={image} alt={title} />
      </Link>
      <div className="cart-item__info">
        <Link to={`/item/${id}`} className="cart-item__title">
          {title}
        </Link>
        <p className="muted">
          {quantity} × {formatPrice(price)}
        </p>
      </div>
      <p className="cart-item__subtotal">{formatPrice(price * quantity)}</p>
      <button
        type="button"
        className="icon-btn"
        onClick={() => onRemove(id)}
        aria-label={`Eliminar ${title} del carrito`}
        title="Eliminar"
      >
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
          <path
            d="M5 7h14M10 11v6M14 11v6M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      </button>
    </li>
  );
}
