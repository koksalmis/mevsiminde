import type { PlantType } from "@/data/growing/visuals";

/** Bir yetişme aşamasının çizimde hangi sahneyle gösterileceği. */
export type GrowthPhase =
  | "soil"
  | "seed"
  | "sprout"
  | "seedling"
  | "plant"
  | "grow"
  | "flower"
  | "forming"
  | "harvest"
  | "dormant"
  | "prune"
  | "thin"
  | "bolt";

const has = (title: string, ...words: string[]) => words.some((w) => title.includes(w));

/**
 * Aşama başlığından sahne seçer ("Çiçeklenme ve seyreltme" → çiçek, "Hasat ve budama" → hasat).
 * Sıra önemlidir: önce hasat, sonra çiçek, sonra diğerleri.
 */
export function stagePhase(rawTitle: string, index: number, total: number, type: PlantType): GrowthPhase {
  const t = rawTitle.toLocaleLowerCase("tr");
  const woody = type === "tree" || type === "shrub" || type === "vine";
  const last = index === total - 1;

  if (has(t, "tohuma kaçma", "çiçek ve tohum")) return "bolt";
  if (type === "leafy" && last && has(t, "çiçek")) return "bolt";
  if (has(t, "hasat") || (last && has(t, "olgunlaş"))) return "harvest";
  if (has(t, "toprak hazırlığı", "yer seçimi")) return "soil";
  // İlk aşamalardaki fidan/çeşit seçimi ("Çeşit ve tozlanma" gibi) çiçekten önce gelir.
  if (woody && index <= 1 && has(t, "seçim", "neden", "tozlayıcı", "anaç", "eş ", "çeşit", "dişi", "fidan", "yavru")) return "seed";
  if (has(t, "çiçek", "tozlan")) return "flower";
  if (has(t, "budama", "şekil")) return "prune";
  if (has(t, "dinlenme", "kışla", "kış ")) return "dormant";
  if (has(t, "meyve", "tutum", "baş ", "baş oluş", "baş bağla", "kök gelişimi", "yumru", "tomurcuk", "tabla", "boğaz", "olgunlaş", "ben düşme"))
    return "forming";
  if (has(t, "seyreltme")) return "thin";
  if (has(t, "çimlenme")) return "sprout";
  if (has(t, "dikim")) return "plant";
  if (has(t, "fide")) return "seedling";
  if (has(t, "tohum", "ekim", "diş", "arpacık", "pençe", "çoğaltma", "seçim", "çeşit")) return "seed";
  if (has(t, "büyüme", "yaprak", "kol salma", "sürgün", "yayılma", "destek", "besleme", "ilk yıl", "gövde", "sap gelişimi", "kurulma")) return "grow";
  if (index === 0) return "seed";
  if (last) return "harvest";
  return "grow";
}
