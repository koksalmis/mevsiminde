/**
 * Yetişme aşaması çizimleri için ürün başına görsel ayarlar.
 * Çizimler `components/growing/GrowthIllustration` içinde bitki tipine göre üretilir.
 */
export type PlantType = "tree" | "shrub" | "vine" | "upright" | "trailing" | "leafy" | "root";

export type ProduceShape =
  // ağaç, çalı, asma
  | "round"
  | "pear"
  | "banana"
  | "bunch"
  | "oval"
  // dik büyüyenler
  | "long"
  | "pod"
  | "cob"
  | "bud"
  | "sprouts"
  // yere yayılanlar
  | "melon"
  | "pumpkin"
  | "zucchini"
  | "berry"
  // yapraklılar
  | "leaves"
  | "head"
  | "curd"
  | "florets"
  | "lettuce"
  | "feathery"
  | "spears"
  // kökler
  | "taproot"
  | "globe"
  | "tuber"
  | "bulb"
  | "shaft";

export interface PlantVisual {
  type: PlantType;
  shape: ProduceShape;
  /** Olgun ürün rengi. */
  color: string;
  /** Çiçek rengi (varsayılan beyaz). */
  flower?: string;
  /** Meyve boyutu: ağaç ve çalılarda tane büyüklüğü. */
  size?: "s" | "m" | "l";
  /** Yapraklılarda sap rengi (pazı gibi). */
  stem?: string;
  /** Çelik, yavru ya da pençe ile çoğaltılan otsu bitkiler. */
  cutting?: boolean;
}

const Y = "#F2C94C"; // sarı çiçek
const PINK = "#F3B6C8";

export const plantVisuals: Record<string, PlantVisual> = {
  // Ağaçlar
  apple: { type: "tree", shape: "round", color: "#D64545", size: "m", flower: "#FBE3EA" },
  cherry: { type: "tree", shape: "round", color: "#9E1B32", size: "s" },
  pomegranate: { type: "tree", shape: "round", color: "#B5303A", size: "l", flower: "#D9433B" },
  pear: { type: "tree", shape: "pear", color: "#C9C552", size: "m" },
  orange: { type: "tree", shape: "round", color: "#F08A24", size: "l" },
  tangerine: { type: "tree", shape: "round", color: "#F39A2B", size: "m" },
  apricot: { type: "tree", shape: "round", color: "#F2A541", size: "m", flower: "#FBE3EA" },
  peach: { type: "tree", shape: "round", color: "#F4A07A", size: "m", flower: PINK },
  plum: { type: "tree", shape: "oval", color: "#6B2D5C", size: "m" },
  "sour-cherry": { type: "tree", shape: "round", color: "#B01E2F", size: "s" },
  fig: { type: "tree", shape: "pear", color: "#6E3B5C", size: "m", flower: "#9DBF7A" },
  quince: { type: "tree", shape: "pear", color: "#E8C547", size: "l", flower: "#FBE3EA" },
  mulberry: { type: "tree", shape: "oval", color: "#3A1F33", size: "s", flower: "#B9D38F" },
  lemon: { type: "tree", shape: "oval", color: "#F2D33D", size: "m" },
  grapefruit: { type: "tree", shape: "round", color: "#F2A65A", size: "l" },
  avocado: { type: "tree", shape: "pear", color: "#3E5A2B", size: "m", flower: "#DDE6A8" },
  persimmon: { type: "tree", shape: "round", color: "#E8731E", size: "l", flower: "#F3EBC5" },
  medlar: { type: "tree", shape: "round", color: "#8B5E3C", size: "m" },
  chestnut: { type: "tree", shape: "round", color: "#9BB95A", size: "l", flower: "#EFE3A0" },
  loquat: { type: "tree", shape: "oval", color: "#F2A33A", size: "s" },
  "cornelian-cherry": { type: "tree", shape: "oval", color: "#B3152B", size: "s", flower: Y },
  banana: { type: "tree", shape: "banana", color: "#F2D04B", flower: "#8E3B5C" },
  // Çalılar ve asmalar
  blackberry: { type: "shrub", shape: "berry", color: "#2B1A2E", size: "s", flower: "#FBE3EA" },
  raspberry: { type: "shrub", shape: "berry", color: "#D23A5A", size: "s" },
  blueberry: { type: "shrub", shape: "round", color: "#3F4C8C", size: "s" },
  grape: { type: "vine", shape: "bunch", color: "#7B4B7E", flower: "#C9D98F" },
  kiwi: { type: "vine", shape: "oval", color: "#8B6A3E", flower: "#F6EFD6" },
  // Dik büyüyen sebzeler
  tomato: { type: "upright", shape: "round", color: "#E0392B", flower: Y },
  pepper: { type: "upright", shape: "long", color: "#4E9A3A" },
  eggplant: { type: "upright", shape: "long", color: "#4B2A5C", flower: "#9B7BC4" },
  okra: { type: "upright", shape: "pod", color: "#6FA34A", flower: "#F4E6A0" },
  "green-bean": { type: "upright", shape: "pod", color: "#5E9E3E" },
  pea: { type: "upright", shape: "pod", color: "#7DB54A" },
  "broad-bean": { type: "upright", shape: "pod", color: "#7FAE55" },
  "black-eyed-pea": { type: "upright", shape: "pod", color: "#9CB86A", flower: "#D8C8F0" },
  corn: { type: "upright", shape: "cob", color: "#F2C94C", flower: "#D9C38A" },
  artichoke: { type: "upright", shape: "bud", color: "#6E8F5A", flower: "#8E6BB5", cutting: true },
  "brussels-sprouts": { type: "upright", shape: "sprouts", color: "#6FA04A", flower: Y },
  // Yere yayılanlar
  watermelon: { type: "trailing", shape: "melon", color: "#3E7B3A", flower: Y },
  melon: { type: "trailing", shape: "melon", color: "#E3D36A", flower: Y },
  zucchini: { type: "trailing", shape: "zucchini", color: "#4E8A3C", flower: Y },
  cucumber: { type: "trailing", shape: "zucchini", color: "#3F7F33", flower: Y },
  pumpkin: { type: "trailing", shape: "pumpkin", color: "#E3892B", flower: Y },
  strawberry: { type: "trailing", shape: "berry", color: "#E2343C" },
  // Yapraklılar
  spinach: { type: "leafy", shape: "leaves", color: "#3F7A3A", flower: "#C8D98A" },
  lettuce: { type: "leafy", shape: "lettuce", color: "#8CC063", flower: Y },
  arugula: { type: "leafy", shape: "leaves", color: "#4E8A3C", flower: "#F6F0DA" },
  purslane: { type: "leafy", shape: "leaves", color: "#6FA34A", flower: Y },
  chard: { type: "leafy", shape: "leaves", color: "#3F7A3A", stem: "#C2384A", flower: "#C8D98A" },
  cabbage: { type: "leafy", shape: "head", color: "#B7D38A", flower: Y },
  cauliflower: { type: "leafy", shape: "curd", color: "#F3EEDC", flower: Y },
  broccoli: { type: "leafy", shape: "florets", color: "#3F7A3A", flower: Y },
  collard: { type: "leafy", shape: "leaves", color: "#2F5E3A", flower: Y },
  parsley: { type: "leafy", shape: "leaves", color: "#4E9A3A", flower: "#E8E6A0" },
  dill: { type: "leafy", shape: "feathery", color: "#7DAA4A", flower: Y },
  mint: { type: "leafy", shape: "leaves", color: "#5FA05A", flower: "#C9B6E4", cutting: true },
  "garden-cress": { type: "leafy", shape: "leaves", color: "#8CC063", flower: "#F6F0DA" },
  asparagus: { type: "leafy", shape: "spears", color: "#6E9A4A", flower: "#F0E9B0", cutting: true },
  // Kökler ve soğanlar
  carrot: { type: "root", shape: "taproot", color: "#EE7B25", flower: "#F6F0DA" },
  beet: { type: "root", shape: "globe", color: "#8E1E3C", stem: "#B0304E" },
  radish: { type: "root", shape: "globe", color: "#D7385A" },
  turnip: { type: "root", shape: "globe", color: "#EDE4F0", stem: "#8E5AA8" },
  celeriac: { type: "root", shape: "globe", color: "#D8C8A8" },
  potato: { type: "root", shape: "tuber", color: "#C9A26B", flower: "#E9DDF4" },
  onion: { type: "root", shape: "bulb", color: "#C98B4A", flower: "#F6F0DA" },
  garlic: { type: "root", shape: "bulb", color: "#F2ECDF", flower: "#E5D6EE" },
  "spring-onion": { type: "root", shape: "bulb", color: "#F4F1E6" },
  leek: { type: "root", shape: "shaft", color: "#EEF0DC", flower: "#E5D6EE" },
};
