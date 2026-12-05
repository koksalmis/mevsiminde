"use client";

import { useSearchParams } from "next/navigation";
import { ArrowRight, Check, Home, MapPin, Sprout, Trees, X } from "lucide-react";
import { Link } from "@/i18n/navigation";
import FoodImage from "@/components/ui/FoodImage";
import { useRegion } from "./useRegion";
import { provinces } from "@/data/climate/provinces";
import { zones } from "@/data/climate/zones";
import { cn } from "@/lib/utils";
import type { Category, ClimateZone, GrowingGuide, Month, ZoneCalendar } from "@/types";

export interface GrowItem {
  id: string;
  slug: string;
  name: string;
  category: Category;
  difficulty: GrowingGuide["difficulty"];
  balcony: boolean;
  garden: boolean;
  timeToHarvest: string;
  calendar: Record<ClimateZone, ZoneCalendar>;
}

type Place = "balkon" | "bahce";
type Level = "kolay" | "orta" | "zor";

const LEVELS: { value: Level; label: GrowItem["difficulty"] }[] = [
  { value: "kolay", label: "Kolay" },
  { value: "orta", label: "Orta" },
  { value: "zor", label: "Zor" },
];

const DIFFICULTY_STYLE: Record<GrowItem["difficulty"], string> = {
  Kolay: "bg-mint text-forest",
  Orta: "bg-summer/25 text-bark",
  Zor: "bg-autumn/20 text-autumn",
};

const sortedProvinces = [...provinces].sort((a, b) => a.name.localeCompare(b.name, "tr"));

/** İlin iklim kuşağına göre bu ayın yetiştirme durumu. */
function monthStatus(cal: ZoneCalendar, month: Month): { label: string; tone: "go" | "harvest" | "off" } | null {
  if (!cal.harvest.length) return { label: "Bu kuşakta dışarıda zor", tone: "off" };
  if (cal.sow?.includes(month)) return { label: "Bu ay tohum ekimi", tone: "go" };
  if (cal.plant?.includes(month)) return { label: "Bu ay dikim zamanı", tone: "go" };
  if (cal.harvest.includes(month)) return { label: "Hasat zamanı", tone: "harvest" };
  return null;
}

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

export default function HomeGrowingExplorer({ items, currentMonth }: { items: GrowItem[]; currentMonth: Month }) {
  const params = useSearchParams();
  const { province, setProvince } = useRegion();

  const place = (["balkon", "bahce"] as Place[]).find((v) => v === params.get("yer")) ?? null;
  const level = LEVELS.find((l) => l.value === params.get("zorluk")) ?? null;
  const category = (["fruit", "vegetable"] as Category[]).find((v) => v === params.get("kategori")) ?? null;
  const nowOnly = params.get("simdi") === "1";

  function update(values: Record<string, string | null>) {
    const next = new URLSearchParams(params.toString());
    Object.entries(values).forEach(([key, value]) => (value ? next.set(key, value) : next.delete(key)));
    window.history.replaceState(null, "", `${window.location.pathname}${next.size ? `?${next}` : ""}`);
  }

  const zone = province?.zone;
  const filtered = items.filter((item) => {
    if (place === "balkon" && !item.balcony) return false;
    if (place === "bahce" && !item.garden) return false;
    if (level && item.difficulty !== level.label) return false;
    if (category && item.category !== category) return false;
    if (nowOnly && zone) {
      const cal = item.calendar[zone];
      if (!cal.sow?.includes(currentMonth) && !cal.plant?.includes(currentMonth)) return false;
    }
    return true;
  });
  const anyFilter = place || level || category || nowOnly;

  return (
    <div className="mt-8 md:mt-10">
      <div className="space-y-3 rounded-3xl bg-white p-4 shadow-sm md:p-6">
        <div className="flex flex-wrap items-center gap-3">
          <label htmlFor="grow-province" className="inline-flex items-center gap-1.5 text-sm font-medium text-bark">
            <MapPin size={16} className="text-forest" aria-hidden />
            İlin
          </label>
          <select
            id="grow-province"
            value={province?.code ?? ""}
            onChange={(e) => setProvince(e.target.value ? Number(e.target.value) : null)}
            className="min-h-11 min-w-0 flex-1 rounded-full border border-sand bg-cream px-4 text-sm text-bark sm:max-w-xs"
          >
            <option value="">İl seç (ekim zamanı için)</option>
            {sortedProvinces.map((p) => (
              <option key={p.code} value={p.code}>
                {p.name}
              </option>
            ))}
          </select>
          {zone && <span className="text-xs text-stone">İklim kuşağı: {zones[zone].name}</span>}
        </div>

        <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 scrollbar-hide md:mx-0 md:flex-wrap md:px-0">
          <Chip active={!place} onClick={() => update({ yer: null })}>Her yer</Chip>
          <Chip active={place === "balkon"} onClick={() => update({ yer: "balkon" })}>
            <Home size={15} aria-hidden /> Balkon ve saksı
          </Chip>
          <Chip active={place === "bahce"} onClick={() => update({ yer: "bahce" })}>
            <Trees size={15} aria-hidden /> Bahçe
          </Chip>
          <span className="mx-1 w-px shrink-0 self-stretch bg-sand" aria-hidden />
          <Chip active={!level} onClick={() => update({ zorluk: null })}>Her seviye</Chip>
          {LEVELS.map((l) => (
            <Chip key={l.value} active={level?.value === l.value} onClick={() => update({ zorluk: l.value })}>
              {l.label}
            </Chip>
          ))}
        </div>

        <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 scrollbar-hide md:mx-0 md:flex-wrap md:px-0">
          <Chip active={!category} onClick={() => update({ kategori: null })}>Hepsi</Chip>
          <Chip active={category === "vegetable"} onClick={() => update({ kategori: "vegetable" })}>Sebzeler</Chip>
          <Chip active={category === "fruit"} onClick={() => update({ kategori: "fruit" })}>Meyveler</Chip>
          <span className="mx-1 w-px shrink-0 self-stretch bg-sand" aria-hidden />
          <Chip active={nowOnly} onClick={() => update({ simdi: nowOnly ? null : "1" })}>
            <Sprout size={15} aria-hidden /> Bu ay ekilebilir
          </Chip>
        </div>
        {nowOnly && !zone && (
          <p role="status" className="rounded-2xl bg-mint px-4 py-3 text-sm text-forest">
            Ekim zamanı ilden ile değişir. Yukarıdan ilini seç, bu ay ekebileceklerin listelensin.
          </p>
        )}
      </div>

      <div className="mt-6 flex items-center justify-between gap-4">
        <p className="text-sm text-stone" aria-live="polite">{filtered.length} ürün</p>
        {anyFilter && (
          <button
            type="button"
            onClick={() => update({ yer: null, zorluk: null, kategori: null, simdi: null })}
            className="min-h-11 text-sm font-medium text-forest underline underline-offset-4"
          >
            Filtreleri temizle
          </button>
        )}
      </div>

      {filtered.length === 0 ? (
        <p className="py-16 text-center text-stone">Bu filtrelere uyan ürün yok. Bir filtreyi kaldırmayı dene.</p>
      ) : (
        <ul className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {filtered.map((item) => {
            const status = zone ? monthStatus(item.calendar[zone], currentMonth) : null;
            return (
              <li key={item.id}>
                <Link
                  href={`/mevsim/${item.slug}/yetistirme`}
                  className="group flex h-full overflow-hidden rounded-3xl bg-white shadow-[0_1px_2px_#0000000d,0_8px_24px_-12px_#2d5a3d33] sm:flex-col"
                >
                  <div className="relative w-32 shrink-0 overflow-hidden bg-mint sm:aspect-[4/3] sm:w-full">
                    <FoodImage
                      id={item.id}
                      name={item.name}
                      sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 128px"
                      emojiClassName="text-5xl"
                      className="transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className={cn("absolute left-2 top-2 rounded-full px-2.5 py-1 text-xs font-semibold sm:left-3 sm:top-3", DIFFICULTY_STYLE[item.difficulty])}>
                      {item.difficulty}
                    </span>
                  </div>
                  <div className="flex min-w-0 flex-1 flex-col p-4 md:p-5">
                    <h2 className="font-serif text-xl leading-tight text-bark">{item.name}</h2>
                    <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-stone sm:text-sm">{item.timeToHarvest}</p>
                    <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs font-medium">
                      {(
                        [
                          ["Balkon", item.balcony],
                          ["Bahçe", item.garden],
                        ] as const
                      ).map(([label, ok]) => (
                        <li key={label} className={cn("inline-flex items-center gap-1", ok ? "text-forest" : "text-stone/70")}>
                          {ok ? <Check size={14} aria-hidden /> : <X size={14} aria-hidden />}
                          {label}
                          <span className="sr-only">{ok ? " uygun" : " önerilmez"}</span>
                        </li>
                      ))}
                    </ul>
                    {status && (
                      <p
                        className={cn(
                          "mt-3 inline-flex w-fit items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium",
                          status.tone === "go" && "bg-forest text-white",
                          status.tone === "harvest" && "bg-summer/25 text-bark",
                          status.tone === "off" && "bg-sand text-stone"
                        )}
                      >
                        {status.tone === "go" && <Sprout size={13} aria-hidden />}
                        {status.label}
                      </p>
                    )}
                    <span className="mt-auto inline-flex items-center gap-1 pt-3 text-sm font-medium text-forest">
                      Rehberi aç <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" aria-hidden />
                    </span>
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
