import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { ChevronRight } from "lucide-react";
import { getAllFoods, getFoodBySlug, getRelatedFoods } from "@/lib/foods";
import FoodHero from "@/components/detail/FoodHero";
import NutritionTable from "@/components/detail/NutritionTable";
import HealthBenefits from "@/components/detail/HealthBenefits";
import AvailabilityCalendar from "@/components/detail/AvailabilityCalendar";
import RelatedFoods from "@/components/detail/RelatedFoods";
import DishIdeas from "@/components/detail/DishIdeas";
import GrowingTeaser from "@/components/detail/GrowingTeaser";
import { foodImage } from "@/lib/food-images";

interface PageProps {
  params: Promise<{ locale: string; slug: string }>;
}

export async function generateStaticParams() {
  const foods = getAllFoods("tr");
  return foods.map((f) => ({ slug: f.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const food = getFoodBySlug(slug);
  if (!food) return {};

  return {
    title: food.name,
    description: food.description,
    openGraph: {
      title: `${food.name} - mevsimin.de`,
      description: food.description,
    },
  };
}

export default async function FoodDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const food = getFoodBySlug(slug);

  if (!food) notFound();

  const related = getRelatedFoods(food);
  const t = await getTranslations("detail");

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: food.name,
    description: food.description,
    category: food.category === "fruit" ? "Meyve" : "Sebze",
    ...(foodImage(food.id) && { image: `https://mevsimin.de${foodImage(food.id)?.split("?")[0]}` }),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <article className="py-8 md:py-12 lg:py-16">
        <div className="mx-auto max-w-6xl px-4 md:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav className="mb-6 flex flex-wrap items-center gap-1 text-sm text-stone" aria-label="Breadcrumb">
            <Link href="/" className="-my-2.5 py-2.5 hover:text-forest">{t("breadcrumbHome")}</Link>
            <ChevronRight size={14} />
            <Link href="/mevsim" className="-my-2.5 py-2.5 hover:text-forest">{t("breadcrumbSeasonal")}</Link>
            <ChevronRight size={14} />
            <span className="font-medium text-bark">{food.name}</span>
          </nav>

          <FoodHero food={food} />

          <div className="mt-12 space-y-12 lg:mt-16 lg:space-y-16">
            <NutritionTable values={food.nutritionalValues} />
            <HealthBenefits benefits={food.healthBenefits} />

            {/* Seçim ve saklama */}
            <div className="grid gap-4 lg:grid-cols-[1.4fr_1fr] lg:gap-6">
              <div className="rounded-3xl border-l-4 border-forest bg-white p-6 shadow-sm md:p-8">
                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-forest">{t("pickingTips")}</p>
                <p className="mt-3 font-serif text-xl leading-snug text-bark md:text-2xl">{food.pickingTips}</p>
              </div>
              <div className="rounded-3xl bg-mint p-6 md:p-8">
                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-forest">{t("storageTips")}</p>
                <p className="mt-3 leading-relaxed text-bark">{food.storageTips}</p>
              </div>
            </div>

            <GrowingTeaser food={food} />
            <DishIdeas food={food} />
            <AvailabilityCalendar months={food.months} />
            <RelatedFoods foods={related} />
          </div>
        </div>
      </article>
    </>
  );
}
