import { useTranslations } from "next-intl";
import SectionHeading from "@/components/ui/SectionHeading";
import {
  formatAmount,
  getMicronutrients,
  hasMicronutrientData,
  HIGH_THRESHOLD,
  SOURCE_THRESHOLD,
} from "@/lib/nutrients";
import { cn } from "@/lib/utils";
import type { Food } from "@/types";

interface NutritionTableProps {
  food: Food;
}

const percentText = (p: number) => `%${Math.round(p).toLocaleString("tr-TR")}`;

export default function NutritionTable({ food }: NutritionTableProps) {
  const t = useTranslations("detail");
  const values = food.nutritionalValues;

  const macros = [
    { key: "calories", value: values.calories, unit: "kcal" },
    { key: "protein", value: values.protein, unit: "g" },
    { key: "carbs", value: values.carbs, unit: "g" },
    { key: "fiber", value: values.fiber, unit: "g" },
  ] as const;

  const hasData = hasMicronutrientData(values);
  const micros = hasData ? getMicronutrients(values) : [];
  const standouts = micros.filter((m) => m.level);

  return (
    <section aria-labelledby="nutrition-title">
      <SectionHeading title={t("nutrition")} align="left" />
      <p className="mt-1 text-sm text-stone">100 g çiğ {food.name.toLocaleLowerCase("tr")} için</p>

      {standouts.length > 0 && (
        <div className="mt-5 rounded-3xl bg-mint p-5 md:p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.15em] text-forest">Öne çıkanlar</p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {standouts.map((m) => (
              <li key={m.key} className="rounded-full bg-white px-4 py-2 text-sm text-bark shadow-sm">
                <span className="font-semibold">{m.info.label}</span>
                <span className="text-stone"> · günlük ihtiyacın </span>
                <span className="font-semibold text-forest">{percentText(m.percent)}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
        {macros.map(({ key, value, unit }) => (
          <div key={key} className="rounded-2xl bg-white p-4 shadow-sm">
            <p className="text-xs font-medium text-stone">{t(key)}</p>
            <p className="mt-1 text-2xl font-semibold tabular-nums text-forest">
              {value.toLocaleString("tr-TR")}
              <span className="ml-0.5 text-xs font-normal text-stone">{unit}</span>
            </p>
          </div>
        ))}
      </div>

      <div className="mt-4 rounded-3xl bg-white p-5 shadow-sm md:p-8">
        <h3 className="font-serif text-2xl text-bark">Vitaminler ve mineraller</h3>
        {hasData ? (
          <>
            <p className="mt-1 text-sm text-stone">
              Çubuklar, 100 g&apos;ın bir yetişkinin günlük ihtiyacının ne kadarını karşıladığını gösterir.
            </p>
            <ul className="mt-6 grid gap-x-10 gap-y-5 md:grid-cols-2">
              {micros.map((m) => (
                <li key={m.key}>
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="flex items-center gap-2 text-sm font-medium text-bark">
                      {m.info.label}
                      {m.level && (
                        <span
                          className={cn(
                            "rounded-full px-2 py-0.5 text-[11px] font-semibold",
                            m.level === "high" ? "bg-forest text-white" : "bg-mint text-forest"
                          )}
                        >
                          {m.level === "high" ? "Yüksek" : "Kaynağı"}
                        </span>
                      )}
                    </span>
                    <span className="shrink-0 text-sm tabular-nums text-stone">
                      {formatAmount(m.amount)} {m.info.unit} ·{" "}
                      <span className={cn("font-semibold", m.level ? "text-forest" : "text-bark")}>{percentText(m.percent)}</span>
                    </span>
                  </div>
                  <div
                    className="mt-2 h-2 overflow-hidden rounded-full bg-sand"
                    role="img"
                    aria-label={`${m.info.label}: günlük ihtiyacın ${percentText(m.percent)}`}
                  >
                    <div
                      className={cn("h-full rounded-full", m.level ? "bg-forest" : "bg-sage")}
                      style={{ width: `${Math.max(Math.min(m.percent, 100), 1.5)}%` }}
                    />
                  </div>
                  {m.level && <p className="mt-1.5 text-xs leading-relaxed text-stone">{m.info.role}</p>}
                </li>
              ))}
            </ul>
          </>
        ) : (
          <p className="mt-2 text-sm leading-relaxed text-stone">
            Bu ürün için güvenilir bir kaynaktan vitamin ve mineral verisi henüz eklenmedi. C vitamini: {formatAmount(values.vitaminC)} mg.
          </p>
        )}
      </div>

      <p className="mt-3 text-xs leading-relaxed text-stone">
        {food.usdaFdcId ? (
          <>
            Kaynak:{" "}
            <a
              href={`https://fdc.nal.usda.gov/food-details/${food.usdaFdcId}/nutrients`}
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-forest"
            >
              USDA FoodData Central
            </a>{" "}
            (SR Legacy). Çeşide, yetiştirme koşullarına ve tazeliğe göre değerler değişebilir.{" "}
          </>
        ) : null}
        Yüzdeler Türk Gıda Kodeksi&apos;ndeki beslenme referans değerlerine göredir; günlük ihtiyacın %{SOURCE_THRESHOLD}&apos;i ve üzeri
        &quot;kaynağı&quot;, %{HIGH_THRESHOLD}&apos;u ve üzeri &quot;yüksek&quot; sayılır.
      </p>
    </section>
  );
}
