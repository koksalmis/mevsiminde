// public/images/foods/<id>.<ext> dosyalarını tarar ve
// src/data/foods/images.generated.ts dosyasını üretir.
// Kaynak/lisans bilgisi public/images/foods/credits.json içinden okunur.
import { readdirSync, readFileSync, writeFileSync, existsSync } from "node:fs";
import { join, extname, basename } from "node:path";
import { createHash } from "node:crypto";

const dir = join(process.cwd(), "public/images/foods");
const exts = new Set([".jpg", ".jpeg", ".png", ".webp", ".avif"]);
const files = existsSync(dir) ? readdirSync(dir).filter((f) => exts.has(extname(f).toLowerCase())).sort() : [];

const images = {};
// ?v=<içerik özeti>: fotoğraf değişince adres de değişir, eski önbellek kullanılmaz.
const version = (f) => createHash("sha1").update(readFileSync(join(dir, f))).digest("hex").slice(0, 8);
for (const f of files) images[basename(f, extname(f))] = `/images/foods/${f}?v=${version(f)}`;

const creditsPath = join(dir, "credits.json");
const allCredits = existsSync(creditsPath) ? JSON.parse(readFileSync(creditsPath, "utf8")) : {};
const credits = Object.fromEntries(Object.entries(allCredits).filter(([id]) => id in images));

const out = `// Bu dosya scripts/gorsel-listesi.mjs tarafından üretilir; elle düzenlemeyin.
import type { ImageCredit } from "@/types";

export const foodImages: Record<string, string> = ${JSON.stringify(images, null, 2)};

export const foodImageCredits: Record<string, ImageCredit> = ${JSON.stringify(credits, null, 2)};
`;
writeFileSync(join(process.cwd(), "src/data/foods/images.generated.ts"), out);
console.log(`gorsel-listesi: ${files.length} ürün görseli`);
