import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ChevronRight, Clock, CookingPot, Feather, Leaf, Lightbulb, Users } from "lucide-react";
import { Link } from "@/i18n/navigation";
import BlogCover from "@/components/blog/BlogCover";
import FoodImage from "@/components/ui/FoodImage";
import SectionHeading from "@/components/ui/SectionHeading";
import AddIngredients from "@/components/recipes/AddIngredients";
import { formatMinutes, getAllDishes, getDishById, getDishesForFood, getDishFoods, getDishMonths, getDishNutrition, totalMinutes } from "@/lib/dishes";
import { getRecipe } from "@/lib/recipes";
import { formatMonthRanges } from "@/lib/growing";
import { getAllFoods } from "@/lib/foods";
import { cn } from "@/lib/utils";

interface PageProps {
  params: Promise<{ locale: string; id: string }>;
}

const MONTHS = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"];

export function generateStaticParams() {
  return getAllDishes().map((d) => ({ id: d.id }));
}

function load(id: string) {
  const dish = getDishById(id);
  const recipe = dish && getRecipe(dish.id);
  return dish && recipe ? { dish, recipe } : null;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const data = load(id);
  if (!data) return {};
  const { dish } = data;
  const title = `${dish.name} tarifi`;
  return {
    title,
    description: `${dish.description} Malzemeler, adım adım yapılışı ve daha hafif yapma önerisi.`,
    openGraph: { title: `${title} - mevsimin.de` },
  };
}

const percentText = (p: number) => `%${Math.round(p).toLocaleString("tr-TR")}`;

export default async function RecipePage({ params }: PageProps) {
  const { id } = await params;
  const data = load(id);
  if (!data) notFound();
  const { dish, recipe } = data;

  const foods = getAllFoods("tr");
  const dishFoods = getDishFoods(dish);
  const season = formatMonthRanges(getDishMonths(dish), (m) => MONTHS[m - 1]);
  const nutrition = getDishNutrition(dish);
  const related = dish.foods
    .flatMap((f) => getDishesForFood(f))
    .filter((d, i, all) => d.id !== dish.id && all.findIndex((x) => x.id === d.id) === i)
    .slice(0, 3);

  const facts = [
    { icon: Clock, label: "Hazırlık", value: formatMinutes(recipe.prepMinutes) },
    { icon: CookingPot, label: "Pişirme", value: recipe.cookMinutes ? formatMinutes(recipe.cookMinutes) : "Pişmez" },
    { icon: Users, label: "Porsiyon", value: `${recipe.servings} kişilik` },
    { icon: Leaf, label: "En güzel zamanı", value: season || "Tüm yıl" },
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Recipe",
    name: dish.name,
    description: dish.description,
    recipeCategory: dish.type,
    recipeCuisine: "Türk",
    inLanguage: "tr",
    recipeYield: `${recipe.servings} porsiyon`,
    prepTime: `PT${recipe.prepMinutes}M`,
    cookTime: `PT${recipe.cookMinutes}M`,
    totalTime: `PT${totalMinutes(recipe) + (recipe.restMinutes ?? 0)}M`,
    recipeIngredient: recipe.ingredients.map((i) => `${i.amount} ${i.item}`),
    recipeInstructions: recipe.steps.map((text, i) => ({ "@type": "HowToStep", position: i + 1, text })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <article className="py-8 md:py-12 lg:py-16">
        <div className="mx-auto max-w-6xl px-4 md:px-6 lg:px-8">
          <nav className="mb-6 flex flex-wrap items-center gap-1 text-sm text-stone" aria-label="Breadcrumb">
            <Link href="/" className="-my-2.5 py-2.5 hover:text-forest">Anasayfa</Link>
            <ChevronRight size={14} />
            <Link href="/tarifler" className="-my-2.5 py-2.5 hover:text-forest">Tarifler</Link>
            <ChevronRight size={14} />
            <span className="font-medium text-bark">{dish.name}</span>
          </nav>

          <header className="grid gap-6 md:grid-cols-2 md:items-center md:gap-12">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[2rem] bg-mint">
              <BlogCover foods={dish.foods} sizes="(min-width: 768px) 360px, 66vw" priority />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-forest">Tarif · {dish.type}</p>
              <h1 className="mt-3 font-serif text-[clamp(2.2rem,5vw,3.5rem)] font-medium leading-[1.08] text-bark">{dish.name}</h1>
              <p className="mt-4 text-[17px] leading-relaxed text-stone">{dish.description}</p>
            </div>
          </header>

          <dl className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {facts.map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex flex-col gap-2 rounded-3xl bg-white p-4 shadow-sm sm:flex-row sm:gap-3 md:p-5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-mint text-forest"><Icon size={18} aria-hidden /></span>
                <div>
                  <dt className="text-xs font-medium uppercase tracking-wide text-stone">{label}</dt>
                  <dd className="mt-0.5 text-sm font-medium text-bark">{value}</dd>
                </div>
              </div>
            ))}
          </dl>

          <div className="mt-10 grid gap-10 lg:mt-14 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-12">
            <section aria-labelledby="ingredients-title" className="lg:sticky lg:top-24 lg:self-start">
              <div className="rounded-3xl bg-white p-5 shadow-sm md:p-7">
                <h2 id="ingredients-title" className="font-serif text-2xl text-bark">Malzemeler</h2>
                <p className="mt-1 text-sm text-stone">{recipe.servings} kişilik</p>
                <ul className="mt-5 divide-y divide-sand">
                  {recipe.ingredients.map((ing) => {
                    const food = ing.food ? foods.find((f) => f.id === ing.food) : undefined;
                    return (
                      <li key={`${ing.amount}-${ing.item}`} className="flex items-center gap-3 py-2.5 text-[15px]">
                        {food ? (
                          <span className="relative h-8 w-8 shrink-0 overflow-hidden rounded-full bg-mint">
                            <FoodImage id={food.id} name="" sizes="32px" emojiClassName="text-base" />
                          </span>
                        ) : (
                          <span className="flex h-8 w-8 shrink-0 items-center justify-center" aria-hidden>
                            <span className="h-1.5 w-1.5 rounded-full bg-sage" />
                          </span>
                        )}
                        <span className="min-w-0 text-bark">
                          <span className="font-semibold">{ing.amount}</span>{" "}
                          {food ? (
                            <Link href={`/mevsim/${food.slug}`} className="text-forest underline decoration-sand underline-offset-4 hover:decoration-forest">
                              {ing.item}
                            </Link>
                          ) : (
                            ing.item
                          )}
                        </span>
                      </li>
                    );
                  })}
                </ul>
                <AddIngredients ids={dishFoods.map((f) => f.id)} className="mt-5" />
              </div>
            </section>

            <div className="space-y-10">
              <section aria-labelledby="steps-title">
                <h2 id="steps-title" className="font-serif text-[clamp(1.75rem,4vw,2.25rem)] text-bark">Hazırlanışı</h2>
                <ol className="mt-5 space-y-5">
                  {recipe.steps.map((step, i) => (
                    <li key={step} className="flex gap-4">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-forest font-serif text-base text-white">{i + 1}</span>
                      <p className="pt-1.5 text-[16px] leading-relaxed text-bark">{step}</p>
                    </li>
                  ))}
                </ol>
                {recipe.restMinutes ? (
                  <p className="mt-4 text-sm text-stone">Ayrıca yaklaşık {formatMinutes(recipe.restMinutes)} dinlenme/soğuma süresi gerekir.</p>
                ) : null}
              </section>

              {(recipe.tip || recipe.lighter) && (
                <div className="grid gap-4 sm:grid-cols-2">
                  {recipe.tip && (
                    <div className="rounded-3xl border-l-4 border-forest bg-white p-5 shadow-sm">
                      <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-forest">
                        <Lightbulb size={15} aria-hidden /> Püf noktası
                      </p>
                      <p className="mt-2 font-serif text-lg leading-snug text-bark">{recipe.tip}</p>
                    </div>
                  )}
                  {recipe.lighter && (
                    <div className="rounded-3xl bg-mint p-5">
                      <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-forest">
                        <Feather size={15} aria-hidden /> Daha hafif
                      </p>
                      <p className="mt-2 text-[15px] leading-relaxed text-bark">{recipe.lighter}</p>
                    </div>
                  )}
                </div>
              )}

              {nutrition.length > 0 && (
                <section aria-labelledby="nutrition-title">
                  <h2 id="nutrition-title" className="font-serif text-[clamp(1.5rem,3.5vw,2rem)] text-bark">Mevsim malzemelerinin katkısı</h2>
                  <p className="mt-1 text-sm leading-relaxed text-stone">
                    100 g çiğ ürünün günlük ihtiyacı karşılama oranı. Yemeğin tamamı için değil; pişirme bazı vitaminleri azaltabilir.
                  </p>
                  <ul className="mt-4 space-y-3">
                    {nutrition.map(({ food, nutrients }) => (
                      <li key={food.id} className="flex flex-wrap items-center gap-3 rounded-3xl bg-white p-4 shadow-sm">
                        <Link href={`/mevsim/${food.slug}`} className="flex min-h-11 items-center gap-3 font-medium text-bark hover:text-forest">
                          <span className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full bg-mint">
                            <FoodImage id={food.id} name="" sizes="40px" emojiClassName="text-lg" />
                          </span>
                          {food.name}
                        </Link>
                        <span className="flex flex-wrap gap-1.5">
                          {nutrients.map((n) => (
                            <span
                              key={n.key}
                              className={cn(
                                "rounded-full px-2.5 py-1 text-xs font-medium",
                                n.level === "high" ? "bg-forest text-white" : "bg-mint text-forest"
                              )}
                            >
                              {n.info.label} {percentText(n.percent)}
                            </span>
                          ))}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-2 text-xs text-stone">Kaynak: USDA FoodData Central. Koyu etiket = &quot;yüksek&quot; (%30+), açık = &quot;kaynağı&quot; (%15+).</p>
                </section>
              )}
            </div>
          </div>

          {related.length > 0 && (
            <section className="mt-14 lg:mt-20">
              <SectionHeading title="Aynı malzemelerle" align="left" />
              <ul className="mt-5 grid gap-5 sm:grid-cols-3">
                {related.map((d) => (
                  <li key={d.id}>
                    <Link href={`/tarifler/${d.id}`} className="group block overflow-hidden rounded-3xl bg-white shadow-sm hover:shadow-md">
                      <div className="relative aspect-[4/3] overflow-hidden bg-mint">
                        <BlogCover foods={d.foods} sizes="(min-width: 640px) 240px, 66vw" />
                      </div>
                      <div className="p-4">
                        <p className="text-xs font-medium text-forest">{d.type}</p>
                        <h3 className="mt-1 font-serif text-lg text-bark group-hover:text-forest">{d.name}</h3>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </article>
    </>
  );
}
