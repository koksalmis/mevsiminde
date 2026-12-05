import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import type { Food } from "@/types";
import AddToList from "@/components/planner/AddToList";
import FoodImage from "@/components/ui/FoodImage";
import SeasonBadge from "./SeasonBadge";
import { cn } from "@/lib/utils";

interface FoodCardProps {
  food: Food;
  variant?: "compact" | "full";
  className?: string;
}

export default function FoodCard({ food, variant = "full", className }: FoodCardProps) {
  const t = useTranslations("category");
  const tMonths = useTranslations("months");
  const category = food.category === "fruit" ? t("fruit") : t("vegetable");

  if (variant === "compact") {
    return (
      <Link
        href={`/mevsim/${food.slug}`}
        className={cn("flex w-[140px] shrink-0 snap-start flex-col items-center gap-2 lg:w-auto", className)}
      >
        <div className="relative h-24 w-24 overflow-hidden rounded-full bg-mint lg:h-28 lg:w-28">
          <FoodImage id={food.id} name={food.name} sizes="112px" emojiClassName="text-4xl" />
        </div>
        <span className="text-center text-sm font-semibold text-bark">{food.name}</span>
        <span className="text-xs text-stone">{category}</span>
      </Link>
    );
  }

  const short = (m: number) => tMonths(String(m) as "1").slice(0, 3);
  const range = `${short(food.months[0])}–${short(food.months[food.months.length - 1])}`;

  return (
    <article
      className={cn(
        "@container group relative overflow-hidden rounded-3xl bg-white shadow-[0_1px_2px_#0000000d,0_8px_24px_-12px_#2d5a3d33]",
        className
      )}
    >
      <Link href={`/mevsim/${food.slug}`} className="block">
        <div className="relative aspect-[4/5] overflow-hidden bg-mint">
          <FoodImage
            id={food.id}
            name={food.name}
            sizes="(min-width: 1024px) 270px, (min-width: 768px) 33vw, 50vw"
            className="transition-transform duration-500 group-hover:scale-105"
          />
          <SeasonBadge season={food.seasons[0]} className="absolute left-3 top-3 shadow-sm" />
        </div>
        <div className="p-3 pr-2 md:p-4">
          <h3 className="font-serif text-lg leading-tight text-bark md:text-xl">{food.name}</h3>
          <p className="mt-0.5 text-xs text-stone">
            {category} · {range}
          </p>
        </div>
      </Link>
      {/* Linkin dışında, fotoğrafın sağ alt köşesinde (fotoğraf yüksekliği = 1.25 × kart genişliği). */}
      <AddToList id={food.id} name={food.name} variant="icon" className="absolute right-3 top-[calc(125cqw-3.5rem)]" />
    </article>
  );
}
