# Tostado · E-commerce de café de especialidad

E-commerce hecho con **React + Vite**, **React Router**, **Context** (carrito y autenticación) y **Firebase** (Cloud Firestore + Authentication), listo para desplegar en **Vercel**.

## Funcionalidades

- Catálogo general y por categoría (`/`, `/category/:categoryId`), con productos leídos desde Firestore.
- Detalle de producto (`/item/:itemId`) con selector de cantidad que respeta el stock, incluso lo que ya está en el carrito.
- Carrito (`/cart`) con unidades, subtotales y total, y la opción de eliminar productos o vaciarlo. Se guarda en `localStorage`, así que sobrevive a la navegación, al login y a un F5.
- Registro (`/register`), inicio de sesión (`/login`) y cierre de sesión con Firebase Auth. La sesión persiste al recargar y el email se ve en la navbar.
- Checkout (`/checkout`) con renderizado condicional: sin sesión muestra el login y con sesión el formulario de entrega.
- La orden se guarda en la colección `orders` con usuario, datos de entrega, productos, cantidades, precios, total y fecha. La app muestra el ID y vacía el carrito **solo después** de que Firestore confirma. Si falla, el carrito se conserva.
- Loaders y mensajes de error o vacíos en todas las vistas, más una página 404.
- Diseño responsive con menú hamburguesa en mobile.

## Estructura

```
src/
  firebase/config.js        Inicialización de Firebase (variables VITE_*)
  services/                 Acceso a Firestore (products, orders)
  context/                  AuthContext y CartContext
  pages/                    Vistas de cada ruta
  components/               NavBar, CartWidget, Item, ItemCount, formularios, etc.
  utils/                    Formato de precios, categorías, mensajes de error de auth
scripts/seed.js             Carga inicial del catálogo en Firestore
firestore.rules             Reglas de seguridad
vercel.json                 Rewrite para que las rutas funcionen al recargar
```

---

## Puesta en marcha

### 1. Crear el proyecto de Firebase

1. Entrá a <https://console.firebase.google.com> y creá un proyecto.
2. **Firestore Database** → *Crear base de datos* → elegí **modo de prueba** y la región `southamerica-east1`.
3. **Authentication** → *Comenzar* → *Método de acceso* → habilitá **Correo electrónico/contraseña**.
4. **Configuración del proyecto** (⚙️) → *Tus apps* → agregá una **App web** (`</>`) y copiá los valores de `firebaseConfig`.

### 2. Configurar el proyecto local

```bash
npm install
cp .env.example .env      # en Windows: copy .env.example .env
```

Completá `.env` con los valores de `firebaseConfig`.

### 3. Cargar los productos en Firestore

```bash
npm run seed
```

Este comando crea los 13 productos en la colección `products`. Hace falta Node 20 o superior. Si ya habías cargado productos con otro formato, borrá esa colección antes.

### 4. Publicar las reglas de seguridad

En Firestore → **Reglas**, pegá el contenido de `firestore.rules` y publicalo. Con estas reglas:
- los productos son de lectura pública;
- solo un usuario logueado puede crear una orden, y solo a su nombre.

> Si más adelante necesitás volver a correr `npm run seed`, cambiá temporalmente la regla de `products` a `allow write: if true;`, corré el seed y volvé a publicar las reglas originales.

### 5. Probar en local

```bash
npm run dev
```

---

## Deploy en Vercel

1. Subí el proyecto a un repositorio de GitHub. El archivo `.env` **no** se sube porque está en `.gitignore`.
2. En <https://vercel.com> → *Add New → Project* → importá el repositorio. Vercel detecta Vite solo.
3. Antes de hacer *Deploy*, abrí **Environment Variables** y cargá las 6 variables `VITE_FIREBASE_*` con los mismos valores del `.env`.
4. Hacé clic en *Deploy*. Si cargaste o cambiaste variables después de un deploy, hacé **Redeploy**.
5. Copiá la URL pública (por ejemplo `https://tostado-tunombre.vercel.app`).
6. En Firebase → **Authentication → Configuración → Dominios autorizados** → *Agregar dominio* → pegá el dominio **sin** `https://` (por ejemplo `tostado-tunombre.vercel.app`).

`vercel.json` ya incluye el rewrite que hace que `/cart`, `/checkout` o `/item/...` funcionen al recargar.

## Checklist antes de entregar (en la URL de Vercel)

- [ ] La home carga los productos desde Firestore.
- [ ] El filtro por categoría funciona.
- [ ] Cada producto tiene su detalle y no se puede pasar del stock. *Kenia AA* tiene stock 3 y *Guatemala Antigua* stock 0, para probarlo.
- [ ] El carrito permite eliminar productos y vaciarlo, y muestra unidades y total.
- [ ] Funcionan el registro, el login, recargar con la sesión activa y el logout.
- [ ] El checkout sin sesión muestra el login, y después de loguearte aparece el formulario con el carrito intacto.
- [ ] La orden generada muestra su ID, aparece en Firestore → `orders` y el carrito se vacía.
- [ ] Recargar con F5 en `/cart`, `/checkout` y `/item/v60` funciona.
- [ ] Se ve bien en el celular y la consola no muestra errores.
