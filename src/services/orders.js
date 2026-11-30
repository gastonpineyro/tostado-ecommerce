import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db } from "../firebase/config";

export async function createOrder({ user, buyer, items, total }) {
  const order = {
    buyer: {
      uid: user.uid,
      email: user.email,
      ...buyer,
    },
    items: items.map(({ id, title, price, quantity }) => ({
      id,
      title,
      price,
      quantity,
      subtotal: price * quantity,
    })),
    totalQuantity: items.reduce((acc, item) => acc + item.quantity, 0),
    total,
    status: "generada",
    createdAt: serverTimestamp(),
  };

  const ref = await addDoc(collection(db, "orders"), order);
  return ref.id;
}
