import { recipesTr } from "@/data/dishes/recipes";
import type { Recipe } from "@/data/dishes/recipe-types";

/** Tarif detayı (yalnızca sunucu bileşenlerinde kullan; istemci paketine tarif metni taşımasın). */
export function getRecipe(id: string): Recipe | undefined {
  return recipesTr[id];
}
