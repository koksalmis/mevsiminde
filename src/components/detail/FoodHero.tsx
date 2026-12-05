import { useTranslations } from "next-intl";
import AddToList from "@/components/planner/AddToList";
import { foodImageCredit } from "@/lib/food-images";
import SeasonBadge from "@/components/ui/SeasonBadge";
import SeasonReminder from "./SeasonReminder";
import { seasonStartMonths } from "@/lib/season";
import type { Food } from "@/types";
import FoodImage from "@/components/ui/FoodImage";

interface FoodHeroProps {
  food: Food;
}

export default function FoodHero({ food }: FoodHeroProps) {
  const tMonths = useTranslations("months");
  const credit = foodImageCredit(food.id);

  const monthRange = food.months
    .map((m) => tMonths(String(m) as "1"))
    .join(", ");

  return (
    <div className="flex flex-col lg:flex-row lg:gap-12">
      <figure className="w-full lg:w-1/2">
        <div className="relative aspect-square w-full overflow-hidden rounded-[2rem] bg-mint">
          <FoodImage
            id={food.id}
            name={food.name}
            sizes="(min-width: 1024px) 560px, 100vw"
            emojiClassName="text-8xl lg:text-9xl"
            priority
          />
        </div>
        {credit && (
          <figcaption className="mt-2 text-xs text-stone">
            Fotoğraf:{" "}
            <a href={credit.source} target="_blank" rel="noopener noreferrer" className="underline hover:text-forest">
              {credit.author}
            </a>
            {" · "}
            {credit.licenseUrl ? (
              <a href={credit.licenseUrl} target="_blank" rel="noopener noreferrer" className="underline hover:text-forest">
                {credit.license}
              </a>
            ) : (
              credit.license
            )}
          </figcaption>
        )}
      </figure>

      <div className="mt-6 flex flex-col lg:mt-0 lg:flex-1 lg:justify-center">
        <div className="flex flex-wrap gap-2">
          {food.seasons.map((s) => (
            <SeasonBadge key={s} season={s} size="md" />
          ))}
        </div>
        <h1 className="mt-3 font-serif text-[clamp(2.5rem,6vw,3.75rem)] font-medium leading-none text-bark">
          {food.name}
        </h1>
        <p className="mt-3 text-sm text-stone">{monthRange}</p>
        <p className="mt-4 text-[17px] leading-relaxed text-stone">{food.description}</p>
        <div className="mt-6"><AddToList id={food.id} name={food.name} /></div>
        <SeasonReminder
          name={food.name}
          slug={food.slug}
          months={food.months}
          pickingTips={food.pickingTips}
          startMonthName={seasonStartMonths(food.months).map((m) => tMonths(String(m) as "1")).join(" ve ")}
        />
      </div>
    </div>
  );
}
