"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { LocateFixed, MapPin, X } from "lucide-react";
import { provinces } from "@/data/climate/provinces";
import { ZONE_ORDER, zones } from "@/data/climate/zones";
import { formatMonthRanges, isInTurkey, nearestProvince } from "@/lib/growing";
import { cn, getCurrentMonth } from "@/lib/utils";
import { useRegion } from "./useRegion";
import type { ClimateZone, Month, ZoneCalendar } from "@/types";

const MONTHS: Month[] = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
const sortedProvinces = [...provinces].sort((a, b) => a.name.localeCompare(b.name, "tr"));

const ROWS = [
  { key: "sow", label: "Tohum ekimi", color: "bg-sage", verb: "tohum ekme" },
  { key: "plant", label: "Dikim", color: "bg-forest", verb: "dikim" },
  { key: "harvest", label: "Hasat", color: "bg-autumn", verb: "hasat" },
] as const;

interface RegionalCalendarProps {
  calendar: Record<ClimateZone, ZoneCalendar>;
  /** Dikim satırının açıklaması, ör. "Fide dikimi" ya da "Fidan dikimi". */
  plantLabel: string;
}

export default function RegionalCalendar({ calendar, plantLabel }: RegionalCalendarProps) {
  const tShort = useTranslations("monthsShort");
  const tMonths = useTranslations("months");
  const monthName = (m: Month) => tMonths(String(m) as "1");
  const { province, setProvince } = useRegion();
  const [locating, setLocating] = useState(false);
  const [status, setStatus] = useState("");

  const rows = ROWS.filter((r) => ZONE_ORDER.some((z) => calendar[z][r.key]?.length)).map((r) =>
    r.key === "plant" ? { ...r, label: plantLabel } : r
  );
  const zone = province?.zone;
  const current = getCurrentMonth();

  function choose(code: number | null) {
    const saved = setProvince(code);
    setStatus(saved ? "" : "Seçimin bu tarayıcıda kaydedilemedi; sayfadan çıkınca sıfırlanır.");
  }

  function locate() {
    if (!navigator.geolocation) {
      setStatus("Tarayıcın konum özelliğini desteklemiyor. İlini listeden seçebilirsin.");
      return;
    }
    setLocating(true);
    setStatus("");
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        setLocating(false);
        if (!isInTurkey(coords.latitude, coords.longitude)) {
          setStatus("Konumun Türkiye dışında görünüyor. Takvimler Türkiye iklimine göre hazırlandı; ilini listeden seçebilirsin.");
          return;
        }
        const p = nearestProvince(coords.latitude, coords.longitude);
        const saved = setProvince(p.code);
        setStatus(`En yakın il merkezi: ${p.name}.${saved ? "" : " Seçimin bu tarayıcıda kaydedilemedi."}`);
      },
      (error) => {
        setLocating(false);
        setStatus(
          error.code === error.PERMISSION_DENIED
            ? "Konum izni verilmedi. İlini listeden seçebilirsin."
            : "Konumun alınamadı. İlini listeden seçebilirsin."
        );
      },
      { enableHighAccuracy: false, timeout: 10000, maximumAge: 3_600_000 }
    );
  }

  const isEmpty = (z: ClimateZone) => ROWS.every((r) => !calendar[z][r.key]?.length);
  const todo = zone ? rows.filter((r) => calendar[zone][r.key]?.includes(current)) : [];

  return (
    <div className="space-y-6">
      <div className="rounded-2xl bg-white p-5 shadow-sm">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
          <label className="flex-1 text-sm font-medium text-bark">
            İlin
            <select
              value={province?.code ?? ""}
              onChange={(e) => choose(e.target.value ? Number(e.target.value) : null)}
              className="mt-1 block min-h-11 w-full rounded-xl border border-sand bg-cream px-3 text-base text-bark"
            >
              <option value="">İl seç…</option>
              {sortedProvinces.map((p) => (
                <option key={p.code} value={p.code}>
                  {p.name}
                </option>
              ))}
            </select>
          </label>
          <button
            type="button"
            onClick={locate}
            disabled={locating}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-forest px-5 text-sm font-medium text-white hover:bg-forest-light disabled:opacity-60"
          >
            <LocateFixed size={16} aria-hidden />
            {locating ? "Konum alınıyor…" : "Konumumu kullan"}
          </button>
        </div>
        <p className="mt-2 text-xs text-stone">Konumun yalnızca en yakın ili bulmak için kullanılır; cihazından çıkmaz.</p>
        <p role="status" className="mt-1 text-xs font-medium text-forest">{status}</p>

        {province && zone ? (
          <div className="mt-4 border-t border-sand pt-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="flex items-center gap-1.5 font-semibold text-bark">
                  <MapPin size={16} className="text-forest" aria-hidden />
                  {province.name} · {zones[zone].name} kuşak
                </p>
                <p className="mt-1 text-sm text-stone">
                  Son don: {zones[zone].lastFrost}. {zones[zone].description}
                </p>
              </div>
              <button
                type="button"
                onClick={() => choose(null)}
                className="inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-full text-stone hover:bg-mint hover:text-forest"
                aria-label="İl seçimini temizle"
              >
                <X size={18} aria-hidden />
              </button>
            </div>

            {isEmpty(zone) ? (
              <p className="mt-4 rounded-xl bg-sand/60 px-4 py-3 text-sm text-bark">
                <strong>Bu kuşakta açıkta yetiştirmek önerilmez.</strong> {calendar[zone].note}
              </p>
            ) : (
            <>
            {/* Telefonda etiketler şeridin üstünde, ay başlıkları numara; 12 ay her genişlikte sığar. */}
            <div className="mt-4 space-y-2 text-xs">
              <div className="grid grid-cols-12 gap-1 sm:ml-32" aria-hidden>
                {MONTHS.map((m) => (
                  <span
                    key={m}
                    title={monthName(m)}
                    className={cn(
                      "rounded-md py-1 text-center font-medium",
                      m === current ? "bg-bark text-white" : "text-stone"
                    )}
                  >
                    <span className="sm:hidden">{m}</span>
                    <span className="hidden sm:inline">{tShort(String(m) as "1")}</span>
                  </span>
                ))}
              </div>
              {rows.map((r) => (
                <div key={r.key} className="sm:flex sm:items-center">
                  <p className="mb-1 font-medium text-bark sm:mb-0 sm:w-32 sm:shrink-0 sm:pr-2">{r.label}</p>
                  <ul className="grid flex-1 grid-cols-12 gap-1" aria-label={r.label}>
                    {MONTHS.map((m) => {
                      const on = calendar[zone][r.key]?.includes(m);
                      return (
                        <li key={m} className={cn("h-6 rounded-md sm:h-7", on ? r.color : "bg-cream")}>
                          {on && <span className="sr-only">{monthName(m)}</span>}
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>

            <p className="mt-3 rounded-xl bg-mint px-4 py-3 text-sm text-bark">
              <strong>{monthName(current)}:</strong>{" "}
              {todo.length
                ? `${zones[zone].name} kuşakta ${todo.map((r) => r.verb).join(" ve ")} zamanı.`
                : `${zones[zone].name} kuşakta bu ay için bir ekim, dikim ya da hasat işi yok.`}
            </p>
            {calendar[zone].note && <p className="mt-3 text-sm leading-relaxed text-stone">{calendar[zone].note}</p>}
            </>
            )}
          </div>
        ) : (
          <p className="mt-4 rounded-xl bg-mint px-4 py-3 text-sm text-bark">
            İlini seç ya da konumunu kullan; takvim bulunduğun yerin iklimine göre ayarlansın.
          </p>
        )}
      </div>

      <div>
        <h3 className="font-semibold text-bark">Tüm iklim kuşakları</h3>
        <ul className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {ZONE_ORDER.map((z) => (
            <li
              key={z}
              className={cn("rounded-2xl bg-white p-4 shadow-sm", z === zone && "ring-2 ring-forest")}
            >
              <p className="font-semibold text-bark">{zones[z].name}</p>
              <p className="text-xs text-stone">{zones[z].regions}</p>
              {isEmpty(z) ? (
                <p className="mt-3 text-sm text-stone">
                  <span className="font-medium text-bark">Açıkta önerilmez.</span> {calendar[z].note}
                </p>
              ) : (
              <dl className="mt-3 space-y-1 text-sm">
                {rows.map((r) => {
                  const text = formatMonthRanges(calendar[z][r.key], monthName);
                  return text ? (
                    <div key={r.key} className="flex gap-2">
                      <dt className="flex shrink-0 items-center gap-1.5 text-stone">
                        <span className={cn("h-2.5 w-2.5 rounded-full", r.color)} aria-hidden />
                        {r.label}:
                      </dt>
                      <dd className="font-medium text-bark">{text}</dd>
                    </div>
                  ) : null;
                })}
              </dl>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
