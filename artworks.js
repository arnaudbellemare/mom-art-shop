/* =====================================================================
   ARTWORKS — the single list used by both the front page (index.html)
   and the shop (shop.html). This is the only file to edit when adding
   Mom's paintings.

   For each artwork:
     title   — display name
     price   — in Canadian dollars (CAD)
     w / h   — real canvas size in CENTIMETRES (drives the true-to-scale
               room preview). Keep w:h close to the photo's proportions.
     medium  — shown on the front page ("oil on canvas", "acrylic", ...)
     image   — display photo (as photographed on the studio wall), images/
     room    — same artwork cropped to the canvas/frame edge, used for
               the room preview (a wall margin would show as a halo)
     sold    — true marks it as sold (visible but not buyable)
     desc    — text shown in the shop detail view

   ⚠️ The current images are placeholder demo artworks by Florian
   Monfrini (florianmonfrini.com) and Yoni Alter (riseart.com) —
   copyrighted works. Replace them before putting the site online.
   ===================================================================== */
const ARTWORKS = [
  { id: 1, title: "Viso", price: 900, w: 60, h: 76, sold: false,
    medium: "oil on canvas",
    image: "images/viso.webp",
    room: "images/room/viso.webp",
    roomCrop: { l: .092, r: .016, t: .006, b: .066 },
    desc: "Oil on canvas. Demo artwork by Florian Monfrini — replace with one of Mom's paintings." },
  { id: 2, title: "Melo", price: 750, w: 60, h: 60, sold: false,
    medium: "oil on canvas",
    image: "images/melo.webp",
    room: "images/room/melo.webp",
    roomCrop: { l: .125, r: .117, t: .004, b: .244 },
    desc: "Oil on canvas. Demo artwork by Florian Monfrini — replace with one of Mom's paintings." },
  { id: 3, title: "Morphet", price: 450, w: 40, h: 65, sold: false,
    medium: "oil on canvas",
    image: "images/morphet.webp",
    room: "images/room/morphet.webp",
    roomCrop: { l: .036, r: .036, t: .203, b: .065 },
    desc: "Oil on canvas. Demo artwork by Florian Monfrini — replace with one of Mom's paintings." },
  { id: 4, title: "Vétheuil (Cynara)", price: 1200, w: 80, h: 99, sold: false,
    medium: "oil on canvas",
    image: "images/vetheuil.webp",
    room: "images/room/vetheuil.webp",
    roomCrop: { l: .007, r: .062, t: .016, b: .075 },
    desc: "Oil on canvas. Demo artwork by Florian Monfrini — replace with one of Mom's paintings." },
  { id: 5, title: "Tipassa", price: 750, w: 60, h: 70, sold: false,
    medium: "oil on canvas",
    image: "images/tipassa.webp",
    room: "images/room/tipassa.webp",
    roomCrop: { l: .004, r: .091, t: .005, b: .085 },
    desc: "Oil on canvas. Demo artwork by Florian Monfrini — replace with one of Mom's paintings." },
  { id: 6, title: "Nero di Firenze", price: 450, w: 40, h: 52, sold: true,
    medium: "oil on canvas",
    image: "images/nero.webp",
    room: "images/room/nero.webp",
    roomCrop: { l: .052, r: .083, t: .004, b: .091 },
    desc: "Oil on canvas. Demo artwork by Florian Monfrini — replace with one of Mom's paintings." },
  { id: 7, title: "Rohuna", price: 800, w: 60, h: 61, sold: false,
    medium: "oil on canvas",
    image: "images/rohuna.webp",
    room: "images/room/rohuna.webp",
    roomCrop: { l: .009, r: .008, t: .003, b: .040 },
    desc: "Oil on canvas. Demo artwork by Florian Monfrini — replace with one of Mom's paintings." },
  { id: 8, title: "Tarocco (Sicilian Orange)", price: 500, w: 40, h: 44, sold: false,
    medium: "oil on canvas",
    image: "images/tarocco.webp",
    room: "images/room/tarocco.webp",
    roomCrop: { l: .079, r: .084, t: .005, b: .142 },
    desc: "Oil on canvas. Demo artwork by Florian Monfrini — replace with one of Mom's paintings." },
  { id: 9, title: "Plush", price: 10700, w: 45, h: 60, sold: false,
    medium: "stainless steel sculpture",
    image: "images/plush.webp",
    room: "images/room/plush.webp",
    roomPreview: false,
    desc: "Hand-forged stainless steel sculpture by Yoni Alter, 60 × 54 × 29 cm (demo piece from Rise Art)." },
];
