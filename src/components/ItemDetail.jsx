import { useState } from "react";
import { Link } from "react-router-dom";
import ItemCount from "./ItemCount";
import { useCart } from "../context/CartContext";
import { formatPrice, getCategoryLabel } from "../utils/format";

export default function ItemDetail({ product }) {
  const { addItem, getQuantityInCart } = useCart();
  const [added, setAdded] = useState(0);
  const { title, description, price, image, stock, category } = product;

  const inCart = getQuantityInCart(product.id);
  const available = Math.max(stock - inCart, 0);

  const handleAdd = (quantity) => {
    addItem(product, quantity);
    setAdded(quantity);
  };

  return (
    <article className="detail">
      <div className="detail__media">
        <img src={image} alt={title} />
      </div>

      <div className="detail__info">
        <nav className="breadcrumb" aria-label="Ruta">
          <Link to="/">Inicio</Link> / <Link to={`/category/${category}`}>{getCategoryLabel(category)}</Link>
        </nav>
        <h1>{title}</h1>
        <p className="price price--lg">{formatPrice(price)}</p>
        <p className="detail__description">{description}</p>

        <p className={`stock ${stock === 0 ? "stock--out" : ""}`}>
          {stock === 0 ? "Sin stock por el momento" : `Stock disponible: ${stock}`}
          {inCart > 0 && ` · Ya tenés ${inCart} en el carrito`}
        </p>

        {added > 0 ? (
          <div className="detail__added">
            <p className="notice notice--success">
              ¡Listo! Agregaste {added} {added === 1 ? "unidad" : "unidades"} al carrito.
            </p>
            <div className="actions">
              <Link to="/cart" className="btn btn--primary">
                Ir al carrito
              </Link>
              <Link to="/" className="btn btn--ghost">
                Seguir comprando
              </Link>
            </div>
          </div>
        ) : stock === 0 ? null : available === 0 ? (
          <div className="detail__added">
            <p className="notice">Ya agregaste todo el stock disponible de este producto.</p>
            <Link to="/cart" className="btn btn--primary">
              Ir al carrito
            </Link>
          </div>
        ) : (
          <ItemCount key={available} max={available} onAdd={handleAdd} />
        )}
      </div>
    </article>
  );
}
