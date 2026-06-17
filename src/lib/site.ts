export const site = {
  name: "Japi",
  fullName: "Japi — Obleas y dulces tradicionales",
  hashtags: ["#diloconobleas", "#pontejapi"],

  // Spanish brand story, verbatim from the client.
  story:
    "Japi es una tienda virtual. Elaboramos obleas, ciruelas rellenas y bombones cubiertos de manera artesanal, así como otros dulces dependiendo de la época. Tenemos cosas para eventos especiales: baby showers, 15 años, graduaciones, bautismos, bodas y festividades nacionales.",

  // wa.me wants digits only, no +, spaces, or dashes.
  // Current WhatsApp format for Mexico is 52 + 10 digits.
  whatsappNumber: "525513884248",
  whatsappDisplay: "+52 55 1388 4248",
  whatsappDefaultMessage: "Quiero información",

  facebookUrl: "https://www.facebook.com/japiobleasydulcestradicionales",

  // Points of sale / pickup. Only the two confirmed ones are here —
  // see note below; do NOT ship with the rest invented.
  pointsOfSale: [
    {
      name: "Tienda Muun",
      address: "Séptimo Sol #10, Cuautitlán Izcalli, Edo. de México",
    },
    {
      name: "RESET Estudio de Pintura",
      address: "Atlanta, Cuautitlán Izcalli, Edo. de México",
    },
    // TODO: 3 more points of sale (the doc references 5 total) — paste names + addresses.
  ],
} as const;