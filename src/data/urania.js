// Numerazione delle carte nel catalogo del National Maritime Museum, AST0049.
export const uraniaStory = {
  "it": {
    "plate": "Tavola",
    "collection": "Collezione Natale 2026",
    "text": "Urania’s Mirror è una serie di 32 carte celesti pubblicate a Londra intorno al 1825. Sollevando una carta verso la luce, i forellini delle stelle facevano apparire la costellazione. Per il Natale 2026, Santa Sara riprende quelle illustrazioni e le dipinge a mano sulla ceramica. Il disegno segue la curva della sfera e si scopre poco a poco, girandola."
  },
  "en": {
    "plate": "Plate",
    "collection": "Christmas 2026 Collection",
    "text": "Urania’s Mirror is a set of 32 constellation cards published in London around 1825. Held up to the light, each card revealed its constellation through tiny holes marking the stars. For Christmas 2026, Santa Sara revisits these illustrations and paints them by hand on ceramic. The design follows the curve of the ornament, revealing itself as you turn it."
  }
};

const etsyListing = (id) => "https://santasaraceramic.etsy.com/listing/" + id;

export const uraniaScene = {
  id: "urania-mirror",
  type: "ornamentGallery",
  title: "Urania’s Mirror",
  image: "/images/scenes/urania-mirror.webp",
  width: 1672,
  height: 941,
  alt: "Venti sfere di ceramica dipinte a mano, sospese a un ramo accanto al camino",
  hotspots: [],
  ornaments: [
    {
      id: "ariete",
      name: "Ariete",
      photo: "/images/urania/ariete.webp",
      x: 6.63, y: 56.202, width: 6.087, height: 10.429,
      plate: 16,
      sale: { url: etsyListing(4630624553) },
    },
    {
      id: "orione",
      name: "Orione",
      photo: "/images/urania/orione.webp",
      x: 11.413, y: 41.524, width: 6.087, height: 10.429,
      plate: 29,
      sale: { url: etsyListing(4630624553) },
    },
    {
      id: "acquario",
      name: "Acquario",
      photo: "/images/urania/acquario.webp",
      x: 19.239, y: 24.721, width: 5.652, height: 9.657,
      plate: 26,
      sale: { url: etsyListing(4630622887) },
    },
    {
      id: "monoceros-e-canis-minor",
      name: "Monoceros e Canis Minor",
      photo: "/images/urania/monoceros-e-canis-minor.webp",
      x: 19.891, y: 73.391, width: 6.304, height: 10.816,
      plate: 31,
      sale: { url: etsyListing(4630622887) },
    },
    {
      id: "perseo",
      name: "Perseo",
      photo: "/images/urania/perseo.webp",
      x: 23.913, y: 54.657, width: 5.87, height: 10.043,
      plate: 6,
      sale: { url: etsyListing(4630639142) },
    },
    {
      id: "cassiopea",
      name: "Cassiopea",
      photo: "/images/urania/cassiopea.webp",
      x: 31.304, y: 41.138, width: 5.435, height: 9.27,
      plate: 3,
      sale: { url: etsyListing(4630639142) },
    },
    {
      id: "cancro",
      name: "Cancro",
      photo: "/images/urania/cancro.webp",
      x: 31.413, y: 69.721, width: 5.217, height: 9.27,
      plate: 19,
      sale: { url: etsyListing(4630637918) },
    },
    {
      id: "ercole",
      name: "Ercole",
      photo: "/images/urania/ercole.webp",
      x: 36.957, y: 82.855, width: 6.304, height: 10.816,
      plate: 11,
      sale: { url: etsyListing(4630637918) },
    },
    {
      id: "toro",
      name: "Toro",
      photo: "/images/urania/toro.webp",
      x: 42.065, y: 28.777, width: 6.087, height: 10.429,
      plate: 17,
      sale: { url: etsyListing(4630627399) },
    },
    {
      id: "auriga",
      name: "Auriga",
      photo: "/images/urania/auriga.webp",
      x: 42.935, y: 61.03, width: 6.087, height: 10.429,
      plate: 7,
      sale: { url: etsyListing(4630627399) },
    },
    {
      id: "cefeo",
      name: "Cefeo",
      photo: "/images/urania/cefeo.webp",
      x: 49.457, y: 73.777, width: 5.435, height: 9.657,
      plate: 4,
      sale: { url: etsyListing(4644273779) },
    },
    {
      id: "gemelli",
      name: "Gemelli",
      photo: "/images/urania/gemelli.webp",
      x: 52.609, y: 20.858, width: 5.87, height: 10.429,
      plate: 18,
      sale: { sold: true },
    },
    {
      id: "andromeda",
      name: "Andromeda",
      photo: "/images/urania/andromeda.webp",
      x: 54.348, y: 51.374, width: 5.435, height: 9.657,
      plate: 5,
      sale: { url: etsyListing(4630628573) },
    },
    {
      id: "vergine",
      name: "Vergine",
      photo: "/images/urania/vergine.webp",
      x: 60.761, y: 35.73, width: 6.087, height: 10.816,
      plate: 21,
      sale: { url: etsyListing(4630626071) },
    },
    {
      id: "canis-major-e-lepus",
      name: "Canis Major e Lepus",
      photo: "/images/urania/canis-major-e-lepus.webp",
      x: 65.87, y: 60.644, width: 6.304, height: 11.202,
      plate: 30,
      sale: { url: etsyListing(4630626071) },
    },
    {
      id: "aquila-e-antinoo",
      name: "Aquila e Antinoo",
      photo: "/images/urania/aquila-e-antinoo.webp",
      x: 70, y: 29.356, width: 5, height: 8.498,
      plate: 13,
      sale: { url: etsyListing(4644273247) },
    },
    {
      id: "sagittario",
      name: "Sagittario",
      photo: "/images/urania/sagittario.webp",
      x: 75.652, y: 45.773, width: 6.087, height: 10.429,
      plate: 24,
      sale: { sold: true },
    },
    {
      id: "drago",
      name: "Drago",
      photo: "/images/urania/drago.webp",
      x: 82.935, y: 34.571, width: 5, height: 8.498,
      plate: 1,
      sale: { url: etsyListing(4630628573) },
    },
    {
      id: "scorpione",
      name: "Scorpione",
      photo: "/images/urania/scorpione.webp",
      x: 86.739, y: 62.189, width: 5.217, height: 8.498,
      plate: 23,
      sale: { url: etsyListing(4644273247) },
    },
    {
      id: "capricorno",
      name: "Capricorno",
      photo: "/images/urania/capricorno.webp",
      x: 90.761, y: 49.442, width: 5.87, height: 10.043,
      plate: 25,
      sale: { url: etsyListing(4644273779) },
    },
  ],
};

function branchOrnaments(positions) {
  return ["auriga", "acquario", "drago"].map((id, index) => {
    const [x, y, width, height] = positions[index];
    return { ...uraniaScene.ornaments.find((ornament) => ornament.id === id), x, y, width, height };
  });
}

export const uraniaBranchScene = {
  id: "urania-mirror-ramo",
  type: "ornamentGallery",
  purchaseLinks: true,
  title: "Urania’s Mirror · Il ramo",
  image: "/images/scenes/urania-mirror-ramo.webp",
  imageMobile: "/images/scenes/urania-mirror-ramo-mobile.webp",
  width: 1672,
  height: 941,
  alt: "Auriga, Acquario e Drago appesi a un ramo con fili di perline",
  hotspots: [],
  ornaments: branchOrnaments([
    [27.28, 44.6, 17.4, 30.5],
    [44.46, 73, 17.4, 30.1],
    [63.37, 51.75, 16.7, 28.8],
  ]),
  portrait: {
    width: 941,
    height: 1672,
    ornaments: branchOrnaments([
      [24.49, 37.54, 27.8, 15.4],
      [48.78, 55.91, 29, 15.9],
      [75.92, 43.97, 27.3, 15],
    ]),
  },
};
