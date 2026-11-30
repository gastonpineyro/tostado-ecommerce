// Carga (o actualiza) el catálogo en la colección "products" de Firestore.
// Uso: npm run seed   (lee las variables de .env)
import { initializeApp } from "firebase/app";
import { getFirestore, doc, writeBatch } from "firebase/firestore";
import { products } from "./products.js";

const env = process.env;
const config = {
  apiKey: env.VITE_FIREBASE_API_KEY,
  authDomain: env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: env.VITE_FIREBASE_APP_ID,
};

if (!config.apiKey || !config.projectId) {
  console.error("Faltan variables de entorno. Creá el archivo .env a partir de .env.example.");
  process.exit(1);
}

const db = getFirestore(initializeApp(config));
const batch = writeBatch(db);

for (const { id, ...data } of products) {
  batch.set(doc(db, "products", id), data);
}

try {
  await batch.commit();
  console.log(`Listo: ${products.length} productos cargados en Firestore.`);
  process.exit(0);
} catch (err) {
  console.error("No se pudieron cargar los productos:", err.code ?? err.message);
  console.error(
    "Si el error es 'permission-denied', publicá temporalmente reglas que permitan escribir en products (ver README)."
  );
  process.exit(1);
}
