import { ArrowRight, Sprout } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { getGrowingGuide } from "@/lib/growing";
import type { Food } from "@/types";

export default function GrowingTeaser({ food }: { food: Food }) {
  const guide = getGrowingGuide(food.id);
  if (!guide) return null;

  return (
    <Link
      href={`/mevsim/${food.slug}/yetistirme`}
      className="group flex flex-col gap-4 rounded-2xl bg-forest p-6 text-white shadow-sm transition-colors hover:bg-forest-light md:flex-row md:items-center md:justify-between"
    >
      <div>
        <p className="flex items-center gap-2 text-sm font-medium text-mint">
          <Sprout size={16} aria-hidden /> Kendin yetiştir
        </p>
        <h2 className="mt-1 text-xl font-bold">{food.name} nasıl yetiştirilir?</h2>
        <p className="mt-2 text-sm text-mint">
          {guide.difficulty} · {guide.propagation} · Balkonda {guide.balcony.suitable ? "olur" : "önerilmez"}
        </p>
      </div>
      <span className="inline-flex items-center gap-2 text-sm font-semibold">
        Bölgene göre rehber <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" aria-hidden />
      </span>
    </Link>
  );
}
