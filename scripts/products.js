// Datos iniciales del catálogo. SOLO los usa scripts/seed.js para cargarlos en Firestore.
// La aplicación lee los productos exclusivamente desde Cloud Firestore.
export const products = [
  {
    id: "etiopia-yirgacheffe",
    title: "Etiopía Yirgacheffe",
    category: "granos",
    price: 18500,
    stock: 12,
    image: "/img/etiopia-yirgacheffe.svg",
    description:
      "Lavado, tueste claro. Notas florales a jazmín, bergamota y limón. Ideal para métodos de filtrado. Bolsa de 250 g.",
  },
  {
    id: "colombia-huila",
    title: "Colombia Huila",
    category: "granos",
    price: 16200,
    stock: 20,
    image: "/img/colombia-huila.svg",
    description:
      "Tueste medio, cuerpo sedoso y dulzor a panela, caramelo y manzana roja. Versátil para filtro o espresso. Bolsa de 250 g.",
  },
  {
    id: "brasil-cerrado",
    title: "Brasil Cerrado",
    category: "granos",
    price: 14300,
    stock: 25,
    image: "/img/brasil-cerrado.svg",
    description:
      "Natural, tueste medio-oscuro. Chocolate amargo, avellana y baja acidez. Excelente con leche. Bolsa de 250 g.",
  },
  {
    id: "kenia-aa",
    title: "Kenia AA",
    category: "granos",
    price: 21900,
    stock: 3,
    image: "/img/kenia-aa.svg",
    description:
      "Lote de edición limitada. Acidez brillante, grosella negra, tomate dulce y final largo. Bolsa de 250 g.",
  },
  {
    id: "guatemala-antigua",
    title: "Guatemala Antigua",
    category: "granos",
    price: 17400,
    stock: 0,
    image: "/img/guatemala-antigua.svg",
    description:
      "Tueste medio. Cacao, especias suaves y naranja confitada. Cuerpo redondo y equilibrado. Bolsa de 250 g.",
  },
  {
    id: "v60",
    title: "Hario V60 cerámica",
    category: "metodos",
    price: 42000,
    stock: 8,
    image: "/img/v60.svg",
    description:
      "Gotero cónico de cerámica tamaño 02 (1 a 4 tazas). Su espiral interna y orificio grande permiten controlar el flujo y la extracción.",
  },
  {
    id: "chemex",
    title: "Chemex 6 tazas",
    category: "metodos",
    price: 89000,
    stock: 4,
    image: "/img/chemex.svg",
    description:
      "Clásico de vidrio borosilicato con collar de madera. Filtros gruesos que dan una taza limpia y brillante.",
  },
  {
    id: "prensa-francesa",
    title: "Prensa francesa 800 ml",
    category: "metodos",
    price: 36500,
    stock: 10,
    image: "/img/prensa-francesa.svg",
    description:
      "Vidrio y acero inoxidable con doble filtro de malla. Café de cuerpo intenso en 4 minutos, sin papel.",
  },
  {
    id: "moka",
    title: "Cafetera moka 6 tazas",
    category: "metodos",
    price: 31800,
    stock: 6,
    image: "/img/moka.svg",
    description:
      "Aluminio, para hornalla a gas y eléctrica. Café concentrado de estilo italiano para tomar solo o cortado.",
  },
  {
    id: "molinillo-manual",
    title: "Molinillo manual de muelas cónicas",
    category: "accesorios",
    price: 58000,
    stock: 7,
    image: "/img/molinillo-manual.svg",
    description:
      "Muelas de acero inoxidable con 30 ajustes de molienda, del espresso a la prensa francesa. Capacidad: 25 g.",
  },
  {
    id: "balanza-timer",
    title: "Balanza con temporizador",
    category: "accesorios",
    price: 39500,
    stock: 9,
    image: "/img/balanza-timer.svg",
    description:
      "Precisión de 0,1 g hasta 2 kg, temporizador integrado y batería recargable por USB-C.",
  },
  {
    id: "pava-cuello-cisne",
    title: "Pava eléctrica cuello de cisne",
    category: "accesorios",
    price: 96000,
    stock: 5,
    image: "/img/pava-cuello-cisne.svg",
    description:
      "Control de temperatura grado a grado (40–100 °C) y pico fino para un vertido preciso. Capacidad: 0,9 l.",
  },
  {
    id: "filtros-v60",
    title: "Filtros de papel V60 x100",
    category: "accesorios",
    price: 7900,
    stock: 40,
    image: "/img/filtros-v60.svg",
    description: "Filtros blancos tamaño 02, sin sabor a papel. Paquete de 100 unidades.",
  },
];
