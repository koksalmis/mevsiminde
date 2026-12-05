import { foodImageCredits, foodImages } from "@/data/foods/images.generated";
import type { ImageCredit } from "@/types";

/** `public/images/foods/<id>.*` varsa yolunu döndürür. */
export function foodImage(id: string): string | undefined {
  return foodImages[id];
}

export function foodImageCredit(id: string): ImageCredit | undefined {
  return foodImageCredits[id];
}
