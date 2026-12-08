"use client";

import { useSearchParams } from "next/navigation";
import { Search } from "lucide-react";
import { useTranslations } from "next-intl";
import { getAllFoods } from "@/lib/foods";
import { getCurrentMonth } from "@/lib/utils";
import FilterBar from "@/components/mevsim/FilterBar";
import FoodGrid from "@/components/mevsim/FoodGrid";
import type { Month, Season, Category } from "@/types";

const seasons: Season[] = ["spring", "summer", "autumn", "winter"];
export default function SeasonalExplorer() {
  const params = useSearchParams();
  const t = useTranslations("months");
  const current = getCurrentMonth();
  const monthParam = params.get("ay");
  const month = monthParam && Number.isInteger(Number(monthParam)) && Number(monthParam) >= 1 && Number(monthParam) <= 12 ? Number(monthParam) as Month : null;
  const season = seasons.find(value => value === params.get("mevsim")) ?? null;
  const category = (["fruit", "vegetable"] as Category[]).find(value => value === params.get("kategori")) ?? null;
  const query = params.get("q") ?? "";
  const all = getAllFoods();
  const foods = all.filter(food => (!month || food.months.includes(month)) && (!season || food.seasons.includes(season)) && (!category || food.category === category) && food.name.toLocaleLowerCase("tr").includes(query.trim().toLocaleLowerCase("tr")));
  function update(values: Record<string, string | null>) {
    const next = new URLSearchParams(params.toString());
    Object.entries(values).forEach(([key, value]) => { if (value) next.set(key, value); else next.delete(key); });
    window.history.replaceState(null, "", `${window.location.pathname}${next.size ? `?${next}` : ""}`);
  }
  return <>
    <section className="mx-auto max-w-6xl px-4 py-10 md:px-6 lg:px-8">
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-forest">Tarladan tezgâha, zamanında</p>
      <h1 className="font-serif text-4xl md:text-5xl">Pazar çantanı mevsimle doldur.</h1>
      <p className="mt-4 max-w-xl text-stone">Ayını seç, ürünleri keşfet, pazara hazır git. Küçük bir alışkanlık, daha mevsiminde bir sofra.</p>
      <div className="mt-6 flex flex-wrap gap-3">
        <button className="rounded-full bg-forest px-5 py-3 text-sm text-white" onClick={() => update({ ay: String(current), mevsim: null })}>Şimdi mevsiminde · {t(String(current) as "1")}</button>
      </div>
    </section>
    <FilterBar selectedMonth={month} selectedSeason={season} selectedCategory={category} onMonthChange={value => update({ ay: value ? String(value) : null, mevsim: null })} onSeasonChange={value => update({ mevsim: value, ay: null })} onCategoryChange={value => update({ kategori: value })}/>
    <div className="mx-auto max-w-6xl px-4 py-8 md:px-6 lg:px-8">
      <section>
        <label className="flex items-center gap-3 rounded-2xl border border-sand bg-white px-4"><Search size={20} className="text-sage"/><span className="sr-only">Ürün ara</span><input value={query} onChange={event => update({ q: event.target.value })} placeholder="Elma, ıspanak, brokoli…" className="min-w-0 flex-1 bg-transparent py-4 outline-none" type="search"/></label>
        <div className="my-5 flex items-center justify-between gap-3"><p role="status" className="text-sm text-stone">{foods.length} ürün</p><button onClick={() => update({ ay: null, mevsim: null, kategori: null, q: null })} className="inline-flex min-h-11 shrink-0 items-center text-sm text-forest underline underline-offset-4">Filtreleri temizle</button></div>
        <FoodGrid foods={foods}/>
        {!foods.length && <button onClick={() => update({ ay: null, mevsim: null, kategori: null, q: null })} className="mx-auto block rounded-full bg-forest px-6 py-3 text-sm text-white">Tüm ürünleri göster</button>}
      </section>
    </div>
    <p className="mx-auto max-w-6xl px-4 pb-10 text-xs leading-relaxed text-stone">Takvim genel bir rehberdir; hasat zamanı bölgeye, hava koşullarına ve yetiştirme yöntemine göre değişebilir.</p>
  </>;
}
