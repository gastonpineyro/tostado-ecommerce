import { Link } from "react-router-dom";
import { formatPrice, getCategoryLabel } from "../utils/format";

export default function Item({ product }) {
  const { id, title, price, image, stock, category } = product;
  const outOfStock = stock <= 0;

  return (
    <Link to={`/item/${id}`} className="card">
      <div className="card__media">
        <img src={image} alt={title} loading="lazy" />
        {outOfStock && <span className="tag tag--muted">Sin stock</span>}
        {!outOfStock && stock <= 3 && <span className="tag">Últimas {stock}</span>}
      </div>
      <div className="card__body">
        <span className="card__category">{getCategoryLabel(category)}</span>
        <h3 className="card__title">{title}</h3>
        <div className="card__footer">
          <span className="price">{formatPrice(price)}</span>
          <span className="card__cta">Ver detalle →</span>
        </div>
      </div>
    </Link>
  );
}
