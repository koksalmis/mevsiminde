"use client";
import { Check, ShoppingBasket } from "lucide-react";
import { useShopping } from "@/components/planner/ShoppingProvider";
import { cn } from "@/lib/utils";

/** Yemeğin mevsim malzemelerini tek dokunuşla alışveriş listesine ekler. */
export default function AddIngredients({ ids, className }: { ids: string[]; className?: string }) {
  const { ids: list, addMany, error } = useShopping();
  const missing = ids.filter((id) => !list.includes(id));
  const done = missing.length === 0;

  return (
    <div className={className}>
      <button
        type="button"
        onClick={() => addMany(missing)}
        disabled={done}
        className={cn(
          "inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full px-5 text-sm font-medium transition-colors sm:w-auto",
          done ? "bg-mint text-forest" : "bg-forest text-white hover:bg-forest/90"
        )}
      >
        {done ? <Check size={18} aria-hidden /> : <ShoppingBasket size={18} aria-hidden />}
        {done ? "Malzemeler listende" : `Malzemeleri listeye ekle (${missing.length})`}
      </button>
      {error && <p className="mt-2 text-xs text-autumn">{error}</p>}
    </div>
  );
}
