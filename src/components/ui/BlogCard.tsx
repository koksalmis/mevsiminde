import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import { Clock } from "lucide-react";
import type { BlogPost } from "@/types";
import { cn } from "@/lib/utils";
import BlogCover from "@/components/blog/BlogCover";

interface BlogCardProps {
  post: BlogPost;
  className?: string;
}

export default function BlogCard({ post, className }: BlogCardProps) {
  const t = useTranslations("blog");
  const tCat = useTranslations("blog.categories");

  const categoryDots: Record<string, string> = {
    nutrition: "bg-spring",
    recipes: "bg-summer",
    seasonalGuide: "bg-winter",
    health: "bg-autumn",
  };

  return (
    <Link
      href={`/blog/${post.slug}`}
      className={cn(
        "group flex flex-col overflow-hidden rounded-3xl bg-white shadow-[0_1px_2px_#0000000d,0_8px_24px_-12px_#2d5a3d33]",
        className
      )}
    >
      <div className="relative aspect-[16/10] bg-mint">
        <BlogCover foods={post.coverFoods} sizes="(min-width: 1024px) 260px, 66vw" />
        <div className="absolute left-3 top-3">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/90 px-2.5 py-1 text-xs font-medium text-bark shadow-sm backdrop-blur">
            <span className={cn("h-2 w-2 rounded-full", categoryDots[post.category] ?? "bg-sage")} aria-hidden />
            {tCat(post.category as "all")}
          </span>
        </div>
      </div>
      <div className="flex flex-1 flex-col p-4 md:p-5">
        <h3 className="font-serif text-xl leading-snug text-bark group-hover:text-forest">
          {post.title}
        </h3>
        <p className="mt-2 line-clamp-2 text-sm text-stone">{post.excerpt}</p>
        <div className="mt-auto flex items-center gap-3 pt-4 text-xs text-stone">
          <span>{new Date(post.publishedAt).toLocaleDateString("tr-TR")}</span>
          <span className="flex items-center gap-1">
            <Clock size={12} />
            {t("readingTime", { minutes: post.readingTime })}
          </span>
        </div>
      </div>
    </Link>
  );
}
