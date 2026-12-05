import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Check, ChevronRight, Clock, Droplets, Layers, Sprout, Sun, X } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { getFoodBySlug } from "@/lib/foods";
import { getFoodsWithGuides, getGrowingGuide } from "@/lib/growing";
import { foodSymbol } from "@/lib/food-symbols";
import SectionHeading from "@/components/ui/SectionHeading";
import RegionalCalendar from "@/components/growing/RegionalCalendar";
import type { GrowingPlace } from "@/types";
import FoodImage from "@/components/ui/FoodImage";
import GrowthIllustration from "@/components/growing/GrowthIllustration";
import { plantVisuals } from "@/data/growing/visuals";
import { stagePhase } from "@/lib/growth-phase";

interface PageProps {
  params: Promise<{ locale: string; slug: string }>;
}

export function generateStaticParams() {
  return getFoodsWithGuides().map((f) => ({ slug: f.slug }));
}

function load(slug: string) {
  const food = getFoodBySlug(slug);
  const guide = food && getGrowingGuide(food.id);
  return food && guide ? { food, guide } : null;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const data = load(slug);
  if (!data) return {};
  const { food, guide } = data;
  const title = `${food.name} nasıl yetiştirilir? Balkonda ve bahçede`;
  return {
    title,
    description: `${food.name} yetiştirme rehberi: tohumdan hasada aşamalar, bölgene göre ekim takvimi, saksıda ve bahçede bakım. ${guide.intro.split(". ")[0]}.`,
    openGraph: { title: `${title} - mevsimin.de` },
  };
}

function PlaceCard({ title, place }: { title: string; place: GrowingPlace }) {
  return (
    <div className="flex-1 rounded-3xl bg-white p-6 shadow-sm md:p-8">
      <div className="flex items-center justify-between gap-3">
        <h3 className="font-serif text-2xl text-bark">{title}</h3>
        <span
          className={
            place.suitable
              ? "inline-flex items-center gap-1 rounded-full bg-mint px-2.5 py-1 text-xs font-medium text-forest"
              : "inline-flex items-center gap-1 rounded-full bg-sand px-2.5 py-1 text-xs font-medium text-bark"
          }
        >
          {place.suitable ? <Check size={13} aria-hidden /> : <X size={13} aria-hidden />}
          {place.suitable ? "Uygun" : "Önerilmez"}
        </span>
      </div>
      <p className="mt-2 text-sm leading-relaxed text-stone">{place.summary}</p>
      <ul className="mt-4 space-y-2">
        {place.tips.map((tip) => (
          <li key={tip} className="flex gap-2 text-sm leading-relaxed text-bark">
            <Sprout size={15} className="mt-0.5 shrink-0 text-sage" aria-hidden />
            {tip}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default async function GrowingPage({ params }: PageProps) {
  const { slug } = await params;
  const data = load(slug);
  if (!data) notFound();
  const { food, guide } = data;
  const visual = plantVisuals[food.id];

  const facts = [
    { icon: Layers, label: "Zorluk", value: guide.difficulty },
    { icon: Sprout, label: "Nasıl çoğaltılır", value: guide.propagation },
    { icon: Clock, label: "Hasada kadar", value: guide.timeToHarvest },
    { icon: Sun, label: "Güneş", value: guide.sun },
    { icon: Droplets, label: "Sulama", value: guide.water },
    { icon: Layers, label: "Toprak", value: guide.soil },
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: `${food.name} nasıl yetiştirilir?`,
    description: guide.intro,
    step: guide.stages.map((s, i) => ({ "@type": "HowToStep", position: i + 1, name: s.title, text: s.description })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <article className="py-8 md:py-12 lg:py-16">
        <div className="mx-auto max-w-6xl px-4 md:px-6 lg:px-8">
          <nav className="mb-6 flex flex-wrap items-center gap-1 text-sm text-stone" aria-label="Breadcrumb">
            <Link href="/" className="-my-2.5 py-2.5 hover:text-forest">Anasayfa</Link>
            <ChevronRight size={14} />
            <Link href="/mevsim" className="-my-2.5 py-2.5 hover:text-forest">Mevsim Takvimi</Link>
            <ChevronRight size={14} />
            <Link href={`/mevsim/${food.slug}`} className="-my-2.5 py-2.5 hover:text-forest">{food.name}</Link>
            <ChevronRight size={14} />
            <span className="font-medium text-bark">Yetiştirme</span>
          </nav>

          <header className="grid gap-6 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:items-center md:gap-12">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[2rem] bg-mint md:aspect-square">
              <FoodImage id={food.id} name={food.name} sizes="(min-width: 768px) 440px, 100vw" emojiClassName="text-8xl" priority />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-forest">Yetiştirme rehberi · {guide.lifespan}</p>
              <h1 className="mt-3 font-serif text-[clamp(2.2rem,5vw,3.5rem)] font-medium leading-[1.08] text-bark">
                {food.name} nasıl yetiştirilir?
              </h1>
              <p className="mt-4 max-w-2xl text-[17px] leading-relaxed text-stone">{guide.intro}</p>
            </div>
          </header>

          <dl className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {facts.map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex gap-3 rounded-3xl bg-white p-4 shadow-sm md:p-5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-mint text-forest"><Icon size={18} aria-hidden /></span>
                <div>
                  <dt className="text-xs font-medium uppercase tracking-wide text-stone">{label}</dt>
                  <dd className="mt-0.5 text-sm font-medium text-bark">{value}</dd>
                </div>
              </div>
            ))}
          </dl>

          <div className="mt-12 space-y-12 lg:mt-16 lg:space-y-16">
            <section>
              <SectionHeading
                title="Bölgene göre ekim takvimi"
                subtitle="Türkiye'de son don tarihi bölgeden bölgeye iki aya kadar değişir. İlini seç, takvim ona göre ayarlansın."
                align="left"
              />
              <div className="mt-6">
                <RegionalCalendar calendar={guide.calendar} plantLabel={guide.plantLabel} />
              </div>
            </section>

            <section>
              <SectionHeading title="Tohumdan sofraya" subtitle={`${food.name} yetişirken hangi aşamalardan geçer?`} align="left" />
              <ol className="relative mt-6 space-y-6 border-l-2 border-sand pl-6">
                {guide.stages.map((stage, i) => (
                  <li key={stage.title} className="relative">
                    <span className="absolute -left-[2.15rem] flex h-7 w-7 items-center justify-center rounded-full bg-forest text-xs font-bold text-white">
                      {i + 1}
                    </span>
                    <div className="overflow-hidden rounded-3xl bg-white shadow-sm sm:flex">
                      {visual && (
                        <GrowthIllustration
                          visual={visual}
                          phase={stagePhase(stage.title, i, guide.stages.length, visual.type)}
                          className="aspect-[3/2] w-full sm:aspect-auto sm:w-56 sm:shrink-0 md:w-64"
                        />
                      )}
                      <div className="p-5 md:p-6">
                        <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                          <h3 className="font-serif text-xl text-bark">{stage.title}</h3>
                          <span className="text-xs font-medium text-forest">{stage.duration}</span>
                        </div>
                        <p className="mt-2 text-sm leading-relaxed text-stone">{stage.description}</p>
                      </div>
                    </div>
                  </li>
                ))}
              </ol>
            </section>

            <section>
              <SectionHeading title="Nerede yetiştirebilirsin?" align="left" />
              <div className="mt-6 flex flex-col gap-4 lg:flex-row lg:gap-6">
                <PlaceCard title="Balkonda ve saksıda" place={guide.balcony} />
                <PlaceCard title="Bahçede" place={guide.garden} />
              </div>
            </section>

            <section>
              <SectionHeading title="Sık karşılaşılan sorunlar" align="left" />
              <ul className="mt-6 grid gap-4 md:grid-cols-2">
                {guide.problems.map((p) => (
                  <li key={p.name} className="rounded-3xl bg-white p-5 shadow-sm md:p-6">
                    <h3 className="font-serif text-lg text-bark">{p.name}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-stone">{p.solution}</p>
                  </li>
                ))}
              </ul>
            </section>

            <p className="rounded-3xl border border-sand p-5 text-sm leading-relaxed text-stone">
              Takvimler genel bir rehberdir. Rakım, denize uzaklık, bahçenin konumu ve o yılın havası ekim zamanını birkaç hafta
              değiştirebilir. En güvenilir ölçü, bölgendeki son don tarihi ve yerel üreticilerin deneyimidir.
            </p>

            <Link
              href={`/mevsim/${food.slug}`}
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-sand px-5 text-sm font-medium text-forest hover:bg-mint"
            >
              {foodSymbol(food.id)} {food.name}: besin değerleri, seçme ve saklama
            </Link>
          </div>
        </div>
      </article>
    </>
  );
}
