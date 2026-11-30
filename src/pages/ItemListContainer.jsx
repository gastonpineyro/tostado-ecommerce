import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import ItemList from "../components/ItemList";
import Loader from "../components/Loader";
import StatusMessage from "../components/StatusMessage";
import { getProducts } from "../services/products";
import { CATEGORIES, getCategoryLabel } from "../utils/format";

export default function ItemListContainer() {
  const { categoryId } = useParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [retry, setRetry] = useState(0);

  const validCategory = !categoryId || CATEGORIES.some((c) => c.id === categoryId);

  useEffect(() => {
    if (!validCategory) return undefined;
    let active = true;
    setLoading(true);
    setError(false);

    getProducts(categoryId)
      .then((data) => active && setProducts(data))
      .catch(() => active && setError(true))
      .finally(() => active && setLoading(false));

    return () => {
      active = false;
    };
  }, [categoryId, validCategory, retry]);

  if (!validCategory) {
    return (
      <StatusMessage
        title="Categoría inexistente"
        text={`No encontramos la categoría "${categoryId}".`}
        action={{ to: "/", label: "Ver todos los productos" }}
      />
    );
  }

  return (
    <>
      {categoryId ? (
        <header className="page-header">
          <h1>{getCategoryLabel(categoryId)}</h1>
        </header>
      ) : (
        <header className="hero">
          <p className="hero__eyebrow">Tostado esta semana</p>
          <h1>Café de especialidad, recién tostado.</h1>
          <p>Granos de origen, métodos de preparación y accesorios para tu mejor taza en casa.</p>
        </header>
      )}

      {loading ? (
        <Loader text="Cargando productos…" />
      ) : error ? (
        <StatusMessage
          type="error"
          title="No pudimos cargar los productos"
          text="Revisá tu conexión e intentá de nuevo."
          action={{ label: "Reintentar", onClick: () => setRetry((n) => n + 1) }}
        />
      ) : products.length === 0 ? (
        <StatusMessage
          title="Todavía no hay productos en esta categoría"
          text="Estamos preparando novedades. Mientras tanto, mirá el resto del catálogo."
          action={{ to: "/", label: "Ver todos los productos" }}
        />
      ) : (
        <ItemList products={products} />
      )}
    </>
  );
}
