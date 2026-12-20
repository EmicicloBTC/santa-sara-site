import { uraniaBranchScene, uraniaScene } from "./urania.js";

/**
 * Le scene sono le "pagine" della landing: ognuna è una foto fullscreen
 * con prodotti in vendita posizionati come hotspot interattivi.
 *
 * Ogni scena ha DUE versioni della stessa scenografia:
 *   - desktop  → image       + hotspots
 *   - mobile   → imageMobile + hotspotsMobile  (opzionali)
 *
 * Se imageMobile non è impostata, su mobile viene usata image.
 * Se hotspotsMobile non è impostato, su mobile vengono usati hotspots.
 *
 * @typedef {object} Hotspot
 * @property {string} productId   chiave in products (es. "florence")
 * @property {number} x           centro X in % rispetto all'immagine (0-100)
 * @property {number} y           centro Y in % rispetto all'immagine (0-100)
 * @property {number} [r]         raggio in % della larghezza immagine (default 5)
 *
 * @typedef {object} Scene
 * @property {string} id
 * @property {string} title             titolo breve della scena, es. "Cucina · Mattina"
 * @property {string} image             desktop, /images/scenes/...
 * @property {string} [imageMobile]     mobile (verticale), /images/scenes/...-mobile...
 * @property {string} alt
 * @property {Hotspot[]} hotspots
 * @property {Hotspot[]} [hotspotsMobile]
 * @property {{ src: string, poster?: string }} [video]
 *   Video opzionale (desktop): parte automuto quando si entra nella scena, si
 *   ferma sull'ultimo frame (che dovrebbe coincidere con `image`), non si ripete.
 * @property {{ src: string, poster?: string }} [videoMobile]
 *   Variante mobile (verticale) del video. Se non c'è, su telefono viene
 *   usato `video`.
 * @property {"productFocus" | "ornamentGallery"} [type]
 *   Scena intermedia di un prodotto oppure vetrina panoramica delle sfere.
 * @property {string} [productId]
 *   Prodotto da mostrare (richiesto se type === "productFocus").
 * @property {number} [productImageIndex]
 *   Indice foto prodotto (1-based). Default 1.
 * @property {number} [width] Larghezza della fotografia panoramica.
 * @property {number} [height] Altezza della fotografia panoramica.
 * @property {boolean} [purchaseLinks] Apre l’annuncio al clic e adatta tutta la fotografia allo schermo.
 * @property {{ id: string, name: string, photo: string, x: number, y: number, width: number, height: number, plate: number, sale?: { url?: string, sold?: boolean } }[]} [ornaments]
 *   Sfere cliccabili della vetrina, con dimensioni e posizione in percentuale sulla fotografia.
 * @property {{ width: number, height: number, ornaments: Scene["ornaments"] }} [portrait] Misure e posizioni della vetrina verticale.
 *
 * Per posizionare i hotspot facilmente attiva l'editor: premi "E" (o "?") sulla
 * landing e clicca sopra il prodotto. In alto a destra appare la riga da
 * copiare; l'editor riconosce da solo se sei in versione desktop o mobile e
 * ti dice in quale campo incollarla (hotspots oppure hotspotsMobile).
 */

/** @type {Scene[]} */
export const scenes = [
  uraniaScene,
  uraniaBranchScene,
  {
    id: "scene-ralm",
    title: "Palazzo · RALM",
    image: "/images/scenes/scene-ralm.jpg",
    imageMobile: "/images/scenes/scene-ralm-mobile.jpg",
    video: { src: "/videos/scene-ralm.mp4" },
    videoMobile: { src: "/videos/scene-ralm-mobile.mp4" },
    alt: "Pannello ceramico RALM incorniciato da formelle viola lucido su parete ocra dorata illuminato da candele colorate",
    hotspots: [
      { productId: "ralm", x: 50, y: 49, r: 8 },
    ],
    hotspotsMobile: [
      { productId: "ralm", x: 50, y: 48, r: 9 },
    ],
  },
  {
    id: "scene-ralm-focus",
    type: "productFocus",
    fit: "contain",
    title: "RALM",
    productId: "ralm",
    productImageIndex: 1,
    alt: "RALM — pannello murale in ceramica dipinto a mano con cornice di formelle viola melanzana",
    hotspots: [],
  },
  {
    id: "scene-1",
    title: "Terrazza · Mare",
    image: "/images/scenes/scene-1.png",
    imageMobile: "/images/scenes/scene-1-mobile.png",
    // Video intro nuovo (reverse + ultimo frame = immagine statica).
    // Poster non più disponibili: il primo frame fa da fallback.
    video: { src: "/videos/scene-1.mp4" },
    videoMobile: { src: "/videos/scene-1-mobile.mp4" },
    alt: "Terrazza affacciata sul mare con cachepot Visionari II sul muretto e vaso Dandy Land in primo piano",
    hotspots: [
      { productId: "visionari-ii", x: 72, y: 26, r: 8 },
      { productId: "dandy-land", x: 39, y: 64, r: 7 },
    ],
    hotspotsMobile: [
      { productId: "visionari-ii", x: 70, y: 34, r: 9 },
      { productId: "dandy-land", x: 45, y: 50, r: 10 },
    ],
  },
  {
    id: "scene-1-focus-visionari-ii",
    type: "productFocus",
    title: "Visionari II",
    productId: "visionari-ii",
    productImageIndex: 2,
    alt: "Visionari II — cachepot neoclassico decorato a mano",
    hotspots: [],
  },
  {
    id: "scene-1-second",
    title: "Tavolo · Natale",
    image: "/images/scenes/scene-1-second.png",
    imageMobile: "/images/scenes/scene-1-second-mobile.png",
    alt: "Tavolo con le quattro palle natalizie: Bovine Divine, Mid Winter, Gift Giving e Dragonbell",
    hotspots: [
      { productId: "divine-bovine", x: 23, y: 44, r: 6 },
      { productId: "gift-giving", x: 42, y: 42, r: 6 },
      { productId: "mid-winter", x: 52, y: 70, r: 5 },
      { productId: "dragonbell", x: 72, y: 71, r: 6 },
    ],
    hotspotsMobile: [
      { productId: "divine-bovine", x: 28, y: 45, r: 7 },
      { productId: "gift-giving", x: 60, y: 40, r: 7 },
      { productId: "mid-winter", x: 42, y: 62, r: 6 },
      { productId: "dragonbell", x: 72, y: 64, r: 7 },
    ],
  },
  {
    id: "scene-1-focus-dragonbell",
    type: "productFocus",
    title: "Dragonbell",
    productId: "dragonbell",
    productImageIndex: 2,
    alt: "Dragonbell — palla natalizia decorata a mano",
    hotspots: [],
  },
  {
    id: "scene-2",
    title: "Tavolo · Sera",
    image: "/images/scenes/scene-2.png",
    imageMobile: "/images/scenes/scene-2-mobile.png",
    alt: "Tavolo serale con vaso Dandy Land a sinistra e pezzo Messieur a destra",
    hotspots: [
      { productId: "dandy-land", x: 40, y: 54, r: 7 },
      { productId: "messieur", x: 62, y: 56, r: 6 },
    ],
    hotspotsMobile: [
      { productId: "dandy-land", x: 38, y: 52, r: 8 },
      { productId: "messieur", x: 70, y: 54, r: 7 },
    ],
  },
  {
    id: "scene-2-focus-messieur",
    type: "productFocus",
    title: "Messieur",
    productId: "messieur",
    productImageIndex: 2,
    alt: "Messieur — bottiglia decorativa decorata a mano",
    hotspots: [],
  },
  {
    id: "scene-3",
    title: "Lobby · Classico",
    image: "/images/scenes/scene-3.png",
    imageMobile: "/images/scenes/scene-3-mobile.png",
    alt: "Lobby classica con lampada Florence sulla console a sinistra e piatto Baroque Clash al centro su cavalletto",
    hotspots: [
      { productId: "florence", x: 22, y: 48, r: 7 },
      { productId: "baroque-clash", x: 50, y: 52, r: 6 },
    ],
    hotspotsMobile: [
      { productId: "florence", x: 28, y: 46, r: 8 },
      { productId: "baroque-clash", x: 52, y: 50, r: 7 },
    ],
  },
  {
    id: "scene-3-focus-baroque-clash",
    type: "productFocus",
    title: "Baroque Clash",
    productId: "baroque-clash",
    productImageIndex: 2,
    alt: "Baroque Clash — piatto decorato a mano",
    hotspots: [],
  },
  {
    id: "scene-4",
    title: "Terrazza · Mediterraneo",
    image: "/images/scenes/scene-4.png",
    imageMobile: "/images/scenes/scene-4-mobile.png",
    alt: "Terrazza affacciata sul mare con vaso Kentucky '73 sul tavolino e cachepot Visionari II sulla colonna",
    hotspots: [
      { productId: "kentucky-73", x: 22, y: 55, r: 5 },
      { productId: "visionari-ii", x: 78, y: 53, r: 7 },
    ],
    hotspotsMobile: [
      { productId: "kentucky-73", x: 20, y: 52, r: 6 },
      { productId: "visionari-ii", x: 70, y: 50, r: 8 },
    ],
  },
  {
    id: "scene-4-focus-kentucky-73",
    type: "productFocus",
    title: "Kentucky '73",
    productId: "kentucky-73",
    productImageIndex: 2,
    alt: "Kentucky '73 — vaso decorato a mano",
    hotspots: [],
  },
  {
    id: "scene-5",
    title: "Atelier · Studio",
    image: "/images/scenes/scene-5.png",
    imageMobile: "/images/scenes/scene-5-mobile.png",
    alt: "Scrivania d'atelier con piatto Snow Yeti appeso e vaso Prime Cut sul piano",
    // Coordinate stimate da screenshot: rifinisci con l'editor (tasto E sulla landing)
    hotspots: [
      { productId: "snow-yeti", x: 50, y: 35, r: 6 },
      { productId: "prime-cut", x: 56, y: 63, r: 7 },
    ],
    hotspotsMobile: [
      { productId: "snow-yeti", x: 42, y: 29, r: 7 },
      { productId: "prime-cut", x: 63, y: 55, r: 8 },
    ],
  },
  {
    id: "scene-5-focus-snow-yeti",
    type: "productFocus",
    title: "Snow Yeti",
    productId: "snow-yeti",
    productImageIndex: 2,
    alt: "Snow Yeti — piatto decorato a mano",
    hotspots: [],
  },
  {
    id: "scene-6",
    title: "Soggiorno · Sera",
    image: "/images/scenes/scene-6.png",
    imageMobile: "/images/scenes/scene-6-mobile.png",
    alt: "Soggiorno serale con lampada Florence sul tavolo e piatto Iris Apfel appeso alla parete",
    // Coordinate stimate dalla foto: rifinisci con l'editor (tasto E)
    hotspots: [
      { productId: "florence", x: 55, y: 55, r: 6 },
      { productId: "iris-apfel", x: 83, y: 18, r: 6 },
    ],
    hotspotsMobile: [
      { productId: "florence", x: 40, y: 32, r: 7 },
      { productId: "iris-apfel", x: 16, y: 8, r: 7 },
    ],
  },
  {
    id: "scene-6-focus-florence",
    type: "productFocus",
    title: "Florence",
    productId: "florence",
    productImageIndex: 2,
    alt: "Florence — lampada decorata a mano",
    hotspots: [],
  },
  {
    id: "scene-7",
    title: "Tavola · Tramonto",
    image: "/images/scenes/scene-7.png",
    imageMobile: "/images/scenes/scene-7-mobile.png",
    alt: "Apparecchiatura su tavolo all'aperto al tramonto, con quattro piatti decorati Santa Sara",
    // 4 piatti sul tavolo. Coordinate stimate, da rifinire con l'editor.
    hotspots: [
      { productId: "lady-gaga", x: 29, y: 23, r: 5 },     // alto-sx (con fragole)
      { productId: "chappell-roan", x: 72, y: 22, r: 5 }, // alto-dx
      { productId: "iris-apfel", x: 12, y: 54, r: 6 },    // basso-sx
      { productId: "yayoi-kusama", x: 50, y: 61, r: 6 },  // basso-dx (grande)
    ],
    hotspotsMobile: [
      { productId: "lady-gaga", x: 23, y: 30, r: 6 },
      { productId: "chappell-roan", x: 64, y: 29, r: 6 },
      { productId: "iris-apfel", x: 16, y: 49, r: 7 },
      { productId: "yayoi-kusama", x: 48, y: 54, r: 7 },
    ],
  },
  {
    id: "scene-7-focus-chappell-roan",
    type: "productFocus",
    title: "Chappell Roan",
    productId: "chappell-roan",
    productImageIndex: 3,
    alt: "Chappell Roan — piatto Icons decorato a mano",
    hotspots: [],
  },
  {
    id: "scene-8",
    title: "Soggiorno · Camino",
    image: "/images/scenes/scene-8.png",
    imageMobile: "/images/scenes/scene-8-mobile.png",
    alt: "Salotto minimale con camino e coppia di piatti Keep Fit (Body Rolling + Body Rocking) sulla mensola",
    // Un solo hotspot CENTRATO fra i due piatti: apre il modal della coppia Keep Fit.
    hotspots: [
      { productId: "keep-fit", x: 60, y: 51, r: 8 },
    ],
    hotspotsMobile: [
      { productId: "keep-fit", x: 58, y: 53, r: 9 },
    ],
  },
  {
    id: "scene-8-focus-keep-fit",
    type: "productFocus",
    title: "Keep Fit",
    productId: "keep-fit",
    productImageIndex: 2,
    alt: "Keep Fit — coppia di piatti decorati a mano",
    hotspots: [],
  },
  {
    id: "scene-1-bis",
    title: "Balcone · Città",
    image: "/images/scenes/scene-1-bis.png",
    imageMobile: "/images/scenes/scene-1-bis-mobile.png",
    // Versione precedente della scena intro (mantenuta come alternativa).
    video: {
      src: "/videos/scene-1-bis.mp4",
      poster: "/videos/scene-1-bis-poster.jpg",
    },
    videoMobile: {
      src: "/videos/scene-1-bis-mobile.mp4",
      poster: "/videos/scene-1-bis-mobile-poster.jpg",
    },
    alt: "Balcone con cachepot Visionari II e vaso Dandy Land al centro",
    hotspots: [
      { productId: "visionari-ii", x: 28, y: 44, r: 7 },
      { productId: "dandy-land", x: 48, y: 58, r: 7 },
    ],
    hotspotsMobile: [
      { productId: "visionari-ii", x: 32, y: 42, r: 8 },
      { productId: "dandy-land", x: 50, y: 56, r: 8 },
    ],
  },
  {
    id: "scene-1-bis-focus-dandy-land",
    type: "productFocus",
    title: "Dandy Land",
    productId: "dandy-land",
    productImageIndex: 3,
    alt: "Dandy Land — vaso decorato a mano",
    hotspots: [],
  },
  {
    id: "scene-9",
    title: "Interno · Messieur",
    image: "/images/scenes/scene-9.png",
    imageMobile: "/images/scenes/scene-9-mobile.png",
    alt: "Ambiente Santa Sara con il pezzo Messieur in primo piano",
    // Coordinate provvisorie: rifinisci con l'editor (tasto E) appena online
    hotspots: [
      { productId: "messieur", x: 50, y: 55, r: 7 },
    ],
    hotspotsMobile: [
      { productId: "messieur", x: 50, y: 55, r: 8 },
    ],
  },
  {
    id: "scene-9-focus-messieur",
    type: "productFocus",
    title: "Messieur",
    productId: "messieur",
    productImageIndex: 1,
    alt: "Messieur — bottiglia decorativa decorata a mano",
    hotspots: [],
  },
  {
    id: "scene-10",
    title: "Sala · Vasi",
    image: "/images/scenes/scene-10.png",
    imageMobile: "/images/scenes/scene-10-mobile.png",
    alt: "Ambiente Santa Sara con il vaso Kentucky '73 a sinistra e il vaso Prime Cut a destra",
    hotspots: [
      { productId: "kentucky-73", x: 38, y: 58, r: 7 },
      { productId: "prime-cut", x: 62, y: 55, r: 7 },
    ],
    hotspotsMobile: [
      { productId: "kentucky-73", x: 38, y: 53, r: 8 },
      { productId: "prime-cut", x: 62, y: 54, r: 7 },
    ],
  },
  {
    id: "scene-10-focus-prime-cut",
    type: "productFocus",
    title: "Prime Cut",
    productId: "prime-cut",
    productImageIndex: 2,
    alt: "Prime Cut — vaso decorato a mano",
    hotspots: [],
  },
  {
    id: "scene-11",
    title: "Salotto · Geometrico",
    image: "/images/scenes/scene-11.png",
    imageMobile: "/images/scenes/scene-11-mobile.png",
    alt: "Sala con vaso Dandy Land sulla console e cachepot Visionari II al centro",
    hotspots: [
      { productId: "dandy-land", x: 22, y: 42, r: 6 },
      { productId: "visionari-ii", x: 50, y: 54, r: 7 },
    ],
    hotspotsMobile: [
      { productId: "dandy-land", x: 24, y: 40, r: 7 },
      { productId: "visionari-ii", x: 48, y: 52, r: 7 },
    ],
  },
  {
    id: "scene-11-focus-visionari-ii",
    type: "productFocus",
    title: "Visionari II",
    productId: "visionari-ii",
    productImageIndex: 3,
    alt: "Visionari II — cachepot neoclassico decorato a mano",
    hotspots: [],
  },
  {
    id: "scene-12",
    title: "Soggiorno · Parete verde",
    image: "/images/scenes/scene-12.png",
    imageMobile: "/images/scenes/scene-12-mobile.png",
    alt: "Parete verde con coppia di vasi Padded Dynasty su madia",
    hotspots: [{ productId: "padded-dynasty", x: 45, y: 48, r: 8 }],
    hotspotsMobile: [{ productId: "padded-dynasty", x: 47, y: 46, r: 9 }],
  },
  {
    id: "scene-12-focus-padded-dynasty",
    type: "productFocus",
    title: "Padded Dynasty",
    productId: "padded-dynasty",
    productImageIndex: 2,
    alt: "Padded Dynasty — coppia di vasi decorati a mano",
    hotspots: [],
  },
  {
    id: "scene-13",
    title: "Vetrina · Piatti",
    image: "/images/scenes/scene-13.png",
    imageMobile: "/images/scenes/scene-13-mobile.png",
    alt: "Vetrina con quattro piatti: Yayoi Kusama, Chappell Roan, Lady Gaga e Iris Apfel",
    hotspots: [
      { productId: "yayoi-kusama", x: 24, y: 54, r: 5 },
      { productId: "chappell-roan", x: 38, y: 54, r: 5 },
      { productId: "lady-gaga", x: 60, y: 54, r: 5 },
      { productId: "iris-apfel", x: 74, y: 54, r: 5 },
    ],
    hotspotsMobile: [
      { productId: "yayoi-kusama", x: 22, y: 52, r: 6 },
      { productId: "chappell-roan", x: 36, y: 52, r: 6 },
      { productId: "lady-gaga", x: 58, y: 52, r: 6 },
      { productId: "iris-apfel", x: 72, y: 52, r: 6 },
    ],
  },
  {
    id: "scene-13-focus-iris-apfel",
    type: "productFocus",
    title: "Iris Apfel",
    productId: "iris-apfel",
    productImageIndex: 2,
    alt: "Iris Apfel — piatto Icons decorato a mano",
    hotspots: [],
  },
  {
    id: "scene-14",
    title: "Tavolo · Studio",
    image: "/images/scenes/scene-14.png",
    imageMobile: "/images/scenes/scene-14-mobile.png",
    alt: "Tavolo con vaso Cohort 03 a sinistra e palla Back To Velvet a destra",
    hotspots: [
      { productId: "cohort-03", x: 34, y: 55, r: 7 },
      { productId: "back-to-velvet", x: 66, y: 52, r: 6 },
    ],
    hotspotsMobile: [
      { productId: "cohort-03", x: 32, y: 54, r: 8 },
      { productId: "back-to-velvet", x: 68, y: 44, r: 7 },
    ],
  },
  {
    id: "scene-14-focus-cohort-03",
    type: "productFocus",
    title: "Cohort 03",
    productId: "cohort-03",
    productImageIndex: 2,
    alt: "Cohort 03 — vaso decorato a mano",
    hotspots: [],
  },
  {
    id: "scene-15",
    title: "Soggiorno · Marmo nero",
    image: "/images/scenes/scene-15.png",
    imageMobile: "/images/scenes/scene-15-mobile.png",
    alt: "Soggiorno scuro con tavolino in marmo nero: palla Gift Giving su vassoio bianco a sinistra e vaso Look-up al centro",
    hotspots: [
      { productId: "gift-giving", x: 36, y: 60, r: 6 },
      { productId: "look-up", x: 62, y: 54, r: 9 },
    ],
    hotspotsMobile: [
      { productId: "gift-giving", x: 33, y: 60, r: 7 },
      { productId: "look-up", x: 60, y: 52, r: 10 },
    ],
  },
  {
    id: "scene-15-focus-look-up",
    type: "productFocus",
    title: "Look-up",
    productId: "look-up",
    productImageIndex: 2,
    alt: "Look-up — vaso decorato a mano",
    hotspots: [],
  },
  {
    id: "scene-16",
    title: "Studio · Righe",
    image: "/images/scenes/scene-16.png",
    imageMobile: "/images/scenes/scene-16-mobile.png",
    alt: "Parete a righe con piatti Keep Fit (Body Rolling e Body Rocking) in alto e coppia di vasi Doppio sulla mensola",
    hotspots: [
      { productId: "keep-fit", x: 50, y: 26, r: 8 },
      { productId: "doppio", x: 50, y: 62, r: 8 },
    ],
    hotspotsMobile: [
      { productId: "keep-fit", x: 50, y: 24, r: 9 },
      { productId: "doppio", x: 50, y: 58, r: 9 },
    ],
  },
  {
    id: "scene-16-focus-doppio",
    type: "productFocus",
    title: "Doppio",
    productId: "doppio",
    productImageIndex: 2,
    alt: "Doppio — coppia di vasi decorati a mano",
    hotspots: [],
  },
  {
    id: "scene-17",
    title: "Studio · Roma",
    image: "/images/scenes/scene-17.png",
    imageMobile: "/images/scenes/scene-17-mobile.png",
    alt: "Scrivania industrial con vaso Romance a sinistra e palla No Coming Down sulla lampada a destra",
    hotspots: [
      { productId: "romance", x: 24, y: 56, r: 7 },
      { productId: "no-coming-down", x: 74, y: 50, r: 6 },
    ],
    hotspotsMobile: [
      { productId: "romance", x: 26, y: 54, r: 8 },
      { productId: "no-coming-down", x: 72, y: 48, r: 7 },
    ],
  },
  {
    id: "scene-17-focus-no-coming-down",
    type: "productFocus",
    title: "No Coming Down",
    productId: "no-coming-down",
    productImageIndex: 1,
    alt: "No Coming Down — palla natalizia decorata a mano",
    hotspots: [],
  },
];
