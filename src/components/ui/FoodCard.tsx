import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import { ArrowRight } from "lucide-react";
import type { Food } from "@/types";
import AddToList from "@/components/planner/AddToList";
import SeasonBadge from "./SeasonBadge";
import { cn } from "@/lib/utils";
import FoodImage from "@/components/ui/FoodImage";

interface FoodCardProps {
  food: Food;
  variant?: "compact" | "full";
  className?: string;
}

export default function FoodCard({ food, variant = "full", className }: FoodCardProps) {
  const t = useTranslations("category");

  if (variant === "compact") {
    return (
      <Link
        href={`/mevsim/${food.slug}`}
        className={cn(
          "flex w-[140px] shrink-0 snap-start flex-col items-center gap-2 lg:w-auto",
          className
        )}
      >
        <div className="relative h-24 w-24 overflow-hidden rounded-full bg-mint lg:h-28 lg:w-28">
          <FoodImage id={food.id} name={food.name} sizes="112px" emojiClassName="text-4xl" />
        </div>
        <span className="text-center text-sm font-semibold text-bark">{food.name}</span>
        <span className="text-xs text-stone">
          {food.category === "fruit" ? t("fruit") : t("vegetable")}
        </span>
      </Link>
    );
  }

  return (
    <div className={cn("hover-lift group flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm", className)}>
    <Link
      href={`/mevsim/${food.slug}`}
      className="flex flex-1 flex-col"
    >
      <div className="relative aspect-square overflow-hidden bg-mint">
        <FoodImage
          id={food.id}
          name={food.name}
          sizes="(min-width: 1024px) 280px, (min-width: 768px) 33vw, 50vw"
          className="transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute left-2 top-2">
          <SeasonBadge season={food.seasons[0]} />
        </div>
      </div>
      <div className="flex flex-1 flex-col p-3 lg:p-4">
        <h3 className="font-semibold text-bark">{food.name}</h3>
        <p className="mt-1 line-clamp-2 text-xs text-stone lg:text-sm">
          {food.description}
        </p>
        <div className="mt-auto flex items-center gap-1 pt-3 text-xs font-medium text-forest">
          <span>Detay</span>
          <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
        </div>
      </div>
    </Link>
    <div className="px-3 pb-4 lg:px-4"><AddToList id={food.id} name={food.name} /></div>
    </div>
  );
}
