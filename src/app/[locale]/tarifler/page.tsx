import { Suspense } from "react";
import type { Metadata } from "next";
import RecipeExplorer, { type RecipeItem } from "@/components/recipes/RecipeExplorer";
import { formatMinutes, getAllDishes, getDishMonths, totalMinutes } from "@/lib/dishes";
import { formatMonthRanges } from "@/lib/growing";
import { getRecipe } from "@/lib/recipes";
import { getCurrentMonth } from "@/lib/utils";

// "Bu ay mevsiminde" filtresi Türkiye saatine göre bugünün ayını kullanır.
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Mevsim tarifleri: bu ay ne pişirsem?",
  description:
    "Mevsiminde meyve ve sebzelerle kahvaltılık, çorba, zeytinyağlı, salata ve tatlı tarifleri. Malzemeler, adım adım yapılışı ve daha hafif yapma önerileri.",
};

const SHORT = ["Oca", "Şub", "Mar", "Nis", "May", "Haz", "Tem", "Ağu", "Eyl", "Eki", "Kas", "Ara"];

export default function TariflerPage() {
  const items: RecipeItem[] = getAllDishes().map((dish) => {
    const recipe = getRecipe(dish.id);
    const months = getDishMonths(dish);
    const minutes = recipe ? totalMinutes(recipe) : null;
    return {
      id: dish.id,
      name: dish.name,
      type: dish.type,
      description: dish.description,
      foods: dish.foods,
      months,
      season: formatMonthRanges(months, (m) => SHORT[m - 1]),
      minutes,
      timeLabel: minutes ? formatMinutes(minutes) : null,
      servings: recipe?.servings ?? null,
    };
  });

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 md:px-6 md:py-12 lg:px-8 lg:py-16">
      <header className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-forest">Tarifler</p>
        <h1 className="mt-3 font-serif text-[clamp(2.4rem,6vw,4rem)] font-medium leading-[1.05] text-bark">
          Bu ay <em className="text-forest">ne pişirsem?</em>
        </h1>
        <p className="mt-5 text-[17px] leading-relaxed text-stone">
          Pazarda en taze, en lezzetli ve en uygun olan ürünlerle {items.length} klasik tarif. Her birinde malzemeler, adım adım
          yapılışı ve daha hafif yapmak için bir öneri var.
        </p>
      </header>

      <Suspense fallback={<p className="py-16 text-center text-stone">Tarifler hazırlanıyor…</p>}>
        <RecipeExplorer items={items} currentMonth={getCurrentMonth()} />
      </Suspense>
    </div>
  );
}
