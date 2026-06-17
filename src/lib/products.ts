export type Product = {
  id: string;
  name: string;
  description: string;       // TODO: real copy from client
  priceMXN: number | null;   // null = unknown / "consultar"
  priceNote?: string;        // e.g. "desde", "por docena"
  image: string;             // path under /public, swap when photos arrive
  tags?: string[];           // e.g. "hecho a mano", "personalizable"
  customizable?: boolean;
};

// Categories are real (from the client's story); details are placeholders.
export const products: Product[] = [
  {
    id: "obleas",
    name: "Obleas rellenas",
    description: "PLACEHOLDER — pendiente descripción del cliente.",
    priceMXN: null,
    image: "/products/placeholder.webp",
    tags: ["hecho a mano"],
    customizable: true,
  },
  {
    id: "ciruelas-rellenas",
    name: "Ciruelas rellenas",
    description: "PLACEHOLDER — pendiente descripción del cliente.",
    priceMXN: null,
    image: "/products/placeholder.webp",
    tags: ["hecho a mano"],
  },
  {
    id: "bombones-cubiertos",
    name: "Bombones cubiertos",
    description: "PLACEHOLDER — pendiente descripción del cliente.",
    priceMXN: null,
    image: "/products/placeholder.webp",
    tags: ["hecho a mano"],
  },
];