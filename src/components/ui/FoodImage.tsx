import Image from "next/image";
import { foodSymbol } from "@/lib/food-symbols";
import { foodImage } from "@/lib/food-images";
import { cn } from "@/lib/utils";

interface FoodImageProps {
  id: string;
  name: string;
  /** next/image `sizes`; kapsayıcının ekrandaki genişliği. */
  sizes: string;
  /** Görsel yokken gösterilen emojinin boyutu, ör. "text-6xl". */
  emojiClassName?: string;
  priority?: boolean;
  className?: string;
}

/**
 * Ürün görseli. Kapsayıcıyı doldurur, bu yüzden kapsayıcı `relative` ve
 * boyutlu olmalı. Fotoğrafı henüz olmayan ürünlerde emoji gösterir.
 */
export default function FoodImage({ id, name, sizes, emojiClassName = "text-6xl", priority, className }: FoodImageProps) {
  const src = foodImage(id);

  if (!src) {
    return (
      <div className={cn("absolute inset-0 flex items-center justify-center", emojiClassName, className)} aria-hidden>
        {foodSymbol(id)}
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={name}
      fill
      sizes={sizes}
      priority={priority}
      className={cn("object-cover", className)}
    />
  );
}
