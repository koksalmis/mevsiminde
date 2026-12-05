import { ArrowRight, ShoppingBasket, Sprout } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { getFoodsByMonth } from "@/lib/foods";
import { getCurrentMonth } from "@/lib/utils";
import { useTranslations } from "next-intl";
import FoodImage from "@/components/ui/FoodImage";

export default function HeroSection() {
  const month = getCurrentMonth();
  const t = useTranslations("months");
  const foods = getFoodsByMonth(month);
  const previous = (month === 1 ? 12 : month - 1);
  const next = (month === 12 ? 1 : month + 1);
  const arrivals = foods.filter(food => !food.months.some(value => value === previous));
  const departing = foods.filter(food => !food.months.some(value => value === next));
  const [main, ...rest] = foods;
  const side = rest.slice(0, 2);
  const monthName = t(String(month) as "1");

  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 pb-12 pt-6 md:grid-cols-[1fr_1.1fr] md:gap-12 md:px-6 md:pb-20 md:pt-12 lg:px-8">
        <div>
          <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-forest">
            <Sprout size={15} aria-hidden />
            {monthName} tezgâhı · {foods.length} mevsimlik ürün
          </p>
          <h1 className="mt-4 font-serif text-[clamp(2.6rem,6vw,4.4rem)] leading-[1.05] tracking-tight">
            Her şeyin bir <em className="text-forest">mevsimi</em> var.
          </h1>
          <p className="mt-5 max-w-md text-base leading-relaxed text-stone md:text-[17px]">
            Bu ay pazarda ne var, nasıl seçilir, sağlığa ne katar, evde nasıl yetişir? Hepsi tek yerde.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href={`/mevsim?ay=${month}`} className="inline-flex min-h-12 items-center gap-2 rounded-full bg-forest px-6 text-sm font-medium text-white hover:bg-forest-light">
              Bu ay ne yemeli? <ArrowRight size={18} />
            </Link>
            <Link href="/mevsim?liste=1" className="inline-flex min-h-12 items-center gap-2 rounded-full border border-sand bg-white px-5 text-sm font-medium text-forest hover:bg-mint">
              <ShoppingBasket size={18} />Listemi hazırla
            </Link>
          </div>
          <div className="mt-7 space-y-1.5 text-sm">
            {!!arrivals.length && (
              <p><span className="font-medium text-forest">Yeni başladı:</span> <span className="text-stone">{arrivals.map((food) => food.name).join(", ")}</span></p>
            )}
            {!!departing.length && (
              <p><span className="font-medium text-autumn">Takvimde son ayı:</span> <span className="text-stone">{departing.map((food) => food.name).join(", ")}</span></p>
            )}
          </div>
        </div>

        {main && (
          <div className="grid h-[320px] grid-cols-6 grid-rows-2 gap-3 sm:h-[400px] md:h-[460px]">
            <Link href={`/mevsim/${main.slug}`} className="group relative col-span-4 row-span-2 overflow-hidden rounded-[1.75rem] bg-mint">
              <FoodImage id={main.id} name={main.name} sizes="(min-width: 768px) 360px, 66vw" emojiClassName="text-8xl" className="transition-transform duration-700 group-hover:scale-105" priority />
              <span className="absolute bottom-3 left-3 rounded-full bg-white/90 px-3 py-1.5 text-sm font-medium text-bark backdrop-blur">
                {main.name} · ayın yıldızı
              </span>
            </Link>
            {side.map((food) => (
              <Link key={food.id} href={`/mevsim/${food.slug}`} className="group relative col-span-2 overflow-hidden rounded-[1.75rem] bg-mint">
                <FoodImage id={food.id} name={food.name} sizes="(min-width: 768px) 180px, 33vw" emojiClassName="text-5xl" className="transition-transform duration-700 group-hover:scale-105" priority />
                <span className="sr-only">{food.name}</span>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
