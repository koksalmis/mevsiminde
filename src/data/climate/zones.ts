import type { ClimateZone } from "@/types";

export interface ZoneInfo {
  name: string;
  regions: string;
  lastFrost: string;
  description: string;
}

/** Sıralama, takvim tablolarındaki satır sırasıdır (sıcaktan soğuğa). */
export const ZONE_ORDER: ClimateZone[] = ["sicak", "guneydogu", "iliman", "karasal", "sert"];

export const zones: Record<ClimateZone, ZoneInfo> = {
  sicak: {
    name: "Sıcak kıyı",
    regions: "Akdeniz ve Ege kıyıları, Çukurova",
    lastFrost: "Şubat ortası (çoğu yıl don görülmez)",
    description: "Kışlar ılık, yazlar uzun ve sıcak. Ekimler erken başlar; serin mevsim sebzeleri kışın yetişir.",
  },
  guneydogu: {
    name: "Sıcak ve kurak",
    regions: "Güneydoğu Anadolu ve Kahramanmaraş",
    lastFrost: "Mart sonu",
    description: "İlkbahar erken gelir, yaz çok sıcak ve kurudur. Temmuz–Ağustos sıcağında gölgeleme ve düzenli sulama gerekir.",
  },
  iliman: {
    name: "Ilıman",
    regions: "Marmara, Karadeniz kıyıları ve Ege'nin iç ovaları",
    lastFrost: "Mart sonu – Nisan ortası",
    description: "Dört mevsim belirgin, kışlar yumuşak. Sıcak seven sebzeler Nisan sonundan itibaren dışarı çıkar.",
  },
  karasal: {
    name: "Karasal",
    regions: "İç Anadolu, Göller Bölgesi, iç Karadeniz ve Doğu'nun alçak ovaları",
    lastFrost: "Nisan sonu – Mayıs ortası",
    description: "Kışlar soğuk, gece-gündüz farkı büyük. Domates, biber gibi ürünler Mayıs ortasından önce dikilmemeli.",
  },
  sert: {
    name: "Sert karasal",
    regions: "Doğu Anadolu yaylaları ve 1.300 m üzeri yerler",
    lastFrost: "Mayıs sonu – Haziran başı",
    description: "Yetişme mevsimi kısa. Erkenci çeşitler, örtü altı ve fideyi içeride erken hazırlamak fark yaratır.",
  },
};
