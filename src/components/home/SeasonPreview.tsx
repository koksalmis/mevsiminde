"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import SectionHeading from "@/components/ui/SectionHeading";
import type { Season } from "@/types";
import { SEASON_ICONS } from "@/lib/constants";
import FoodImage from "@/components/ui/FoodImage";

/** Her mevsimin kapağında gösterilen ürün. */
const SEASON_COVER: Record<Season, string> = {
  spring: "strawberry",
  summer: "watermelon",
  autumn: "pomegranate",
  winter: "orange",
};

interface SeasonPreviewProps {
  seasonCounts: Record<Season, number>;
}

const seasons: Season[] = ["spring", "summer", "autumn", "winter"];

export default function SeasonPreview({ seasonCounts }: SeasonPreviewProps) {
  const t = useTranslations();

  return (
    <section className="py-12 md:py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 md:px-6 lg:px-8">
        <SectionHeading
          title={t("seasonPreview.title")}
          subtitle={t("seasonPreview.subtitle")}
          align="left"
        />

        <div className="mt-8 grid grid-cols-2 gap-3 md:gap-4 lg:grid-cols-4 lg:gap-6">
          {seasons.map((season) => (
            <Link
              key={season}
              href={`/mevsim?mevsim=${season}`}
              className="group relative aspect-[4/5] overflow-hidden rounded-3xl bg-mint"
            >
              <FoodImage
                id={SEASON_COVER[season]}
                name=""
                sizes="(min-width: 1024px) 270px, 50vw"
                className="transition-transform duration-700 group-hover:scale-105"
              />
              <span className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/70 via-black/25 to-transparent" aria-hidden />
              <span className="absolute inset-x-0 bottom-0 p-4 text-white md:p-5">
                <span className="block text-sm" aria-hidden>{SEASON_ICONS[season]}</span>
                <span className="mt-1 block font-serif text-2xl md:text-3xl">{t(`season.${season}`)}</span>
                <span className="mt-0.5 block text-sm text-white/80">
                  {t("seasonPreview.products", { count: seasonCounts[season] })}
                </span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
