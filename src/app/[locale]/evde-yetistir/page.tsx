import { Suspense } from "react";
import type { Metadata } from "next";
import HomeGrowingExplorer, { type GrowItem } from "@/components/growing/HomeGrowingExplorer";
import { getFoodsWithGuides, getGrowingGuide } from "@/lib/growing";
import { getCurrentMonth } from "@/lib/utils";

// "Bu ay ekilebilir" filtresi Türkiye saatine göre bugünün ayını kullanır.
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Evde yetiştir: balkonda ve bahçede ne yetişir?",
  description:
    "Hangi meyve ve sebzeyi balkonda, saksıda ya da bahçede yetiştirebilirsin? Zorluğa, yere ve ilindeki ekim zamanına göre filtrele.",
};

const DIFFICULTY_ORDER = { Kolay: 0, Orta: 1, Zor: 2 } as const;

export default function EvdeYetistirPage() {
  const items: GrowItem[] = getFoodsWithGuides()
    .map((food) => {
      const guide = getGrowingGuide(food.id)!;
      return {
        id: food.id,
        slug: food.slug,
        name: food.name,
        category: food.category,
        difficulty: guide.difficulty,
        balcony: guide.balcony.suitable,
        garden: guide.garden.suitable,
        timeToHarvest: guide.timeToHarvest,
        calendar: guide.calendar,
      };
    })
    .sort((a, b) => DIFFICULTY_ORDER[a.difficulty] - DIFFICULTY_ORDER[b.difficulty] || a.name.localeCompare(b.name, "tr"));

  const easy = items.filter((i) => i.difficulty === "Kolay").length;
  const balcony = items.filter((i) => i.balcony).length;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 md:px-6 md:py-12 lg:px-8 lg:py-16">
      <header className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-forest">Evde yetiştir</p>
        <h1 className="mt-3 font-serif text-[clamp(2.4rem,6vw,4rem)] font-medium leading-[1.05] text-bark">
          Balkonunda ne <em className="text-forest">yetiştirebilirsin?</em>
        </h1>
        <p className="mt-5 text-[17px] leading-relaxed text-stone">
          {items.length} meyve ve sebzenin {balcony} tanesi balkonda ya da saksıda yetişir, {easy} tanesi yeni başlayanlar için kolay.
          Yerine, deneyimine ve ilindeki ekim zamanına göre seç.
        </p>
      </header>

      <Suspense fallback={<p className="py-16 text-center text-stone">Liste hazırlanıyor…</p>}>
        <HomeGrowingExplorer items={items} currentMonth={getCurrentMonth()} />
      </Suspense>

      <p className="mt-12 max-w-3xl rounded-3xl border border-sand p-5 text-sm leading-relaxed text-stone">
        Rehberler genel bilgi içindir ve uzmanlarca doğrulanmamış taslaklardır. Rakım, rüzgâr, güneş alma süresi ve o yılın havası
        sonucu değiştirebilir; ilk denemede küçük başlayıp yerel üreticilerin deneyiminden yararlanmak en iyisidir.
      </p>
    </div>
  );
}
