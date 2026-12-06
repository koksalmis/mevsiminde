import { dishesTr, type Dish, type DishType } from "@/data/dishes/tr";
import type { Recipe } from "@/data/dishes/recipe-types";
import { getAllFoods } from "@/lib/foods";
import { getMicronutrients, hasMicronutrientData, type MicronutrientValue } from "@/lib/nutrients";
import type { Food, Month } from "@/types";

export const DISH_TYPES: DishType[] = ["Kahvaltı", "Çorba", "Ana yemek", "Zeytinyağlı", "Salata", "Tatlı"];

export function getAllDishes(): Dish[] {
  return dishesTr;
}

export function getDishById(id: string): Dish | undefined {
  return dishesTr.find((dish) => dish.id === id);
}

export function getDishesForFood(foodId: string): Dish[] {
  return dishesTr.filter((dish) => dish.foods.includes(foodId));
}

/** Yemeğin sitedeki mevsim ürünleri (sırası korunur). */
export function getDishFoods(dish: Dish): Food[] {
  const foods = getAllFoods("tr");
  return dish.foods.map((id) => foods.find((f) => f.id === id)).filter((f): f is Food => !!f);
}

/**
 * Yemeğin en güzel olduğu aylar: bütün mevsim malzemelerinin birlikte pazarda olduğu aylar.
 * Kesişim boşsa (ör. biri kışın biri yazın) ana malzemenin ayları.
 */
export function getDishMonths(dish: Dish): Month[] {
  const foods = getDishFoods(dish);
  if (!foods.length) return [];
  const common = foods[0].months.filter((m) => foods.every((f) => f.months.includes(m)));
  return (common.length ? common : foods[0].months).slice().sort((a, b) => a - b);
}

export function totalMinutes(recipe: Recipe): number {
  return recipe.prepMinutes + recipe.cookMinutes;
}

export function formatMinutes(minutes: number): string {
  if (minutes < 60) return `${minutes} dk`;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return m ? `${h} sa ${m} dk` : `${h} sa`;
}

export interface DishNutrition {
  food: Food;
  /** Türk Gıda Kodeksi eşiklerine göre "kaynağı" ya da "yüksek" olan vitamin ve mineraller (100 g ürün için). */
  nutrients: MicronutrientValue[];
}

/** Yemeğin mevsim ürünlerinin öne çıkan besinleri; verisi olmayan ya da eşiği geçmeyen ürünler atlanır. */
export function getDishNutrition(dish: Dish, perFood = 3): DishNutrition[] {
  return getDishFoods(dish)
    .filter((food) => hasMicronutrientData(food.nutritionalValues))
    .map((food) => ({ food, nutrients: getMicronutrients(food.nutritionalValues).filter((n) => n.level).slice(0, perFood) }))
    .filter((item) => item.nutrients.length > 0);
}

export interface DishSuggestion {
  dish: Dish;
  /** Yemeğin listede olmayan mevsim malzemeleri. */
  missing: string[];
}

/**
 * Alışveriş listesindeki ürünlerle yapılabilecek yemekler.
 * Önce eksiği olmayanlar, sonra listeden en çok malzeme kullananlar gelir.
 */
export function getDishSuggestions(listIds: string[], limit = 4): DishSuggestion[] {
  return dishesTr
    .map((dish) => ({
      dish,
      matched: dish.foods.filter((id) => listIds.includes(id)).length,
      missing: dish.foods.filter((id) => !listIds.includes(id)),
    }))
    .filter((item) => item.matched > 0 && item.missing.length <= 1)
    .sort((a, b) => a.missing.length - b.missing.length || b.matched - a.matched)
    .slice(0, limit)
    .map(({ dish, missing }) => ({ dish, missing }));
}
