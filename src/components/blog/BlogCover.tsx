import FoodImage from "@/components/ui/FoodImage";
import { cn } from "@/lib/utils";

interface BlogCoverProps {
  foods: string[];
  /** next/image `sizes`, büyük karo için. */
  sizes: string;
  priority?: boolean;
  className?: string;
}

/** Yazının konusuyla ilgili ürün fotoğraflarından kapak: bir büyük, yanında iki küçük karo. */
export default function BlogCover({ foods, sizes, priority, className }: BlogCoverProps) {
  const [main, ...rest] = foods;
  const side = rest.slice(0, 2);

  return (
    <div className={cn("grid h-full w-full gap-1", side.length ? "grid-cols-3 grid-rows-2" : "grid-cols-1", className)} aria-hidden>
      {main && (
        <div className={cn("relative overflow-hidden bg-mint", side.length > 0 && "col-span-2 row-span-2")}>
          <FoodImage id={main} name="" sizes={sizes} priority={priority} className="transition-transform duration-500 group-hover:scale-105" />
        </div>
      )}
      {side.map((id) => (
        <div key={id} className={cn("relative overflow-hidden bg-mint", side.length === 1 && "row-span-2")}>
          <FoodImage id={id} name="" sizes="(min-width: 1024px) 200px, 33vw" emojiClassName="text-3xl" />
        </div>
      ))}
    </div>
  );
}
