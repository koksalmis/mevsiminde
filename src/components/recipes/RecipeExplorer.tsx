"use client";

import { useSearchParams } from "next/navigation";
import { Clock, Leaf, ShoppingBasket, Users, X } from "lucide-react";
import { Link } from "@/i18n/navigation";
import BlogCover from "@/components/blog/BlogCover";
import { useShopping } from "@/components/planner/ShoppingProvider";
import { cn } from "@/lib/utils";
import type { DishType } from "@/data/dishes/tr";
import type { Month } from "@/types";

export interface RecipeItem {
  id: string;
  name: string;
  type: DishType;
  description: string;
  foods: string[];
  months: Month[];
  /** "Haz–Eyl" gibi. */
  season: string;
  minutes: number | null;
  timeLabel: string | null;
  servings: number | null;
}

const TYPES: { value: string; label: DishType }[] = [
  { value: "kahvalti", label: "Kahvaltı" },
  { value: "corba", label: "Çorba" },
  { value: "ana-yemek", label: "Ana yemek" },
  { value: "zeytinyagli", label: "Zeytinyağlı" },
  { value: "salata", label: "Salata" },
  { value: "tatli", label: "Tatlı" },
];

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-full px-4 text-sm font-medium transition-colors",
        active ? "bg-forest text-white" : "border border-sand bg-white text-bark hover:bg-mint"
      )}
    >
      {children}
    </button>
  );
}

export default function RecipeExplorer({ items, currentMonth }: { items: RecipeItem[]; currentMonth: Month }) {
  const params = useSearchParams();
  const { ids: list } = useShopping();

  const type = TYPES.find((t) => t.value === params.get("tur")) ?? null;
  const nowOnly = params.get("simdi") === "1";
  const listOnly = params.get("liste") === "1";

  function update(values: Record<string, string | null>) {
    const next = new URLSearchParams(params.toString());
    Object.entries(values).forEach(([key, value]) => (value ? next.set(key, value) : next.delete(key)));
    window.history.replaceState(null, "", `${window.location.pathname}${next.size ? `?${next}` : ""}`);
  }

  const filtered = items.filter((item) => {
    if (type && item.type !== type.label) return false;
    if (nowOnly && !item.months.includes(currentMonth)) return false;
    if (listOnly) {
      const matched = item.foods.filter((id) => list.includes(id)).length;
      if (!matched || item.foods.length - matched > 1) return false;
    }
    return true;
  });
  const anyFilter = type || nowOnly || listOnly;

  return (
    <div className="mt-8 md:mt-10">
      <div className="space-y-3 rounded-3xl bg-white p-4 shadow-sm md:p-6">
        <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 scrollbar-hide md:mx-0 md:flex-wrap md:px-0">
          <Chip active={nowOnly} onClick={() => update({ simdi: nowOnly ? null : "1" })}>
            <Leaf size={15} aria-hidden /> Bu ay mevsiminde
          </Chip>
          <Chip active={listOnly} onClick={() => update({ liste: listOnly ? null : "1" })}>
            <ShoppingBasket size={15} aria-hidden /> Listemdekilerle
          </Chip>
        </div>
        <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 scrollbar-hide md:mx-0 md:flex-wrap md:px-0">
          <Chip active={!type} onClick={() => update({ tur: null })}>Hepsi</Chip>
          {TYPES.map((t) => (
            <Chip key={t.value} active={type?.value === t.value} onClick={() => update({ tur: t.value })}>
              {t.label}
            </Chip>
          ))}
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-stone" aria-live="polite">
          <span className="font-semibold text-bark">{filtered.length}</span> tarif
        </p>
        {anyFilter && (
          <button
            type="button"
            onClick={() => update({ tur: null, simdi: null, liste: null })}
            className="inline-flex min-h-11 items-center gap-1 text-sm font-medium text-forest hover:underline"
          >
            <X size={15} aria-hidden /> Filtreleri temizle
          </button>
        )}
      </div>

      {listOnly && !list.length ? (
        <p className="mt-6 rounded-3xl bg-white p-6 text-sm leading-relaxed text-stone shadow-sm">
          Alışveriş listen boş. <Link href="/mevsim" className="font-medium text-forest underline">Mevsim takviminden</Link> ürün ekle,
          listendekilerle yapabileceğin yemekler burada görünsün.
        </p>
      ) : filtered.length === 0 ? (
        <p className="mt-6 rounded-3xl bg-white p-6 text-sm text-stone shadow-sm">Bu filtrelere uyan tarif yok.</p>
      ) : (
        <ul className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => {
            const inSeason = item.months.includes(currentMonth);
            return (
              <li key={item.id}>
                <Link href={`/tarifler/${item.id}`} className="group flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-sm transition-shadow hover:shadow-md">
                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-mint sm:aspect-[4/3]">
                    <BlogCover foods={item.foods} sizes="(min-width: 1024px) 260px, (min-width: 640px) 33vw, 66vw" />
                    <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-xs font-medium text-forest shadow-sm">{item.type}</span>
                    {inSeason && (
                      <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-forest px-3 py-1 text-xs font-medium text-white shadow-sm">
                        <Leaf size={12} aria-hidden /> Mevsiminde
                      </span>
                    )}
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h2 className="font-serif text-xl leading-snug text-bark group-hover:text-forest">{item.name}</h2>
                    <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-stone">{item.description}</p>
                    <p className="mt-auto flex flex-wrap gap-x-4 gap-y-1 pt-4 text-xs text-stone">
                      {item.timeLabel && (
                        <span className="inline-flex items-center gap-1"><Clock size={13} className="text-forest" aria-hidden />{item.timeLabel}</span>
                      )}
                      {item.servings && (
                        <span className="inline-flex items-center gap-1"><Users size={13} className="text-forest" aria-hidden />{item.servings} kişilik</span>
                      )}
                      {item.season && <span>En güzeli: {item.season}</span>}
                    </p>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
