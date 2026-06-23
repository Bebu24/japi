export type PointOfSale = {
  name: string;
  address: string;
  logo: string | null;
};

export const site = {
  name: "Japi",
  fullName: "Japi — Obleas y dulces tradicionales",
  hashtags: ["#diloconobleas", "#pontejapi"],

  story:
    "Japi es una tienda virtual. Elaboramos obleas personalizadas, churritos de sabores, gomitas de sabores, galletas de chocolate, canastas y cajas de regalo, así como otros dulces. Tenemos cosas especiales: baby showers, 15 años, graduaciones, bautismos, bodas y festividades nacionales.",

  whatsappNumber: "525513884248",
  whatsappDisplay: "+52 55 1388 4248",
  whatsappDefaultMessage: "Quiero información",

  facebookUrl: "https://www.facebook.com/japiobleasydulcestradicionales",

  pointsOfSale: [
    {
      name: "Tienda Muun",
      address: "Séptimo Sol #10, Cuautitlán Izcalli, Estado de México",
      logo: "/tienda-muun-logo.jpg",
    },
    {
      name: "RESET Estudio de Pintura",
      address: "Atlanta, Cuautitlán Izcalli, Estado de México",
      logo: "/reset-logo.jpg",
    },
    {
      name: "Postres D' Yolis",
      address:
        "Av. Río Cuautitlán 34, Cuautitlán Izcalli, Estado de México, C.P. 54740",
      logo: "/postres-yolis-logo.jpg",
    },
    {
      name: "Padel Club Diamante",
      address:
        "Calzada de la Hacienda Mz 23 Lt 09, Fracc. Ojo de Agua, Estado de México, C.P. 55770",
      logo: "/padel-club-diamante-logo.jpg",
    },
    {
      name: "Will and Jay Cumbria",
      address:
        "Nezahualcóyotl 46, Col. Cumbria, Cuautitlán Izcalli, Estado de México, C.P. 54740",
      logo: "/will-and-jay-cumbria-logo.jpg",
    },
  ] as PointOfSale[],
};