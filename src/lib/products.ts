export type Product = {
  id: string;
  category: string;
  name: string;
  description?: string;
  priceMXN: number | null;
  priceNote?: string;
  image: string | null;
  waLabel?: string; // overrides the WhatsApp message text when set
  tags?: string[];
  customizable?: boolean;
};

export type Category = {
  id: string;
  label: string;
  navLabel?: string; // short label for the navbar
  blurb?: string;
};

export const categories: Category[] = [
  {
    id: "personalizadas",
    label: "Obleas personalizadas",
    navLabel: "Personalizadas",
    blurb: "Díselo con obleas: personalizamos cada una con tu mensaje. #diloconobleas",
  },
  {
    id: "botanas",
    label: "Botanas y dulces",
    navLabel: "Botanas",
    blurb: "Para botanear, dulce y salado, hecho de manera artesanal.",
  },
  {
    id: "regalo",
    label: "Cajas y canastas de regalo",
    navLabel: "Regalo",
    blurb: "Surtidos listos para sorprender.",
  },
  {
    id: "temporada",
    label: "Temporada",
    navLabel: "Temporada",
    blurb: "Ediciones especiales según la época del año.",
  },
];

export const products: Product[] = [
  // --- Obleas personalizadas (3 cards, one per photo) ---
  {
    id: "personalizada-ocasion",
    category: "personalizadas",
    name: "Para una ocasión especial",
    priceMXN: null,
    image: "/products/obleas-personalizadas-1.webp",
    waLabel: "las obleas personalizadas",
    customizable: true,
  },
  {
    id: "personalizada-diseno",
    category: "personalizadas",
    name: "Diseño creativo",
    priceMXN: null,
    image: "/products/obleas-personalizadas-2.webp",
    waLabel: "las obleas personalizadas",
    customizable: true,
  },
  {
    id: "personalizada-frases",
    category: "personalizadas",
    name: "Tus frases preferidas",
    priceMXN: null,
    image: "/products/obleas-personalizadas-3.webp",
    waLabel: "las obleas personalizadas",
    customizable: true,
  },

  // --- Botanas y dulces ---
  {
    id: "gomitas-de-sabores",
    category: "botanas",
    name: "Gomitas de sabores",
    description:
      "Gomitas artesanales en variedad de sabores: toronja, guanábana, maracuyá, menta-limón, rompope y más.",
    priceMXN: null,
    image: "/products/gomitas-de-sabores.webp",
  },
  {
    id: "churritos-de-sabores",
    category: "botanas",
    name: "Churritos de sabores",
    description:
      "Churritos botaneros en cinco sabores: sal y limón, nopal, quesito, chipotle y habanero.",
    priceMXN: null,
    image: "/products/churritos-de-sabores.webp",
  },
  {
    id: "galletas-de-chocolate",
    category: "botanas",
    name: "Galletas con chispas de chocolate",
    description: "Galletas artesanales cubiertas de chispas de chocolate.",
    priceMXN: null,
    image: "/products/galletas-de-chocolate.webp",
  },

  // --- Cajas y canastas de regalo (sell the idea) ---
  {
    id: "canasta-de-regalo",
    category: "regalo",
    name: "Canasta de regalo",
    description:
      "Canasta surtida de dulces artesanales, personalizable con una oblea con el nombre de quien tú quieras.",
    priceMXN: null,
    image: "/products/canasta-de-regalo.webp",
    customizable: true,
  },
  {
    id: "caja-de-regalo",
    category: "regalo",
    name: "Caja de regalo",
    description:
      "Caja temática con surtido de dulces y obleas personalizadas.",
    priceMXN: null,
    image: "/products/caja-dia-del-padre-abierta.webp",
    customizable: true,
  },
  {
    id: "lata-de-regalo",
    category: "regalo",
    name: "Lata de regalo",
    description:
      "Lata temática con surtido de dulces y obleas personalizadas.",
    priceMXN: null,
    image: "/products/temporada-fiestas-navidenas.webp",
    customizable: true,
  },

  // --- Temporada ---
  {
    id: "temporada-fiestas-patrias",
    category: "temporada",
    name: "Obleas Fiestas patrias",
    description:
      "Obleas artesanales con orilla de amaranto para celebrar las Fiestas Patrias.",
    priceMXN: null,
    image: "/products/temporada-fiestas-patrias.webp",
  },
  {
    id: "obleas-temporada-de-muertos",
    category: "temporada",
    name: "Obleas de Día de Muertos",
    description:
      "Obleas decoradas de Día de Muertos, personalizables con el nombre que elijas.",
    priceMXN: null,
    image: "/products/obleas-temporada-de-muertos.webp",
    customizable: true,
  },
  {
    id: "obleas-temporada-halloween",
    category: "temporada",
    name: "Obleas de Halloween",
    description:
      "Obleas de chocolate decoradas con telaraña, edición de Halloween.",
    priceMXN: null,
    image: "/products/obleas-temporada-telaranas.webp",
  },
];