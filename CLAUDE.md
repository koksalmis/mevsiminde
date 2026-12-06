# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

**mevsimin.de** — a Turkish-language web app for discovering seasonal fruits and vegetables in Turkey (which months each item is in season, nutrition per 100 g, picking/storage tips, dish ideas, a localStorage shopping list, a harvest calendar, and a blog). UI text, content, commit messages and URL query params are in Turkish; keep new user-facing copy in Turkish.

Stack: Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4 (+ typography) · next-intl 4 · Framer Motion · lucide-react. Node 22 (`.nvmrc`). No database, API, or `.env` — all content lives in TypeScript files.

Product goals, target users, principles and non-goals: @PROJE_AMACI.md

## Commands

```bash
npm ci               # install (use the lockfile)
npm run dev          # dev server at http://localhost:3000 (redirects to /tr)
npm run lint         # ESLint (flat config, eslint-config-next)
npx tsc --noEmit     # type check (run dev/build once first so Next generates types)
npm run build        # production build; also catches static-generation errors
```

There is no test suite. Verify changes with `npm run lint`, `npx tsc --noEmit`, and `npm run build`. Fonts load via `next/font/google`, so dev/build need network access.

## Architecture

### Content data = base + locale, joined by `id`
- `src/data/foods/base.ts` — language-independent `FoodBase[]` (id, category, seasons, months 1–12, `usdaFdcId`, nutritionalValues).
- Nutrition values are per 100 g raw from USDA FoodData Central SR Legacy (`usdaFdcId` = the record used; Turkish varieties picked where it matters, e.g. melon = casaba, bal kabağı = butternut). Micronutrients are optional — never invent values for foods USDA lacks (medlar, cornelian cherry). `lib/nutrients.ts` holds NRVs (Türk Gıda Kodeksi = EU 1169/2011 Annex XIII) and the claim thresholds: ≥15% NRV = "kaynağı", ≥30% = "yüksek". Health-benefit copy in `tr.ts` must not say "zengin"/"kaynağı" below those thresholds.
- `src/data/foods/tr.ts` — `Record<id, FoodLocale>` with Turkish `slug`, name, description, benefits, tips.
- `src/lib/foods.ts` merges them; **a base entry with no Turkish entry is silently dropped**. Detail URLs use the Turkish `slug` (`/tr/mevsim/cilek`), while the shopping list, dishes and emoji map key on the English `id`.
- Recipes: `src/data/dishes/tr.ts` lists dishes (`foods` = main seasonal ingredient ids, drives seasonality and "Ne pişirsem?"); recipe details live in `src/data/dishes/recipes/part*.ts` (`Recipe` type in `recipe-types.ts`), keyed by dish id. A dish without a recipe gets no `/tarifler/[id]` page. Import recipes only via `lib/recipes.ts` in server components (keeps recipe text out of client bundles; `lib/dishes.ts` is used by client code). `lighter` is a cooking swap, never a health claim; the nutrition box is computed from USDA data.
- When adding a food, also update `src/lib/food-symbols.ts` (emoji fallback) and optionally `src/data/dishes/tr.ts` (`foods: string[]` holds food **ids**).
- Food photos: drop `public/images/foods/<id>.jpg` (square, 1200 px, Wikimedia Commons free licenses only) and add its credit to `public/images/foods/credits.json`. `scripts/gorsel-listesi.mjs` (runs on `predev`/`prebuild`, or `npm run gorseller`) regenerates `src/data/foods/images.generated.ts`; never edit that file by hand. Render with `components/ui/FoodImage` (fills a `relative` container, falls back to the emoji when no photo exists). The detail page shows the photo credit — required by CC BY/BY-SA.
- Blog posts: `src/data/blog-posts/tr.ts`, queried via `src/lib/blog.ts`. Covers are a mosaic of food photos from `coverFoods` (1–3 food ids, `components/blog/BlogCover`). `content` is Markdown rendered by a small regex converter in `src/app/[locale]/blog/[slug]/page.tsx` (only headings, `**bold**`, `- ` lists; heading ids feed the table of contents). New categories need translations in `messages/tr.json`.

### Growing guides & climate zones
- Every food has a growing guide (`GrowingGuide` type) at `/mevsim/[slug]/yetistirme`. Guides live in `src/data/growing/tr.ts` (original 15 foods) and `src/data/growing/tr-ek.ts` (later additions), merged in `src/lib/growing.ts`; a food without a guide gets no growing page or teaser (`components/detail/GrowingTeaser`).
- Sow/plant/harvest months are given per **climate zone**, not per geographic region: `sicak`, `guneydogu`, `iliman`, `karasal`, `sert` (`src/data/climate/zones.ts`, keyed mainly on last-frost date). All 81 provinces map to a zone in `src/data/climate/provinces.ts`. Frost-sensitive crops shift later in cold zones, cool-season crops become winter crops on warm coasts — don't model zones as a fixed month offset. A zone where the crop can't be grown outdoors is `{ harvest: [], note }`; the UI shows the note instead of a calendar.
- Market months (`FoodBase.months`) stay national; only growing calendars are regional.
- `components/growing/RegionalCalendar` (client) lets the user pick a province or use browser geolocation → `nearestProvince()` over bundled province centroids (location never leaves the device). The choice is stored in `localStorage` key `mevsiminde-region-v1` via `useRegion()` (same `useSyncExternalStore` pattern as the shopping list, with in-memory fallback).
- Stage illustrations are inline SVG drawn in code (`components/growing/GrowthIllustration`), no image files. Each food needs an entry in `src/data/growing/visuals.ts` (plant type, produce shape, colors); `lib/growth-phase.ts#stagePhase` picks the scene (seed, sprout, flower, harvest…) from the Turkish stage title, so check the mapping when adding or renaming stages.
- Guide content is drafted, not expert-verified; treat zone calendars as editable data.

### Routing & i18n
- All pages live under `src/app/[locale]/`; `src/app/layout.tsx` is a pass-through, the real `<html>` and providers are in `src/app/[locale]/layout.tsx` (NextIntlClientProvider → ShoppingProvider → Navbar/main/Footer).
- Only `tr` is enabled (`src/i18n/routing.ts`, `Locale` type in `src/types/index.ts`, middleware matcher in `src/middleware.ts`). Many lib calls default to `"tr"` and some UI strings are hard-coded Turkish rather than in `messages/tr.json`. Use `Link`/`useRouter` from `@/i18n/navigation`, not `next/link`.
- Pages: `/` home, `/mevsim` explorer, `/mevsim/[slug]` food detail, `/mevsim/[slug]/yetistirme` growing guide, `/evde-yetistir` home-growing explorer (URL params `yer=balkon|bahce`, `zorluk=kolay|orta|zor`, `kategori`, `simdi=1` = sowable this month in the user's province via `useRegion`), `/takvim` yearly harvest calendar (printable), `/tarifler` recipes (`tur`, `simdi=1`, `liste=1`) and `/tarifler/[id]`, `/blog`, `/blog/[slug]`. Detail and blog pages are statically generated via `generateStaticParams`. `sitemap.ts`/`robots.ts` hard-code `https://mevsimin.de`.

### Explorer & shopping list (client-side state)
- `/mevsim` renders `components/planner/SeasonalExplorer` inside `<Suspense>` (needed for `useSearchParams`). Filter state is in the URL and updated with `window.history.replaceState` (no navigation): `ay` (1–12), `mevsim` (spring|summer|autumn|winter), `kategori` (fruit|vegetable), `q` (search, compared with `toLocaleLowerCase("tr")`), `liste=1` (only saved items), `paylas=slug,slug` (shared list import). Month and season are mutually exclusive — setting one clears the other.
- `components/planner/ShoppingProvider.tsx` stores food ids in `localStorage` key `mevsiminde-shopping-v1` via `useSyncExternalStore`, syncing across tabs (`storage` event) and components (custom `mevsiminde-shopping-change` event). Access through `useShopping()`.
- `lib/dishes.ts#getDishSuggestions` ("Ne pişirsem?") ranks dishes from the list allowing at most one missing seasonal ingredient.

### Time
"Now" is always Turkey time: `getCurrentMonth()`/`getCurrentSeason()`/`getIstanbulDayIndex()` in `lib/utils.ts`, and `istanbulNow()`, `seasonStartMonths()`, `nextOccurrence()` in `lib/season.ts` (used for "new this month" / "last month" and the season reminder). Seasons map to months in `lib/constants.ts` (winter = 12, 1, 2); month lists may wrap around the year.

### Styling
Tailwind 4 with theme tokens defined in `src/app/globals.css` under `@theme inline` (`forest`, `sage`, `mint`, `cream`, `sand`, `bark`, `stone`, and season colors `spring`/`summer`/`autumn`/`winter`). Use these tokens (e.g. `bg-forest`, `text-stone`) and `SEASON_COLORS`/`SEASON_ICONS` from `lib/constants.ts` instead of raw colors. Fonts: `font-sans` (Inter), Playfair Display via `--font-playfair`.

Design direction "A · Pazar Defteri": cream background, `font-serif` headings (`SectionHeading`), big photos, `rounded-3xl` cards (`rounded-[2rem]` for hero images), uppercase `tracking-[0.2em]` eyebrows in `text-forest`. Food cards are 4:5 photos with an overlaid round `AddToList variant="icon"`. Don't run `npm run build` while `npm run dev` is running — both write `.next` and corrupt it (fix: stop dev, `rm -rf .next`). Path alias `@/*` → `src/*`.
