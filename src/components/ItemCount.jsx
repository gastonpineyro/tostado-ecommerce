import { useState } from "react";

// max = unidades que todavía se pueden agregar (stock menos lo que ya está en el carrito)
export default function ItemCount({ max, onAdd }) {
  const [count, setCount] = useState(1);
  const value = Math.min(count, max);

  return (
    <div className="item-count">
      <div className="stepper" role="group" aria-label="Cantidad">
        <button
          type="button"
          onClick={() => setCount(Math.max(1, value - 1))}
          disabled={value <= 1}
          aria-label="Restar una unidad"
        >
          −
        </button>
        <span aria-live="polite">{value}</span>
        <button
          type="button"
          onClick={() => setCount(Math.min(max, value + 1))}
          disabled={value >= max}
          aria-label="Sumar una unidad"
        >
          +
        </button>
      </div>
      <button type="button" className="btn btn--primary btn--lg" onClick={() => onAdd(value)}>
        Agregar al carrito
      </button>
    </div>
  );
}
