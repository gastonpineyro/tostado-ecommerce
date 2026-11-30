import Item from "./Item";

export default function ItemList({ products }) {
  return (
    <ul className="grid">
      {products.map((product) => (
        <li key={product.id}>
          <Item product={product} />
        </li>
      ))}
    </ul>
  );
}
