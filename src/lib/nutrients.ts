import type { NutritionalValues } from "@/types";

export type Micronutrient =
  | "vitaminC"
  | "vitaminA"
  | "vitaminK"
  | "vitaminE"
  | "vitaminB6"
  | "folate"
  | "potassium"
  | "magnesium"
  | "calcium"
  | "iron";

interface NutrientInfo {
  label: string;
  kind: "vitamin" | "mineral";
  unit: "mg" | "µg";
  /**
   * Beslenme referans değeri (NRV), yetişkin için günlük. Türk Gıda Kodeksi Gıda Etiketleme ve
   * Tüketicileri Bilgilendirme Yönetmeliği Ek-13 (AB 1169/2011 Ek XIII ile aynı).
   */
  nrv: number;
  /** Türk Gıda Kodeksi / AB onaylı sağlık beyanlarına dayanan kısa açıklama. */
  role: string;
}

export const MICRONUTRIENTS: Record<Micronutrient, NutrientInfo> = {
  vitaminC: { label: "C vitamini", kind: "vitamin", unit: "mg", nrv: 80, role: "Bağışıklık sisteminin normal işleyişine ve demir emilimine katkıda bulunur." },
  vitaminA: { label: "A vitamini", kind: "vitamin", unit: "µg", nrv: 800, role: "Normal görmenin ve cildin korunmasına katkıda bulunur." },
  vitaminK: { label: "K vitamini", kind: "vitamin", unit: "µg", nrv: 75, role: "Normal kan pıhtılaşmasına ve kemiklerin korunmasına katkıda bulunur." },
  vitaminE: { label: "E vitamini", kind: "vitamin", unit: "mg", nrv: 12, role: "Hücrelerin oksidatif strese karşı korunmasına katkıda bulunur." },
  vitaminB6: { label: "B6 vitamini", kind: "vitamin", unit: "mg", nrv: 1.4, role: "Normal enerji metabolizmasına ve sinir sisteminin işleyişine katkıda bulunur." },
  folate: { label: "Folat", kind: "vitamin", unit: "µg", nrv: 200, role: "Kan yapımına katkıda bulunur; gebelikte ayrıca önemlidir." },
  potassium: { label: "Potasyum", kind: "mineral", unit: "mg", nrv: 2000, role: "Normal kan basıncının ve kas işleyişinin korunmasına katkıda bulunur." },
  magnesium: { label: "Magnezyum", kind: "mineral", unit: "mg", nrv: 375, role: "Yorgunluğun azalmasına, kas ve sinir işleyişine katkıda bulunur." },
  calcium: { label: "Kalsiyum", kind: "mineral", unit: "mg", nrv: 800, role: "Kemiklerin ve dişlerin korunmasına katkıda bulunur." },
  iron: { label: "Demir", kind: "mineral", unit: "mg", nrv: 14, role: "Kanda oksijen taşınmasına ve yorgunluğun azalmasına katkıda bulunur." },
};

/**
 * Türk Gıda Kodeksi Beslenme Beyanları: 100 g'da NRV'nin en az %15'i "kaynağı",
 * bunun iki katı (%30) "yüksek" sayılır.
 */
export const SOURCE_THRESHOLD = 15;
export const HIGH_THRESHOLD = 30;

export interface MicronutrientValue {
  key: Micronutrient;
  info: NutrientInfo;
  amount: number;
  /** NRV yüzdesi (100 g için). */
  percent: number;
  level: "high" | "source" | null;
}

/** Ürünün mevcut vitamin ve mineralleri, NRV yüzdesine göre büyükten küçüğe. */
export function getMicronutrients(values: NutritionalValues): MicronutrientValue[] {
  return (Object.keys(MICRONUTRIENTS) as Micronutrient[])
    .filter((key) => values[key] !== undefined)
    .map((key) => {
      const info = MICRONUTRIENTS[key];
      const amount = values[key]!;
      const percent = (amount / info.nrv) * 100;
      const level = percent >= HIGH_THRESHOLD ? "high" : percent >= SOURCE_THRESHOLD ? "source" : null;
      return { key, info, amount, percent, level } as MicronutrientValue;
    })
    .sort((a, b) => b.percent - a.percent);
}

/** Yalnızca C vitamini dışında da veri varsa ürünün mikro besin verisi tamdır. */
export function hasMicronutrientData(values: NutritionalValues): boolean {
  return values.potassium !== undefined;
}

export function formatAmount(amount: number): string {
  const digits = amount >= 100 ? 0 : amount >= 10 ? 1 : amount >= 1 ? 1 : 2;
  return amount.toLocaleString("tr-TR", { maximumFractionDigits: digits });
}
