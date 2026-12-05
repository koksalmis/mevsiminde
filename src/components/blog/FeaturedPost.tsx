import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import { Clock } from "lucide-react";
import type { BlogPost } from "@/types";
import BlogCover from "./BlogCover";

interface FeaturedPostProps {
  post: BlogPost;
}

export default function FeaturedPost({ post }: FeaturedPostProps) {
  const t = useTranslations("blog");
  const tCat = useTranslations("blog.categories");

  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group grid overflow-hidden rounded-[2rem] bg-white shadow-[0_1px_2px_#0000000d,0_8px_24px_-12px_#2d5a3d33] md:grid-cols-[1.2fr_1fr]"
    >
      <div className="relative aspect-[16/10] bg-mint md:aspect-auto md:min-h-[360px]">
        <BlogCover foods={post.coverFoods} sizes="(min-width: 768px) 440px, 66vw" priority />
        <div className="absolute left-4 top-4">
          <span className="rounded-full bg-forest px-3 py-1 text-xs font-medium text-white">
            {t("featured")}
          </span>
        </div>
      </div>
      <div className="flex flex-col justify-center p-5 md:p-8 lg:p-10">
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-forest">
          {tCat(post.category as "all")}
        </span>
        <h2 className="mt-3 font-serif text-2xl leading-tight text-bark group-hover:text-forest lg:text-4xl">
          {post.title}
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-stone lg:text-base">{post.excerpt}</p>
        <div className="mt-4 flex items-center gap-3 text-xs text-stone">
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
