const B = "https://notjustdev-dummy.s3.us-east-2.amazonaws.com/nike/";
const description =
  "Inspired by the original that debuted in 1985, the Air Jordan 1 Low delivers a clean, classic look that's familiar yet fresh. Encapsulated Air-Sole cushioning, a genuine leather upper and a solid rubber outsole provide comfort and traction.";

const make = (id, name, price, sizes, extra = []) => ({
  id: String(id),
  name,
  price,
  image: `${B}nike${id}.png`,
  images: [`${B}nike${id}.png`, ...extra.map((n) => `${B}nike${id}_${n}.png`)],
  sizes,
  description,
});

const products = [
  make(1, "Wild Berry", 160, [39, 40, 41], [1, 2, 3, 4]),
  make(2, "Air Force 1", 169, [39, 40, 41, 42, 43], [1, 2, 3, 4]),
  make(3, "Nike Cosmic", 129, [38, 39, 40, 41, 42]),
  make(4, "Retro High", 119, [39, 40, 41, 42, 45]),
  make(5, "Pegas Turbo", 95, [36, 40, 41, 42, 47]),
  make(6, "Nike Blazer", 200, [37, 38, 40, 41, 42]),
  make(7, "Nike Waffle", 154, [39, 40, 41]),
  make(8, "Nike Reax", 123, [40, 41, 42]),
  make(9, "Nike Dunk", 119, [40, 41, 42, 43, 44]),
  make(10, "Nike Air Penny", 149, [37, 40, 41, 42]),
  make(11, "Court Vision", 132, [39, 41, 42]),
  make(12, "Nike Immortality", 88, [39, 40, 41, 45]),
  make(13, "Nike Aura", 201, [39, 41, 42, 45]),
  make(14, "Nike Zoom", 104, [39, 41, 42, 43, 46]),
  make(15, "Nike Delta", 128, [39, 41, 42, 46]),
  make(16, "Nike React", 157, [39, 41, 43, 45, 46]),
];

export default products;
