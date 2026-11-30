const currency = new Intl.NumberFormat("es-AR", {
  style: "currency",
  currency: "ARS",
  maximumFractionDigits: 0,
});

export const formatPrice = (value) => currency.format(value);

export const CATEGORIES = [
  { id: "granos", label: "Café en grano" },
  { id: "metodos", label: "Métodos" },
  { id: "accesorios", label: "Accesorios" },
];

export const getCategoryLabel = (id) => CATEGORIES.find((c) => c.id === id)?.label ?? id;
