export type Season = "spring" | "summer" | "autumn" | "winter";
export type Category = "fruit" | "vegetable";
export type Month = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12;
export type Locale = "tr";

/** 100 g çiğ ürün başına değerler. Vitamin ve mineraller USDA'da yoksa boş bırakılır. */
export interface NutritionalValues {
  calories: number;
  /** g */
  protein: number;
  /** g */
  carbs: number;
  /** g */
  fiber: number;
  /** mg */
  vitaminC: number;
  /** µg RAE */
  vitaminA?: number;
  /** µg */
  vitaminK?: number;
  /** mg alfa-tokoferol */
  vitaminE?: number;
  /** mg */
  vitaminB6?: number;
  /** µg DFE */
  folate?: number;
  /** mg */
  potassium?: number;
  /** mg */
  magnesium?: number;
  /** mg */
  calcium?: number;
  /** mg */
  iron?: number;
}

/** Bir ürün görselinin kaynağı ve lisansı (Wikimedia Commons vb.). */
export interface ImageCredit {
  author: string;
  license: string;
  licenseUrl?: string;
  source: string;
}

export interface FoodBase {
  id: string;
  category: Category;
  seasons: Season[];
  months: Month[];
  /** Besin değerlerinin kaynağı: USDA FoodData Central (SR Legacy) kaydı. */
  usdaFdcId?: number;
  nutritionalValues: NutritionalValues;
}

export interface FoodLocale {
  slug: string;
  name: string;
  description: string;
  healthBenefits: string[];
  pickingTips: string;
  storageTips: string;
}

export interface Food extends FoodBase, FoodLocale {}

export interface BlogPost {
  slug: string;
  locale: Locale;
  title: string;
  excerpt: string;
  category: string;
  /** Kapak mozaiği için 1–3 ürün id'si (ilk ürün büyük gösterilir). */
  coverFoods: string[];
  author: string;
  publishedAt: string;
  readingTime: number;
  content: string;
}

/** Yetiştirme takvimi için iklim kuşağı; belirleyici olan son don tarihi ve yaz sıcaklığıdır. */
export type ClimateZone = "sicak" | "iliman" | "karasal" | "sert" | "guneydogu";

export interface Province {
  /** Plaka kodu. */
  code: number;
  name: string;
  lat: number;
  lon: number;
  zone: ClimateZone;
}

export interface ZoneCalendar {
  /** Tohum ekimi (viyole/saksı ya da doğrudan toprağa). */
  sow?: Month[];
  /** Fide ya da fidanın toprağa dikimi. */
  plant?: Month[];
  harvest: Month[];
  note?: string;
}

export interface GrowthStage {
  title: string;
  duration: string;
  description: string;
}

export interface GrowingPlace {
  suitable: boolean;
  summary: string;
  tips: string[];
}

export interface GrowingGuide {
  difficulty: "Kolay" | "Orta" | "Zor";
  lifespan: string;
  propagation: string;
  /** Takvimdeki dikim satırının adı, ör. "Fide dikimi", "Fidan dikimi". */
  plantLabel: string;
  timeToHarvest: string;
  sun: string;
  water: string;
  soil: string;
  intro: string;
  stages: GrowthStage[];
  balcony: GrowingPlace;
  garden: GrowingPlace;
  calendar: Record<ClimateZone, ZoneCalendar>;
  problems: { name: string; solution: string }[];
}
