import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import ItemDetail from "../components/ItemDetail";
import Loader from "../components/Loader";
import StatusMessage from "../components/StatusMessage";
import { getProductById } from "../services/products";

export default function ItemDetailContainer() {
  const { itemId } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(false);

    getProductById(itemId)
      .then((data) => active && setProduct(data))
      .catch(() => active && setError(true))
      .finally(() => active && setLoading(false));

    return () => {
      active = false;
    };
  }, [itemId, retry]);

  if (loading) return <Loader text="Cargando producto…" />;

  if (error) {
    return (
      <StatusMessage
        type="error"
        title="No pudimos cargar el producto"
        text="Revisá tu conexión e intentá de nuevo."
        action={{ label: "Reintentar", onClick: () => setRetry((n) => n + 1) }}
      />
    );
  }

  if (!product) {
    return (
      <StatusMessage
        title="Producto no encontrado"
        text="El producto que buscás no existe o ya no está disponible."
        action={{ to: "/", label: "Volver al catálogo" }}
      />
    );
  }

  return <ItemDetail product={product} />;
}
