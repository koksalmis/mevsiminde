"use client";
import { Check, Plus } from "lucide-react";
import { useShopping } from "./ShoppingProvider";
import { cn } from "@/lib/utils";

interface AddToListProps {
  id: string;
  name: string;
  /** "icon": fotoğrafın üstüne oturan yuvarlak düğme (ürün kartları). */
  variant?: "button" | "icon";
  className?: string;
}

export default function AddToList({ id, name, variant = "button", className }: AddToListProps) {
  const { ids, toggle, error } = useShopping();
  const added = ids.includes(id);
  const label = `${name}: ${added ? "listeden çıkar" : "alışveriş listesine ekle"}`;

  if (variant === "icon") {
    return (
      <button
        type="button"
        onClick={() => toggle(id)}
        aria-pressed={added}
        aria-label={label}
        title={added ? "Listemde" : "Listeme ekle"}
        className={cn(
          "flex h-11 w-11 items-center justify-center rounded-full shadow-md transition-colors",
          added ? "bg-forest text-white" : "bg-white text-forest hover:bg-mint",
          className
        )}
      >
        {added ? <Check size={18} strokeWidth={2.5} /> : <Plus size={18} strokeWidth={2.5} />}
      </button>
    );
  }

  return (
    <>
      <button
        type="button"
        onClick={() => toggle(id)}
        aria-pressed={added}
        aria-label={label}
        className={cn(
          "inline-flex min-h-12 items-center justify-center gap-2 rounded-full border px-5 text-sm font-medium transition-colors",
          added ? "border-forest bg-forest text-white" : "border-sand bg-white text-forest hover:bg-mint",
          className
        )}
      >
        {added ? <Check size={16} /> : <Plus size={16} />} {added ? "Listemde" : "Listeme ekle"}
      </button>
      {error && <p role="alert" className="mt-2 text-xs text-stone">{error}</p>}
    </>
  );
}
