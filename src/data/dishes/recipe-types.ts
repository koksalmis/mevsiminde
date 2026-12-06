export interface RecipeIngredient {
  /** Miktar, ör. "4 adet", "2 yemek kaşığı", "1 su bardağı". Göz kararı ise "Bir tutam". */
  amount: string;
  /** Malzeme adı, küçük harfle, ör. "olgun domates". */
  item: string;
  /** Sitedeki ürünse onun id'si (src/data/foods/base.ts), ör. "tomato". */
  food?: string;
}

export interface Recipe {
  servings: number;
  /** Hazırlık süresi, dakika. */
  prepMinutes: number;
  /** Pişirme süresi, dakika (pişmeyenler için 0). Bekleme/demlenme dahil değil. */
  cookMinutes: number;
  /** Ek bekleme (soğuma, demlenme, dinlenme), dakika. */
  restMinutes?: number;
  ingredients: RecipeIngredient[];
  /** 3–8 adım, her biri bir-iki cümle. */
  steps: string[];
  /** Pazarcı/ev aşçısı püf noktası. */
  tip?: string;
  /** Daha hafif/sağlıklı yapmak için somut öneri (az yağ, fırın, az şeker...). Tıbbi iddia yok. */
  lighter?: string;
}
