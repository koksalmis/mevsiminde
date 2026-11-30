import type { Food, GrowingGuide, Month, Province } from "@/types";
import { growingGuidesTr } from "@/data/growing/tr";
import { growingGuidesTrEk } from "@/data/growing/tr-ek";
import { provinces } from "@/data/climate/provinces";
import { getAllFoods } from "./foods";

const guides: Record<string, GrowingGuide> = { ...growingGuidesTr, ...growingGuidesTrEk };

export function getGrowingGuide(foodId: string): GrowingGuide | undefined {
  return guides[foodId];
}

export function getFoodsWithGuides(): Food[] {
  return getAllFoods("tr").filter((f) => guides[f.id]);
}

export function getProvince(code: number): Province | undefined {
  return provinces.find((p) => p.code === code);
}

/** Koordinata en yakın il merkezi (küçük mesafelerde yeterli, eşdikdörtgen yaklaşımı). */
export function nearestProvince(lat: number, lon: number): Province {
  const k = Math.cos((lat * Math.PI) / 180);
  let best = provinces[0];
  let bestDist = Infinity;
  for (const p of provinces) {
    const d = (p.lat - lat) ** 2 + ((p.lon - lon) * k) ** 2;
    if (d < bestDist) {
      bestDist = d;
      best = p;
    }
  }
  return best;
}

/** Türkiye sınırları içinde mi (kabaca)? Yurt dışındaki konumları en yakın ile bağlamamak için. */
export function isInTurkey(lat: number, lon: number): boolean {
  return lat >= 35.8 && lat <= 42.2 && lon >= 25.6 && lon <= 44.9;
}

/** Ay listesini "Kasım–Şubat, Nisan" gibi aralıklara çevirir; yıl dönümünü (Aralık→Ocak) da birleştirir. */
export function formatMonthRanges(months: Month[] | undefined, name: (m: Month) => string): string {
  if (!months?.length) return "";
  if (months.length === 12) return "Tüm yıl";
  const set = new Set(months);
  const next = (m: number) => (m === 12 ? 1 : m + 1) as Month;
  const prev = (m: number) => (m === 1 ? 12 : m - 1) as Month;
  const starts = [...set].filter((m) => !set.has(prev(m))).sort((a, b) => a - b);
  return starts
    .map((start) => {
      let end = start;
      while (set.has(next(end))) end = next(end);
      return end === start ? name(start) : `${name(start)}–${name(end)}`;
    })
    .join(", ");
}
